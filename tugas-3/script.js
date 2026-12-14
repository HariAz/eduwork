(function () {
  'use strict';

  var EMAIL = 'preynaldi335@gmail.com';


  document.querySelectorAll('.js-email').forEach(function (el) { el.href = 'mailto:' + EMAIL; });
  document.querySelectorAll('.js-email-text').forEach(function (el) { el.textContent = EMAIL; });

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var root = document.documentElement;
  var themeBtn = document.getElementById('themeToggle');

  function tampilkanIkon() {
    var gelap = root.getAttribute('data-bs-theme') === 'dark';
    themeBtn.innerHTML = gelap ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
  }
  themeBtn.addEventListener('click', function () {
    var tema = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-bs-theme', tema);
    try { localStorage.setItem('theme', tema); } catch (e) { }
    tampilkanIkon();
  });
  tampilkanIkon();

  var navbar = document.getElementById('mainNav');
  var toTop = document.getElementById('toTop');
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    toTop.classList.toggle('show', window.scrollY > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var menu = document.getElementById('menuUtama');
  document.querySelectorAll('#menuUtama .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  });
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });

  var typedEl = document.getElementById('typed');
  var kata = ['Fullstack Developer', 'Game Developer', 'Content Creator'];
  if (!reduceMotion) {
    var k = 0, h = 0, hapus = false;
    (function ketik() {
      var teks = kata[k];
      typedEl.textContent = teks.slice(0, h);
      if (!hapus && h === teks.length) { hapus = true; return setTimeout(ketik, 1400); }
      if (hapus && h === 0) { hapus = false; k = (k + 1) % kata.length; }
      h += hapus ? -1 : 1;
      setTimeout(ketik, hapus ? 40 : 80);
    })();
  }

  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('show'); });
  }

  var pills = document.querySelectorAll('[data-filter]');
  var items = document.querySelectorAll('.project-item');
  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      pills.forEach(function (p) { p.classList.remove('active'); p.setAttribute('aria-pressed', 'false'); });
      pill.classList.add('active');
      pill.setAttribute('aria-pressed', 'true');
      var f = pill.dataset.filter;
      items.forEach(function (it) {
        var tampil = f === 'all' || it.dataset.category.split(' ').indexOf(f) !== -1;
        it.classList.toggle('d-none', !tampil);
        if (tampil) { it.classList.remove('pop'); void it.offsetWidth; it.classList.add('pop'); }
      });
    });
  });

  var modalEl = document.getElementById('modalProyek');
  modalEl.addEventListener('show.bs.modal', function (event) {
    var kartu = event.relatedTarget.closest('[data-judul]');
    document.getElementById('judulProyek').textContent = kartu.dataset.judul;
    document.getElementById('kategoriProyek').textContent = kartu.dataset.kategori;
    document.getElementById('deskripsiProyek').textContent = kartu.dataset.deskripsi;
    var gambar = document.getElementById('gambarProyek');
    gambar.src = kartu.dataset.gambar;
    gambar.alt = 'Ilustrasi proyek ' + kartu.dataset.judul;
    var wadah = document.getElementById('teknologiProyek');
    wadah.textContent = '';
    kartu.dataset.teknologi.split(',').forEach(function (t) {
      var span = document.createElement('span');
      span.className = 'skill-badge';
      span.textContent = t.trim();
      wadah.appendChild(span);
    });
  });

  var form = document.getElementById('contactForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
    var nama = document.getElementById('nama').value.trim();
    var emailPengirim = document.getElementById('emailPengirim').value.trim();
    var pesan = document.getElementById('pesan').value.trim();
    var subjek = 'Pesan dari website portofolio - ' + nama;
    var isi = pesan + '\n\nDari: ' + nama + ' (' + emailPengirim + ')';
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subjek) + '&body=' + encodeURIComponent(isi);
  });
})();
