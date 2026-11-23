import { icon } from "./icons.js";
import { projects, fieldFirst } from "../content.js";

// Importa todas as imagens de assets como URLs (o carregamento real é lazy).
const images = import.meta.glob("../assets/*.{png,jpg,jpeg,svg}", {
  eager: true,
  import: "default",
});
export const assets = Object.fromEntries(
  Object.entries(images).map(([path, url]) => [path.replace(/^.*\//, "").replace(/\.[^.]+$/, ""), url]),
);

const chips = (list) =>
  `<ul class="flex flex-wrap gap-2">${list.map((s) => `<li class="chip">${s}</li>`).join("")}</ul>`;

const linkBtn = (p, cls = "btn-ghost") =>
  p.link
    ? `<a href="${p.link}" target="_blank" rel="noopener noreferrer" class="${cls}">${p.linkLabel} ${icon("arrow", "w-4 h-4")}</a>`
    : "";

const galleryBtn = (p) =>
  p.images.length
    ? `<button type="button" class="btn-ghost" data-gallery="${p.id}">${icon("images", "w-4 h-4")} Ver telas (${p.images.length})</button>`
    : "";

const platformBadge = `<span class="platform-badge" title="Acesso pelo computador e pelo celular">${icon("monitor", "w-3.5 h-3.5")}${icon("smartphone", "w-3.5 h-3.5")} Web + Mobile</span>`;

function FieldFirst() {
  return `
    <div class="mt-10 flex flex-col gap-5 rounded-2xl border border-line bg-soft p-6 sm:flex-row sm:items-center sm:p-8">
      <div class="flex shrink-0 gap-2">
        <div class="icon-badge">${icon("monitor")}</div>
        <div class="icon-badge">${icon("smartphone")}</div>
      </div>
      <div>
        <h3 class="font-semibold text-ink">${fieldFirst.title}</h3>
        <p class="mt-1 text-muted">${fieldFirst.text}</p>
      </div>
    </div>`;
}

function Card(p) {
  return `
    <article class="card !p-0 flex flex-col overflow-hidden">
      <button type="button" class="project-cover" data-gallery="${p.id}" aria-label="Ver telas de ${p.title}">
        <img src="${assets[p.cover]}" alt="Tela do projeto ${p.title}" loading="lazy" class="h-48 w-full object-cover object-top transition duration-500">
      </button>
      <div class="flex flex-1 flex-col p-6">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="eyebrow">${p.tag}</p>
          ${p.mobile ? platformBadge : ""}
        </div>
        <h3 class="mt-1 text-lg font-semibold text-ink">${p.title}</h3>
        <p class="mt-2 flex-1 text-sm leading-relaxed text-muted">${p.summary}</p>
        <div class="mt-4">${chips(p.stack)}</div>
        <div class="mt-5 flex flex-wrap gap-2 text-sm">${galleryBtn(p)}${linkBtn(p)}</div>
      </div>
    </article>
  `;
}

export function Projects() {
  return `
    <section id="projetos" class="section">
      <div class="container-page">
        <p class="eyebrow">Projetos</p>
        <h2 class="section-title">Soluções diferentes, a mesma lógica: dados que viram decisão</h2>
        <p class="mt-4 max-w-2xl text-lg text-muted">
          Além da fiscalização, desenvolvo soluções próprias para áreas bem diferentes — obras, varejo,
          finanças e saúde —, sempre de ponta a ponta: do modelo de dados ao painel que responde perguntas de negócio.
        </p>
        ${FieldFirst()}
        <div class="mt-8 grid gap-6 md:grid-cols-2">${projects.map(Card).join("")}</div>
      </div>

      <dialog id="gallery" class="gallery-dialog" aria-label="Galeria de telas">
        <div class="flex items-center justify-between border-b border-line px-5 py-3">
          <h3 id="gallery-title" class="font-semibold text-ink"></h3>
          <button type="button" class="icon-btn" data-close aria-label="Fechar">${icon("close")}</button>
        </div>
        <div id="gallery-body" class="gallery-body space-y-5 overflow-y-auto bg-soft p-5"></div>
      </dialog>
    </section>
  `;
}
