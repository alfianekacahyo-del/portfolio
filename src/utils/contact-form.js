export function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    // GANTI dengan alamat email tujuan yang benar sebelum dipublikasikan.
    const destinationEmail = 'alfianekacahyo@gmail.com';
    const subject = encodeURIComponent(`[Portfolio] ${data.get('subject')}`);
    const body = encodeURIComponent(
      `Nama: ${data.get('name')}\nEmail: ${data.get('email')}\n\nPesan:\n${data.get('message')}`
    );
    const mailto = `mailto:${destinationEmail}?subject=${subject}&body=${body}`;
    document.getElementById('formNotice').textContent = 'Membuka aplikasi email. Periksa alamat tujuan sebelum mengirim.';
    window.location.href = mailto;
  });
}
