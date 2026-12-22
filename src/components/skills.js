import { skillGroups } from '../data/projects.js';

function skillGroupCard(group) {
  const content = group.items
    ? `<div class="mt-5 space-y-4">${group.items.map(skill => `<div><div class="mb-2 flex justify-between gap-3 text-xs"><span class="text-slate-300">${skill.name}</span><span class="text-muted">${skill.detail}</span></div><div class="h-1.5 rounded-full bg-slate-800"><div class="h-1.5 rounded-full bg-neon" style="width:${skill.level}%"></div></div></div>`).join('')}</div>`
    : `<div class="mt-5 flex flex-wrap gap-2">${group.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div><p class="mt-5 text-xs leading-6 text-muted">${group.note}</p>`;
  return `<article class="rounded-xl border border-line bg-panel p-5"><div class="flex items-center gap-3"><div class="grid h-10 w-10 place-items-center rounded-lg bg-neon/10 text-lg text-neon">${group.icon}</div><h3 class="text-sm font-extrabold">${group.title}</h3></div>${content}</article>`;
}

export function renderSkills() {
  return `<section id="keahlian" class="section-anchor px-5 py-16 sm:px-8 lg:px-14 xl:px-20"><p class="eyebrow">03 / Keahlian</p><h2 class="section-title">Perangkat di <span class="text-neon">toolbox.</span></h2><p class="mt-3 max-w-xl text-sm leading-6 text-muted">Teknologi yang saya gunakan dan terus kembangkan melalui latihan serta proyek.</p><div class="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">${skillGroups.map(skillGroupCard).join('')}</div><p class="mt-4 text-[11px] text-slate-600">Sesuaikan daftar dan tingkat keahlian dengan pengalaman aktual.</p></section>`;
}
