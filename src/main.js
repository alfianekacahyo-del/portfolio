import './style.css';
import { renderMobileHeader, renderSidebar } from './components/sidebar.js';
import { renderHero } from './components/hero.js';
import { renderAbout } from './components/about.js';
import { renderProjects } from './components/projects.js';
import { renderSkills } from './components/skills.js';
import { renderEducation } from './components/education.js';
import { renderContact } from './components/contact.js';
import { renderFooter } from './components/footer.js';
import { initNavigation } from './utils/navigation.js';
import { initContactForm } from './utils/contact-form.js';

const app = document.querySelector('#app');
app.innerHTML = `
  ${renderMobileHeader()}
  ${renderSidebar()}
  <main class="min-w-0 lg:ml-[260px]">
    ${renderHero()}
    ${renderAbout()}
    ${renderProjects()}
    ${renderSkills()}
    <section class="section-anchor border-y border-line bg-[#081421] px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
      <div class="grid gap-10 xl:grid-cols-[.85fr_1.15fr]">
        ${renderEducation()}
        ${renderContact()}
      </div>
    </section>
    ${renderFooter()}
  </main>
`;

document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = new Date().getFullYear();
});

initNavigation();
initContactForm();
