#!/bin/sh
# Installs nothq apps from their latest GitHub releases. All three by default:
#
#   curl -fsSL https://nothq.github.io/install.sh | sh
#   curl -fsSL https://nothq.github.io/install.sh | sh -s notslack
#   curl -fsSL https://nothq.github.io/install.sh | sh -s notnotion
#   curl -fsSL https://nothq.github.io/install.sh | sh -s notsuperhuman
#
# macOS: copies <app>.app into /Applications (or ~/Applications). Opens the app
# when installing a single app unless NOTHQ_NO_OPEN is set.
# Linux: unpacks into ~/.local/share/nothq/<app>, links ~/.local/bin/<app>
# and adds a launcher to your applications menu.
set -eu

ALL_APPS="notslack notnotion notsuperhuman"

resolve_apps() {
    if [ "$#" -eq 0 ]; then
        printf '%s\n' "$ALL_APPS"
        return
    fi
    out=""
    for arg in "$@"; do
        case "$arg" in
            all)
                for a in $ALL_APPS; do
                    out="$out $a"
                done
                ;;
            notslack | notnotion | notsuperhuman)
                out="$out $arg"
                ;;
            *)
                fail "unknown app $arg; choose all, notslack, notnotion or notsuperhuman"
                ;;
        esac
    done
    # Deduplicate while preserving order.
    dedup=""
    for a in $out; do
        case " $dedup " in
            *" $a "*) ;;
            *) dedup="${dedup:+$dedup }$a" ;;
        esac
    done
    printf '%s\n' "$dedup"
}

app_meta() {
    case "$1" in
        notslack)
            summary="Slack, without the browser"
            categories="Network;InstantMessaging;Chat;"
            ;;
        notnotion)
            summary="Notion, without the browser"
            categories="Office;"
            ;;
        notsuperhuman)
            summary="Superhuman, without the browser"
            categories="Network;Email;"
            ;;
        *)
            fail "unknown app $1"
            ;;
    esac
}

main() {
    apps=$(resolve_apps "$@")
    count=0
    for _ in $apps; do
        count=$((count + 1))
    done

    tmp=$(mktemp -d)
    mounted=""
    trap 'cleanup' EXIT INT TERM

    case "$(uname -s)" in
        Darwin)
            for app in $apps; do
                install_macos "$app"
            done
            if [ "$count" -eq 1 ] && [ -z "${NOTHQ_NO_OPEN:-}" ]; then
                open "$dest/$apps.app"
            elif [ "$count" -gt 1 ]; then
                say "Installed $apps in $dest"
            fi
            ;;
        Linux)
            for app in $apps; do
                install_linux "$app"
            done
            ;;
        *)
            fail "this installer supports macOS and Linux. On Windows, download from https://nothq.github.io/#apps"
            ;;
    esac
}

install_macos() {
    app=$1
    releases="https://github.com/nothq/$app/releases/latest/download"
    case "$(uname -m)" in
        arm64) platform=macos-arm64 ;;
        x86_64)
            # A shell running under Rosetta still gets the native build.
            if [ "$(sysctl -n sysctl.proc_translated 2>/dev/null || echo 0)" = 1 ]; then
                platform=macos-arm64
            else
                platform=macos-x86_64
            fi
            ;;
        *) fail "unsupported Mac architecture $(uname -m)" ;;
    esac

    download "$releases/$app-$platform.dmg" "$tmp/$app.dmg"
    mount_dir="$tmp/volume-$app"
    mkdir -p "$mount_dir"
    hdiutil attach -quiet -nobrowse -noautoopen -readonly -mountpoint "$mount_dir" "$tmp/$app.dmg"
    mounted=$mount_dir

    if [ -w /Applications ]; then
        dest=/Applications
    else
        dest=$HOME/Applications
        mkdir -p "$dest"
    fi
    if pgrep -xq "$app"; then
        say "Quitting the running $app"
        osascript -e "quit app \"$app\"" >/dev/null 2>&1 || pkill -x "$app" || true
        sleep 1
    fi
    rm -rf "$dest/$app.app"
    ditto "$mounted/$app.app" "$dest/$app.app"
    hdiutil detach -quiet "$mounted"
    mounted=""
    # curl never marks files as downloaded from the internet, but a copy made
    # some other way might be; make sure macOS opens it without asking.
    xattr -dr com.apple.quarantine "$dest/$app.app" 2>/dev/null || true

    say "Installed $app in $dest"
}

install_linux() {
    app=$1
    app_meta "$app"
    releases="https://github.com/nothq/$app/releases/latest/download"
    case "$(uname -m)" in
        x86_64 | amd64) platform=linux-x86_64 ;;
        *) fail "unsupported Linux architecture $(uname -m); $app builds for x86_64" ;;
    esac

    data=${XDG_DATA_HOME:-$HOME/.local/share}
    dest=$data/nothq/$app
    bin=$HOME/.local/bin

    download "$releases/$app-$platform.tar.gz" "$tmp/$app.tar.gz"
    unpack="$tmp/unpack-$app"
    mkdir -p "$unpack"
    tar -xzf "$tmp/$app.tar.gz" -C "$unpack" --strip-components=1
    rm -rf "$dest"
    mkdir -p "$(dirname "$dest")" "$bin" "$data/applications"
    mv "$unpack" "$dest"
    ln -sf "$dest/$app" "$bin/$app"

    cat >"$data/applications/$app.desktop" <<DESKTOP
[Desktop Entry]
Type=Application
Name=$app
Comment=$summary
Exec=$dest/$app
Terminal=false
Categories=$categories
StartupWMClass=$app
DESKTOP

    say "Installed $app in $dest"
    case ":$PATH:" in
        *":$bin:"*) say "Run it with: $app" ;;
        *) say "Run it with: $bin/$app (or add $bin to your PATH)" ;;
    esac
}

download() {
    say "Downloading $(basename "$1")"
    curl -fL --progress-bar -o "$2" "$1" || fail "could not download $1"
}

cleanup() {
    if [ -n "${mounted:-}" ]; then
        hdiutil detach -quiet "$mounted" 2>/dev/null || true
    fi
    rm -rf "$tmp"
}

say() {
    printf '%s\n' "$*"
}

fail() {
    printf 'install.sh: %s\n' "$*" >&2
    exit 1
}

main "$@"
