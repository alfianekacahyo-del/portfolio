export function renderHero() {
  return `
  <section id="beranda" class="section-anchor hero-image grid-bg relative flex min-h-[630px] items-center overflow-hidden border-b border-line px-5 py-16 sm:px-8 lg:min-h-[670px] lg:px-14 xl:px-20">
    <div class="pointer-events-none absolute right-[9%] top-[17%] hidden h-72 w-72 rounded-full border border-neon/10 lg:block"></div>
    <div class="pointer-events-none absolute right-[12%] top-[21%] hidden h-60 w-60 rounded-full border border-white/10 lg:block"></div>
    <div class="relative z-10 max-w-3xl">
      <div class="mb-7 inline-flex items-center gap-2 rounded-full border border-neon/25 bg-night/65 px-4 py-2 text-xs font-semibold tracking-wide text-neon"><span class="h-2 w-2 animate-pulse rounded-full bg-neon"></span> TERBUKA UNTUK KOLABORASI</div>
      <p class="mb-3 text-sm font-semibold uppercase tracking-[.25em] text-slate-300">Halo, saya</p>
      <h1 class="text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">Alfian Eka<br><span class="text-neon">Cahyo.</span></h1>
      <h2 class="mt-6 max-w-xl text-lg font-semibold text-slate-100 sm:text-xl">Software Developer <span class="text-neon">&amp;</span> Robotics Engineer</h2>
      <p class="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">Saya membangun aplikasi dan sistem robotika yang menghubungkan software dengan dunia nyata — dari aplikasi Flutter hingga kendaraan otonom dan sistem kendali.</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="#proyek" class="inline-flex items-center gap-2 rounded-lg bg-neon px-5 py-3 text-sm font-extrabold text-night transition hover:bg-lime-300">Lihat Proyek <span aria-hidden="true">↗</span></a>
        <a href="#kontak" class="inline-flex items-center gap-2 rounded-lg border border-slate-500/60 bg-night/45 px-5 py-3 text-sm font-bold text-white transition hover:border-neon hover:text-neon">Hubungi Saya <span aria-hidden="true">→</span></a>
      </div>
      <div class="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300"><span class="inline-flex items-center gap-2"><span class="text-neon">⌖</span> Bandar Lampung, Indonesia</span><span class="inline-flex items-center gap-2"><span class="text-neon">⌘</span> Informatika</span></div>
    </div>
    <div class="absolute bottom-8 right-8 hidden max-w-[250px] rounded-xl border border-white/15 bg-night/75 p-4 shadow-card backdrop-blur-sm xl:block"><div class="flex items-center gap-3"><div class="grid h-11 w-11 place-items-center rounded-lg bg-neon/10 text-lg text-neon">⌁</div><div><p class="text-sm font-bold">Build. Test. Improve.</p><p class="mt-1 text-xs text-slate-400">Software • Embedded • Robotics</p></div></div></div>
    <span class="absolute bottom-0 left-0 h-px w-1/3 bg-gradient-to-r from-neon/70 to-transparent"></span>
  </section>`;
}
