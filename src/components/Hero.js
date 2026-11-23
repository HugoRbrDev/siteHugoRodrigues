import fotoPerfil from "../assets/foto-perfil.jpg";
import { icon } from "./icons.js";
import { profile } from "../content.js";

export function Hero() {
  return `
    <section id="inicio" class="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div class="hero-grid" aria-hidden="true"></div>
      <div class="container-page relative grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p class="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
            <span class="h-2 w-2 rounded-full bg-accent"></span>
            ${profile.focus}
          </p>
          <h1 class="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            ${profile.name}
          </h1>
          <p class="mt-3 text-lg font-medium text-accent sm:text-xl">${profile.role}</p>
          <p class="mt-6 max-w-xl text-xl leading-relaxed text-ink sm:text-2xl">
            ${profile.headline}
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a href="#experiencia" class="btn-primary">Ver trajetória</a>
            <a href="#projetos" class="btn-ghost">Projetos de dados</a>
            <a href="${profile.cvUrl}" id="cv-button" class="btn-ghost" download>
              ${icon("download", "w-4 h-4")} Baixar currículo
            </a>
          </div>
          <ul class="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <li class="flex items-center gap-2">${icon("hardhat", "w-4 h-4")} Obras de reparação · Vale</li>
            <li class="flex items-center gap-2">${icon("grad", "w-4 h-4")} Economista · BI na PUC</li>
            <li class="flex items-center gap-2">${icon("pin", "w-4 h-4")} ${profile.location}</li>
          </ul>
        </div>

        <div class="relative mx-auto w-full max-w-[17rem] sm:max-w-sm">
          <div class="hero-photo-frame">
            <img src="${fotoPerfil}" alt="Foto de ${profile.name}" class="aspect-square w-full rounded-2xl object-cover" width="400" height="400">
          </div>
          <div class="hero-kpi -left-4 bottom-10 flex-col !items-start !gap-0 sm:-left-10">
            <span class="text-xs text-muted">Stack de dados</span>
            <span class="font-semibold text-ink">SQL · Power BI · Python</span>
          </div>
          <div class="hero-kpi -right-2 top-8 sm:-right-8">
            ${icon("chart", "w-5 h-5 text-accent")}
            <span class="font-semibold text-ink">Campo → Dados → Decisão</span>
          </div>
        </div>
      </div>
    </section>
  `;
}
