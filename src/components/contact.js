export function renderContact() {
  return `
  <div id="kontak" class="section-anchor">
    <p class="eyebrow">05 / Kontak</p><h2 class="text-3xl font-extrabold tracking-tight">Punya ide? <span class="text-neon">Mari bicara.</span></h2>
    <p class="mt-3 text-sm leading-6 text-muted">Terbuka untuk diskusi proyek, kolaborasi teknologi, dan kesempatan belajar.</p>
    <form id="contactForm" class="mt-6 grid gap-4 sm:grid-cols-2">
      <div><label for="name" class="form-label">Nama</label><input id="name" name="name" required maxlength="100" autocomplete="name" class="form-field" placeholder="Nama kamu"></div>
      <div><label for="email" class="form-label">Email</label><input id="email" name="email" type="email" required maxlength="150" autocomplete="email" class="form-field" placeholder="nama@email.com"></div>
      <div class="sm:col-span-2"><label for="subject" class="form-label">Topik</label><input id="subject" name="subject" required maxlength="150" class="form-field" placeholder="Kolaborasi / proyek / lainnya"></div>
      <div class="sm:col-span-2"><label for="message" class="form-label">Pesan</label><textarea id="message" name="message" required maxlength="3000" rows="4" class="form-field resize-y" placeholder="Ceritakan ide kamu..."></textarea></div>
      <div class="flex flex-wrap items-center gap-4 sm:col-span-2"><button type="submit" class="inline-flex items-center gap-2 rounded-lg bg-neon px-5 py-3 text-sm font-extrabold text-night transition hover:bg-lime-300">Buat email ↗</button><p id="formNotice" class="text-xs text-muted">Form akan membuka aplikasi email. Situs ini tidak menyimpan data formulir.</p></div>
    </form>
  </div>`;
}
