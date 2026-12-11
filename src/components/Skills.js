import { skills } from "../content.js";

export function Skills() {
  const groups = skills
    .map(
      (g) => `
      <div class="card">
        <h3 class="font-semibold text-ink">${g.group}</h3>
        <ul class="mt-4 flex flex-wrap gap-2">
          ${g.items.map((s) => `<li class="chip">${s}</li>`).join("")}
        </ul>
      </div>`,
    )
    .join("");

  return `
    <section id="competencias" class="section section-soft">
      <div class="container-page">
        <p class="eyebrow">Competências</p>
        <h2 class="section-title">Ferramentas que uso para chegar à resposta</h2>
        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${groups}</div>
      </div>
    </section>
  `;
}
