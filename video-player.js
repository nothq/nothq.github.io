// Custom video player enhancing every [data-pi-player] element containing a <video>.
(function () {
  var SPEEDS = [0.5, 1, 1.25, 1.5, 2];

  var ICONS = {
    heroPlay:
      '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 96 96" aria-hidden="true">' +
      '<path fill="currentColor" d="M24 19.327c0-3.165 3.501-5.076 6.163-3.365l44.603 28.673c2.45 1.575 2.45 5.155 0 6.73L30.163 80.038c-2.662 1.711-6.163-.2-6.163-3.365z"/>' +
      "</svg>",
    play:
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path fill="currentColor" d="M6 4.832a1 1 0 0 1 1.54-.842l11.152 7.169a1 1 0 0 1 0 1.682L7.54 20.01A1 1 0 0 1 6 19.168z"/>' +
      "</svg>",
    pause:
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path fill="currentColor" d="M17 4h-2a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1M9 4H7a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1"/>' +
      "</svg>",
    volume:
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 15 15" aria-hidden="true">' +
      '<path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M10.278 3.848a.4.4 0 0 1 .555.111 6.41 6.41 0 0 1 0 7.081.4.4 0 0 1-.666-.443 5.61 5.61 0 0 0 0-6.194.4.4 0 0 1 .111-.555m2.4-2.418a.4.4 0 0 0-.61.518 8.6 8.6 0 0 1 0 11.104.4.4 0 0 0 .61.518 9.4 9.4 0 0 0 0-12.14M7.724 1.053A.5.5 0 0 1 8 1.5v12a.5.5 0 0 1-.8.4L3.333 11H1.5A1.5 1.5 0 0 1 0 9.5v-4A1.5 1.5 0 0 1 1.5 4h1.833L7.2 1.1a.5.5 0 0 1 .524-.047M7 2.5 3.8 4.9a.5.5 0 0 1-.3.1h-2a.5.5 0 0 0-.5.5v4a.5.5 0 0 0 .5.5h2a.5.5 0 0 1 .3.1L7 12.5z"/>' +
      "</svg>",
    muted:
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 15 15" aria-hidden="true">' +
      '<path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M7.724 1.053A.5.5 0 0 1 8 1.5v12a.5.5 0 0 1-.8.4L3.333 11H1.5A1.5 1.5 0 0 1 0 9.5v-4A1.5 1.5 0 0 1 1.5 4h1.833L7.2 1.1a.5.5 0 0 1 .524-.047M7 2.5 3.8 4.9a.5.5 0 0 1-.3.1h-2a.5.5 0 0 0-.5.5v4a.5.5 0 0 0 .5.5h2a.5.5 0 0 1 .3.1L7 12.5zm7.854 2.646a.5.5 0 0 1 0 .708L13.207 7.5l1.647 1.646a.5.5 0 0 1-.708.708L12.5 8.207l-1.646 1.647a.5.5 0 0 1-.708-.708L11.793 7.5l-1.647-1.646a.5.5 0 0 1 .708-.708L12.5 6.793l1.646-1.647a.5.5 0 0 1 .708 0"/>' +
      "</svg>",
    settings:
      '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>' +
      '<circle cx="12" cy="12" r="3"/>' +
      "</svg>",
    captions:
      '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect width="18" height="14" x="3" y="5" rx="2" ry="2"/>' +
      '<path d="M7 15h4M15 15h2M7 11h2M13 11h4"/>' +
      "</svg>",
    fullscreen:
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 7V5a2 2 0 0 1 2-2h2"/>' +
      '<path d="M17 3h2a2 2 0 0 1 2 2v2"/>' +
      '<path d="M21 17v2a2 2 0 0 1-2 2h-2"/>' +
      '<path d="M7 21H5a2 2 0 0 1-2-2v-2"/>' +
      '<rect width="10" height="8" x="7" y="8" rx="1"/>' +
      "</svg>",
    check:
      '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M20 6 9 17l-5-5"/>' +
      "</svg>"
  };

  function formatTime(seconds) {
    if (!isFinite(seconds) || seconds < 0) return "0:00";
    var total = Math.floor(seconds);
    var mins = Math.floor(total / 60);
    var secs = total % 60;
    return mins + ":" + (secs < 10 ? "0" : "") + secs;
  }

  function speedLabel(rate) {
    return rate === 1 ? "1× (Normal)" : rate + "×";
  }

  function initPlayer(root) {
    var video = root.querySelector("video");
    if (!video) return;

    video.controls = false;
    video.playsInline = true;

    // Wrap video inside .pi-player-frame (needed for exact 16:9 letterbox in fullscreen).
    var frame = document.createElement("div");
    frame.className = "pi-player-frame";
    video.parentNode.insertBefore(frame, video);
    frame.appendChild(video);

    var title = video.getAttribute("aria-label") || "video";
    root.dataset.state = "idle";
    root.tabIndex = 0;

    // Centered frosted circular Play button (idle state).
    var heroPlay = document.createElement("button");
    heroPlay.type = "button";
    heroPlay.className = "pi-player-hero-play";
    heroPlay.setAttribute("aria-label", "Play " + title);
    heroPlay.innerHTML = ICONS.heroPlay;
    frame.appendChild(heroPlay);

    // Custom captions overlay so captions sit cleanly above the bottom bar.
    var captionBox = document.createElement("div");
    captionBox.className = "pi-player-captions";
    captionBox.setAttribute("aria-live", "off");
    frame.appendChild(captionBox);

    // Bottom frosted control bar.
    var bar = document.createElement("div");
    bar.className = "pi-player-bar";

    var playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "pi-player-play";
    playBtn.setAttribute("aria-label", "Play video");
    playBtn.innerHTML = ICONS.play;

    var curTimeEl = document.createElement("span");
    curTimeEl.className = "pi-player-time";
    curTimeEl.textContent = "0:00";

    // Scrubber slider matching Radix Slider geometry (6px pill track + 8x16px vertical thumb).
    var slider = document.createElement("div");
    slider.className = "pi-player-slider";

    var track = document.createElement("div");
    track.className = "pi-player-track";

    var fill = document.createElement("div");
    fill.className = "pi-player-fill";
    track.appendChild(fill);

    var thumbWrap = document.createElement("span");
    thumbWrap.className = "pi-player-thumb-wrap";

    var thumb = document.createElement("span");
    thumb.className = "pi-player-thumb";
    thumb.setAttribute("role", "slider");
    thumb.setAttribute("aria-label", "Seek video");
    thumb.setAttribute("aria-orientation", "horizontal");
    thumb.setAttribute("aria-valuemin", "0");
    thumb.setAttribute("aria-valuemax", "0");
    thumb.setAttribute("aria-valuenow", "0");
    thumb.tabIndex = 0;

    thumbWrap.appendChild(thumb);
    slider.appendChild(track);
    slider.appendChild(thumbWrap);

    var durTimeEl = document.createElement("span");
    durTimeEl.className = "pi-player-time";
    durTimeEl.textContent = "0:00";

    var rightGroup = document.createElement("div");
    rightGroup.className = "pi-player-actions";

    // 1. Mute / Unmute
    var muteBtn = document.createElement("button");
    muteBtn.type = "button";
    muteBtn.className = "pi-player-icon-btn";
    muteBtn.setAttribute("aria-label", "Mute video");
    muteBtn.innerHTML = ICONS.volume;

    // 2. Settings (Playback speed)
    var settingsWrap = document.createElement("div");
    settingsWrap.className = "pi-player-menu-wrap";

    var settingsBtn = document.createElement("button");
    settingsBtn.type = "button";
    settingsBtn.className = "pi-player-icon-btn pi-player-icon-muted";
    settingsBtn.setAttribute("aria-haspopup", "menu");
    settingsBtn.setAttribute("aria-expanded", "false");
    settingsBtn.setAttribute("aria-label", "Playback speed: 1×");
    settingsBtn.title = "Playback speed";
    settingsBtn.innerHTML = ICONS.settings;

    var menu = document.createElement("div");
    menu.className = "pi-player-menu";
    menu.setAttribute("role", "menu");
    menu.setAttribute("aria-label", "Playback speed");
    menu.hidden = true;

    var speedItems = SPEEDS.map(function (rate) {
      var item = document.createElement("button");
      item.type = "button";
      item.className = "pi-player-menu-item";
      item.setAttribute("role", "menuitemradio");
      item.setAttribute("aria-checked", rate === 1 ? "true" : "false");
      item.dataset.rate = String(rate);
      item.innerHTML =
        "<span>" + speedLabel(rate) + "</span>" + (rate === 1 ? ICONS.check : "");
      item.addEventListener("click", function (e) {
        e.stopPropagation();
        setRate(rate);
        closeMenu();
      });
      menu.appendChild(item);
      return item;
    });

    settingsWrap.appendChild(settingsBtn);
    settingsWrap.appendChild(menu);

    // 3. Closed Captions
    var hasTrack = !!video.querySelector("track");
    var ccBtn = null;
    if (hasTrack) {
      ccBtn = document.createElement("button");
      ccBtn.type = "button";
      ccBtn.className = "pi-player-icon-btn pi-player-icon-muted";
      ccBtn.setAttribute("aria-label", "Enable closed captions");
      ccBtn.setAttribute("aria-pressed", "false");
      ccBtn.title = "Closed captions (C)";
      ccBtn.innerHTML = ICONS.captions;
    }

    // 4. Fullscreen
    var fsBtn = document.createElement("button");
    fsBtn.type = "button";
    fsBtn.className = "pi-player-icon-btn";
    fsBtn.setAttribute("aria-label", "Enter fullscreen");
    fsBtn.title = "Fullscreen (F)";
    fsBtn.innerHTML = ICONS.fullscreen;

    rightGroup.appendChild(muteBtn);
    rightGroup.appendChild(settingsWrap);
    if (ccBtn) rightGroup.appendChild(ccBtn);
    rightGroup.appendChild(fsBtn);

    bar.appendChild(playBtn);
    bar.appendChild(curTimeEl);
    bar.appendChild(slider);
    bar.appendChild(durTimeEl);
    bar.appendChild(rightGroup);
    frame.appendChild(bar);

    // State
    var captionsEnabled = false;
    var scrubbing = false;
    var wasPlayingBeforeScrub = false;
    var rafId = 0;
    var touchTimer = 0;
    var trackObj = null;

    function setupTextTrack() {
      if (!video.textTracks || video.textTracks.length === 0) return;
      trackObj = video.textTracks[0];
      // Keep native rendering hidden so we render crisp captions above our bar.
      trackObj.mode = "hidden";
      trackObj.addEventListener("cuechange", renderCaptions);
    }

    function renderCaptions() {
      if (!captionsEnabled || !trackObj || !trackObj.activeCues || trackObj.activeCues.length === 0) {
        captionBox.textContent = "";
        captionBox.classList.remove("is-visible");
        return;
      }
      var lines = [];
      for (var i = 0; i < trackObj.activeCues.length; i++) {
        if (trackObj.activeCues[i].text) lines.push(trackObj.activeCues[i].text);
      }
      captionBox.textContent = lines.join("\n");
      captionBox.classList.toggle("is-visible", lines.length > 0);
    }

    function updateProgressUI(timeOverride) {
      var dur = isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      var cur = typeof timeOverride === "number" ? timeOverride : video.currentTime || 0;
      var frac = dur > 0 ? Math.max(0, Math.min(1, cur / dur)) : 0;
      var pct = frac * 100;
      // Keep the 8px vertical thumb flush inside the track at 0% and 100% (Radix inset formula).
      var thumbOffsetPx = 4 - 8 * frac;

      fill.style.width = pct + "%";
      thumbWrap.style.left = "calc(" + pct + "% + " + thumbOffsetPx.toFixed(3) + "px)";

      curTimeEl.textContent = formatTime(cur);
      if (dur > 0) durTimeEl.textContent = formatTime(dur);

      thumb.setAttribute("aria-valuemax", dur.toFixed(2));
      thumb.setAttribute("aria-valuenow", cur.toFixed(2));
      thumb.setAttribute("aria-valuetext", formatTime(cur) + " of " + formatTime(dur));
    }

    function tick() {
      updateProgressUI();
      if (!video.paused && !video.ended) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    function startTick() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function syncPlayState() {
      var paused = video.paused || video.ended;
      root.classList.toggle("is-paused", paused);
      playBtn.innerHTML = paused ? ICONS.play : ICONS.pause;
      playBtn.setAttribute("aria-label", paused ? "Play video" : "Pause video");
      if (!paused) startTick();
    }

    function syncMuteState() {
      var muted = video.muted || video.volume === 0;
      muteBtn.innerHTML = muted ? ICONS.muted : ICONS.volume;
      muteBtn.setAttribute("aria-label", muted ? "Unmute video" : "Mute video");
    }

    function activateAndPlay() {
      if (root.dataset.state === "idle") {
        root.dataset.state = "active";
        video.muted = false;
        syncMuteState();
      }
      if (video.ended) video.currentTime = 0;
      var p = video.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {
          // If autoplay with audio was blocked, fall back to muted playback.
          video.muted = true;
          syncMuteState();
          video.play().catch(function () {});
        });
      }
      syncPlayState();
    }

    function togglePlay() {
      if (root.dataset.state === "idle") {
        activateAndPlay();
        return;
      }
      if (video.paused || video.ended) {
        activateAndPlay();
      } else {
        video.pause();
        syncPlayState();
      }
    }

    function toggleMute() {
      video.muted = !video.muted;
      syncMuteState();
    }

    function setRate(rate) {
      video.playbackRate = rate;
      settingsBtn.setAttribute("aria-label", "Playback speed: " + rate + "×");
      speedItems.forEach(function (item) {
        var r = Number(item.dataset.rate);
        var active = r === rate;
        item.setAttribute("aria-checked", active ? "true" : "false");
        item.innerHTML =
          "<span>" + speedLabel(r) + "</span>" + (active ? ICONS.check : "");
      });
    }

    function openMenu() {
      menu.hidden = false;
      settingsBtn.setAttribute("aria-expanded", "true");
      root.classList.add("has-menu-open");
    }

    function closeMenu() {
      menu.hidden = true;
      settingsBtn.setAttribute("aria-expanded", "false");
      root.classList.remove("has-menu-open");
    }

    function toggleCaptions() {
      if (!ccBtn) return;
      captionsEnabled = !captionsEnabled;
      ccBtn.setAttribute("aria-pressed", captionsEnabled ? "true" : "false");
      ccBtn.setAttribute(
        "aria-label",
        captionsEnabled ? "Disable closed captions" : "Enable closed captions"
      );
      if (trackObj) trackObj.mode = "hidden";
      renderCaptions();
    }

    function isFullscreen() {
      return (
        document.fullscreenElement === root ||
        document.webkitFullscreenElement === root ||
        root.classList.contains("is-fullscreen")
      );
    }

    function syncFullscreenState() {
      var fs = isFullscreen();
      fsBtn.setAttribute("aria-label", fs ? "Exit fullscreen" : "Enter fullscreen");
      fsBtn.title = fs ? "Exit fullscreen (F)" : "Fullscreen (F)";
    }

    function toggleFullscreen() {
      if (isFullscreen()) {
        if (document.fullscreenElement === root && document.exitFullscreen) {
          document.exitFullscreen().catch(function () {});
        } else if (document.webkitFullscreenElement === root && document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        } else {
          root.classList.remove("is-fullscreen");
          syncFullscreenState();
        }
        return;
      }

      if (root.requestFullscreen) {
        root.requestFullscreen().catch(function () {
          root.classList.add("is-fullscreen");
          syncFullscreenState();
        });
      } else if (root.webkitRequestFullscreen) {
        root.webkitRequestFullscreen();
      } else {
        root.classList.add("is-fullscreen");
        syncFullscreenState();
      }
    }

    function seekFromClientX(clientX) {
      var rect = track.getBoundingClientRect();
      if (rect.width <= 0) return;
      var frac = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      var dur = isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      if (dur > 0) {
        var target = frac * dur;
        video.currentTime = target;
        updateProgressUI(target);
      }
    }

    function revealControlsTemporarily() {
      root.classList.add("is-controls-visible");
      clearTimeout(touchTimer);
      touchTimer = setTimeout(function () {
        root.classList.remove("is-controls-visible");
      }, 2800);
    }

    // Event bindings
    heroPlay.addEventListener("click", function (e) {
      e.stopPropagation();
      activateAndPlay();
    });

    video.addEventListener("click", function () {
      if (root.dataset.state === "idle") {
        activateAndPlay();
        return;
      }
      if (!menu.hidden) {
        closeMenu();
        return;
      }
      togglePlay();
      revealControlsTemporarily();
    });

    playBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      togglePlay();
    });

    muteBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      toggleMute();
    });

    settingsBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (menu.hidden) openMenu();
      else closeMenu();
    });

    if (ccBtn) {
      ccBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        toggleCaptions();
      });
    }

    fsBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      toggleFullscreen();
    });

    // Pointer-capture scrubbing on the slider
    slider.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      e.stopPropagation();
      scrubbing = true;
      wasPlayingBeforeScrub = !video.paused && !video.ended;
      root.classList.add("is-scrubbing");
      if (slider.setPointerCapture) {
        try { slider.setPointerCapture(e.pointerId); } catch (err) {}
      }
      seekFromClientX(e.clientX);
    });

    slider.addEventListener("pointermove", function (e) {
      if (!scrubbing) return;
      seekFromClientX(e.clientX);
    });

    function finishScrub(e) {
      if (!scrubbing) return;
      scrubbing = false;
      root.classList.remove("is-scrubbing");
      if (slider.releasePointerCapture) {
        try { slider.releasePointerCapture(e.pointerId); } catch (err) {}
      }
      if (wasPlayingBeforeScrub && video.paused) {
        video.play().catch(function () {});
      }
      updateProgressUI();
    }

    slider.addEventListener("pointerup", finishScrub);
    slider.addEventListener("pointercancel", finishScrub);

    // Keyboard controls on the slider thumb and player container
    thumb.addEventListener("keydown", function (e) {
      var dur = isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      if (!dur) return;
      var step = e.shiftKey ? 10 : 5;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        video.currentTime = Math.max(0, video.currentTime - step);
        updateProgressUI();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        video.currentTime = Math.min(dur, video.currentTime + step);
        updateProgressUI();
      } else if (e.key === "Home") {
        e.preventDefault();
        video.currentTime = 0;
        updateProgressUI();
      } else if (e.key === "End") {
        e.preventDefault();
        video.currentTime = dur;
        updateProgressUI();
      }
    });

    root.addEventListener("keydown", function (e) {
      if (e.target && e.target.getAttribute("role") === "menuitemradio") {
        if (e.key === "Escape") {
          e.preventDefault();
          closeMenu();
          settingsBtn.focus();
        }
        return;
      }
      if (e.key === " " || e.key === "k" || e.key === "K") {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        toggleMute();
      } else if ((e.key === "c" || e.key === "C") && ccBtn) {
        e.preventDefault();
        toggleCaptions();
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === "ArrowLeft" && e.target !== thumb) {
        e.preventDefault();
        video.currentTime = Math.max(0, video.currentTime - 5);
        updateProgressUI();
      } else if (e.key === "ArrowRight" && e.target !== thumb) {
        e.preventDefault();
        video.currentTime = Math.min(video.duration || 0, video.currentTime + 5);
        updateProgressUI();
      } else if (e.key === "Escape") {
        if (!menu.hidden) {
          closeMenu();
        } else if (root.classList.contains("is-fullscreen")) {
          root.classList.remove("is-fullscreen");
          syncFullscreenState();
        }
      }
    });

    document.addEventListener("click", function (e) {
      if (!menu.hidden && !settingsWrap.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener("fullscreenchange", syncFullscreenState);
    document.addEventListener("webkitfullscreenchange", syncFullscreenState);

    video.addEventListener("loadedmetadata", function () {
      setupTextTrack();
      updateProgressUI();
    });
    video.addEventListener("durationchange", function () { updateProgressUI(); });
    video.addEventListener("timeupdate", function () {
      if (!scrubbing) updateProgressUI();
      if (captionsEnabled) renderCaptions();
    });
    video.addEventListener("play", syncPlayState);
    video.addEventListener("pause", syncPlayState);
    video.addEventListener("ended", syncPlayState);
    video.addEventListener("volumechange", syncMuteState);

    if (video.readyState >= 1) {
      setupTextTrack();
      updateProgressUI();
    }
    syncPlayState();
    syncMuteState();
  }

  document.querySelectorAll("[data-pi-player]").forEach(initPlayer);
})();
