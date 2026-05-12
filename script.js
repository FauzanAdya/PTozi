/* script.js — PT TukangOzi */

/* ── NAVIGASI HALAMAN ── */
function showPage(id) {
  var pages = document.querySelectorAll('.page');
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.remove('active');
  }

  var target = document.getElementById('page-' + id);
  if (target) {
    target.classList.add('active');
  }

  window.scrollTo(0, 0);

  // Tutup menu mobile kalau terbuka
  var menu = document.getElementById('navMenu');
  if (menu) menu.classList.remove('open');

  return false;
}

/* ── HAMBURGER MENU ── */
var toggle = document.getElementById('navToggle');
var menu   = document.getElementById('navMenu');

if (toggle && menu) {
  toggle.addEventListener('click', function () {
    menu.classList.toggle('open');
  });
}

/* ── FORM SUBMIT ── */
function submitForm() {
  var name    = document.getElementById('f-name').value.trim();
  var email   = document.getElementById('f-email').value.trim();
  var message = document.getElementById('f-message').value.trim();

  if (!name) {
    alert('Mohon isi nama Anda.');
    document.getElementById('f-name').focus();
    return;
  }

  if (!email) {
    alert('Mohon isi email Anda.');
    document.getElementById('f-email').focus();
    return;
  }

  if (!message) {
    alert('Mohon isi pesan Anda.');
    document.getElementById('f-message').focus();
    return;
  }

  // Kosongkan form
  document.getElementById('f-name').value    = '';
  document.getElementById('f-email').value   = '';
  document.getElementById('f-phone').value   = '';
  document.getElementById('f-service').value = '';
  document.getElementById('f-message').value = '';

  // Tampilkan notifikasi
  var toast = document.getElementById('toast');
  toast.style.display = 'block';
  setTimeout(function () {
    toast.style.display = 'none';
  }, 4000);
}