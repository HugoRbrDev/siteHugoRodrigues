import { experience } from "../content.js";

export function Experience() {
  const items = experience
    .map(
      (e, i) => `
      <li class="timeline-item">
        <span class="timeline-dot ${i === 0 ? "is-current" : ""}"></span>
        <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h3 class="text-lg font-semibold text-ink">${e.role} <span class="font-normal text-muted">· ${e.company}</span></h3>
            ${e.client ? `<p class="mt-1 inline-flex items-center rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">${e.client}</p>` : ""}
          </div>
          <span class="shrink-0 whitespace-nowrap text-sm tabular-nums text-muted">${e.period}</span>
        </div>
        <ul class="mt-3 space-y-1.5">
          ${e.bullets.map((b) => `<li class="bullet">${b}</li>`).join("")}
        </ul>
        ${e.context ? `<p class="mt-3 text-sm text-muted"><span class="font-medium text-ink">Principais obras:</span> ${e.context}</p>` : ""}
      </li>`,
    )
    .join("");

  return `
    <section id="experiencia" class="section section-soft">
      <div class="container-page grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <p class="eyebrow">Experiência</p>
          <h2 class="section-title">Fiscalização de obras com olhar de dados</h2>
          <p class="mt-4 text-muted">
            Desde 2021 atuo na fiscalização das obras de reparação a serviço da Vale. Os dados são a
            minha ferramenta de trabalho: medir avanço, conferir medições e dar à gestão uma visão
            confiável do que acontece no campo.
          </p>
        </div>
        <ol class="timeline">${items}</ol>
      </div>
    </section>
  `;
}
