
(() => {
  const box = document.getElementById("luna-welcome");
  const button = document.getElementById("luna-speak");
  const status = document.getElementById("luna-status");
  const audio = document.getElementById("luna-audio");
  if (!box || !button || !status || !audio) return;

  function stopLuna() {
    audio.pause();
    audio.currentTime = 0;
    box.classList.remove("is-speaking");
    button.textContent = "▶ Sapa";
    status.textContent = "Asisten pribadi Deva";
  }

  button.addEventListener("click", () => {
    if (!audio.paused) {
      stopLuna();
      return;
    }

    audio.currentTime = 0;
    box.classList.add("is-speaking");
    button.textContent = "■ Stop";
    status.textContent = "Luna sedang menyapa…";

    audio.play().catch(() => {
      stopLuna();
      status.textContent = "Ketuk Sapa untuk mendengarkan.";
    });
  });

  audio.addEventListener("ended", stopLuna);
  audio.addEventListener("error", () => {
    stopLuna();
    status.textContent = "File luna-voice.mp3 tidak ditemukan.";
  });

  // Hentikan audio saat halaman ditinggalkan atau disembunyikan.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopLuna();
  });
  window.addEventListener("pagehide", stopLuna);
})();


/* ===== SCRIPT BLOCK ===== */


    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open);
      menuBtn.textContent = open ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
      });
    });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
  

/* ===== SCRIPT BLOCK ===== */


(() => {
  const loader = document.getElementById("cosmic-loader");
  if (!loader) return;

  let hidden = false;

  function hideLoader() {
    if (hidden) return;
    hidden = true;
    loader.classList.add("done");
    setTimeout(() => loader.remove(), 1000);
  }

  // Pastikan loader tidak pernah macet selamanya.
  const fallback = setTimeout(hideLoader, 5000);

  function onReady() {
    clearTimeout(fallback);
    setTimeout(hideLoader, 1200);
  }

  if (document.readyState === "complete") {
    onReady();
  } else {
    window.addEventListener("load", onReady, { once: true });
  }
})();


/* ===== SCRIPT BLOCK ===== */


(() => {
  const canvas = document.getElementById("hacker-rain");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const chars = "01アイウエオ<>/{}[]$#";
  let drops = [];
  let w, h, columns;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    columns = Math.floor(w / 18);
    drops = Array.from({length: columns}, () => Math.random() * -50);
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.font = "12px monospace";
    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillStyle = Math.random() > .96 ? "#ff9aaa" : "#a80d2d";
      ctx.fillText(char, i * 18, drops[i] * 18);
      if (drops[i] * 18 > h && Math.random() > .975) drops[i] = 0;
      if (!reduced) drops[i] += .25;
    }
    if (!reduced) requestAnimationFrame(draw);
  }

  resize();
  draw();
  addEventListener("resize", resize);

  const target = document.getElementById("terminal-typing");
  if (target) {
    const messages = [
      "npm run create",
      "git commit -m 'keep learning'",
      "echo 'Hello, universe!'",
      "sudo make dreams real"
    ];
    let message = 0, index = 0, deleting = false;

    function type() {
      const current = messages[message];
      target.textContent = current.slice(0, index);
      if (!deleting && index < current.length) {
        index++;
        setTimeout(type, 75);
      } else if (!deleting) {
        deleting = true;
        setTimeout(type, 1300);
      } else if (index > 0) {
        index--;
        setTimeout(type, 35);
      } else {
        deleting = false;
        message = (message + 1) % messages.length;
        setTimeout(type, 350);
      }
    }
    type();
  }
})();


/* ===== SCRIPT BLOCK ===== */


(() => {
  const root = document.getElementById('galaxy-ornaments');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';

  // Bintang acak, dibuat sekali agar tetap ringan.
  const count = window.innerWidth < 600 ? 65 : 125;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const star = document.createElement('i');
    star.className = 'galaxy-star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--twinkle', (2 + Math.random() * 5) + 's');
    star.style.animationDelay = (-Math.random() * 6) + 's';
    if (Math.random() > .82) {
      star.style.width = '3px';
      star.style.height = '3px';
    }
    frag.appendChild(star);
  }
  root.appendChild(frag);
})();


