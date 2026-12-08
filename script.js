const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  if (menuButton) menuButton.textContent = "☰";
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => observer.observe(element));

const projects = {
  devpilot: { title: "DevPilot", kicker: "DIGITAL SERVICES PLATFORM", description: "A platform concept for a digital service business. The planned experience includes service discovery, customer requests, order workflows, account features, and an administrative workspace. This project is in development; features should be treated as planned until verified in a working release.", tags: ["React", "TypeScript", "Vite", "Supabase"] },
  myra: { title: "MYRA", kicker: "ANDROID VOICE ASSISTANT", description: "An Android assistant project exploring real-time voice conversations and practical device interactions. The planned architecture uses Kotlin, Android components, and a Gemini Live WebSocket connection. It is a work in progress.", tags: ["Kotlin", "Android", "MVVM", "WebSocket"] },
  shortly: { title: "SHORTLY", kicker: "SHORT-VIDEO SOCIAL PLATFORM", description: "A social video platform concept focused on short-form content, creator profiles, discovery, and a mobile-friendly experience. The product scope and implementation are evolving.", tags: ["Web", "Android", "Supabase", "Video"] },
  arura: { title: "ARURA", kicker: "MEDIA & ENTERTAINMENT APP", description: "A media application concept for movies, series, anime, and live content, with attention to playback quality, subtitles, and a polished browsing experience. It is currently in development.", tags: ["Kotlin", "Jetpack Compose", "Media3", "Django"] }
};
const dialog = document.querySelector("#project-dialog");
const closeButton = dialog?.querySelector(".dialog-close");
document.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => {
  const project = projects[button.dataset.open];
  if (!project || !dialog) return;
  document.querySelector("#dialog-kicker").textContent = project.kicker;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-description").textContent = project.description;
  const tags = document.querySelector("#dialog-tags");
  tags.replaceChildren(...project.tags.map(tag => {
    const span = document.createElement("span");
    span.textContent = tag;
    return span;
  }));
  dialog.showModal();
}));
closeButton?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
document.querySelector("#year").textContent = new Date().getFullYear();