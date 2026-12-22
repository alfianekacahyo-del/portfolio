const stats = [
  ['04+', 'Proyek Personal', 'Aplikasi dan sistem robotika'],
  ['02+', 'Area Utama', 'Software dan hardware'],
  ['UI/UX', 'Berorientasi Pengguna', 'Antarmuka yang jelas dan rapi'],
  ['∞', 'Semangat Belajar', 'Eksperimen dan pengembangan']
];

export function renderAbout() {
  return `
  <section id="tentang" class="section-anchor px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
    <div class="grid gap-10 xl:grid-cols-[1.1fr_.9fr] xl:items-center">
      <div><p class="eyebrow">01 / Tentang Saya</p><h2 class="section-title">Menyatukan kode dan <span class="text-neon">inovasi.</span></h2>
        <p class="mt-5 max-w-2xl text-sm leading-7 text-muted">Saya mahasiswa Informatika yang senang mengeksplorasi pengembangan perangkat lunak, antarmuka pengguna, mikrokontroler, dan robotika. Saya menikmati proses memecahkan masalah: memahami kebutuhan, membuat prototipe, menguji, lalu menyempurnakan solusi.</p>
        <p class="mt-4 max-w-2xl text-sm leading-7 text-muted">Fokus saya adalah membangun produk yang tidak hanya berjalan, tetapi juga mudah digunakan dan dapat dikembangkan lebih lanjut.</p>
        <div class="mt-7 flex flex-wrap gap-2"><span class="tag">Software Development</span><span class="tag">UI/UX Design</span><span class="tag">Embedded Systems</span><span class="tag">Autonomous Robotics</span></div>
      </div>
      <div class="grid grid-cols-2 gap-3 sm:gap-4">${stats.map(([value, title, description]) => `<article class="rounded-xl border border-line bg-panel p-5 shadow-card"><p class="text-3xl font-black text-neon">${value}</p><p class="mt-2 text-sm font-bold">${title}</p><p class="mt-1 text-xs leading-5 text-muted">${description}</p></article>`).join('')}</div>
    </div>
  </section>`;
}
