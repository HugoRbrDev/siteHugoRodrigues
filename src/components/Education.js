import { icon } from "./icons.js";
import { education, certificates } from "../content.js";

export function Education() {
  const edu = education
    .map(
      (e) => `
      <li class="flex gap-4 py-4 ${e.highlight ? "" : ""}">
        <div class="icon-badge shrink-0 ${e.highlight ? "" : "opacity-60"}">${icon("grad")}</div>
        <div>
          <h3 class="font-semibold text-ink">${e.title}</h3>
          <p class="text-sm text-muted">${e.org} · ${e.period}</p>
          ${e.note ? `<p class="mt-1 text-sm text-muted">${e.note}</p>` : ""}
        </div>
      </li>`,
    )
    .join("");

  const certs = certificates
    .map(
      (c) => `
      <li class="flex gap-4 py-4">
        <div class="icon-badge shrink-0">${icon("award")}</div>
        <div>
          <h3 class="font-semibold text-ink">${c.title}</h3>
          <p class="text-sm text-muted">${c.org} · ${c.year}</p>
        </div>
      </li>`,
    )
    .join("");

  return `
    <section id="formacao" class="section">
      <div class="container-page">
        <p class="eyebrow">Formação</p>
        <h2 class="section-title">Base analítica em Economia, especialização em BI</h2>
        <div class="mt-12 grid gap-6 lg:grid-cols-2">
          <div class="card">
            <h3 class="text-sm font-semibold uppercase tracking-wider text-muted">Acadêmica</h3>
            <ul class="mt-2 divide-y divide-line">${edu}</ul>
          </div>
          <div class="card self-start">
            <h3 class="text-sm font-semibold uppercase tracking-wider text-muted">Certificações</h3>
            <ul class="mt-2 divide-y divide-line">${certs}</ul>
          </div>
        </div>
      </div>
    </section>
  `;
}
