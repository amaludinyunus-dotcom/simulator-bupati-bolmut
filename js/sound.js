/* =====================================================================
   Simulator Pemkab Bolaang Mongondow Utara
   Web Audio Synthesizer: SFX + Optional Ambient Background Music
   ===================================================================== */
window.BolmutSim = window.BolmutSim || {};

BolmutSim.Sound = (function () {
  const MUTE_KEY = "bolmut_sim_muted_v1";
  const MUSIC_KEY = "bolmut_sim_music_v1";
  let ctx = null;
  let muted = false;
  let musicOn = false;
  let musicTimer = null;
  let noteStep = 0;

  // Soft coastal pentatonic melody (C major pentatonic)
  const CHORD_NOTES = [
    [261.63, 329.63, 392.0],
    [220.0, 261.63, 329.63],
    [293.66, 392.0, 440.0],
    [196.0, 246.94, 293.66]
  ];

  try {
    muted = localStorage.getItem(MUTE_KEY) === "1";
    musicOn = localStorage.getItem(MUSIC_KEY) === "1";
  } catch (_) {}

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type, volume, delay, freqEnd) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + (delay || 0);
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume || 0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playAmbientChord() {
    if (muted || !musicOn) return;
    const c = ensureCtx();
    if (!c) return;
    const chord = CHORD_NOTES[noteStep % CHORD_NOTES.length];
    noteStep += 1;
    chord.forEach((f, idx) => {
      tone(f, 2.4, "sine", 0.016, idx * 0.22);
    });
    // Gentle top chime
    tone(chord[2] * 2, 1.3, "triangle", 0.01, 0.85);
  }

  function syncMusicLoop() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    if (musicOn && !muted) {
      playAmbientChord();
      musicTimer = setInterval(playAmbientChord, 3200);
    }
  }

  return {
    isMuted: function () {
      return muted;
    },
    toggleMute: function () {
      muted = !muted;
      try {
        localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
      } catch (_) {}
      syncMusicLoop();
      if (!muted) {
        this.click();
      }
      return muted;
    },
    isMusicOn: function () {
      return musicOn;
    },
    toggleMusic: function () {
      musicOn = !musicOn;
      try {
        localStorage.setItem(MUSIC_KEY, musicOn ? "1" : "0");
      } catch (_) {}
      if (musicOn && muted) {
        muted = false;
        try { localStorage.setItem(MUTE_KEY, "0"); } catch (_) {}
      }
      syncMusicLoop();
      return musicOn;
    },
    startMusicIfEnabled: function () {
      if (musicOn && !muted && !musicTimer) syncMusicLoop();
    },
    click: function () {
      tone(540, 0.06, "triangle", 0.055, 0, 420);
    },
    chime: function () {
      tone(660, 0.14, "sine", 0.06, 0);
      tone(880, 0.18, "sine", 0.055, 0.08);
    },
    stamp: function () {
      tone(170, 0.12, "triangle", 0.14, 0, 65);
      tone(110, 0.1, "square", 0.04, 0.02, 55);
    },
    success: function () {
      tone(523.25, 0.14, "triangle", 0.07, 0);
      tone(659.25, 0.14, "triangle", 0.07, 0.09);
      tone(783.99, 0.24, "triangle", 0.075, 0.18);
    },
    warn: function () {
      tone(330, 0.16, "sawtooth", 0.045, 0, 260);
      tone(277, 0.18, "sawtooth", 0.04, 0.12, 220);
    },
    gavel: function () {
      tone(190, 0.09, "triangle", 0.18, 0, 75);
      tone(185, 0.11, "triangle", 0.2, 0.24, 70);
    },
    weekEnd: function () {
      tone(392, 0.16, "sine", 0.06, 0);
      tone(493.88, 0.16, "sine", 0.06, 0.1);
      tone(587.33, 0.22, "sine", 0.07, 0.2);
      tone(783.99, 0.32, "sine", 0.07, 0.3);
    }
  };
})();
