// The Drowned Bell — synthesized WebAudio sound effects, no audio files.
window.DB = window.DB || {};
DB.audio = (function () {
  let ctx = null, muted = false;
  function ensure() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; } }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, vol, slideTo, delay) {
    if (muted || !ensure()) return;
    const t = ctx.currentTime + (delay || 0);
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    g.gain.setValueAtTime(vol || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, vol, freq) {
    if (muted || !ensure()) return;
    const n = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = freq || 900;
    const g = ctx.createGain(); g.gain.value = vol || 0.15;
    src.connect(f).connect(g).connect(ctx.destination); src.start();
  }
  return {
    get muted() { return muted; },
    toggle() { muted = !muted; return muted; },
    click() { tone(660, 0.07, "triangle", 0.08, 880); },
    card() { noise(0.14, 0.10, 1800); tone(420, 0.1, "triangle", 0.06, 620); },
    hit() { noise(0.16, 0.2, 500); tone(150, 0.18, "square", 0.10, 60); },
    block() { tone(240, 0.14, "triangle", 0.12, 180); noise(0.08, 0.06, 2400); },
    coin() { tone(1180, 0.09, "sine", 0.1); tone(1560, 0.16, "sine", 0.1, null, 0.07); },
    heal() { tone(523, 0.2, "sine", 0.09); tone(659, 0.24, "sine", 0.09, null, 0.1); tone(784, 0.3, "sine", 0.09, null, 0.2); },
    hurt() { tone(220, 0.22, "sawtooth", 0.10, 110); },
    bell() { tone(196, 1.6, "sine", 0.22); tone(294, 1.2, "sine", 0.12); tone(392, 0.9, "sine", 0.08); tone(98, 2.0, "sine", 0.18); },
    win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.35, "triangle", 0.11, null, i * 0.14)); },
    lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, "triangle", 0.11, null, i * 0.18)); },
  };
})();
