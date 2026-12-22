import { projects } from '../data/projects.js';

export function renderProjects() {
  const cards = projects.map(project => `
    <article class="project-card group overflow-hidden rounded-xl border border-line bg-panel transition hover:-translate-y-1 hover:border-neon/40">
      <div class="relative h-44 overflow-hidden bg-slate-900"><img class="project-image h-full w-full object-cover" src="${project.image}" alt="${project.imageAlt}" loading="lazy"><span class="absolute bottom-3 left-4 rounded-md border border-neon/20 bg-night/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-neon">${project.category}</span></div>
      <div class="p-5"><h3 class="text-base font-extrabold">${project.title}</h3><p class="mt-2 min-h-[66px] text-xs leading-6 text-muted">${project.description}</p><div class="mt-4 flex flex-wrap gap-1.5">${project.stack.map(tag => `<span class="rounded bg-[#14283a] px-2 py-1 text-[10px] text-slate-300">${tag}</span>`).join('')}</div><a href="${project.link}" target="_blank" rel="noreferrer" class="mt-5 inline-flex items-center gap-2 text-xs font-bold text-neon hover:text-lime-300">${project.linkLabel} <span>↗</span></a></div>
    </article>`).join('');

  return `
  <section id="proyek" class="section-anchor border-y border-line bg-[#081421] px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
    <div class="flex flex-wrap items-end justify-between gap-4"><div><p class="eyebrow">02 / Karya Pilihan</p><h2 class="section-title">Proyek <span class="text-neon">unggulan.</span></h2><p class="mt-3 max-w-xl text-sm leading-6 text-muted">Beberapa hal yang saya rancang, bangun, dan eksplorasi.</p></div><a class="text-sm font-bold text-neon hover:text-lime-300" href="https://github.com/alfianekacahyo-del" target="_blank" rel="noreferrer">Lihat GitHub ↗</a></div>
    <div class="mt-8 grid gap-5 md:grid-cols-2 2xl:grid-cols-4">${cards}</div>
  </section>`;
}
