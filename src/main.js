import "./style.css";
import { renderApp } from "./App.js";
import { projects } from "./content.js";
import { assets } from "./components/Projects.js";

renderApp(document.getElementById("app"));

initTheme();
initMenu();
initScrollSpy();
initGallery();
initCvButton();

// Tema: segue o sistema por padrão; a escolha manual fica salva.
function initTheme() {
  const root = document.documentElement;
  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const dark = !root.classList.contains("dark");
    root.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  });
}

function initMenu() {
  const button = document.getElementById("menu-button");
  const menu = document.getElementById("mobile-menu");
  const setOpen = (open) => {
    menu.classList.toggle("hidden", !open);
    button.setAttribute("aria-expanded", String(open));
    button.querySelector(".menu-open").classList.toggle("hidden", open);
    button.querySelector(".menu-close").classList.toggle("hidden", !open);
  };
  button?.addEventListener("click", () => setOpen(menu.classList.contains("hidden")));
  menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));

  const topbar = document.getElementById("topbar");
  const onScroll = () => topbar.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// Destaca no menu a seção visível.
function initScrollSpy() {
  const links = document.querySelectorAll(".nav-link");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) =>
          l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`),
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
}

// Galeria de telas dos projetos (modal). Imagens só são baixadas ao abrir.
function initGallery() {
  const dialog = document.getElementById("gallery");
  const title = document.getElementById("gallery-title");
  const body = document.getElementById("gallery-body");
  if (!dialog) return;

  document.querySelectorAll("[data-gallery]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const project = projects.find((p) => p.id === btn.dataset.gallery);
      if (!project) return;
      title.textContent = project.title;
      body.innerHTML = project.images
        .map(
          (name) => `
          <img src="${assets[name]}" alt="Tela de ${project.title}" decoding="async" class="mx-auto block h-auto max-h-[80vh] w-auto max-w-full rounded-lg border border-line shadow-sm">`,
        )
        .join("");
      dialog.showModal();
      body.scrollTop = 0;
    });
  });

  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
}

// Esconde o botão "Baixar currículo" se o PDF ainda não existir em /public.
function initCvButton() {
  const btn = document.getElementById("cv-button");
  if (!btn) return;
  fetch(btn.getAttribute("href"), { method: "HEAD" })
    .then((r) => {
      const type = r.headers.get("content-type") || "";
      if (!r.ok || !type.includes("pdf")) btn.remove();
    })
    .catch(() => btn.remove());
}
