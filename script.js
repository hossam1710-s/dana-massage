(() => {
  "use strict";

  const startDate = new Date(2026, 3, 1, 0, 0, 0, 0); // Local browser time.
  const byId = (id) => document.getElementById(id);

  // Live elapsed-time counter.
  const previous = new Map();
  function tick() {
    const elapsed = Math.max(0, Date.now() - startDate.getTime());
    const totalSeconds = Math.floor(elapsed / 1000);
    const values = {
      days: String(Math.floor(totalSeconds / 86400)),
      hours: String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0"),
      minutes: String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0"),
      seconds: String(totalSeconds % 60).padStart(2, "0")
    };
    Object.entries(values).forEach(([id, value]) => {
      const node = byId(id);
      if (!node) return;
      if (previous.has(id) && previous.get(id) !== value) {
        node.classList.remove("changed");
        void node.offsetWidth;
        node.classList.add("changed");
      }
      node.textContent = value;
      previous.set(id, value);
    });
  }
  tick();
  window.setInterval(tick, 1000);

  // Original ten images are kept in assets and displayed in their original order.
  const captions = [
    "A lovely little moment ♡", "A smile to keep", "Simply you ✿",
    "A little sunshine", "One for the memories", "Your own kind of magic",
    "A sweet snapshot", "Keep smiling ♡", "A moment worth saving", "Always be you"
  ];
  const gallery = byId("gallery");
  const imagePaths = Array.from({ length: 10 }, (_, index) =>
    `assets/dana-${String(index + 1).padStart(2, "0")}.png`
  );
  let activeImage = 0;
  const lightbox = byId("lightbox");
  const lightboxImage = byId("lightbox-image");
  const lightboxCaption = byId("lightbox-caption");
  const closeButton = byId("lightbox-close");

  function showImage(index) {
    activeImage = (index + imagePaths.length) % imagePaths.length;
    lightboxImage.src = imagePaths[activeImage];
    lightboxImage.alt = `Dana photo ${activeImage + 1}`;
    lightboxCaption.textContent = captions[activeImage];
  }
  function openLightbox(index) {
    showImage(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  imagePaths.forEach((path, index) => {
    const frame = document.createElement("button");
    frame.type = "button";
    frame.className = "photo";
    frame.style.setProperty("--tilt", `${(index % 2 ? 1 : -1) * (1 + index % 3)}deg`);
    frame.setAttribute("aria-label", `Open Dana photo ${index + 1}`);
    const img = document.createElement("img");
    img.src = path;
    img.alt = `Dana photo ${index + 1}`;
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => frame.classList.add("image-error"), { once: true });
    const caption = document.createElement("span");
    caption.textContent = captions[index];
    frame.append(img, caption);
    frame.addEventListener("click", () => openLightbox(index));
    gallery.append(frame);
  });

  byId("lightbox-prev").addEventListener("click", () => showImage(activeImage - 1));
  byId("lightbox-next").addEventListener("click", () => showImage(activeImage + 1));
  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showImage(activeImage - 1);
    if (event.key === "ArrowRight") showImage(activeImage + 1);
  });

  // Scroll reveal with a graceful fallback for older browsers.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Envelope opens with keyboard and pointer support.
  const envelope = byId("envelope");
  envelope.addEventListener("click", () => {
    const isOpen = envelope.classList.toggle("open");
    envelope.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      window.setTimeout(() => byId("message").scrollIntoView({ behavior: "smooth", block: "start" }), 520);
    }
  });

  // Sparse floating hearts and sparkles; disabled for reduced-motion preferences.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    const symbols = ["♡", "✦", "♥", "✧"];
    window.setInterval(() => {
      if (document.hidden) return;
      const particle = document.createElement("span");
      particle.className = "heart-particle";
      particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      particle.style.left = `${Math.random() * 100}vw`;
      particle.style.fontSize = `${10 + Math.random() * 13}px`;
      particle.style.setProperty("--duration", `${5.5 + Math.random() * 3}s`);
      particle.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);
      document.body.append(particle);
      window.setTimeout(() => particle.remove(), 9000);
    }, 1750);
  }
})();