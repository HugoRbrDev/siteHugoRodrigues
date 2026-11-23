import { icon } from "./icons.js";
import { profile } from "../content.js";

export function Contact() {
  const wa = `https://wa.me/${profile.whatsapp}`;
  return `
    <section id="contato" class="section !pt-4">
      <div class="container-page">
        <div class="contact-card">
          <div class="max-w-2xl">
            <p class="text-sm font-semibold uppercase tracking-wider text-white/70">Contato</p>
            <h2 class="mt-2 text-3xl font-bold text-white sm:text-4xl">Dados bem organizados viram decisões melhores.</h2>
            <p class="mt-4 text-lg text-white/80">
              Para projetos, parcerias ou uma boa conversa sobre dados, fale comigo pelo canal que preferir.
            </p>
          </div>
          <div class="mt-8 flex flex-wrap gap-3">
            <a href="mailto:${profile.email}" class="btn-light">${icon("mail", "w-4 h-4")} ${profile.email}</a>
            <a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer" class="btn-outline-light">${icon("linkedin", "w-4 h-4")} LinkedIn</a>
            <a href="${wa}" target="_blank" rel="noopener noreferrer" class="btn-outline-light">${icon("whatsapp", "w-4 h-4")} ${profile.phoneLabel}</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function Footer() {
  return `
    <footer class="border-t border-line py-8">
      <div class="container-page flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>© ${new Date().getFullYear()} ${profile.name} · Site feito por mim com JavaScript, Tailwind e Vite.</p>
        <div class="flex gap-2">
          <a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer" class="icon-btn" aria-label="LinkedIn">${icon("linkedin")}</a>
          <a href="${profile.github}" target="_blank" rel="noopener noreferrer" class="icon-btn" aria-label="GitHub">${icon("github")}</a>
          <a href="mailto:${profile.email}" class="icon-btn" aria-label="E-mail">${icon("mail")}</a>
        </div>
      </div>
    </footer>
  `;
}
