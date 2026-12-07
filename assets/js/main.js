{
  /* ── Dark mode: camera button with a flash ── */
  const KEY = "re-theme";
  const rootEl = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const setTheme = (t) => {
    rootEl.dataset.theme = t;
    if (meta) meta.content = t === "dark" ? "#0b0b0a" : "#ffffff";
  };
  let saved = "dark"; // default is black
  try {
    saved = localStorage.getItem(KEY) || "dark";
  } catch (e) {}
  setTheme(saved);

  const cam = document.createElement("button");
  cam.className = "cam";
  const label = () =>
    cam.setAttribute(
      "aria-label",
      rootEl.dataset.theme === "dark"
        ? "Switch to light mode"
        : "Switch to dark mode",
    );
  label();
  cam.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h3l1.6-2.2h5.8L16.5 7h3A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z"/>
      <circle cx="12" cy="13" r="3.6"/>
      <circle class="bulb" cx="17.8" cy="10" r="1.1" stroke="none"/>
    </svg>`;
  const flash = document.createElement("div");
  flash.className = "flash";
  document.body.append(cam, flash);

  const noMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  cam.addEventListener("click", () => {
    const next = rootEl.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(KEY, next);
    } catch (e) {}
    if (noMotion) {
      setTheme(next);
      label();
      return;
    }
    cam.classList.remove("snap");
    flash.classList.remove("go");
    void flash.offsetWidth; // restart the animations
    cam.classList.add("snap");
    flash.classList.add("go");
    setTimeout(() => {
      setTheme(next);
      label();
    }, 90); // switch while the screen is white
  });
}

{
  const S = window.SITE;
  const root = document.body.dataset.root || "";
  const img = (f) => `${root}assets/img/${f}`;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const label = (m) =>
    m.client === m.title || m.client === S.name
      ? esc(m.title)
      : `${esc(m.client)} <i>“${esc(m.title)}”</i>`;

  // Vimeo thumbnails, fetched once each
  const cache = {};
  const thumb = (id) =>
    (cache[id] ||= fetch(
      `https://vimeo.com/api/oembed.json?url=https://vimeo.com/${id}&width=1280`,
    )
      .then((r) => r.json())
      .then((j) => j.thumbnail_url)
      .catch(() => ""));

  // Press kit email link
  const pk = S.pressKit;
  const pkMailto = `mailto:${S.email}?subject=${encodeURIComponent(pk.emailSubject)}&body=${encodeURIComponent(pk.emailBody)}`;
  const pressKitHTML = () => `
    <div class="pk">
      <div class="box"><img src="${esc(img(pk.cover))}" alt="Press kit cover"></div>
      <div>
        <p class="mono accent">E.P.K</p>
        <h2>${esc(pk.title)}</h2>
        <p>${esc(pk.note)} Send a quick note and Ricardo will share it with you.</p>
        <div class="row">
          <a class="btn" href="${esc(pkMailto)}">Email for press kit →</a>
          <button class="btn ghost" data-copy="${esc(S.email)}">Copy email</button>
        </div>
        <p class="mono muted small">${esc(S.email)}</p>
      </div>
    </div>`;

  /* ── shared bits ── */
  $$("[data-signoff]").forEach((el) => (el.textContent = S.signoff));
  $$("[data-mail]").forEach((a) => {
    a.href = `mailto:${S.email}`;
    a.textContent = S.email;
  });
  $$("[data-ig]").forEach((a) => {
    a.href = S.instagram.url;
    a.textContent = S.instagram.handle;
  });
  $$("[data-li]").forEach((a) => (a.href = S.linkedin));

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    navigator.clipboard
      ?.writeText(b.dataset.copy)
      .then(() => {
        const t = b.textContent;
        b.textContent = "Copied";
        setTimeout(() => (b.textContent = t), 1400);
      })
      .catch(() => {});
  });

  /* ── popup ── */
  const ov = $("#overlay"),
    body = $("#ovBody"),
    title = $("#ovTitle");
  const prev = $("#ovPrev"),
    next = $("#ovNext");
  let list = [],
    idx = 0,
    kind = "",
    lastFocus;
  const render = () => {
    if (kind === "video") {
      const m = list[idx];
      title.innerHTML = label(m);
      body.innerHTML = `<div class="player"><iframe src="https://player.vimeo.com/video/${esc(m.vimeo)}?autoplay=1&title=0&byline=0&portrait=0&color=ff6a00" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(m.title)}"></iframe></div>`;
    } else if (kind === "still") {
      title.textContent = `Still ${idx + 1} / ${list.length}`;
      body.innerHTML = `<img src="${esc(list[idx])}?format=2500w" alt="">`;
    } else if (kind === "clients") {
      title.textContent = "Selected Clients";
      body.innerHTML = `<ul class="client-list">${S.clients.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`;
    } else {
      title.textContent = "Press Kit";
      body.innerHTML = pressKitHTML();
    }
    const single = kind === "presskit" || kind === "clients";
    if (prev) prev.hidden = next.hidden = !(!single && list.length > 1);
  };
  const open = (k, l = [], i = 0) => {
    kind = k;
    list = l;
    idx = i;
    lastFocus = document.activeElement;
    ov.hidden = false;
    document.body.style.overflow = "hidden";
    render();
    $("#ovClose").focus();
  };
  const close = () => {
    ov.hidden = true;
    body.innerHTML = "";
    document.body.style.overflow = "";
    lastFocus?.focus();
  };
  const step = (d) => {
    idx = (idx + d + list.length) % list.length;
    render();
  };
  $("#ovClose").addEventListener("click", close);
  prev?.addEventListener("click", () => step(-1));
  next?.addEventListener("click", () => step(1));
  document.addEventListener("keydown", (e) => {
    if (ov.hidden) return;
    if (e.key === "Escape") close();
    if (kind !== "presskit" && kind !== "clients" && list.length > 1) {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
  });

  /* ══ HOME ══ */
  if (document.body.classList.contains("home")) {
    for (const [key, reel] of Object.entries(S.reels)) {
      $(`[data-title="${key}"]`).textContent = reel.title;
      const bg = $(`[data-bg="${key}"]`);
      thumb(reel.vimeo).then((src) => {
        if (src) bg.style.backgroundImage = `url("${src}")`;
      });
      // silent looping preview inside the frame
      bg.innerHTML = `<iframe src="https://player.vimeo.com/video/${esc(reel.vimeo)}?background=1&muted=1&loop=1&autopause=0" allow="autoplay" tabindex="-1" title=""></iframe>`;
      $(`[data-reel="${key}"]`).addEventListener("click", () =>
        open("video", [reel], 0),
      );
    }
    $$("[data-img]").forEach((el) => {
      el.src = img(S[el.dataset.img].cover || S[el.dataset.img]);
    });
    // Labels go on [data-extra]; links go on the box ([data-extra-link], or the label itself if it's a link)
    const linkUp = (a, x) => {
      if (x.href) {
        a.href = x.href;
        if (/^https?:/.test(x.href)) {
          a.target = "_blank";
          a.rel = "noopener";
        }
      }
    };
    $$("[data-extra]").forEach((el) => {
      const x = S.extras[el.dataset.extra];
      el.textContent = x.label;
      if (el.tagName === "A") linkUp(el, x);
    });
    $$("[data-extra-link]").forEach((a) =>
      linkUp(a, S.extras[a.dataset.extraLink]),
    );
    $('[data-open="presskit"]').addEventListener("click", () =>
      open("presskit"),
    );

    // Tagline under the photo
    $$("[data-tagline]").forEach((el) => (el.textContent = S.about.tagline));

    // Selected Clients box: the list is written twice so it can roll in a loop on phones
    const names = S.clients.map(esc).join(" · ");
    $("[data-clients]").innerHTML =
      `<span class="clients-list">${names}</span><span class="clients-list dup" aria-hidden="true">${names}</span>`;
    $('[data-open="clients"]').addEventListener("click", () => open("clients"));

    /* ── Orbit: boxes circle the photo slowly (all screen sizes) ── */
    const board = $(".board");
    const orbiters = ["t-cd", "t-epk", "t-clients", "t-dir", "t-grass"].map(
      (c) => $(".board ." + c),
    );
    const meTile = $(".board .t-me .photo"),
      meCap = $(".board .t-me .cap"),
      nameEl = $(".board .name");
    const SECONDS_PER_LAP = 120; // bigger = slower
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let angle = 0,
      paused = false,
      last = performance.now();
    orbiters.forEach((t) => {
      // pause while a mouse hovers a box, or a keyboard user tabs onto one
      t.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") paused = true;
      });
      t.addEventListener("pointerleave", () => (paused = false));
      t.addEventListener("focusin", (e) => {
        if (e.target.matches(":focus-visible")) paused = true;
      });
      t.addEventListener("focusout", () => (paused = false));
    });
    const place = () => {
      const W = board.clientWidth,
        H = board.clientHeight;
      // Oval size: wide and flat on desktop, narrow and tall on phones
      const phone = W <= 600,
        tablet = W <= 899;
      const cx = W / 2;
      const cy = H * (phone ? 0.5 : tablet ? 0.49 : 0.45);
      const rx = W * (phone ? 0.33 : tablet ? 0.32 : 0.34);
      const ry = H * (phone ? 0.32 : tablet ? 0.3 : 0.315);
      // The area the boxes must stay out of: the photo plus the line under it, with a gap
      const b = board.getBoundingClientRect();
      const r1 = meTile.getBoundingClientRect(),
        r2 = meCap.getBoundingClientRect();
      const gap = phone ? 10 : 16;
      const keep = {
        l: Math.min(r1.left, r2.left) - b.left - gap,
        r: Math.max(r1.right, r2.right) - b.left + gap,
        t: Math.min(r1.top, r2.top) - b.top - gap,
        bt: Math.max(r1.bottom, r2.bottom) - b.top + gap,
      };
      const hits = (x, y, w, h) =>
        x < keep.r && x + w > keep.l && y < keep.bt && y + h > keep.t;
      const kx = (keep.l + keep.r) / 2,
        ky = (keep.t + keep.bt) / 2;
      // Your name in the top-left corner is off-limits too
      const rn = nameEl.getBoundingClientRect();
      const nameBottom = rn.bottom - b.top + gap,
        nameRight = rn.right - b.left + gap;
      const placed = [];

      orbiters.forEach((t, i) => {
        const w = t.offsetWidth,
          h = t.offsetHeight;
        const a = angle + (i / orbiters.length) * Math.PI * 2 - Math.PI / 2;
        let x = cx + rx * Math.cos(a) - w / 2;
        let y = cy + ry * Math.sin(a) - h / 2;
        // If a box would cover the photo or its caption, slide it straight outward until it's clear
        if (hits(x, y, w, h)) {
          let dx = x + w / 2 - kx,
            dy = y + h / 2 - ky;
          const len = Math.hypot(dx, dy) || 1;
          dx /= len;
          dy /= len;
          for (let n = 0; n < 300 && hits(x, y, w, h); n++) {
            x += dx * 2;
            y += dy * 2;
          }
        }
        // Keep it on screen; if that pushes it back over the photo, move it up or down instead
        x = Math.min(Math.max(x, 6), W - w - 6);
        if (hits(x, y, w, h)) y = y + h / 2 < ky ? keep.t - h : keep.bt;
        if (x < nameRight && y < nameBottom) {
          // slide right past the name if there's room, otherwise drop below it
          if (!hits(nameRight, y, w, h) && nameRight + w < W - 6) x = nameRight;
          else y = nameBottom;
        }
        // Don't land on a box that's already placed: step down (or up) past it
        for (const p of placed) {
          if (
            x < p.x + p.w + gap &&
            x + w + gap > p.x &&
            y < p.y + p.h + gap &&
            y + h + gap > p.y
          ) {
            const down = p.y + p.h + gap,
              up = p.y - h - gap;
            y =
              (Math.abs(down - y) <= Math.abs(up - y) &&
                !hits(x, down, w, h)) ||
              hits(x, up, w, h)
                ? down
                : up;
          }
        }
        placed.push({ x, y, w, h });
        t.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
    };
    const frame = (now) => {
      const dt = Math.min(now - last, 100);
      last = now;
      if (!paused && ov.hidden && !still.matches)
        angle += (dt / 1000) * ((Math.PI * 2) / SECONDS_PER_LAP);
      place();
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  /* ══ HIDDEN PAGES ══ */
  const page = document.body.dataset.page;

  if (page === "motion") {
    const grid = $("#motionGrid");
    grid.innerHTML = S.motion
      .map(
        (m, i) => `
      <figure>
        <button class="box" data-i="${i}" aria-label="Play ${esc(m.title)}"><img alt="" loading="lazy"></button>
        <figcaption class="cap"><span class="bar"></span><span class="mono accent">${label(m)} · ${m.year}</span></figcaption>
      </figure>`,
      )
      .join("");
    $$("button[data-i]", grid).forEach((b) => {
      thumb(S.motion[+b.dataset.i].vimeo).then((src) => {
        if (src) $("img", b).src = src;
      });
      b.addEventListener("click", () => open("video", S.motion, +b.dataset.i));
    });
  }

  if (page === "stills") {
    const grid = $("#stillsGrid");
    grid.innerHTML = S.stills
      .map(
        (src, i) =>
          `<button class="box" data-i="${i}" aria-label="Open still ${i + 1}"><img src="${esc(src)}?format=1000w" alt="" loading="lazy"></button>`,
      )
      .join("");
    grid.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (b) open("still", S.stills, +b.dataset.i);
    });
  }

  if (page === "press-kit") $("#pressKitPage").innerHTML = pressKitHTML();

  if (page === "about") {
    $("#aboutPage").innerHTML = `
      <div class="box photo"><img src="${esc(img(S.photoOfMe))}" alt="Ricardo Emmanuel"></div>
      <div class="about-text">
        <h1>${esc(S.about.tagline)}</h1>
        ${S.about.bio.map((p) => `<p>${esc(p)}</p>`).join("")}
        <p class="mono"><a class="accent" href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>
      </div>`;
  }
}
