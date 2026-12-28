/* SriArts theme behaviour. Plain JavaScript, no libraries. Every page works without it. */
(function () {
  'use strict';

  var reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var config = window.sriarts || {};

  function each(root, selector, fn) {
    root.querySelectorAll(selector).forEach(function (el) {
      var key = 'ready' + selector.replace(/[^a-z0-9]/gi, '');
      if (el.dataset[key]) return;
      el.dataset[key] = '1';
      fn(el);
    });
  }

  /* ---- scroll reveal ---- */
  var revealer =
    !reduceQuery.matches && 'IntersectionObserver' in window
      ? new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              entry.target.classList.add('in');
              revealer.unobserve(entry.target);
            });
          },
          { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
        )
      : null;

  function reveal(root) {
    root.querySelectorAll('.rv:not(.in)').forEach(function (el) {
      if (revealer) revealer.observe(el);
      else el.classList.add('in');
    });
  }

  /* ---- India / Global menu ---- */
  document.addEventListener('click', function (e) {
    document.querySelectorAll('[data-region][open]').forEach(function (box) {
      if (!box.contains(e.target) || e.target.closest('.region-list > *')) box.open = false;
    });
  });
  document.addEventListener('keydown', function (e) {
    var box = e.key === 'Escape' && document.querySelector('[data-region][open]');
    if (!box) return;
    box.open = false;
    box.querySelector('summary').focus();
  });

  /* ---- message for visitors outside India ---- */
  function visitorCountry() {
    /* Shopify reports the visitor's country with every page. */
    try {
      var page = performance.getEntriesByType('navigation')[0];
      var found = ((page && page.serverTiming) || []).filter(function (t) { return t.name === 'country'; })[0];
      if (found && /^[A-Z]{2}$/.test(found.description)) return found.description;
    } catch (e) { /* use the time zone instead */ }
    try {
      var zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (!zone || zone === 'UTC') return '';
      return zone === 'Asia/Kolkata' || zone === 'Asia/Calcutta' ? 'IN' : 'other';
    } catch (e) { return ''; }
  }
  (function () {
    var box = document.querySelector('[data-abroad]');
    if (!box || !box.showModal) return;
    var testing = /[?&]visitor=abroad(&|$)/.test(window.location.search);
    var key = 'sriarts-stay';
    var stayed = false;
    try { stayed = sessionStorage.getItem(key) === '1'; } catch (e) { /* storage is off */ }
    var country = visitorCountry();
    if (!testing && (stayed || !country || country === 'IN' || (window.Shopify && window.Shopify.designMode))) return;
    box.addEventListener('close', function () {
      try { sessionStorage.setItem(key, '1'); } catch (e) { /* storage is off */ }
    });
    box.querySelector('[data-abroad-stay]').addEventListener('click', function () { box.close(); });
    box.showModal();
  })();

  /* ---- phone menu ---- */
  function menu(button) {
    var sheet = document.getElementById(button.getAttribute('aria-controls'));
    if (!sheet) return;
    function toggle(open) {
      sheet.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? button.dataset.close : button.dataset.open;
      document.body.style.overflow = open ? 'hidden' : '';
    }
    button.addEventListener('click', function () {
      toggle(sheet.hidden);
    });
    sheet.addEventListener('click', function (e) {
      if (e.target.closest('a')) toggle(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !sheet.hidden) {
        toggle(false);
        button.focus();
      }
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function (e) {
      if (e.matches) toggle(false);
    });
  }

  /* ---- 3D carousel ---- */
  function carousel(el) {
    var stage = el.querySelector('.c3d-stage');
    var cards = Array.prototype.slice.call(el.querySelectorAll('.c3d-card'));
    var now = el.querySelector('.c3d-now');
    var bar = el.querySelector('.c3d-bar');
    var n = cards.length;
    if (!n) return;
    var active = 0;
    var paused = false;
    var dragged = false;
    var startX = null;
    var timer = null;
    var delay = Number(el.dataset.interval) || 0;

    function offset(i) {
      var d = (i - active) % n;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return d;
    }

    function draw() {
      cards.forEach(function (card, i) {
        var d = offset(i);
        var abs = Math.abs(d);
        card.style.setProperty('--d', d);
        card.style.setProperty('--abs', abs);
        card.style.setProperty('--o', abs > 3 ? 0 : abs === 3 ? 0.5 : 1);
        card.style.zIndex = 10 - abs;
        card.style.pointerEvents = abs > 3 ? 'none' : 'auto';
        card.tabIndex = abs > 3 ? -1 : 0;
      });
      var name = document.createElement('b');
      name.textContent = cards[active].dataset.name;
      now.querySelector('b').replaceWith(name);
      now.querySelector('[data-price]').textContent = cards[active].dataset.price;
    }

    function schedule() {
      window.clearInterval(timer);
      var auto = delay > 0 && !paused && !reduceQuery.matches && n > 1;
      /* Announce changes only when the visitor makes them, not on autoplay. */
      now.setAttribute('aria-live', auto ? 'off' : 'polite');
      if (auto) timer = window.setInterval(function () { step(1); }, delay);
      if (bar) {
        bar.hidden = reduceQuery.matches || delay === 0;
        var fresh = document.createElement('i');
        fresh.dataset.paused = String(!auto);
        fresh.style.animationDuration = delay + 'ms';
        bar.replaceChildren(fresh);
      }
    }

    function show(i) {
      active = (i + n) % n;
      draw();
      schedule();
    }
    function step(delta) {
      show(active + delta);
    }
    function pause(value) {
      if (paused === value) return;
      paused = value;
      schedule();
    }

    el.addEventListener('mouseenter', function () { pause(true); });
    el.addEventListener('mouseleave', function () { pause(false); });
    el.addEventListener('focusin', function () { pause(true); });
    el.addEventListener('focusout', function () { pause(false); });
    el.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      step(e.key === 'ArrowLeft' ? -1 : 1);
    });
    stage.addEventListener('dragstart', function (e) { e.preventDefault(); });
    stage.addEventListener('pointerdown', function (e) {
      startX = e.clientX;
      dragged = false;
    });
    stage.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 48) {
        dragged = true;
        step(dx < 0 ? 1 : -1);
      }
    });
    stage.addEventListener('pointercancel', function () { startX = null; });
    /* A swipe must not count as a click on the card underneath. */
    stage.addEventListener('click', function (e) {
      if (dragged) {
        e.preventDefault();
        e.stopPropagation();
        dragged = false;
        return;
      }
      var card = e.target.closest('.c3d-card');
      if (!card) return;
      var i = cards.indexOf(card);
      if (offset(i) !== 0) {
        e.preventDefault();
        show(i);
      }
    }, true);
    el.querySelector('[data-prev]').addEventListener('click', function () { step(-1); });
    el.querySelector('[data-next]').addEventListener('click', function () { step(1); });
    reduceQuery.addEventListener('change', schedule);
    draw();
    schedule();
  }

  /* ---- artwork index: hover or focus a row to preview it ---- */
  function artworkIndex(el) {
    var rows = el.querySelectorAll('.idx-row');
    var frame = el.querySelector('.idx-frame');
    if (!frame) return;
    function activate(row) {
      rows.forEach(function (r) { r.dataset.active = String(r === row); });
      frame.querySelectorAll('img').forEach(function (img) {
        img.hidden = img.dataset.index !== row.dataset.index;
        if (!img.hidden) img.loading = 'eager';
      });
    }
    rows.forEach(function (row) {
      row.addEventListener('mouseenter', function () { activate(row); });
      row.addEventListener('focus', function () { activate(row); });
    });
  }

  /* ---- gallery tabs and instant search ---- */
  function gallery(el) {
    var cards = el.querySelectorAll('[data-product-card]');
    var tabs = el.querySelectorAll('[data-filter]');
    var search = el.querySelector('.search');
    var empty = el.querySelector('.empty');
    var inPage = el.dataset.inPage === 'true';
    var current = 'all';

    function apply() {
      var q = search ? search.value.trim().toLowerCase() : '';
      var shown = 0;
      cards.forEach(function (card) {
        var ok =
          (current === 'all' || (' ' + card.dataset.collections + ' ').indexOf(' ' + current + ' ') > -1) &&
          (!q || card.dataset.search.indexOf(q) > -1);
        card.hidden = !ok;
        if (ok) shown += 1;
      });
      if (empty) empty.hidden = shown > 0;
    }
    function pick(handle) {
      current = handle;
      tabs.forEach(function (tab) {
        if (tab.dataset.filter === handle) tab.setAttribute('aria-current', 'true');
        else tab.removeAttribute('aria-current');
      });
      apply();
    }
    /* All artworks are on this page, so tabs can filter without a page load. */
    if (inPage) {
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function (e) {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          pick(tab.dataset.filter);
        });
      });
      var wanted = new URLSearchParams(window.location.search).get('category');
      tabs.forEach(function (tab) {
        if (wanted && tab.dataset.filter === wanted) pick(wanted);
      });
    }
    if (search) search.addEventListener('input', apply);
  }

  /* ---- add to cart ---- */
  function setCount(count) {
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      var fresh = el.cloneNode(false);
      fresh.textContent = count;
      el.replaceWith(fresh);
    });
    document.querySelectorAll('[data-cart-link]').forEach(function (el) {
      el.setAttribute('aria-label', el.dataset.label.replace('[count]', count));
    });
  }

  function post(url, body) {
    return fetch(url + '.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body)
    }).then(function (res) {
      return res.json().then(function (json) {
        if (!res.ok) throw new Error(json.description || json.message || config.strings.error);
        return json;
      });
    });
  }

  function buyForm(form) {
    var add = form.querySelector('[data-add]');
    var error = form.querySelector('[data-error]');
    var inCart = JSON.parse(form.dataset.inCart || '[]').map(String);

    function picked() {
      var input = form.querySelector('[name="id"]:checked') || form.querySelector('input[type="hidden"][name="id"]');
      return input ? input.value : null;
    }
    function draw() {
      var added = inCart.indexOf(picked()) > -1;
      add.classList.toggle('added', added);
      add.textContent = added ? config.strings.added : add.dataset.label;
    }
    /* The big price follows the chosen option. */
    var mainPrice = document.querySelector('[data-main-price]');
    function showPrice() {
      var option = form.querySelector('[name="id"]:checked');
      if (mainPrice && option && option.dataset.price && mainPrice.textContent !== option.dataset.price) mainPrice.textContent = option.dataset.price;
    }
    showPrice();
    form.addEventListener('change', showPrice);
    form.addEventListener('change', draw);
    form.addEventListener('submit', function (e) {
      var id = picked();
      var isIn = inCart.indexOf(id) > -1;
      if (e.submitter && e.submitter.hasAttribute('data-buy-now')) {
        /* Already in the cart: go straight to checkout instead of adding a second one. */
        if (isIn) {
          e.preventDefault();
          window.location.href = e.submitter.value;
        }
        return;
      }
      e.preventDefault();
      if (!id || add.getAttribute('aria-busy') === 'true') return;
      add.setAttribute('aria-busy', 'true');
      error.hidden = true;
      var request = isIn
        ? post(config.routes.cartChange, { id: id, quantity: 0 })
        : post(config.routes.cartAdd, { items: [{ id: Number(id), quantity: 1 }] });
      request
        .then(function () {
          if (isIn) inCart.splice(inCart.indexOf(id), 1);
          else inCart.push(id);
          draw();
          return fetch(config.routes.cart + '.js').then(function (res) { return res.json(); });
        })
        .then(function (cart) { setCount(cart.item_count); })
        .catch(function (err) {
          error.textContent = err.message;
          error.hidden = false;
        })
        .finally(function () { add.removeAttribute('aria-busy'); });
    });
    draw();
  }

  /* ---- contact form: fill in the subject and artwork from the link ---- */
  function contactForm(form) {
    var params = new URLSearchParams(window.location.search);
    var subject = params.get('subject');
    var piece = (params.get('piece') || '').slice(0, 120);
    var select = form.querySelector('[data-subject]');
    var message = form.querySelector('[data-message]');
    if (subject && select) {
      Array.prototype.forEach.call(select.options, function (option) {
        if (option.value === subject) select.value = subject;
      });
    }
    if (piece && message && !message.value) {
      message.value = message.dataset.template.replace('[piece]', piece);
    }
  }

  function init(root) {
    reveal(root);
    each(root, '.burger', menu);
    each(root, '[data-carousel]', carousel);
    each(root, '[data-index]', artworkIndex);
    each(root, '[data-gallery]', gallery);
    each(root, '[data-buy-form]', buyForm);
    each(root, '[data-contact]', contactForm);
  }

  init(document);
  document.addEventListener('shopify:section:load', function (e) { init(e.target); });
  /* Coming back with the browser's Back button can show an old cart count. */
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) window.location.reload();
  });
})();
