(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))l(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const i of n.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&l(i)}).observe(document,{childList:!0,subtree:!0});function t(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function l(s){if(s.ep)return;s.ep=!0;const n=t(s);fetch(s.href,n)}})();const d=[["beranda","⌂","Beranda"],["tentang","◉","Tentang Saya"],["proyek","▧","Proyek"],["keahlian","⌘","Keahlian"],["pendidikan","▤","Pendidikan"],["kontak","✉","Kontak"]],c=d.map(([a,e,t],l)=>`
  <a href="#${a}" class="nav-link ${l===0?"active":""} flex items-center gap-3 rounded-lg border border-transparent px-3 py-3 text-sm text-slate-300">
    <span class="w-5 text-center" aria-hidden="true">${e}</span>${t}
  </a>
`).join("");function p(){return`
    <header class="mobile-header sticky top-0 z-50 flex items-center justify-between border-b border-line bg-night/95 px-5 py-3 backdrop-blur lg:hidden">
      <a href="#beranda" class="flex items-center gap-3" aria-label="Ke beranda">
        <span class="grid h-10 w-10 place-items-center rounded-xl border border-neon/40 bg-neon/10 font-extrabold text-neon">AE</span>
        <span class="text-sm font-bold tracking-wide">ALFIAN<span class="text-neon">.</span></span>
      </a>
      <button id="menuToggle" class="rounded-lg border border-line p-2 text-slate-200 hover:border-neon hover:text-neon" aria-label="Buka menu" aria-expanded="false">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/></svg>
      </button>
    </header>`}function m(){return`
    <aside id="sidebar" class="fixed inset-y-0 left-0 z-40 flex w-[260px] -translate-x-full flex-col border-r border-line bg-[#081320] transition-transform duration-300 lg:translate-x-0">
      <div class="border-b border-line px-6 py-7">
        <a href="#beranda" class="flex items-center gap-3">
          <span class="grid h-12 w-12 place-items-center rounded-xl border border-neon/40 bg-neon/10 text-lg font-black text-neon shadow-glow">AE</span>
          <span><span class="block text-sm font-extrabold tracking-[.16em]">ALFIAN<span class="text-neon">.</span></span><span class="mt-1 block text-[10px] tracking-[.2em] text-slate-500">PORTFOLIO</span></span>
        </a>
      </div>
      <div class="px-6 py-7">
        <p class="mb-4 text-[10px] font-bold uppercase tracking-[.22em] text-slate-500">Menu utama</p>
        <nav class="space-y-1.5" aria-label="Navigasi utama">${c}</nav>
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
    </aside>`}function g(){return`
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
  </section>`}const x=[["04+","Proyek Personal","Aplikasi dan sistem robotika"],["02+","Area Utama","Software dan hardware"],["UI/UX","Berorientasi Pengguna","Antarmuka yang jelas dan rapi"],["∞","Semangat Belajar","Eksperimen dan pengembangan"]];function u(){return`
  <section id="tentang" class="section-anchor px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
    <div class="grid gap-10 xl:grid-cols-[1.1fr_.9fr] xl:items-center">
      <div><p class="eyebrow">01 / Tentang Saya</p><h2 class="section-title">Menyatukan kode dan <span class="text-neon">inovasi.</span></h2>
        <p class="mt-5 max-w-2xl text-sm leading-7 text-muted">Saya mahasiswa Informatika yang senang mengeksplorasi pengembangan perangkat lunak, antarmuka pengguna, mikrokontroler, dan robotika. Saya menikmati proses memecahkan masalah: memahami kebutuhan, membuat prototipe, menguji, lalu menyempurnakan solusi.</p>
        <p class="mt-4 max-w-2xl text-sm leading-7 text-muted">Fokus saya adalah membangun produk yang tidak hanya berjalan, tetapi juga mudah digunakan dan dapat dikembangkan lebih lanjut.</p>
        <div class="mt-7 flex flex-wrap gap-2"><span class="tag">Software Development</span><span class="tag">UI/UX Design</span><span class="tag">Embedded Systems</span><span class="tag">Autonomous Robotics</span></div>
      </div>
      <div class="grid grid-cols-2 gap-3 sm:gap-4">${x.map(([a,e,t])=>`<article class="rounded-xl border border-line bg-panel p-5 shadow-card"><p class="text-3xl font-black text-neon">${a}</p><p class="mt-2 text-sm font-bold">${e}</p><p class="mt-1 text-xs leading-5 text-muted">${t}</p></article>`).join("")}</div>
    </div>
  </section>`}const b=[{title:"KRAKATAU ANDOVER",category:"ROBOTICS",description:"Pengembangan Autonomous Surface Vehicle (ASV), mencakup kendali, sensor, navigasi, dan dashboard pemantauan.",stack:["STM32","Python","IoT"],image:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80",imageAlt:"Permukaan laut untuk proyek kapal otonom",link:"https://fin.krakatauandover.my.id/",linkLabel:"Lihat proyek"},{title:"PlantSnap",category:"MOBILE APP",description:"Eksplorasi aplikasi bertema tanaman dengan fokus pada pengalaman pengguna dan penyajian informasi.",stack:["Flutter","Dart","UI/UX"],image:"https://images.unsplash.com/photo-1470058869958-2a77ade41c02?auto=format&fit=crop&w=900&q=80",imageAlt:"Tanaman hijau untuk aplikasi PlantSnap",link:"https://github.com/alfianekacahyo-del/plantsnap",linkLabel:"Lihat repository"},{title:"MatchUp",category:"PRODUCT DESIGN",description:"Proyek aplikasi yang mengeksplorasi koneksi pengguna, alur interaksi, dan desain antarmuka.",stack:["UI/UX","Prototyping"],image:"https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80",imageAlt:"Kolaborasi tim untuk MatchUp",link:"https://github.com/alfianekacahyo-del",linkLabel:"Lihat GitHub"},{title:"TalkZone",category:"COMMUNICATION",description:"Eksperimen aplikasi komunikasi real-time dengan Flutter, layanan audio/video, dan backend cloud.",stack:["Flutter","Agora","Firebase"],image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",imageAlt:"Perangkat kerja dan komunikasi digital",link:"https://github.com/alfianekacahyo-del",linkLabel:"Lihat GitHub"}],f=[{icon:"⌨",title:"Programming",items:[{name:"Dart / Flutter",detail:"Mobile",level:78},{name:"Python",detail:"Backend / CV",level:70},{name:"C / C++",detail:"Embedded",level:68}]},{icon:"▧",title:"Web & Framework",tags:["HTML5","CSS3","Tailwind CSS","JavaScript","Flask","Firebase"],note:"Membangun layout responsif, alur aplikasi, dan integrasi layanan."},{icon:"⚙",title:"Tools & Design",tags:["Git / GitHub","VS Code","Figma","OpenCV","Linux"],note:"Workflow pengembangan, prototipe UI, dan pengujian sistem."},{icon:"⌁",title:"Robotics & IoT",tags:["ESP32","STM32","ROS 2","GPS / IMU","Sensors"],note:"Integrasi sensor, kontrol motor, komunikasi serial, dan navigasi."}];function h(){return`
  <section id="proyek" class="section-anchor border-y border-line bg-[#081421] px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
    <div class="flex flex-wrap items-end justify-between gap-4"><div><p class="eyebrow">02 / Karya Pilihan</p><h2 class="section-title">Proyek <span class="text-neon">unggulan.</span></h2><p class="mt-3 max-w-xl text-sm leading-6 text-muted">Beberapa hal yang saya rancang, bangun, dan eksplorasi.</p></div><a class="text-sm font-bold text-neon hover:text-lime-300" href="https://github.com/alfianekacahyo-del" target="_blank" rel="noreferrer">Lihat GitHub ↗</a></div>
    <div class="mt-8 grid gap-5 md:grid-cols-2 2xl:grid-cols-4">${b.map(e=>`
    <article class="project-card group overflow-hidden rounded-xl border border-line bg-panel transition hover:-translate-y-1 hover:border-neon/40">
      <div class="relative h-44 overflow-hidden bg-slate-900"><img class="project-image h-full w-full object-cover" src="${e.image}" alt="${e.imageAlt}" loading="lazy"><span class="absolute bottom-3 left-4 rounded-md border border-neon/20 bg-night/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-neon">${e.category}</span></div>
      <div class="p-5"><h3 class="text-base font-extrabold">${e.title}</h3><p class="mt-2 min-h-[66px] text-xs leading-6 text-muted">${e.description}</p><div class="mt-4 flex flex-wrap gap-1.5">${e.stack.map(t=>`<span class="rounded bg-[#14283a] px-2 py-1 text-[10px] text-slate-300">${t}</span>`).join("")}</div><a href="${e.link}" target="_blank" rel="noreferrer" class="mt-5 inline-flex items-center gap-2 text-xs font-bold text-neon hover:text-lime-300">${e.linkLabel} <span>↗</span></a></div>
    </article>`).join("")}</div>
  </section>`}function k(a){const e=a.items?`<div class="mt-5 space-y-4">${a.items.map(t=>`<div><div class="mb-2 flex justify-between gap-3 text-xs"><span class="text-slate-300">${t.name}</span><span class="text-muted">${t.detail}</span></div><div class="h-1.5 rounded-full bg-slate-800"><div class="h-1.5 rounded-full bg-neon" style="width:${t.level}%"></div></div></div>`).join("")}</div>`:`<div class="mt-5 flex flex-wrap gap-2">${a.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div><p class="mt-5 text-xs leading-6 text-muted">${a.note}</p>`;return`<article class="rounded-xl border border-line bg-panel p-5"><div class="flex items-center gap-3"><div class="grid h-10 w-10 place-items-center rounded-lg bg-neon/10 text-lg text-neon">${a.icon}</div><h3 class="text-sm font-extrabold">${a.title}</h3></div>${e}</article>`}function v(){return`<section id="keahlian" class="section-anchor px-5 py-16 sm:px-8 lg:px-14 xl:px-20"><p class="eyebrow">03 / Keahlian</p><h2 class="section-title">Perangkat di <span class="text-neon">toolbox.</span></h2><p class="mt-3 max-w-xl text-sm leading-6 text-muted">Teknologi yang saya gunakan dan terus kembangkan melalui latihan serta proyek.</p><div class="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">${f.map(k).join("")}</div><p class="mt-4 text-[11px] text-slate-600">Sesuaikan daftar dan tingkat keahlian dengan pengalaman aktual.</p></section>`}function y(){return`
  <div id="pendidikan" class="section-anchor">
    <p class="eyebrow">04 / Pendidikan</p><h2 class="text-3xl font-extrabold tracking-tight">Perjalanan <span class="text-neon">akademik.</span></h2>
    <article class="mt-7 rounded-xl border border-line bg-panel p-5"><div class="flex gap-4"><div class="grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-neon/20 bg-neon/10 text-xl text-neon">▤</div><div><h3 class="text-sm font-extrabold">Universitas Teknokrat Indonesia</h3><p class="mt-1 text-sm text-neon">S1 Informatika</p><p class="mt-3 text-xs leading-6 text-muted">Mempelajari dasar komputasi, pemrograman, analisis sistem, dan pengembangan perangkat lunak sambil mengerjakan proyek praktis.</p><span class="mt-4 inline-block rounded-md border border-line px-2.5 py-1 text-[10px] font-semibold text-slate-400">Mahasiswa</span></div></div></article>
  </div>`}function w(){return`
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
  </div>`}function S(){return'<footer class="flex flex-col gap-3 px-5 py-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-14 xl:px-20"><p>© <span data-year></span> Alfian Eka Cahyo. Dirancang dengan <span class="text-neon">Tailwind CSS</span>.</p><a href="#beranda" class="w-fit hover:text-neon">Kembali ke atas ↑</a></footer>'}function $(){const a=document.getElementById("sidebar"),e=document.getElementById("menuToggle");if(!a)return;const t=()=>{a.classList.add("-translate-x-full"),e==null||e.setAttribute("aria-expanded","false"),e==null||e.setAttribute("aria-label","Buka menu")};e==null||e.addEventListener("click",()=>{const n=a.classList.contains("-translate-x-full");a.classList.toggle("-translate-x-full"),e.setAttribute("aria-expanded",String(n)),e.setAttribute("aria-label",n?"Tutup menu":"Buka menu")}),a.querySelectorAll('a[href^="#"]').forEach(n=>n.addEventListener("click",t)),window.addEventListener("resize",()=>{window.innerWidth>=1024?a.classList.remove("-translate-x-full"):t()});const l=[...document.querySelectorAll(".nav-link")],s=[...document.querySelectorAll("main section[id]")];if("IntersectionObserver"in window){const n=new IntersectionObserver(i=>{i.forEach(r=>{r.isIntersecting&&l.forEach(o=>o.classList.toggle("active",o.getAttribute("href")===`#${r.target.id}`))})},{rootMargin:"-35% 0px -55% 0px"});s.forEach(i=>n.observe(i))}}function A(){const a=document.getElementById("contactForm");a&&a.addEventListener("submit",e=>{e.preventDefault();const t=new FormData(a),l="alfianekacahyo@gmail.com",s=encodeURIComponent(`[Portfolio] ${t.get("subject")}`),n=encodeURIComponent(`Nama: ${t.get("name")}
Email: ${t.get("email")}

Pesan:
${t.get("message")}`),i=`mailto:${l}?subject=${s}&body=${n}`;document.getElementById("formNotice").textContent="Membuka aplikasi email. Periksa alamat tujuan sebelum mengirim.",window.location.href=i})}const P=document.querySelector("#app");P.innerHTML=`
  ${p()}
  ${m()}
  <main class="min-w-0 lg:ml-[260px]">
    ${g()}
    ${u()}
    ${h()}
    ${v()}
    <section class="section-anchor border-y border-line bg-[#081421] px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
      <div class="grid gap-10 xl:grid-cols-[.85fr_1.15fr]">
        ${y()}
        ${w()}
      </div>
    </section>
    ${S()}
  </main>
`;document.querySelectorAll("[data-year]").forEach(a=>{a.textContent=new Date().getFullYear()});$();A();
