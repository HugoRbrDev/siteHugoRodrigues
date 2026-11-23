import { icon } from "./icons.js";
import { profile } from "../content.js";

const links = [
  ["#sobre", "Sobre"],
  ["#experiencia", "Experiência"],
  ["#projetos", "Projetos"],
  ["#competencias", "Competências"],
  ["#formacao", "Formação"],
];

export function Nav() {
  const items = links
    .map(([href, label]) => `<li><a href="${href}" class="nav-link">${label}</a></li>`)
    .join("");

  return `
    <header id="topbar" class="fixed inset-x-0 top-0 z-40 transition-all">
      <nav class="container-page flex h-16 items-center justify-between gap-4" aria-label="Principal">
        <a href="#inicio" class="font-semibold tracking-tight text-ink">
          ${profile.name}<span class="text-accent">.</span>
        </a>
        <ul class="hidden md:flex items-center gap-1 text-sm">${items}</ul>
        <div class="flex items-center gap-2">
          <button id="theme-toggle" class="icon-btn" aria-label="Alternar tema claro/escuro">
            <span class="theme-icon-dark">${icon("moon")}</span>
            <span class="theme-icon-light">${icon("sun")}</span>
          </button>
          <a href="#contato" class="btn-primary hidden sm:inline-flex !py-2 text-sm">Contato</a>
          <button id="menu-button" class="icon-btn md:hidden" aria-label="Abrir menu" aria-expanded="false" aria-controls="mobile-menu">
            <span class="menu-open">${icon("menu")}</span>
            <span class="menu-close hidden">${icon("close")}</span>
          </button>
        </div>
      </nav>
      <div id="mobile-menu" class="hidden md:hidden border-t border-line bg-surface">
        <ul class="container-page py-3 space-y-1">${items}
          <li><a href="#contato" class="nav-link">Contato</a></li>
        </ul>
      </div>
    </header>
  `;
}
