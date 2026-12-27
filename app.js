/* =========================================================
   K-Tarot 2027 — 신년 3장 타로 리딩
   Single-page static web app (no server, 0 cost).
   ========================================================= */
(() => {
  'use strict';

  /* ---------------------------------------------------------
     CONFIG
     ---------------------------------------------------------
     supportUrl를 채우면 하단 후원 버튼이 실제 링크로 활성화됩니다.
     예) supportUrl: 'https://buymeacoffee.com/bokchii'            */
  const CONFIG = {
    siteUrl: 'https://bokchii.github.io/k-tarot-2027/',
    supportUrl: '',
    links: {
      saju: 'https://bokchii.github.io/k-saju-oracle/',
      reset: 'https://bokchii.github.io/year-reset-card-2027/'
    }
  };

  const CARDS = window.TAROT_CARDS || [];
  const ART = window.TAROT_ART || {};
  const POS_ROMAN = ['I', 'II', 'III'];

  /* ------------------- i18n ------------------- */
  const I18N = {
    ko: {
      docTitle: 'K-Tarot 2027 — 신년 3장 타로 리딩',
      metaDesc: '과거·현재·2027년, 세 장의 메이저 아르카나로 새해를 읽는 무료 K-Tarot 타로 리딩. 질문을 적고 카드를 뒤집어 나만의 2027년 카드를 저장하세요. 한국어/English.',
      navSaju: 'K-Saju Oracle', navReset: '연말 리셋 카드',
      heroEyebrow: 'VOL. 2027 · NEW YEAR TAROT READING',
      heroTitle1: '2027,', heroTitle2: '세 장의 카드',
      heroSub: '지나온 시간과 지금 서 있는 자리, 그리고 2027년이 건네는 세 장의 메이저 아르카나. 질문을 적고 카드를 뒤집어 보세요. 카드는 언제나 당신 편에서 조용히 말을 겁니다.',
      metaPast: '과거', metaPresent: '현재', metaFuture: '2027', metaDeck: 'MAJOR ARCANA · XXII',
      qLabel: '2027년에 묻고 싶은 것', qOptional: '(선택)',
      qPlaceholder: '예: 나는 올해 무엇에 마음을 쏟아야 할까?',
      btnDraw: '카드를 섞고 세 장 뽑기', btnFlipAll: '세 장 모두 뒤집기', btnRedraw: '다시 섞기', btnQuestion: '질문 바꾸기',
      drawNote: '질문과 카드는 서버로 전송되지 않고 이 브라우저 안에서만 머물러요.',
      spreadHint: '카드를 하나씩 눌러 뒤집어 보세요. 카드는 정방향 또는 역방향으로 나옵니다.',
      drawAgainHint: '카드를 눌러 뒤집으세요.',
      posLabels: ['과거', '현재', '2027'],
      posNames: ['과거 · THE PAST', '현재 · THE PRESENT', '2027 · WHAT OPENS NEXT'],
      upright: '정방향', reversed: '역방향',
      readingEyebrow: 'THE READING · 세 장의 해석',
      threadEyebrow: 'THE THREAD · 세 장을 잇는 한 줄',
      btnSave: 'PNG 카드 저장', btnCopy: '텍스트 복사', btnShare: '공유하기', btnAgain: '다시 뽑기',
      previewCap: '인스타 스토리·피드용 1080×1350 — 저장 버튼을 누르면 이 이미지가 저장됩니다.',
      flipCard: '눌러서 뒤집기',
      flippedAria: (pos, name, ori) => `${pos} 카드: ${name} (${ori})`,
      unflippedAria: (pos) => `${pos} 카드 — 눌러서 뒤집기`,
      threadNote: [
        '세 장 모두 정방향. 흐름이 순하게 열리는 해입니다.',
        '역방향 1장. 한 곳만 천천히 살피면 충분합니다.',
        '역방향 2장. 속도보다 방향을 먼저 점검하세요.',
        '세 장 모두 역방향. 오래 미뤄 둔 것을 먼저 내려놓는 해입니다.'
      ],
      threadLine: (c0, k0, c1, k1, c2, k2) => `‘${c0}’의 ${k0}${josa(k0, '이')} 남긴 자리에서, ‘${c1}’의 ${k1}${josa(k1, '을')} 손에 쥐고, 2027년에는 ‘${c2}’의 ${k2}${josa(k2, '을')} 향해 걷습니다.`,
      posPrompts: ['무엇이 당신을 여기까지 데려왔나요?', '지금 가장 중요하게 여겨야 할 것은 무엇인가요?', '2027년, 무엇을 향해 걸어갈까요?'],
      copyTitle: 'K-Tarot 2027 — 신년 3장 타로 리딩',
      copyQuestion: '질문', copyThread: '세 장을 잇는 한 줄', copyFooter: 'K-Tarot 2027 · 무료 신년 타로 리딩',
      toastSaved: '2027 카드가 PNG로 저장되었습니다.', toastSaveFail: '이미지를 저장하지 못했습니다. 다시 시도해 주세요.',
      toastCopied: '리딩 텍스트를 복사했습니다.', toastCopyFail: '복사하지 못했습니다.',
      toastShared: '공유 창을 열었습니다.', toastShareFallback: '이 브라우저에서는 공유를 지원하지 않아 링크와 텍스트를 복사했습니다.',
      toastSupportSoon: '후원 링크를 준비 중입니다. 마음만 감사히 받을게요!',
      supportEyebrow: 'SUPPORT', supportTitle: '이 리딩이 마음에 닿았다면',
      supportDesc: 'K-Tarot 2027은 광고 없이 0원으로 운영되는 무료 도구예요. 커피 한 잔으로 응원해 주시면 다음 무료 오라클을 만드는 데 큰 힘이 됩니다.',
      supportBtn: '커피 한 잔 후원하기', supportBtnPending: '후원 링크 준비 중',
      glossaryTitle: '타로 읽는 법 · How to read this spread',
      g1t: '세 장의 스프레드', g1d: '첫 카드는 과거(지나온 시간이 남긴 것), 두 번째 카드는 현재(지금 서 있는 자리), 세 번째 카드는 2027년(새해가 건네는 방향)을 읽습니다.',
      g2t: '정방향과 역방향', g2d: '카드가 바로 놓이면 정방향, 거꾸로 놓이면 역방향입니다. 역방향은 나쁜 뜻이 아니라 그 기운이 안쪽으로 향하거나 한 번 더 돌아볼 자리라는 신호로 읽어요.',
      g3t: '메이저 아르카나 22장', g3d: '바보(0)에서 세계(XXI)까지 22장. 인생의 큰 국면과 성장의 갈림길을 상징하는 카드들입니다. 질문을 마음에 두고 카드를 천천히 뒤집어 보세요.',
      g4t: '안내', g4d: '이 리딩은 오락과 자기성찰을 위한 콘텐츠이며, 의학·법률·투자 등 전문적 판단의 근거가 아닙니다. 중요한 결정은 스스로의 판단과 전문가의 조언과 함께 내려 주세요.',
      crossLabel: '함께 보면 좋은 무료 도구', crossReset: '2026→2027 연말 리셋 카드 ↗',
      footerLine: 'K-Tarot 2027 · 오락과 자기성찰을 위한 무료 도구이며, 전문 상담을 대신하지 않습니다.',
      footerTop: '처음으로',
      card: {
        shareKicker: 'THREE-CARD READING · 2027',
        questionTag: 'QUESTION', upright: '정방향', reversed: '역방향',
        footerUrl: 'bokchii.github.io/k-tarot-2027', footerTag: 'FOR REFLECTION & FUN',
        posShort: ['과거', '현재', '2027']
      }
    },
    en: {
      docTitle: 'K-Tarot 2027 — New Year Three-Card Tarot Reading',
      metaDesc: 'Past, Present, and 2027 — a free three-card Major Arcana tarot reading for the new year. Ask a question, flip your cards, and save your own 2027 share card. KO/EN.',
      navSaju: 'K-Saju Oracle', navReset: 'Year Reset Card',
      heroEyebrow: 'VOL. 2027 · NEW YEAR TAROT READING',
      heroTitle1: '2027,', heroTitle2: 'Three Cards',
      heroSub: 'The time you came through, the place you stand now, and three Major Arcana cards the new year hands you. Write down a question and flip the cards — they speak quietly, always on your side.',
      metaPast: 'Past', metaPresent: 'Present', metaFuture: '2027', metaDeck: 'MAJOR ARCANA · XXII',
      qLabel: 'What would you like to ask 2027?', qOptional: '(optional)',
      qPlaceholder: 'e.g. Where should I put my heart this year?',
      btnDraw: 'Shuffle & draw three cards', btnFlipAll: 'Flip all three', btnRedraw: 'Shuffle again', btnQuestion: 'Change question',
      drawNote: 'Your question and cards never leave this browser — nothing is sent to a server.',
      spreadHint: 'Tap each card to flip it. Cards arrive upright or reversed.',
      drawAgainHint: 'Tap a card to flip it.',
      posLabels: ['The Past', 'The Present', '2027'],
      posNames: ['THE PAST · What shaped you', 'THE PRESENT · Where you stand', '2027 · What opens next'],
      upright: 'Upright', reversed: 'Reversed',
      readingEyebrow: 'THE READING',
      threadEyebrow: 'THE THREAD · One line through three cards',
      btnSave: 'Save PNG card', btnCopy: 'Copy text', btnShare: 'Share', btnAgain: 'Draw again',
      previewCap: '1080×1350 for Instagram stories & feeds — press save to download this image.',
      flipCard: 'Tap to flip',
      flippedAria: (pos, name, ori) => `${pos} card: ${name} (${ori})`,
      unflippedAria: (pos) => `${pos} card — tap to flip`,
      threadNote: [
        'All three upright — the current runs cleanly with you.',
        'One reversed — one place deserves a slower look.',
        'Two reversed — check direction before speed.',
        'All three reversed — a year to set down what has waited too long.'
      ],
      threadLine: (c0, k0, c1, k1, c2, k2) => `From ${possessiveEn(c0)} ${k0}, through ${possessiveEn(c1)} ${k1}, 2027 turns toward ${possessiveEn(c2)} ${k2}.`,
      posPrompts: ['What carried you to this place?', 'What matters most right now?', 'Where will you walk in 2027?'],
      copyTitle: 'K-Tarot 2027 — New Year Three-Card Reading',
      copyQuestion: 'Question', copyThread: 'The Thread', copyFooter: 'K-Tarot 2027 · Free New Year Tarot Reading',
      toastSaved: 'Your 2027 card was saved as a PNG.', toastSaveFail: 'Could not save the image. Please try again.',
      toastCopied: 'Reading text copied.', toastCopyFail: 'Could not copy.',
      toastShared: 'Share sheet opened.', toastShareFallback: 'Sharing is not supported here — the link and text were copied instead.',
      toastSupportSoon: 'The support link is coming soon. Thank you for the thought!',
      supportEyebrow: 'SUPPORT', supportTitle: 'If this reading spoke to you',
      supportDesc: 'K-Tarot 2027 is free and ad-free. If it brightened your day, a cup of coffee keeps new free oracles coming.',
      supportBtn: 'Buy Me a Coffee', supportBtnPending: 'Support link coming soon',
      glossaryTitle: 'How to read this spread',
      g1t: 'The three-card spread', g1d: 'The first card reads the Past (what time left behind), the second the Present (where you stand), and the third 2027 (the direction the new year offers).',
      g2t: 'Upright and reversed', g2d: 'A card placed right side up is upright; upside down, reversed. Reversed isn’t a bad sign — it suggests that energy turning inward, or a place to look at once more.',
      g3t: 'The 22 Major Arcana', g3d: 'From The Fool (0) to The World (XXI) — twenty-two cards of life’s great passages and turning points. Hold your question in mind and flip slowly.',
      g4t: 'A note', g4d: 'This reading is for fun and self-reflection, not a basis for medical, legal, or financial decisions. Make important choices with your own judgment and professional advice.',
      crossLabel: 'More free tools', crossReset: '2026→2027 Year Reset Card ↗',
      footerLine: 'K-Tarot 2027 · A free tool for fun and self-reflection — not a substitute for professional advice.',
      footerTop: 'Back to top',
      card: {
        shareKicker: 'THREE-CARD READING · 2027',
        questionTag: 'QUESTION', upright: 'UPRIGHT', reversed: 'REVERSED',
        footerUrl: 'bokchii.github.io/k-tarot-2027', footerTag: 'FOR REFLECTION & FUN',
        posShort: ['PAST', 'PRESENT', '2027']
      }
    }
  };

  const state = { lang: 'ko', phase: 'idle', question: '', cards: null, flipped: [false, false, false], readingShown: false, busy: false, toastTimer: null };

  /* ------------------- helpers ------------------- */
  function josa(word, pair) {
    // pair: '이' (이/가) or '을' (을/를)
    const s = String(word || '').trim();
    if (!s) return pair === '이' ? '가' : '를';
    const ch = s.charCodeAt(s.length - 1);
    let hasFinal;
    if (ch >= 0xAC00 && ch <= 0xD7A3) hasFinal = (ch - 0xAC00) % 28 !== 0;
    else if (ch >= 0x30 && ch <= 0x39) hasFinal = true; // digits: 0,1,3,6,7,8 → 받침 (approx: 0영,1일,3삼,6육,7칠,8팔)
    else hasFinal = false;
    if (pair === '이') return hasFinal ? '이' : '가';
    return hasFinal ? '을' : '를';
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function toast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }
  function cardName(card, lang) { return lang === 'ko' ? card.ko : card.en; }
  function cardEp(card, lang) { return lang === 'ko' ? card.epKo : card.epEn; }
  function cardKw(card, reversed, lang) {
    if (lang === 'ko') return reversed ? card.revKwKo : card.kwKo;
    return reversed ? card.revKwEn : card.kwEn;
  }
  function cardReading(card, reversed, lang) {
    if (lang === 'ko') return reversed ? card.revKo : card.upKo;
    return reversed ? card.revEn : card.upEn;
  }
  function possessiveEn(name) {
    const s = String(name || '');
    return /s$/i.test(s) ? s + '’' : s + '’s';
  }
  function tarotSvg(id, color) {
    const raw = ART[id] || '';
    const c = color || 'currentColor';
    const body = c === 'currentColor' ? raw : raw.replace(/currentColor/g, c);
    return `<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  }

  /* ------------------- draw / spread ------------------- */
  function pickThree() {
    const ids = CARDS.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = ids[i]; ids[i] = ids[j]; ids[j] = tmp;
    }
    return ids.slice(0, 3).map((id) => ({ card: CARDS.find((c) => c.id === id), reversed: Math.random() < 0.5 }));
  }

  function renderSpread() {
    const L = I18N[state.lang];
    const spread = document.getElementById('spread');
    if (!spread || !state.cards) return;
    spread.classList.remove('is-dealt');
    spread.innerHTML = state.cards.map((pick, i) => {
      const c = pick.card;
      const rev = pick.reversed;
      const nm = cardName(c, state.lang);
      const nm2 = state.lang === 'ko' ? c.en : c.ko;
      const flipped = state.flipped[i];
      return `
      <div class="slot" style="--i:${i}">
        <div class="slot-label"><span class="num">${POS_ROMAN[i]}</span><span>${esc(L.posLabels[i])}</span></div>
        <button type="button" class="card3d${flipped ? ' is-flipped' : ''}${rev ? ' is-reversed' : ''}" data-pos="${i}"
          aria-label="${esc(flipped ? L.flippedAria(L.posLabels[i], nm, rev ? L.reversed : L.upright) : L.unflippedAria(L.posLabels[i]))}">
          <span class="card3d-inner">
            <span class="face face-back"><span class="card-back-emblem"><i>✦</i><b>K · T</b><small>2027</small></span></span>
            <span class="face face-front">
              <span class="c-roman">${c.roman}</span>
              <span class="c-art">${tarotSvg(c.id, 'currentColor')}</span>
              <span class="c-name"><strong>${esc(nm)}</strong><span>${esc(nm2)}</span></span>
              <span class="c-orient">${rev ? esc(L.reversed) : esc(L.upright)}</span>
            </span>
          </span>
        </button>
      </div>`;
    }).join('');
    spread.querySelectorAll('.card3d').forEach((btn) => {
      btn.addEventListener('click', () => flipSlot(Number(btn.getAttribute('data-pos'))));
    });
    // force reflow so the deal animation replays
    void spread.offsetWidth;
    spread.classList.add('is-dealt');
    updateSpreadUI();
  }

  function updateSpreadUI() {
    const L = I18N[state.lang];
    const asked = document.getElementById('asked-line');
    if (asked) {
      if (state.question) { asked.hidden = false; asked.textContent = state.question; }
      else { asked.hidden = true; asked.textContent = ''; }
    }
    const flipAllBtn = document.getElementById('btn-flip-all');
    const allFlipped = state.flipped.every(Boolean);
    if (flipAllBtn) flipAllBtn.hidden = allFlipped;
    const hint = document.getElementById('spread-hint');
    if (hint) hint.textContent = allFlipped ? '' : L.spreadHint;
  }

  function flipSlot(i, silent) {
    if (!state.cards || state.flipped[i]) return;
    state.flipped[i] = true;
    const L = I18N[state.lang];
    const btn = document.querySelector(`.card3d[data-pos="${i}"]`);
    if (btn) {
      const pick = state.cards[i];
      btn.classList.add('is-flipped');
      btn.setAttribute('aria-label', L.flippedAria(L.posLabels[i], cardName(pick.card, state.lang), pick.reversed ? L.reversed : L.upright));
    }
    updateSpreadUI();
    if (state.flipped.every(Boolean) && !state.readingShown && !silent) {
      setTimeout(() => { if (state.cards && state.flipped.every(Boolean)) showReading(); }, 760);
    }
  }

  function playShuffleThen(cb) {
    const deck = document.getElementById('deck-stack');
    const spreadWrap = document.getElementById('spread-wrap');
    const drawPanel = document.getElementById('draw-panel');
    const reading = document.getElementById('reading');
    if (spreadWrap) spreadWrap.hidden = true;
    if (reading) { reading.hidden = true; reading.innerHTML = ''; }
    if (drawPanel) drawPanel.hidden = false;
    state.readingShown = false;
    state.busy = true;
    const shuffleMs = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 60 : 1250;
    if (deck) deck.classList.add('is-shuffling');
    setTimeout(() => {
      if (deck) deck.classList.remove('is-shuffling');
      state.busy = false;
      cb();
    }, shuffleMs);
  }

  function drawCards() {
    if (state.busy) return;
    const qEl = document.getElementById('question');
    state.question = qEl ? qEl.value.trim().slice(0, 80) : '';
    playShuffleThen(() => {
      state.cards = pickThree();
      state.flipped = [false, false, false];
      state.phase = 'dealt';
      state.readingShown = false;
      const drawPanel = document.getElementById('draw-panel');
      const spreadWrap = document.getElementById('spread-wrap');
      if (drawPanel) drawPanel.hidden = true;
      if (spreadWrap) spreadWrap.hidden = false;
      renderSpread();
      if (spreadWrap && spreadWrap.scrollIntoView) {
        setTimeout(() => spreadWrap.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
      }
    });
  }

  function flipAll() {
    if (!state.cards) return;
    const pending = [0, 1, 2].filter((i) => !state.flipped[i]);
    pending.forEach((i, k) => {
      setTimeout(() => flipSlot(i, k < pending.length - 1), k * 240);
    });
    const last = pending.length - 1;
    if (last >= 0) {
      setTimeout(() => {
        if (state.cards && state.flipped.every(Boolean) && !state.readingShown) showReading();
      }, last * 240 + 780);
    }
  }

  /* ------------------- reading ------------------- */
  function composeThread() {
    const lang = state.lang;
    const L = I18N[lang];
    const picks = state.cards;
    const [p0, p1, p2] = picks;
    const k0 = cardKw(p0.card, p0.reversed, lang)[0];
    const k1 = cardKw(p1.card, p1.reversed, lang)[0];
    const k2 = cardKw(p2.card, p2.reversed, lang)[0];
    const text = L.threadLine(
      cardName(p0.card, lang), k0,
      cardName(p1.card, lang), k1,
      cardName(p2.card, lang), k2
    );
    const revCount = picks.filter((p) => p.reversed).length;
    return { text, note: L.threadNote[revCount], revCount };
  }

  function showReading() {
    if (!state.cards) return;
    state.readingShown = true;
    renderReading();
    const reading = document.getElementById('reading');
    if (reading) {
      reading.hidden = false;
      setTimeout(() => reading.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
    updateSpreadUI();
  }

  function renderReading() {
    const lang = state.lang;
    const L = I18N[lang];
    const reading = document.getElementById('reading');
    if (!reading || !state.cards) return;
    const blocks = state.cards.map((pick, i) => {
      const c = pick.card;
      const rev = pick.reversed;
      const nm = cardName(c, lang);
      const kw = cardKw(c, rev, lang);
      const text = cardReading(c, rev, lang);
      const ep = cardEp(c, lang);
      const epSub = lang === 'ko' ? `${c.en} · ${c.roman}` : `${c.ko} · ${c.roman}`;
      return `
      <article class="r-block">
        <div class="r-meta">
          <div class="r-pos"><span class="r-idx">${pad2(i + 1)}</span><span class="r-pos-name">${esc(L.posNames[i])}</span></div>
          <h3 class="r-card">${esc(nm)}</h3>
          <p class="r-sub">“${esc(ep)}” · ${esc(epSub)}</p>
          <span class="r-orient${rev ? ' is-rev' : ''}">${rev ? L.reversed : L.upright}</span>
        </div>
        <div class="r-body">
          <ul class="r-kw">${kw.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>
          <p class="r-text">${esc(text)}</p>
          <p class="r-prompt">${esc(L.posPrompts[i])}</p>
        </div>
      </article>`;
    }).join('');

    const th = composeThread();
    reading.innerHTML = `
      <div class="reading-head">
        <p class="eyebrow">${esc(L.readingEyebrow)}</p>
        ${state.question ? `<p class="reading-q">“${esc(state.question)}”</p>` : ''}
      </div>
      ${blocks}
      <div class="thread">
        <p class="eyebrow">${esc(L.threadEyebrow)}</p>
        <p class="thread-text">${esc(th.text)}</p>
        <p class="thread-note">${esc(th.note)}</p>
        <span class="thread-watermark" aria-hidden="true">2027</span>
      </div>
      <div class="actions">
        <button type="button" class="btn btn-ink" id="btn-save">${esc(L.btnSave)}</button>
        <button type="button" class="btn btn-outline" id="btn-copy">${esc(L.btnCopy)}</button>
        <button type="button" class="btn btn-outline" id="btn-share">${esc(L.btnShare)}</button>
        <button type="button" class="btn btn-text" id="btn-again">${esc(L.btnAgain)}</button>
      </div>
      <div class="share-preview">
        <canvas id="share-canvas" width="1080" height="1350" aria-label="${esc(L.previewCap)}"></canvas>
        <span class="cap">${esc(L.previewCap)}</span>
      </div>`;

    const saveBtn = reading.querySelector('#btn-save');
    const copyBtn = reading.querySelector('#btn-copy');
    const shareBtn = reading.querySelector('#btn-share');
    const againBtn = reading.querySelector('#btn-again');
    if (saveBtn) saveBtn.addEventListener('click', saveImage);
    if (copyBtn) copyBtn.addEventListener('click', copyReport);
    if (shareBtn) shareBtn.addEventListener('click', shareReport);
    if (againBtn) againBtn.addEventListener('click', () => { drawCards(); });

    drawShareCard();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { if (state.readingShown) drawShareCard(); });
    }
  }

  /* ------------------- Canvas share card (1080×1350) ------------------- */
  const SERIF_KR = "'Noto Serif KR', 'Nanum Myeongjo', 'Malgun Gothic', serif";
  const SERIF_EN = "'Cormorant Garamond', 'Noto Serif KR', Georgia, serif";
  const SANS = "'Noto Sans KR', 'Pretendard', 'Malgun Gothic', 'Segoe UI', sans-serif";
  const PAPER = '#f2ede2';
  const INK = '#14130f';
  const MUTED = '#6b6559';
  const SEAL = '#a63526';
  const CARD_INK = '#161510';
  const CARD_IVORY = '#efe6d0';
  const CARD_BRASS = '#c9a765';

  const artCache = {};
  function loadArtImage(id, color) {
    const key = id + '|' + color;
    if (artCache[key]) return artCache[key];
    artCache[key] = new Promise((resolve) => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200" fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round">${(ART[id] || '').replace(/currentColor/g, color)}</svg>`;
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
    return artCache[key];
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Wrap text; works for space-delimited English and Korean sentences; breaks long tokens by char.
  function wrapLines(ctx, text, maxW) {
    const str = String(text || '').trim();
    if (!str) return [];
    const words = str.split(/\s+/);
    const tokens = []; // {t, glue} — glue=true joins to previous piece without a space (mid-word split)
    words.forEach((w) => {
      if (ctx.measureText(w).width <= maxW) { tokens.push({ t: w, glue: false }); return; }
      let rest = w, first = true;
      while (rest.length > 0) {
        let cut = rest.length;
        while (cut > 1 && ctx.measureText(rest.slice(0, cut)).width > maxW) cut--;
        tokens.push({ t: rest.slice(0, cut), glue: !first });
        rest = rest.slice(cut);
        first = false;
      }
    });
    const lines = [];
    let line = '';
    tokens.forEach((tk) => {
      if (!line) { line = tk.t; return; }
      const test = tk.glue ? line + tk.t : line + ' ' + tk.t;
      if (ctx.measureText(test).width <= maxW) line = test;
      else { lines.push(line); line = tk.t; }
    });
    if (line) lines.push(line);
    return lines;
  }
  function drawWrapped(ctx, text, cx, y, maxW, lineH, maxLines) {
    let lines = wrapLines(ctx, text, maxW);
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      let last = lines[maxLines - 1];
      while (last.length > 1 && ctx.measureText(last + '…').width > maxW) last = last.slice(0, -1);
      lines[maxLines - 1] = last.replace(/[\s,.;:]+$/, '') + '…';
    }
    lines.forEach((ln, i) => ctx.fillText(ln, cx, y + i * lineH));
    return lines.length;
  }
  // Manual letter-spacing aware text
  function tracked(ctx, text, x, y, spacing, align) {
    const chars = Array.from(String(text));
    let total = 0;
    const widths = chars.map((ch) => { const w = ctx.measureText(ch).width; total += w + spacing; return w; });
    total -= spacing;
    let cur = x;
    if (align === 'center') cur = x - total / 2;
    else if (align === 'right') cur = x - total;
    const prevAlign = ctx.textAlign;
    ctx.textAlign = 'left';
    chars.forEach((ch, i) => { ctx.fillText(ch, cur, y); cur += widths[i] + spacing; });
    ctx.textAlign = prevAlign;
    return total;
  }
  function seededRandom(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }

  let shareSeq = 0;
  async function drawShareCard() {
    if (!state.cards) return;
    const cv = document.getElementById('share-canvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const seq = ++shareSeq;
    const lang = state.lang;
    const L = I18N[lang];
    const picks = state.cards;
    const W = 1080, H = 1350;

    // Ensure fonts are loaded before measuring
    if (document.fonts && document.fonts.load) {
      try {
        await Promise.all([
          document.fonts.load('700 40px "Noto Serif KR"', '가나다'),
          document.fonts.load('600 40px "Noto Serif KR"', '가나다'),
          document.fonts.load('900 40px "Noto Serif KR"', '가나다'),
          document.fonts.load('700 40px "Cormorant Garamond"', 'K'),
          document.fonts.load('italic 600 40px "Cormorant Garamond"', 'K'),
          document.fonts.load('500 40px "Noto Sans KR"', '가나다')
        ]);
      } catch (e) { /* fonts may be unavailable offline — fallback still renders */ }
    }
    const imgs = await Promise.all(picks.map((p) => loadArtImage(p.card.id, CARD_IVORY)));
    if (seq !== shareSeq) return;

    // Paper
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, W, H);
    // Grain
    const rnd = seededRandom(2027);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(20,19,15,.035)' : 'rgba(255,255,255,.05)';
      const x = rnd() * W, y = rnd() * H, r = 0.8 + rnd() * 1.4;
      ctx.fillRect(x, y, r, r);
    }
    // Frame
    ctx.strokeStyle = 'rgba(20,19,15,.85)';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, W - 80, H - 80);
    ctx.strokeStyle = 'rgba(20,19,15,.22)';
    ctx.lineWidth = 1;
    ctx.strokeRect(52, 52, W - 104, H - 104);

    // Masthead
    ctx.fillStyle = INK;
    ctx.textBaseline = 'alphabetic';
    ctx.font = `700 30px ${SERIF_EN}`;
    ctx.textAlign = 'left';
    tracked(ctx, 'K-TAROT 2027', 86, 104, 2, 'left');
    ctx.font = `600 15px ${SANS}`;
    ctx.fillStyle = MUTED;
    tracked(ctx, L.card.shareKicker, 994, 102, 3.4, 'right');
    ctx.strokeStyle = 'rgba(20,19,15,.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(86, 124); ctx.lineTo(994, 124); ctx.stroke();

    // Question
    if (state.question) {
      ctx.fillStyle = MUTED;
      ctx.font = `700 13px ${SANS}`;
      tracked(ctx, L.card.questionTag, W / 2, 162, 4, 'center');
      ctx.fillStyle = INK;
      ctx.font = lang === 'ko' ? `italic 600 32px ${SERIF_KR}` : `italic 600 38px ${SERIF_EN}`;
      ctx.textAlign = 'center';
      const qLines = wrapLines(ctx, '“' + state.question + '”', 820).slice(0, 2);
      qLines.forEach((ln, i) => ctx.fillText(ln, W / 2, 204 + i * 44));
    }

    // Card row geometry
    const cardW = 252, cardH = 378, gap = 36;
    const rowW = cardW * 3 + gap * 2;
    const startX = (W - rowW) / 2;
    const cardY = 330;
    const labelY = 308;

    picks.forEach((pick, i) => {
      const c = pick.card;
      const x = startX + i * (cardW + gap);
      // Slot label
      ctx.fillStyle = SEAL;
      ctx.font = `italic 600 24px ${SERIF_EN}`;
      ctx.textAlign = 'center';
      const numTxt = POS_ROMAN[i];
      const posTxt = L.card.posShort[i];
      ctx.fillStyle = INK;
      ctx.font = `700 17px ${SANS}`;
      const posW = ctx.measureText(posTxt).width;
      ctx.font = `italic 600 24px ${SERIF_EN}`;
      const numW = ctx.measureText(numTxt).width;
      const fullW = numW + 10 + posW;
      const lx = x + cardW / 2 - fullW / 2;
      ctx.textAlign = 'left';
      ctx.fillStyle = SEAL;
      ctx.font = `italic 600 24px ${SERIF_EN}`;
      ctx.fillText(numTxt, lx, labelY);
      ctx.fillStyle = INK;
      ctx.font = `700 17px ${SANS}`;
      tracked(ctx, posTxt, lx + numW + 10, labelY - 1, 2.2, 'left');

      // Card body
      ctx.save();
      ctx.shadowColor = 'rgba(20,19,15,.22)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 10;
      roundRect(ctx, x, cardY, cardW, cardH, 8);
      ctx.fillStyle = CARD_INK;
      ctx.fill();
      ctx.restore();
      // inner brass frame
      roundRect(ctx, x + 9, cardY + 9, cardW - 18, cardH - 18, 4);
      ctx.strokeStyle = 'rgba(201,167,101,.42)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Roman
      ctx.fillStyle = CARD_BRASS;
      ctx.font = `600 22px ${SERIF_EN}`;
      ctx.textAlign = 'center';
      tracked(ctx, c.roman, x + cardW / 2, cardY + 44, 3, 'center');

      // Artwork
      const artSize = 198;
      const artX = x + (cardW - artSize) / 2;
      const artY = cardY + 62;
      const img = imgs[i];
      if (img) {
        ctx.save();
        ctx.translate(artX + artSize / 2, artY + artSize / 2);
        if (pick.reversed) ctx.rotate(Math.PI);
        ctx.drawImage(img, -artSize / 2, -artSize / 2, artSize, artSize);
        ctx.restore();
      }

      // Name
      const nm = cardName(c, lang);
      ctx.fillStyle = CARD_IVORY;
      ctx.textAlign = 'center';
      let nameSize = lang === 'ko' ? 28 : 32;
      const nameFont = (sz) => (lang === 'ko' ? `700 ${sz}px ${SERIF_KR}` : `600 ${sz}px ${SERIF_EN}`);
      ctx.font = nameFont(nameSize);
      while (nameSize > 18 && ctx.measureText(nm).width > cardW - 30) { nameSize -= 1; ctx.font = nameFont(nameSize); }
      ctx.fillText(nm, x + cardW / 2, cardY + cardH - 62);
      const sub = lang === 'ko' ? c.en : c.ko;
      ctx.fillStyle = 'rgba(239,230,208,.6)';
      ctx.font = lang === 'ko' ? `italic 500 18px ${SERIF_EN}` : `500 17px ${SERIF_KR}`;
      ctx.fillText(sub, x + cardW / 2, cardY + cardH - 36);

      // Orientation tag
      const ori = pick.reversed ? L.card.reversed : L.card.upright;
      ctx.font = `700 11px ${SANS}`;
      const oriW = 30;
      let ow = 0;
      Array.from(ori).forEach((ch) => { ow += ctx.measureText(ch).width + oriW * 0.1; });
      const boxW = ow + 26, boxH = 22;
      const bx = x + cardW / 2 - boxW / 2, by = cardY + cardH - 26;
      ctx.strokeStyle = pick.reversed ? 'rgba(224,138,120,.8)' : 'rgba(201,167,101,.55)';
      ctx.lineWidth = 1;
      ctx.strokeRect(bx, by, boxW, boxH);
      ctx.fillStyle = pick.reversed ? '#e08a78' : CARD_BRASS;
      tracked(ctx, ori, x + cardW / 2, by + 15, oriW * 0.1, 'center');
    });

    // Thread
    const th = composeThread();
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.font = lang === 'ko' ? `700 38px ${SERIF_KR}` : `600 42px ${SERIF_EN}`;
    const thLines = wrapLines(ctx, th.text, 860).slice(0, 3);
    const thStart = 806;
    thLines.forEach((ln, i) => ctx.fillText(ln, W / 2, thStart + i * (lang === 'ko' ? 56 : 50)));

    // Note
    ctx.fillStyle = MUTED;
    ctx.font = lang === 'ko' ? `500 20px ${SANS}` : `500 22px ${SANS}`;
    const noteY = thStart + thLines.length * (lang === 'ko' ? 56 : 50) + 6;
    ctx.fillText(th.note, W / 2, noteY);

    // Watermark
    ctx.save();
    ctx.font = `700 240px ${SERIF_EN}`;
    ctx.textAlign = 'center';
    ctx.strokeStyle = 'rgba(20,19,15,.08)';
    ctx.lineWidth = 2;
    ctx.strokeText('2027', W / 2, 1198);
    ctx.restore();

    // Seal stamp
    ctx.save();
    const sx = 916, sy = 1058, ss = 84;
    ctx.translate(sx, sy);
    ctx.rotate(-5 * Math.PI / 180);
    ctx.fillStyle = SEAL;
    ctx.fillRect(-ss / 2, -ss / 2, ss, ss);
    ctx.strokeStyle = 'rgba(242,237,226,.55)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-ss / 2 + 6, -ss / 2 + 6, ss - 12, ss - 12);
    ctx.fillStyle = PAPER;
    ctx.textAlign = 'center';
    ctx.font = `700 27px ${SERIF_EN}`;
    ctx.fillText('2027', 0, 9);
    ctx.restore();
    ctx.fillStyle = INK;
    ctx.font = `italic 600 18px ${SERIF_EN}`;
    ctx.textAlign = 'right';
    ctx.fillText('K-Tarot 2027', 994, 1140);
    ctx.fillStyle = MUTED;
    ctx.font = `500 12px ${SANS}`;
    tracked(ctx, lang === 'ko' ? '신년 타로 리딩' : 'NEW YEAR READING', 994, 1160, 2, 'right');

    // Footer
    ctx.strokeStyle = 'rgba(20,19,15,.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(86, 1214); ctx.lineTo(994, 1214); ctx.stroke();
    ctx.fillStyle = MUTED;
    ctx.font = `500 16px ${SANS}`;
    ctx.textAlign = 'left';
    tracked(ctx, L.card.footerUrl, 86, 1252, 1.4, 'left');
    ctx.textAlign = 'right';
    tracked(ctx, L.card.footerTag, 994, 1252, 2.6, 'right');
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(107,101,89,.85)';
    ctx.font = `italic 500 18px ${SERIF_EN}`;
    ctx.fillText(lang === 'ko' ? '오락과 자기성찰을 위한 무료 도구 · 자유롭게 공유해 보세요' : 'A free tool for reflection & fun · Share it freely', W / 2, 1282);
  }

  /* ------------------- Save / copy / share ------------------- */
  function saveImage() {
    const cv = document.getElementById('share-canvas');
    if (!cv) return;
    const L = I18N[state.lang];
    const fname = 'k-tarot-2027.png';
    const download = (href, revoke) => {
      const a = document.createElement('a');
      a.href = href; a.download = fname;
      document.body.appendChild(a); a.click(); a.remove();
      if (revoke) setTimeout(() => URL.revokeObjectURL(href), 5000);
    };
    try {
      if (cv.toBlob) {
        cv.toBlob((blob) => {
          if (!blob) { toast(L.toastSaveFail); return; }
          download(URL.createObjectURL(blob), true);
          toast(L.toastSaved);
        }, 'image/png');
      } else {
        download(cv.toDataURL('image/png'), false);
        toast(L.toastSaved);
      }
    } catch (e) { toast(L.toastSaveFail); }
  }

  function buildReportText() {
    const lang = state.lang;
    const L = I18N[lang];
    const lines = [];
    lines.push(lang === 'ko' ? `✦ ${L.copyTitle} ✦` : `✦ ${L.copyTitle} ✦`);
    if (state.question) lines.push(`${L.copyQuestion}: ${state.question}`);
    state.cards.forEach((pick, i) => {
      const c = pick.card;
      const ori = pick.reversed ? L.reversed : L.upright;
      lines.push('');
      lines.push(`[${L.posLabels[i]}] ${cardName(c, lang)} (${ori}) — “${cardEp(c, lang)}”`);
      lines.push(cardKw(c, pick.reversed, lang).join(' · '));
      lines.push(cardReading(c, pick.reversed, lang));
    });
    const th = composeThread();
    lines.push('');
    lines.push(`[${L.copyThread}] ${th.text}`);
    lines.push(th.note);
    lines.push('');
    lines.push(`${L.copyFooter} · ${CONFIG.siteUrl}`);
    return lines.join('\n');
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } finally { ta.remove(); }
  }

  async function copyReport() {
    const L = I18N[state.lang];
    const text = buildReportText();
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else fallbackCopy(text);
      toast(L.toastCopied);
    } catch (e) {
      try { fallbackCopy(text); toast(L.toastCopied); }
      catch (e2) { toast(L.toastCopyFail); }
    }
  }

  async function shareReport() {
    const L = I18N[state.lang];
    const text = buildReportText();
    if (navigator.share) {
      try {
        await navigator.share({ title: L.docTitle, text, url: CONFIG.siteUrl });
        toast(L.toastShared);
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text + '\n' + CONFIG.siteUrl);
      else fallbackCopy(text + '\n' + CONFIG.siteUrl);
      toast(L.toastShareFallback);
    } catch (e) { toast(L.toastCopyFail); }
  }

  /* ------------------- Language ------------------- */
  function updateSupport() {
    const L = I18N[state.lang];
    const btn = document.getElementById('support-link');
    if (!btn) return;
    if (CONFIG.supportUrl) {
      btn.href = CONFIG.supportUrl;
      btn.target = '_blank';
      btn.rel = 'noopener';
      btn.classList.remove('is-placeholder');
      btn.removeAttribute('aria-disabled');
      btn.textContent = L.supportBtn;
    } else {
      btn.href = '#';
      btn.classList.add('is-placeholder');
      btn.setAttribute('aria-disabled', 'true');
      btn.textContent = L.supportBtnPending;
    }
  }

  function setLang(lang) {
    if (!I18N[lang]) lang = 'ko';
    state.lang = lang;
    document.documentElement.lang = lang;
    document.title = I18N[lang].docTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', I18N[lang].metaDesc);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = I18N[lang][key];
      if (typeof val === 'string') el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = I18N[lang][key];
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });
    document.querySelectorAll('.lang-btn').forEach((b) => {
      const on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { localStorage.setItem('ktarot_lang', lang); } catch (e) { /* ignore */ }
    updateSupport();
    // Re-render dynamic parts preserving state
    const spreadWrap = document.getElementById('spread-wrap');
    if (state.cards && spreadWrap && !spreadWrap.hidden) {
      renderSpread();
    }
    if (state.readingShown) {
      renderReading();
    }
  }

  /* ------------------- Init ------------------- */
  function init() {
    const questionEl = document.getElementById('question');
    if (questionEl) {
      questionEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); drawCards(); }
      });
    }
    const drawBtn = document.getElementById('btn-draw');
    if (drawBtn) drawBtn.addEventListener('click', drawCards);
    const flipAllBtn = document.getElementById('btn-flip-all');
    if (flipAllBtn) flipAllBtn.addEventListener('click', flipAll);
    const redrawBtn = document.getElementById('btn-redraw');
    if (redrawBtn) redrawBtn.addEventListener('click', () => {
      if (questionEl) { state.question = questionEl.value.trim(); }
      drawCards();
    });
    const qBtn = document.getElementById('btn-question');
    if (qBtn) qBtn.addEventListener('click', () => {
      const spreadWrap = document.getElementById('spread-wrap');
      const reading = document.getElementById('reading');
      const drawPanel = document.getElementById('draw-panel');
      if (spreadWrap) spreadWrap.hidden = true;
      if (reading) { reading.hidden = true; reading.innerHTML = ''; }
      if (drawPanel) drawPanel.hidden = false;
      state.readingShown = false;
      if (questionEl) { questionEl.focus(); questionEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });
    const supportBtn = document.getElementById('support-link');
    if (supportBtn) {
      supportBtn.addEventListener('click', (e) => {
        if (!CONFIG.supportUrl) { e.preventDefault(); toast(I18N[state.lang].toastSupportSoon); }
      });
    }
    const backTop = document.getElementById('back-top');
    if (backTop) backTop.addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.addEventListener('click', () => setLang(b.getAttribute('data-lang')));
    });
    // cross links from CONFIG
    document.querySelectorAll('a[href*="k-saju-oracle"]').forEach((a) => { a.href = CONFIG.links.saju; });
    document.querySelectorAll('a[href*="year-reset-card-2027"]').forEach((a) => { a.href = CONFIG.links.reset; });

    let saved = null;
    try { saved = localStorage.getItem('ktarot_lang'); } catch (e) { /* ignore */ }
    const navLang = (navigator.language || 'ko').toLowerCase();
    const initial = (saved === 'ko' || saved === 'en') ? saved : (navLang.indexOf('ko') === 0 ? 'ko' : 'en');
    setLang(initial);
  }

  // Expose for debugging / tests
  window.KTarot = {
    state,
    pickThree,
    composeThread,
    drawShareCard,
    drawCards,
    flipSlot,
    flipAll,
    setLang,
    CONFIG
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
