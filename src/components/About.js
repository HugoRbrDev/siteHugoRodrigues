import { icon } from "./icons.js";
import { profile, pillars } from "../content.js";

export function About() {
  const cards = pillars
    .map(
      (p) => `
      <div class="card">
        <div class="icon-badge">${icon(p.icon)}</div>
        <h3 class="mt-4 text-lg font-semibold text-ink">${p.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted">${p.text}</p>
      </div>`,
    )
    .join("");

  return `
    <section id="sobre" class="section">
      <div class="container-page">
        <div class="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p class="eyebrow">Sobre</p>
            <h2 class="section-title">Do canteiro de obras ao indicador que orienta a decisão</h2>
          </div>
          <div class="space-y-4 text-lg leading-relaxed text-muted">
            <p>${profile.summary}</p>
            <p>
              Curso <strong class="text-ink">Business Intelligence na PUC</strong> para aprofundar
              modelagem dimensional, ETL e visualização — e aplico isso tanto no acompanhamento das obras
              quanto em projetos próprios — de painéis de indicadores a sistemas de gestão e automações de coleta em campo.
            </p>
          </div>
        </div>
        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${cards}</div>
      </div>
    </section>
  `;
}