/* ===== SCRIPT BLOCK ===== */


(() => {
  const modal = document.getElementById("tech-modal");
  const title = document.getElementById("tech-modal-title");
  const desc = document.getElementById("tech-modal-description");
  const logo = document.getElementById("tech-modal-logo");

  if (!modal || !title || !desc || !logo) return;

  const descriptions = {
    "HTML": "HTML adalah bahasa markup untuk menyusun struktur dan konten halaman web.",
    "CSS": "CSS digunakan untuk mengatur tampilan, warna, tata letak, dan animasi website.",
    "JavaScript": "JavaScript membuat website interaktif dan memungkinkan halaman merespons tindakan pengguna.",
    "Tailwind CSS": "Tailwind CSS adalah framework CSS berbasis utility untuk membangun antarmuka dengan cepat.",
    "React": "React adalah library JavaScript untuk membangun antarmuka pengguna berbasis komponen.",
    "Vite": "Vite adalah alat pengembangan frontend yang menyediakan server cepat dan proses build modern.",
    "Node.js": "Node.js memungkinkan JavaScript dijalankan di luar browser, termasuk untuk backend.",
    "Bootstrap": "Bootstrap menyediakan komponen dan sistem grid untuk membangun website responsif.",
    "Firebase": "Firebase menyediakan layanan backend seperti database, autentikasi, dan hosting.",
    "Material UI": "Material UI menyediakan komponen React dengan desain Material Design.",
    "Vercel": "Vercel adalah platform untuk deployment dan hosting aplikasi web.",
    "Git": "Git adalah sistem kontrol versi untuk melacak perubahan kode.",
    "GitHub": "GitHub adalah platform untuk menyimpan repositori Git dan berkolaborasi dalam pengembangan.",
    "Python": "Python adalah bahasa pemrograman serbaguna yang dikenal dengan sintaks yang mudah dibaca.",
    "Termux": "Termux adalah aplikasi terminal Android yang menyediakan lingkungan Linux dan berbagai alat pemrograman."
  };

  function openModal(card) {
    const name = card.dataset.tech || card.querySelector("span")?.textContent.trim() || "Teknologi";
    const img = card.querySelector("img");

    title.textContent = name;
    desc.textContent = descriptions[name] || "Teknologi yang digunakan dalam pengembangan website.";
    logo.replaceChildren();

    if (img) {
      const clone = img.cloneNode();
      clone.removeAttribute("alt");
      logo.appendChild(clone);
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", event => {
    const card = event.target.closest("#skills .tech-logo-card");
    if (card) {
      openModal(card);
      return;
    }

    if (event.target.closest("#tech-modal [data-tech-close]")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
})();


/* ===== SCRIPT BLOCK ===== */


(() => {
  const frame = document.getElementById("deva-swipe-frame");
  if (!frame) return;
  const robot = frame.querySelector(".deva-photo-robot");

  function revealAt(clientX, clientY) {
    const rect = frame.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    frame.style.setProperty("--cursor-x", `${x}px`);
    frame.style.setProperty("--cursor-y", `${y}px`);
    frame.classList.add("cursor-active");
  }

  frame.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    revealAt(event.clientX, event.clientY);
  });

  frame.addEventListener("pointerleave", () => {
    frame.classList.remove("cursor-active");
  });

  frame.addEventListener("touchstart", event => {
    const touch = event.touches[0];
    if (touch) revealAt(touch.clientX, touch.clientY);
  }, {passive: true});

  frame.addEventListener("touchmove", event => {
    const touch = event.touches[0];
    if (touch) revealAt(touch.clientX, touch.clientY);
  }, {passive: true});

  frame.addEventListener("touchend", () => {
    frame.classList.remove("cursor-active");
  }, {passive: true});
})();


/* ===== SCRIPT BLOCK ===== */


(() => {
  const section = document.getElementById("portfolio");
  if (!section) return;

  const cards = section.querySelectorAll(".portfolio-card");
  cards.forEach((card, index) => {
    card.style.setProperty("--card-index", index);
  });

  if (!("IntersectionObserver" in window)) {
    section.classList.add("portfolio-visible");
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        section.classList.add("portfolio-visible");
        observer.unobserve(section);
      }
    });
  }, { threshold: 0.18 });

  observer.observe(section);
})();


