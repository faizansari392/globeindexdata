/* ==========================================================================
   GlobeIndexData — main.js   (jQuery)
   Static site — no AJAX. (AJAX can be added later when the site goes dynamic.)
   ========================================================================== */
$(function () {
  'use strict';

  /* ---- Current year in footer ---- */
  $('#year').text(new Date().getFullYear());

  /* ---- Navbar shadow on scroll ---- */
  var $nav = $('#nav');
  function navScroll() { $nav.toggleClass('scrolled', $(window).scrollTop() > 10); }
  navScroll();
  $(window).on('scroll', navScroll);

  /* ---- Mobile nav toggle ---- */
  var $links = $('#navLinks');
  $('#navToggle').on('click', function () { $links.toggleClass('open'); });
  $links.on('click', 'a', function () { $links.removeClass('open'); });

  /* ---- Active nav link based on current page ---- */
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (page === '') page = 'index.html';
  $('#navLinks a').each(function () {
    var href = ($(this).attr('href') || '').toLowerCase();
    if (href === page) $(this).addClass('active');
  });

  /* ---- Reveal on scroll (IntersectionObserver) ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }
  // Safety: reveal anything already in view shortly after load
  setTimeout(function () {
    document.querySelectorAll('.reveal:not(.in)').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 1.1) el.classList.add('in');
    });
  }, 500);

  /* ---- Animated counters for stats ---- */
  function animateCount($el) {
    var target = parseFloat($el.data('count')), suffix = $el.data('suffix') || '';
    var dur = 1400, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      $el.text(Math.floor(p * target).toLocaleString() + suffix);
      if (p < 1) requestAnimationFrame(step);
      else $el.text(target.toLocaleString() + suffix);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animateCount($(e.target)); cio.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.num[data-count]').forEach(function (el) { cio.observe(el); });
  }

  /* ---- FAQ accordion ---- */
  $('.faq-q').on('click', function () {
    var $item = $(this).closest('.faq-item');
    var $a = $item.find('.faq-a');
    var isOpen = $item.hasClass('open');
    $('.faq-item').removeClass('open').find('.faq-a').css('max-height', 0);
    if (!isOpen) { $item.addClass('open'); $a.css('max-height', $a[0].scrollHeight + 'px'); }
  });

  /* ---- Contact form (AJAX submit via Formspree) ---- */
  var $form = $('#contactForm');
  if ($form.length) {
    $form.on('submit', function (e) {
      e.preventDefault();
      var $msg = $('#formMsg').removeClass('ok err').hide();
      var endpoint = $form.attr('action') || '';

      var name = $('#cf-name').val().trim();
      var email = $('#cf-email').val().trim();
      var message = $('#cf-message').val().trim();
      if (!name || !email || !message) {
        $msg.addClass('err').text('Please fill in your name, email and message.').show();
        return;
      }

      // If Formspree endpoint not yet configured, fall back to the visitor's email app
      if (endpoint.indexOf('your_form_id') !== -1 || endpoint === '') {
        var subject = encodeURIComponent('Website enquiry from ' + name);
        var body = encodeURIComponent(
          'Name: ' + name + '\nEmail: ' + email +
          '\nCompany: ' + $('#cf-company').val() +
          '\nInterest: ' + $('#cf-interest').val() +
          '\n\n' + message
        );
        window.location.href = 'mailto:business@globeindexdata.com?subject=' + subject + '&body=' + body;
        $msg.addClass('ok').text('Opening your email app… If nothing happens, email us directly at business@globeindexdata.com').show();
        return;
      }

      var $btn = $form.find('button[type=submit]');
      var original = $btn.html();
      $btn.prop('disabled', true).html('<span class="spinner" style="width:18px;height:18px;border-width:2px"></span> Sending…');

      $.ajax({
        url: endpoint, method: 'POST', dataType: 'json',
        headers: { 'Accept': 'application/json' }, data: $form.serialize()
      }).done(function () {
        $form[0].reset();
        $msg.addClass('ok').text('Thank you! Your message has been sent — we\'ll reply within 1 business day.').show();
      }).fail(function () {
        $msg.addClass('err').text('Something went wrong. Please email us directly at business@globeindexdata.com').show();
      }).always(function () {
        $btn.prop('disabled', false).html(original);
      });
    });
  }
});
