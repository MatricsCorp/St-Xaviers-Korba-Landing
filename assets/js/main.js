// St. Xavier's Public School, Korba: home page design demo (Matrics Corporation)
(function () {
  'use strict';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

  // Mobile menu
  var menuBtn = document.querySelector('.nav__menu');
  var menu = document.getElementById('mobile-menu');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var open = menu.hasAttribute('hidden');
      if (open) { menu.removeAttribute('hidden'); } else { menu.setAttribute('hidden', ''); }
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) { menu.setAttribute('hidden', ''); menuBtn.setAttribute('aria-expanded', 'false'); }
    });
  }

  // "25+" counts up once when the page opens
  var counter = document.querySelector('[data-count]');
  if (counter && !(reduceMotion && reduceMotion.matches)) {
    var target = parseInt(counter.getAttribute('data-count'), 10), n = 0;
    counter.textContent = '0';
    var timer = setInterval(function () {
      n += 1; counter.textContent = String(n);
      if (n >= target) { clearInterval(timer); }
    }, 48);
  }

  // Attendance windows in the Smart School panel (sample: 4 classes not yet marked)
  var windows = document.querySelector('.windows');
  if (windows) {
    var off = { 9: 1, 16: 1, 23: 1, 36: 1 };
    for (var i = 0; i < 50; i++) {
      var s = document.createElement('span');
      if (off[i]) { s.className = 'off'; }
      windows.appendChild(s);
    }
  }

  // Campus video: plays only while on screen, tabs jump to each place, pause button
  var video = document.getElementById('campus-video');
  var toggle = document.querySelector('.video-toggle');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var userPaused = false;
  function setPausedUI(paused) {
    if (!toggle) { return; }
    toggle.textContent = paused ? 'Play' : 'Pause';
    toggle.setAttribute('aria-pressed', String(paused));
  }
  if (video) {
    var autoplay = !(reduceMotion && reduceMotion.matches);
    if (!autoplay) { userPaused = true; setPausedUI(true); }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && !userPaused) { video.play().catch(function () {}); }
          else if (!en.isIntersecting) { video.pause(); }
        });
      }, { threshold: 0.35 }).observe(video);
    }
    if (toggle) {
      toggle.addEventListener('click', function () {
        if (video.paused) { userPaused = false; video.play().catch(function () {}); setPausedUI(false); }
        else { userPaused = true; video.pause(); setPausedUI(true); }
      });
    }
    var marks = tabs.map(function (t) { return parseFloat(t.getAttribute('data-time')); });
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        video.currentTime = parseFloat(tab.getAttribute('data-time'));
        if (!userPaused) { video.play().catch(function () {}); }
        markTab(tab);
      });
    });
    video.addEventListener('timeupdate', function () {
      var t = video.currentTime, idx = 0;
      for (var k = 0; k < marks.length; k++) { if (t >= marks[k] - 0.05) { idx = k; } }
      if (!tabs[idx].classList.contains('is-active')) { markTab(tabs[idx]); }
    });
  }
  function markTab(active) {
    tabs.forEach(function (t) {
      var on = t === active;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
  }

  // Enquiry form: checks the fields, then explains that the demo sends nothing
  var form = document.querySelector('.enquiry');
  if (form) {
    var msg = form.querySelector('.form-msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      Array.prototype.forEach.call(form.querySelectorAll('input, select'), function (el) {
        var ok = el.checkValidity() && String(el.value).trim() !== '';
        el.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !firstBad) { firstBad = el; }
      });
      if (firstBad) {
        msg.className = 'form-msg is-error';
        msg.textContent = firstBad.id === 'f-phone' ? 'Enter a 10-digit mobile number.' : 'Fill in every field to send the enquiry.';
        firstBad.focus();
        return;
      }
      msg.className = 'form-msg';
      msg.textContent = 'Thank you. This page is a design demo, so the enquiry was not sent anywhere.';
      form.reset();
    });
  }
})();
