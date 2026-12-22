const navItems = [
  ['beranda', '⌂', 'Beranda'],
  ['tentang', '◉', 'Tentang Saya'],
  ['proyek', '▧', 'Proyek'],
  ['keahlian', '⌘', 'Keahlian'],
  ['pendidikan', '▤', 'Pendidikan'],
  ['kontak', '✉', 'Kontak']
];

const navLinks = navItems.map(([id, icon, label], index) => `
  <a href="#${id}" class="nav-link ${index === 0 ? 'active' : ''} flex items-center gap-3 rounded-lg border border-transparent px-3 py-3 text-sm text-slate-300">
    <span class="w-5 text-center" aria-hidden="true">${icon}</span>${label}
  </a>
`).join('');

export function renderMobileHeader() {
  return `
    <header class="mobile-header sticky top-0 z-50 flex items-center justify-between border-b border-line bg-night/95 px-5 py-3 backdrop-blur lg:hidden">
      <a href="#beranda" class="flex items-center gap-3" aria-label="Ke beranda">
        <span class="grid h-10 w-10 place-items-center rounded-xl border border-neon/40 bg-neon/10 font-extrabold text-neon">AE</span>
        <span class="text-sm font-bold tracking-wide">ALFIAN<span class="text-neon">.</span></span>
      </a>
      <button id="menuToggle" class="rounded-lg border border-line p-2 text-slate-200 hover:border-neon hover:text-neon" aria-label="Buka menu" aria-expanded="false">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/></svg>
      </button>
    </header>`;
}

export function renderSidebar() {
  return `
    <aside id="sidebar" class="fixed inset-y-0 left-0 z-40 flex w-[260px] -translate-x-full flex-col border-r border-line bg-[#081320] transition-transform duration-300 lg:translate-x-0">
      <div class="border-b border-line px-6 py-7">
        <a href="#beranda" class="flex items-center gap-3">
          <span class="grid h-12 w-12 place-items-center rounded-xl border border-neon/40 bg-neon/10 text-lg font-black text-neon shadow-glow">AE</span>
          <span><span class="block text-sm font-extrabold tracking-[.16em]">ALFIAN<span class="text-neon">.</span></span><span class="mt-1 block text-[10px] tracking-[.2em] text-slate-500">PORTFOLIO</span></span>
        </a>
      </div>
      <div class="px-6 py-7">
        <p class="mb-4 text-[10px] font-bold uppercase tracking-[.22em] text-slate-500">Menu utama</p>
        <nav class="space-y-1.5" aria-label="Navigasi utama">${navLinks}</nav>
      </div>
      <div class="mt-auto border-t border-line px-6 py-6">
        <p class="mb-3 text-[10px] font-bold uppercase tracking-[.2em] text-slate-500">Terhubung</p>
        <div class="flex gap-2">
          <a href="https://github.com/alfianekacahyo-del" target="_blank" rel="noreferrer" aria-label="GitHub" class="social-link">GH</a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" class="social-link">in</a>
          <a href="mailto:alfianekacahyo@gmail.com" aria-label="Email" class="social-link">✉</a>
        </div>
        <p class="mt-5 text-[11px] leading-5 text-slate-600">© <span data-year></span> Alfian Eka Cahyo.<br>Tailwind CSS + Vite.</p>
      </div>
    </aside>`;
}