/* ===== SCRIPT BLOCK ===== */


(() => {
  const avatar = document.querySelector("#luna-welcome .luna-avatar");
  if (!avatar || avatar.querySelector(".luna-face")) return;

  avatar.textContent = "";
  avatar.innerHTML = `
    <div class="luna-face">
      <div class="luna-eyes">
        <span class="luna-eye"></span>
        <span class="luna-eye"></span>
      </div>
      <span class="luna-mouth"></span>
    </div>`;

  const face = avatar.querySelector(".luna-face");
  const eyes = avatar.querySelectorAll(".luna-eye");
  const maxMove = 3;

  function lookAt(x, y) {
    const rect = avatar.getBoundingClientRect();
    const dx = (x - (rect.left + rect.width / 2)) / (window.innerWidth / 2);
    const dy = (y - (rect.top + rect.height / 2)) / (window.innerHeight / 2);
    const mx = Math.max(-maxMove, Math.min(maxMove, dx * maxMove));
    const my = Math.max(-maxMove, Math.min(maxMove, dy * maxMove));

    face.style.setProperty("--face-x", mx + "px");
    face.style.setProperty("--face-y", my + "px");
    eyes.forEach(eye => {
      eye.style.transform = `translate(${mx * .45}px, ${my * .45}px)`;
    });
  }

  document.addEventListener("pointermove", event => {
    lookAt(event.clientX, event.clientY);
  }, { passive: true });

  document.addEventListener("touchmove", event => {
    const touch = event.touches[0];
    if (touch) lookAt(touch.clientX, touch.clientY);
  }, { passive: true });

  function blink() {
    face.classList.add("is-blinking");
    setTimeout(() => face.classList.remove("is-blinking"), 140);
    setTimeout(blink, 2200 + Math.random() * 3800);
  }
  setTimeout(blink, 1500);
})();


/* ===== SCRIPT BLOCK ===== */


(() => {
  const box = document.getElementById("luna-welcome");
  const audio = document.getElementById("luna-audio");
  if (!box || !audio) return;

  const sync = () => {
    box.classList.toggle(
      "is-speaking",
      !audio.paused && !audio.ended
    );
  };

  ["play", "playing", "pause", "ended", "emptied"].forEach(event => {
    audio.addEventListener(event, sync);
  });

  sync();
})();


/* ===== SCRIPT BLOCK ===== */


(() => {
  document.querySelectorAll('[data-project-link]').forEach(card => {
    const go = () => location.href = card.dataset.projectLink;
    card.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      go();
    });
    card.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a')) {
        e.preventDefault(); go();
      }
    });
  });
})();


/* ===== DEVA INTERACTION ENHANCEMENTS ===== */
(() => {
  "use strict";

  // Progress bar dan floating scroll-to-top
  const progress = document.createElement("div");
  progress.id = "deva-scroll-progress";
  progress.setAttribute("role", "progressbar");
  progress.setAttribute("aria-label", "Posisi halaman");
  progress.setAttribute("aria-valuemin", "0");
  progress.setAttribute("aria-valuemax", "100");
  progress.setAttribute("aria-valuenow", "0");
  document.body.prepend(progress);


  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  let scrollQueued = false;

  function updateScrollUI() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const percent = scrollable > 0
      ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100))
      : 0;

    progress.style.width = percent + "%";
    progress.setAttribute("aria-valuenow", String(Math.round(percent)));
    scrollQueued = false;
  }

  function requestScrollUpdate() {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });
  updateScrollUI();

  // Shimmer hanya tampil selama gambar benar-benar sedang dimuat
  document.querySelectorAll("img").forEach((img) => {
    const finishLoading = () => {
      img.classList.remove("deva-image-loading");
    };

    if (img.complete) {
      finishLoading();
      return;
    }

    img.classList.add("deva-image-loading");
    img.addEventListener("load", finishLoading, { once: true });
    img.addEventListener("error", finishLoading, { once: true });
  });
})();
/* ===== END DEVA INTERACTION ENHANCEMENTS ===== */




