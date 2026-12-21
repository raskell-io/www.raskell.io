// Both mascots use the same 48px grid and the timings from the approved sprite sheets.
(() => {
  const manifestUrl = document.currentScript.dataset.sprites;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const images = new Map();
  let manifest;

  function loadManifest() {
    if (!manifest) {
      manifest = fetch(manifestUrl).then(response => {
        if (!response.ok) throw new Error("Mascot animation data unavailable");
        return response.json();
      }).catch(error => { manifest = null; throw error; });
    }
    return manifest;
  }

  function loadImage(url) {
    if (!images.has(url)) {
      const image = new Image();
      image.src = new URL(url, manifestUrl).href;
      images.set(url, image.decode().then(() => image).catch(error => {
        images.delete(url);
        throw error;
      }));
    }
    return images.get(url);
  }

  class Mascot {
    constructor(canvas, character) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.character = character;
      this.formIndex = -1;
      this.visible = true;
      this.enabled = false;
      this.inConversation = false;
      this.sheet = {};
      this.waveAt = -Infinity;
      this.mode = "idle";
      this.render = this.render.bind(this);
      document.addEventListener("visibilitychange", this.render);
      motion.addEventListener("change", () => {
        if (this.onEnd || this.mode === "walk") this.render();
        else if (this.wornForm) this.play("idle");
        else if (this.changing && (motion.matches || this.holdDisguise)) this.play("costume");
        else if (this.asleep) this.play("sleep");
        else this.play("idle");
      });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(([entry]) => {
          this.visible = entry.isIntersecting;
          this.render();
        }).observe(canvas);
      }
      document.addEventListener("pointermove", event => this.follow(event), { passive: true });
    }

    start(arrive = false) {
      this.enabled = true;
      this.lastActive = performance.now();
      this.nextBlink = this.lastActive + 2600;
      this.nextLook = this.lastActive + 8200;
      this.eyes = this.head = 4;
      this.holdDisguise = false;
      this.gazeUntil = this.talkUntil = 0;
      this.play(arrive && !motion.matches ? "arrive" : "idle");
      this.load();
    }

    load() {
      if (this.data || this.loading || !this.ctx) return this.loading;
      this.loading = loadManifest().then(async data => {
        const needed = this.character === "tanuki" ? ["tanuki", "disguises"] : ["robot"];
        await Promise.all(needed.map(async name => {
          this.sheet[name] = await loadImage(data.sheets[name]);
        }));
        this.data = data;
        this.since = performance.now();
        this.render();
      }).catch(() => {
        // Keep the still visible. The next interaction can retry.
      }).finally(() => { this.loading = null; });
      return this.loading;
    }

    stop() {
      this.enabled = false;
      this.pausedAt = null;
      this.onEnd = this.onProgress = null;
      clearTimeout(this.timer);
      cancelAnimationFrame(this.walkFrame);
    }

    pause() {
      if (this.pausedAt != null) return;
      this.pausedAt = performance.now();
      this.walkAt = null;
      clearTimeout(this.timer);
      cancelAnimationFrame(this.walkFrame);
    }

    resume() {
      if (this.pausedAt == null) return;
      this.since += performance.now() - this.pausedAt;
      this.lastActive = performance.now();
      this.pausedAt = null;
      this.render();
    }

    get asleep() { return this.mode === "doze" || this.mode === "sleep"; }
    get changing() { return ["into", "costume", "outof"].includes(this.mode); }
    get attentive() { return ["idle", "gaze", "look", "blink"].includes(this.mode); }

    play(mode, onEnd, onProgress) {
      this.mode = mode;
      this.walkAt = null;
      this.onEnd = onEnd;
      this.onProgress = onProgress;
      this.since = this.pausedAt ?? performance.now();
      this.render();
    }

    wake() {
      this.lastActive = performance.now();
      if (!this.asleep) return false;
      this.play(motion.matches ? "idle" : "wake");
      return true;
    }

    wave(force = false) {
      this.lastActive = performance.now();
      if (motion.matches || (!force && this.lastActive - this.waveAt < 8000)) return;
      if (!this.attentive && this.mode !== "talk") return;
      this.waveAt = this.lastActive;
      this.play("wave");
    }

    talk(ms) {
      this.talkUntil = performance.now() + ms;
      if (!motion.matches && this.attentive) this.play("talk");
    }

    disguise(index, hold = false) {
      if (!this.data || this.wake() || this.changing || this.mode === "wake") return 0;
      this.formIndex = index ?? (this.formIndex + 1) % this.data.forms.length;
      this.holdDisguise = hold;
      this.play(motion.matches ? "costume" : "into");
      return this.formIndex + 1;
    }

    follow(event) {
      if (!this.enabled || this.pausedAt != null || !this.visible || !this.data || this.inConversation || document.hidden || motion.matches || event.pointerType === "touch") return;
      const r = this.canvas.getBoundingClientRect();
      const dx = ((event.clientX - r.left) / r.width - 0.5) * (this.facingRight ? -1 : 1);
      const dy = (event.clientY - r.top) / r.height - 0.4;
      const now = performance.now();
      const near = this.character === "robot" ? 3 : 1;
      if (Math.abs(dx) < near && Math.abs(dy) < near) this.lastActive = now;
      if (!this.attentive || this.wornForm) return;
      const x = dx < -0.25 ? 0 : dx > 0.25 ? 2 : 1;
      const y = dy < -0.3 ? 0 : dy > 0.45 ? 2 : 1;
      const direction = 3 * y + x;
      this.gazeUntil = now + 3000;
      if (this.mode === "gaze" && direction === this.eyes) return;
      this.eyes = direction;
      this.play("gaze");
    }

    paint(context, sheet, frame) {
      const { size, columns } = this.data;
      context.clearRect(0, 0, size, size);
      context.drawImage(this.sheet[sheet], (frame % columns) * size, Math.floor(frame / columns) * size,
        size, size, 0, 0, size, size);
    }

    draw(sheet, frame) {
      if (this.lastSheet === sheet && this.lastFrame === frame) return;
      this.paint(this.ctx, sheet, frame);
      this.canvas.style.backgroundImage = "none";
      this.lastSheet = sheet;
      this.lastFrame = frame;
    }

    render() {
      clearTimeout(this.timer);
      cancelAnimationFrame(this.walkFrame);
      if (!this.enabled || this.pausedAt != null || !this.visible || document.hidden || !this.data) {
        this.walkAt = null;
        return;
      }
      const now = performance.now();
      const elapsed = now - this.since;
      const form = this.data.forms[this.formIndex];
      const name = this.changing ? this.mode + "-" + form : this.character + "-" + this.mode;
      const outfit = this.wornForm && !this.changing ? this.data.clips["costume-" + this.wornForm] : null;
      const clip = outfit && this.mode === "idle" ? outfit : this.data.clips[name];
      const duration = clip?.ms.reduce((sum, ms) => sum + ms, 0);

      // Move between sprite poses on the display clock. Distance also determines which paw is planted.
      if (this.mode === "walk" && this.advanceWalk) {
        const elapsedMs = this.walkAt == null ? 0 : Math.min(now - this.walkAt, 64);
        this.walkAt = now;
        const phase = this.advanceWalk(elapsedMs, motion.matches || !!this.finishMotion);
        if (phase == null) return this.play("idle");
        const pose = outfit ? this.data.clips["walk-" + this.wornForm] || outfit : clip;
        this.draw(pose.sheet, pose.frames[Math.floor(phase * pose.frames.length)]);
        this.walkFrame = requestAnimationFrame(this.render);
        return;
      }

      // Scripted one-shots hand control back on their last frame, including a motion preference change.
      if (this.onEnd) {
        const finished = motion.matches || this.finishMotion || elapsed >= duration;
        this.onProgress?.(finished ? 1 : elapsed / duration);
        if (finished) {
          const done = this.onEnd;
          this.onEnd = this.onProgress = null;
          done();
          return;
        }
      }

      const bedtime = this.wornForm ? 120000 : this.character === "tanuki" ? 20000 : 30000;
      if ((!motion.matches || this.onBedtime) && !this.inConversation && this.attentive && now - this.lastActive >= bedtime && now > this.talkUntil + 4000) {
        if (!this.onBedtime) return this.play("doze");
        if (this.onBedtime()) return;
      }
      if (motion.matches && clip?.still === undefined) {
        const pose = outfit || this.data.clips[this.changing ? "costume-" + form : this.character + (this.asleep ? "-sleep" : "-idle")];
        this.draw(pose.sheet, pose.frames[0]);
        if (this.changing && !this.holdDisguise) {
          if (elapsed >= 2800) return this.play("idle");
          this.timer = setTimeout(this.render, 2800 - elapsed);
        } else if (this.onBedtime && this.attentive) this.timer = setTimeout(this.render, Math.max(1000, bedtime - (now - this.lastActive)));
        return;
      }
      if (this.mode === "gaze") {
        if (now >= this.gazeUntil) return this.play("idle");
        const gaze = this.data.gaze[this.character];
        const leading = gaze.lead && this.head !== this.eyes && elapsed < gaze.leadMs;
        if (!leading) this.head = this.eyes;
        this.draw(this.character, leading ? gaze.lead[this.head * 9 + this.eyes] : gaze.frames[this.eyes]);
        this.timer = setTimeout(this.render, leading ? gaze.leadMs - elapsed : this.gazeUntil - now);
        return;
      }
      if (this.mode === "idle" && !outfit) {
        if (now < this.talkUntil) return this.play("talk");
        if (!this.inConversation && now >= this.nextLook) {
          this.nextLook = now + 8000 + Math.random() * 4000;
          return this.play("look");
        }
        if (now >= this.nextBlink) {
          this.nextBlink = now + 2800 + Math.random() * 3000;
          return this.play("blink");
        }
      }
      if (this.mode === "talk" && now >= this.talkUntil) return this.play("idle");
      if (this.mode === "costume" && !this.holdDisguise && elapsed >= 2800) return this.play("outof");

      const loop = ["idle", "sleep", "talk", "costume"].includes(this.mode);
      if (!loop && elapsed >= duration) {
        if (this.mode === "into") return this.play(this.wornForm ? "idle" : "costume");
        if (this.mode === "doze") return this.play("sleep");
        return this.play("idle");
      }
      if (motion.matches) {
        // Hold the designated pose for this one-shot action, then return to idle on its normal deadline.
        this.draw(outfit?.sheet || clip.sheet, outfit ? outfit.frames[0] : clip.frames[clip.still]);
        this.timer = setTimeout(this.render, Math.ceil(duration - elapsed));
        return;
      }
      let offset = elapsed % duration;
      let index = 0;
      while (index < clip.ms.length - 1 && offset >= clip.ms[index]) {
        offset -= clip.ms[index];
        index++;
      }
      this.head = clip.heads ? clip.heads[index] : 4;
      const pose = outfit || clip;
      this.draw(pose.sheet, pose.frames[Math.floor(index * pose.frames.length / clip.frames.length)]);
      let delay = clip.ms[index] - offset;
      if (this.onProgress) delay = Math.min(delay, 90);
      if (this.mode === "costume" && !this.holdDisguise) delay = Math.min(delay, 2800 - elapsed);
      if (this.mode === "talk") delay = Math.min(delay, this.talkUntil - now);
      this.timer = setTimeout(this.render, Math.ceil(delay));
    }
  }

  window.RaskellMascot = Mascot;
  for (const root of document.querySelectorAll(".tanuki-egg")) {
    const actor = new Mascot(root.querySelector("canvas"), "tanuki");
    const button = root.querySelector("button");
    button.addEventListener("pointerenter", event => {
      if (event.pointerType !== "touch" && !actor.wake()) actor.wave();
    });
    button.addEventListener("click", async () => {
      if (!actor.data) await actor.load();
      const n = actor.disguise();
      if (!n) return;
      let caption = root.dataset.count.replace("{n}", n);
      if (n === 8) caption = root.dataset.last;
      if (n === 9) caption = root.dataset.secret;
      root.querySelector(".tanuki-egg__say").textContent = caption;
    });
    actor.start();
  }
})();
