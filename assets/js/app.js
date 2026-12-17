/* Mahika Group - Interactive Behaviors */
(() => {
  /* 1. Adaptive Header (Dark over hero -> Light over content) */
  const header = document.getElementById('site-header');
  const hero = document.querySelector('#beranda, [data-dark-hero]');
  if (header && hero) {
    const updateHeader = () => {
      const heroBottom = hero.getBoundingClientRect().bottom;
      header.classList.toggle('is-light', heroBottom <= 80);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    window.addEventListener('resize', updateHeader, { passive: true });
  }

  /* 2. Mobile Menu Drawer */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 3. Product Category Filter */
  const filterBtns = [...document.querySelectorAll('[data-filter]')];
  const productCards = [...document.querySelectorAll('[data-category]')];
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      productCards.forEach((card) => {
        const show = target === 'all' || card.dataset.category === target;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* 4. Interactive Preview #1: Bapak Kos Payment Flow */
  const kosPill = document.getElementById('kos-pill');
  const kosNote = document.getElementById('kos-note');
  const kosAction = document.getElementById('kos-action');
  const kosReset = document.getElementById('kos-reset');
  const kosDots = [...document.querySelectorAll('[data-kos-step]')];

  if (kosPill && kosNote && kosAction && kosReset) {
    const states = [
      {
        pillText: 'Jatuh tempo 5 Des',
        pillClass: 'unpaid',
        note: 'Tagihan Desember 2026 belum dibayar. Penghuni dapat mengirim bukti transfer langsung.',
        btnText: 'Kirim bukti transfer',
        btnClass: ''
      },
      {
        pillText: 'Menunggu cek pemilik',
        pillClass: 'pending',
        note: 'Bukti transfer masuk ke aplikasi pemilik. Tinggal verifikasi satu ketukan.',
        btnText: 'Konfirmasi lunas (Pemilik)',
        btnClass: 'is-teal'
      },
      {
        pillText: 'Desember lunas ✓',
        pillClass: 'paid',
        note: 'Status tercatat otomatis di laporan keuangan kos. Tagihan berikutnya terbit 1 Jan 2027.',
        btnText: 'Sudah lunas · Ulangi demo',
        btnClass: 'is-done'
      }
    ];

    let step = 0;
    const renderKos = () => {
      const s = states[step];
      kosPill.textContent = s.pillText;
      kosPill.className = `kos-state-pill ${s.pillClass}`;
      kosNote.textContent = s.note;
      kosAction.textContent = s.btnText;
      kosAction.className = `kos-action-btn ${s.btnClass}`.trim();
      kosDots.forEach((d, idx) => d.classList.toggle('active', idx <= step));
    };

    kosAction.addEventListener('click', () => {
      step = (step + 1) % states.length;
      renderKos();
    });
    kosReset.addEventListener('click', () => {
      step = 0;
      renderKos();
    });
    renderKos();
  }

  /* 5. Interactive Preview #2: Ruang Bendahara Auto-BKU Ledger */
  const rbBody = document.getElementById('rb-rows');
  const rbBalance = document.getElementById('rb-balance');
  const rbAddAtk = document.getElementById('rb-add-atk');
  const rbAddHonor = document.getElementById('rb-add-honor');
  const rbReset = document.getElementById('rb-reset');
  const rbChips = [...document.querySelectorAll('[data-rb-chip]')];

  if (rbBody && rbBalance && rbAddAtk && rbAddHonor && rbReset) {
    const INITIAL_BAL = 50000000;
    let balance = INITIAL_BAL;
    let addedAtk = false;
    let addedHonor = false;

    const formatRp = (n) => 'Rp' + n.toLocaleString('id-ID');

    const syncChips = (count) => {
      rbChips.forEach((chip, i) => {
        chip.classList.toggle('synced', count > 0 && i < count * 2);
      });
    };

    const appendRow = (date, desc, amount) => {
      const row = document.createElement('div');
      row.className = 'rb-row is-new';
      row.innerHTML = `<span class="num">${date}</span><span>${desc}</span><span class="amount num">-${amount.toLocaleString('id-ID')}</span>`;
      rbBody.appendChild(row);
      balance -= amount;
      rbBalance.textContent = formatRp(balance);
    };

    const updateButtons = () => {
      rbAddAtk.disabled = addedAtk;
      rbAddHonor.disabled = addedHonor;
      const count = (addedAtk ? 1 : 0) + (addedHonor ? 1 : 0);
      syncChips(count);
    };

    rbAddAtk.addEventListener('click', () => {
      if (addedAtk) return;
      addedAtk = true;
      appendRow('05/12', 'Belanja ATK kantor', 2000000);
      updateButtons();
    });

    rbAddHonor.addEventListener('click', () => {
      if (addedHonor) return;
      addedHonor = true;
      appendRow('09/12', 'Honor narasumber', 1500000);
      updateButtons();
    });

    rbReset.addEventListener('click', () => {
      balance = INITIAL_BAL;
      addedAtk = false;
      addedHonor = false;
      rbBalance.textContent = formatRp(balance);
      rbBody.innerHTML = `
        <div class="rb-row head"><span>Tgl</span><span>Uraian</span><span class="amount">Mutasi</span></div>
        <div class="rb-row"><span class="num">02/12</span><span>Terima Uang Persediaan (UP)</span><span class="amount num">+50.000.000</span></div>
      `;
      updateButtons();
    });
  }

  /* 6. Interactive Preview #3: Recolla Book Auto-Fill Collage */
  const rcEditor = document.getElementById('rc-editor');
  const rcFillBtn = document.getElementById('rc-fill-btn');
  const rcStatus = document.getElementById('rc-status');
  const rcCaption = document.getElementById('rc-caption');
  const rcSlots = [...document.querySelectorAll('[data-rc-slot]')];
  const rcThemeBtns = [...document.querySelectorAll('[data-rc-theme]')];

  if (rcEditor && rcFillBtn && rcStatus && rcCaption) {
    let filled = true;

    const applySlots = (state) => {
      filled = state;
      rcSlots.forEach((slot, idx) => {
        setTimeout(() => {
          slot.classList.toggle('filled', state);
        }, state ? idx * 70 : 0);
      });
      rcCaption.classList.toggle('visible', state);
      rcFillBtn.textContent = state ? 'Kosongkan halaman' : 'Susun foto otomatis';
      rcStatus.textContent = state ? 'Siap unduh PDF (300 DPI)' : '6 kotak foto menunggu diisi';
    };

    rcFillBtn.addEventListener('click', () => applySlots(!filled));

    rcThemeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.rcTheme;
        rcEditor.dataset.theme = theme;
        rcThemeBtns.forEach((b) => b.classList.toggle('active', b === btn));
      });
    });
  }

  /* 7. Dynamic WhatsApp Topic Selector */
  const topicChips = [...document.querySelectorAll('[data-topic]')];
  const waPreview = document.getElementById('wa-preview');
  const waBtn = document.getElementById('wa-dynamic-btn');
  const WA_NUMBER = '6281325546040';

  if (topicChips.length && waPreview && waBtn) {
    topicChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        topicChips.forEach((c) => {
          const active = c === chip;
          c.classList.toggle('active', active);
          c.setAttribute('aria-pressed', String(active));
        });
        const msg = chip.dataset.message;
        waPreview.textContent = `“${msg}”`;
        waBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
      });
    });
  }

  /* 8. Scroll Reveal */
  const reveals = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }
})();