/* =====================================
   DEVA LUNA NAVIGATION - CLICK SMOOTH
===================================== */
(() => {
  function startLunaNavigation() {
    const nav = document.getElementById("navLinks");
    const menuBtn = document.getElementById("menuBtn");
    if (!nav || !menuBtn) return;

    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const sections = links.map(link =>
      document.querySelector(link.getAttribute("href"))
    ).filter(Boolean);

    if (!links.length || !sections.length) return;

    document.getElementById("luna-nav-character")?.remove();

    const luna = document.createElement("div");
    luna.id = "luna-nav-character";
    luna.setAttribute("aria-hidden", "true");
    luna.innerHTML = `
      <div class="luna-nav-motion">
        <div class="luna-nav-face">
          <div class="luna-nav-eyes"><span></span><span></span></div>
          <div class="luna-nav-mouth"></div>
        </div>
        <div class="luna-nav-arms"><span></span><span></span></div>
      </div>
    `;

    document.body.appendChild(luna);

    const motion = luna.querySelector(".luna-nav-motion");
    let activeLink = null;
    let scrollFrame = 0;
    let navigating = false;
    let navigationTimer;

    function moveLuna() {
      const rect = (activeLink || menuBtn).getBoundingClientRect();

      if (rect.width <= 0) return;

      const x = rect.left + rect.width / 2 - 29;
      const y = Math.max(2, rect.top - 27);

      luna.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      luna.style.visibility = "visible";
    }

    function playArrival() {
      motion.classList.remove("luna-nav-pop");
      void motion.offsetWidth;
      motion.classList.add("luna-nav-pop");
    }

    function setActive(id) {
      const nextLink = links.find(
        link => link.getAttribute("href") === "#" + id
      );

      if (!nextLink || activeLink === nextLink) {
        moveLuna();
        return;
      }

      activeLink = nextLink;

      links.forEach(link => {
        const selected = link === activeLink;
        link.classList.toggle("is-active", selected);

        if (selected) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });

      moveLuna();
      playArrival();
    }

    function syncActiveSection() {
      if (navigating) return;

      const line = window.innerHeight * 0.38;
      let current = sections[0];

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) {
          current = section;
        } else {
          break;
        }
      }

      setActive(current.id);
    }

    function finishNavigation() {
      if (!navigating) return;

      navigating = false;
      clearTimeout(navigationTimer);
      syncActiveSection();
      moveLuna();
    }

    links.forEach(link => {
      link.addEventListener("click", event => {
        event.preventDefault();

        const id = link.getAttribute("href").slice(1);
        const target = document.getElementById(id);
        if (!target) return;

        navigating = true;
        clearTimeout(navigationTimer);

        setActive(id);

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        // Fallback jika browser tidak mengirim scrollend.
        navigationTimer = setTimeout(finishNavigation, 1600);
      });
    });

    window.addEventListener("scroll", () => {
      if (navigating || scrollFrame) return;

      scrollFrame = requestAnimationFrame(() => {
        syncActiveSection();
        scrollFrame = 0;
      });
    }, { passive: true });

    window.addEventListener("scrollend", finishNavigation);

    window.addEventListener("resize", () => {
      syncActiveSection();
      moveLuna();
    });

    const menuObserver = new MutationObserver(moveLuna);
    menuObserver.observe(nav, {
      attributes: true,
      attributeFilter: ["class"]
    });

    syncActiveSection();
    moveLuna();

    console.info("Luna click smooth navigation aktif.");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startLunaNavigation, {
      once: true
    });
  } else {
    startLunaNavigation();
  }
})();


