(() => {
  const C = BIRTHDAY_CONFIG, $ = id => document.getElementById(id);
  const chase = $("chase"), envelope = $("envelope"), TOTAL = C.clicks.length;
  const arena = $("arena"), home = $("home");
  const spots = [0, .25, .5, .75, 1].flatMap(x => [0, .5, 1].map(y => [x,y]));
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let count = 0, locked = false, spot = [.5,.2], timer, line = 0;

  /* music */
  const audio = new Audio(), music = $("music");
  let muted = false, unavailable = false;
  audio.loop = C.audio.loop; audio.volume = C.audio.volume;
  function syncMusic() {
    const playing = !audio.paused && !unavailable;
    music.classList.toggle("off", !playing);
    music.setAttribute("aria-label", unavailable ? "No song added yet" : playing ? "Mute music" : "Play music");
    music.title = unavailable ? "No song added yet" : playing ? "Mute music" : "Play music";
    music.setAttribute("aria-pressed", String(playing));
    music.disabled = unavailable;
  }
  function play() {
    if (!muted && !unavailable && audio.paused) audio.play().catch(syncMusic);
  }
  audio.addEventListener("playing", syncMusic);
  audio.addEventListener("pause", syncMusic);
  audio.addEventListener("error", () => { unavailable = true; syncMusic(); });
  audio.src = C.audio.src;
  const unlock = e => { if (!music.contains(e.target)) play(); };
  ["pointerup", "click", "keydown"].forEach(t => document.addEventListener(t, unlock));
  music.addEventListener("click", () => {
    if (!audio.paused) { muted = true; audio.pause(); }
    else { muted = false; play(); }
    syncMusic();
  });
  syncMusic();
  play();

  /* text from config */
  $("heading").textContent = C.heading;
  $("subtitle").textContent = C.subtitle;
  $("who").textContent = C.recipientName;
  $("greeting").textContent = C.letter.greeting;
  C.letter.paragraphs.forEach(t => { const p = document.createElement("p"); p.textContent = t; $("body").append(p); });
  $("signature").textContent = C.letter.signature;
  $("caption").textContent = C.photo.caption;
  $("ending").textContent = C.ending;
  const photo = $("photo");
  photo.onerror = () => { photo.onerror = null; photo.src = "assets/images/photo-placeholder.svg"; };
  photo.src = C.photo.src;

  function show(id) {
    document.querySelectorAll(".screen").forEach(s => s.hidden = s.id !== id);
    window.scrollTo(0, 0);
  }
  function place() {
    if (home.hidden || chase.hidden) return;
    const {pad, w, h} = bounds();
    const x = pad + spot[0] * w;
    const y = pad + spot[1] * h;
    chase.style.transform = `translate(${x}px,${y}px)`;
  }
  function bounds() {
    const pad = 8;
    return {pad, w: Math.max(0, arena.clientWidth - chase.offsetWidth - pad * 2),
      h: Math.max(0, arena.clientHeight - chase.offsetHeight - pad * 2)};
  }
  function chooseSpot() {
    const {w,h} = bounds();
    const ranked = spots.map(s => ({s, distance: Math.hypot((s[0]-spot[0])*w,(s[1]-spot[1])*h)}))
      .sort((a,b) => b.distance-a.distance);
    // Choose one of the farther positions, with variation on both axes.
    const far = ranked.filter(p => p.distance >= ranked[0].distance * .55);
    spot = far[Math.floor(Math.random() * far.length)].s;
  }
  function progress() {
    $("progress").classList.toggle("on", count > 0);
    $("hearts").textContent = "♥".repeat(count) + "♡".repeat(TOTAL - count);
    $("count").textContent = `Level ${C.age}: ${count} / ${TOTAL}`;
  }
  function burst(n) {
    for (let i = 0; i < n; i++) {
      const b = document.createElement("span");
      b.className = "bit"; b.textContent = ["♥", "✦", "■"][i % 3]; b.setAttribute("aria-hidden", "true");
      b.style.left = Math.random() * 95 + "%"; b.style.animationDelay = Math.random() + "s";
      document.body.append(b); setTimeout(() => b.remove(), 4200);
    }
  }
  function reset() {
    clearTimeout(timer);
    count = 0; locked = false; spot = [.5,.2];
    home.classList.remove("playing");
    chase.textContent = C.firstButton; chase.hidden = false;
    $("bubble").textContent = ""; envelope.classList.remove("open"); envelope.disabled = false;
    show("home"); progress(); place();
  }

  chase.addEventListener("keydown", e => { if (e.repeat) e.preventDefault(); });
  chase.addEventListener("click", () => {
    if (locked || count >= TOTAL) return;
    locked = true;
    const [message, label] = C.clicks[count++];
    home.classList.add("playing");
    $("bubble").textContent = message;
    progress();
    if (count === TOTAL) {
      chase.hidden = true; burst(24);
      timer = setTimeout(startReveal, C.timing.finalMessage);
      return;
    }
    chase.textContent = label;
    chooseSpot();
    place();
    timer = setTimeout(() => locked = false, C.timing.clickLock);
  });

  /* reveal */
  function startReveal() { line = 0; show("reveal"); sayLine(); burst(14); $("next").focus({preventScroll:true}); }
  function sayLine() {
    clearTimeout(timer);
    const el = $("line");
    el.classList.remove("in"); void el.offsetWidth; el.classList.add("in");
    el.textContent = C.reveal[line];
    const last = line === C.reveal.length - 1;
    $("next").textContent = last ? "Open my mail" : "Next";
    if (!last) timer = setTimeout(() => { line++; sayLine(); }, C.timing.revealLine);
  }
  $("next").addEventListener("click", () => {
    if (++line < C.reveal.length) sayLine(); else { clearTimeout(timer); show("mail"); envelope.focus({preventScroll:true}); }
  });

  /* envelope and letter */
  function openLetter() { show("letter"); document.querySelector("article").focus({ preventScroll: true }); }
  envelope.addEventListener("click", () => {
    envelope.disabled = true; envelope.classList.add("open");
    timer = setTimeout(openLetter, reducedMotion.matches ? 0 : C.timing.envelopeOpen);
  });
  $("replay").addEventListener("click", () => { reset(); chase.focus(); });
  if ("ResizeObserver" in window) new ResizeObserver(place).observe(arena);
  window.addEventListener("resize", place);
  if (document.fonts) document.fonts.ready.then(place);

  reset();
  /* testing: ?preview=reveal | envelope | letter */
  const d = C.developer;
  const preview = new URLSearchParams(location.search).get("preview") || (d.enabled && d.startingState);
  if (d.enabled && d.startingClicks) {
    count = Math.min(d.startingClicks, TOTAL - 1);
    home.classList.add("playing");
    chase.textContent = C.clicks[count - 1][1]; progress(); place();
  }
  if (preview === "reveal") startReveal();
  if (preview === "envelope") show("mail");
  if (preview === "letter") openLetter();
})();
