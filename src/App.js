import { Nav } from "./components/Nav.js";
import { Hero } from "./components/Hero.js";
import { About } from "./components/About.js";
import { Projects } from "./components/Projects.js";
import { Experience } from "./components/Experience.js";
import { Skills } from "./components/Skills.js";
import { Education } from "./components/Education.js";
import { Contact, Footer } from "./components/Footer.js";

export function renderApp(root) {
  root.innerHTML = `
    <div class="bg-scene" aria-hidden="true">
      <div class="bg-blob bg-blob-a"></div>
      <div class="bg-blob bg-blob-b"></div>
      <div class="bg-blob bg-blob-c"></div>
    </div>
    <div class="scroll-progress" aria-hidden="true"></div>
    ${Nav()}
    <main>
      ${Hero()}
      ${About()}
      ${Experience()}
      ${Projects()}
      ${Skills()}
      ${Education()}
      ${Contact()}
    </main>
    ${Footer()}
  `;
}
