// Close sounds share a little recorded paper, foliage and paw contact. Short resonances
// supply the material underneath: hollow wood, a tin sign, a seed, or a bead of water.
window.RaskellFoley = function (ctx, bus) {
  const recordings = new Map(), last = new Map();
  const noise = ctx.createBuffer(1, 24000, 24000);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const varied = (value, spread = .07) => value * (1 + (Math.random() * 2 - 1) * spread);
  this.recording = (id, buffer) => recordings.set(id, buffer);

  function envelope(source, end, attack, volume, delay, filter) {
    const at = ctx.currentTime + delay, env = ctx.createGain();
    env.gain.setValueAtTime(.00001, at);
    env.gain.exponentialRampToValueAtTime(volume, at + attack);
    env.gain.exponentialRampToValueAtTime(.00001, at + end);
    if (filter) source.connect(filter).connect(env);
    else source.connect(env);
    env.connect(bus);
    source.onended = () => { source.disconnect(); filter?.disconnect(); env.disconnect(); };
    return at;
  }
  function note(hz, to, seconds, volume, delay = 0) {
    const source = ctx.createOscillator(), pitch = varied(1, .035);
    const at = envelope(source, seconds, .008, volume, delay);
    source.frequency.setValueAtTime(hz * pitch, at);
    source.frequency.exponentialRampToValueAtTime(to * pitch, at + seconds);
    source.start(at); source.stop(at + seconds);
  }
  function brush(hz, seconds, volume, delay = 0, attack = .018) {
    const source = ctx.createBufferSource(), filter = ctx.createBiquadFilter();
    source.buffer = noise; source.loop = true;
    filter.type = "bandpass"; filter.Q.value = .65;
    filter.frequency.value = varied(hz, .14);
    const at = envelope(source, seconds, attack, volume, delay, filter);
    source.start(at, Math.random() * .8); source.stop(at + seconds);
  }
  function sample(id, offset, seconds, volume, rate = 1, delay = 0) {
    const buffer = recordings.get(id);
    if (!buffer) {
      brush(id === "leaves" ? 2100 : 1450, seconds, volume * .36, delay);
      return;
    }
    const source = ctx.createBufferSource(), env = ctx.createGain();
    source.buffer = buffer;
    const speed = varied(rate), at = ctx.currentTime + delay;
    source.playbackRate.value = speed;
    const length = Math.min(seconds, (buffer.duration - offset) / speed);
    if (length < .015) return;
    env.gain.setValueAtTime(.00001, at);
    env.gain.linearRampToValueAtTime(volume, at + .01);
    env.gain.setValueAtTime(volume, at + length * .72);
    env.gain.exponentialRampToValueAtTime(.00001, at + length);
    source.connect(env).connect(bus);
    source.onended = () => { source.disconnect(); env.disconnect(); };
    source.start(at, offset); source.stop(at + length);
  }
  function water() {
    brush(900, .36, .13, 0, .025);
    note(480, 860, .095, .061, .04);
    note(730, 1090, .07, .025, .16);
  }
  function wood() {
    note(255, 163, .12, .17);
    note(563, 478, .075, .061);
    brush(1050, .08, .095);
  }
  function metal() {
    note(510, 500, .32, .077);
    note(1230, 1210, .18, .031);
    brush(1670, .065, .066);
  }
  function embers() {
    brush(1100, .55, .093, 0, .09);
    for (const delay of [.07, .19, .36]) brush(1850, .045, .075, delay, .005);
  }
  this.scuff = (surface, landing) => {
    const weight = landing ? 1.4 : 1;
    if (surface === "stone") note(390, 260, .052, .039 * weight);
    if (surface === "sand") brush(1250, .15, .093 * weight, .026);
    if (surface === "snow") brush(670, .19, .11 * weight, .018);
    if (surface === "damp") { brush(910, .09, .08 * weight); note(410, 580, .063, .025 * weight, .032); }
  };
  const closeSounds = {
    bush() { sample("leaves", 0, 1.1, .97); },
    rustle() { sample("leaves", .19, .47, .30, .88); },
    leaf() { sample("leaves", .07, .38, .61, 1.09); },
    windfall() { note(190, 92, .11, .082); brush(730, .14, .080, .014); },
    settle() { sample("leaves", .32, .21, .21, .84); },
    pick() { brush(1300, .14, .10); note(530, 370, .08, .065, .023); },
    pouch() { brush(670, .24, .20, 0, .035); brush(1490, .12, .063, .07); },
    pet() { brush(680, .40, .19, 0, .055); brush(440, .28, .10, .19, .035); },
    nest() { sample("leaves", .08, .64, .54, .72); brush(620, .35, .08, .12); },
    lift() { brush(925, .16, .16, 0, .033); },
    land() { note(135, 67, .15, .12); },
    sign: wood,
    timetable() { metal(); sample("paper", .67, .37, .52, 1.1, .08); },
    unfold() { sample("paper", .31, .85, .85, .86); brush(1450, .17, .05); },
    fold() { sample("paper", .49, .64, .72, 1.16); },
    page() { sample("paper", .74, .33, .59, 1.09); },
    disguise() { sample("leaves", .06, .60, .74); note(310, 620, .23, .043, .075); },
    found() { note(659, 659, .28, .06); note(880, 880, .43, .048, .12); },
    tap() { note(349, 280, .075, .052); },
    bite() { brush(1380, .10, .18); brush(780, .13, .13, .13); },
    sip() { note(410, 740, .13, .055); brush(650, .19, .083, .05); },
    button: metal,
    water, embers,
    paddle() { wood(); water(); },
    ticket() { brush(1030, .065, .13); metal(); sample("paper", .31, .25, .47, 1.2, .065); },
    bell() { note(700, 697, .80, .090); note(1418, 1410, .46, .032); },
    kite() { sample("paper", .15, .42, .51, 1.14); brush(580, .53, .10, .10, .07); },
    rubbing() { for (const delay of [0, .12, .26]) brush(1250, .14, .12, delay, .023); }
  };
  this.play = id => {
    const play = closeSounds[id];
    if (!play) return;
    const now = ctx.currentTime;
    const gap = id === "rustle" ? 13 : id === "bush" ? .60 : id === "page" ? .24 : .10;
    if (now - (last.get(id) ?? -Infinity) < gap) return;
    if (id === "rustle" && now - (last.get("bush") ?? -Infinity) < 2) return;
    last.set(id, now);
    play();
  };
};
