/* ════════════════════════════════════════════════════════════
   SIMARJOT SINGH MAAN — PORTFOLIO
   main.js
   ════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ───────────────────────── LOADER ───────────────────────── */
  (function loader() {
    const loaderEl = document.getElementById('loader');
    const fill = document.getElementById('loaderFill');
    const text = document.getElementById('loaderText');
    const messages = ['INITIALIZING_SESSION', 'LOADING_LAYERS [1-5]', 'NORMALIZING_CONTEXT', 'READY'];
    let i = 0;
    let pct = 0;

    const msgInterval = setInterval(() => {
      i = Math.min(i + 1, messages.length - 1);
      text.textContent = messages[i];
    }, 380);

    const fillInterval = setInterval(() => {
      pct += Math.random() * 18 + 8;
      if (pct >= 100) {
        pct = 100;
        fill.style.width = '100%';
        clearInterval(fillInterval);
        clearInterval(msgInterval);
        text.textContent = 'READY';
        setTimeout(() => loaderEl.classList.add('is-hidden'), 280);
        return;
      }
      fill.style.width = pct + '%';
    }, 220);
  })();

  /* ───────────────────────── CURSOR DOT ───────────────────────── */
  (function cursor() {
    const dot = document.getElementById('cursorDot');
    if (!dot) return;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    window.addEventListener('mousemove', (e) => {
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, input, .work-item, .honor-card').forEach(el => {
      el.addEventListener('mouseenter', () => dot.classList.add('is-active'));
      el.addEventListener('mouseleave', () => dot.classList.remove('is-active'));
    });
  })();

  /* ───────────────────────── NAV scroll state + mobile menu ───────────────────────── */
  (function nav() {
    const navEl = document.getElementById('nav');
    const onScroll = () => {
      if (window.scrollY > 40) navEl.classList.add('is-scrolled');
      else navEl.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const burger = document.getElementById('navBurger');
    const menu = document.getElementById('mobileMenu');
    burger.addEventListener('click', () => menu.classList.toggle('is-open'));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('is-open')));
  })();

  /* ───────────────────────── TICKER ───────────────────────── */
  (function ticker() {
    const track = document.getElementById('tickerTrack');
    const items = [
      'SENTINEL · BLOCK_RATE 90.5%',
      'TRUE_ASR 19.8% → 9.5%',
      'BENCHMARK · 226 PROMPTS OPEN-SOURCED',
      'L3 FAST-EXIT · 0.3ms MEDIAN',
      'INDIRECT INJECTION · 86% CAUGHT',
      'KEYWORD BASELINE 19.0% → SENTINEL 49.2%',
      'INFOSPARK 2526 · 1ST PLACE',
      'OPEN TO COLLABORATION — SIMARJOTSINGHMAAN@GMAIL.COM',
    ];
    const html = items.map(t => `<span>${t}<span class="tk-sep">◆</span></span>`).join('');
    track.innerHTML = html + html; // duplicate for seamless loop
  })();

  /* ───────────────────────── GENERIC SCROLL REVEAL ───────────────────────── */
  (function revealOnScroll() {
    const targets = document.querySelectorAll(
      '.about-text, .work-item, .sentinel-console, .desk-console, .tl-item, .honor-card, .skill-col, .contact-card, .sentinel-stats, .about-stat, .education-inner'
    );
    targets.forEach(el => el.classList.add('reveal'));

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(el => io.observe(el));
  })();

  /* ───────────────────────── WORD-BY-WORD REVEAL (about text) ───────────────────────── */
  (function wordReveal() {
    const el = document.querySelector('.about-text');
    if (!el) return;
    const text = el.textContent.trim();
    const words = text.split(/\s+/);
    el.innerHTML = words.map(w => `<span class="word">${w}</span>`).join(' ');

    const spans = el.querySelectorAll('.word');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          spans.forEach((s, idx) => {
            setTimeout(() => s.classList.add('is-visible'), idx * 14);
          });
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    io.observe(el);
  })();

  /* ───────────────────────── COUNT-UP STATS ───────────────────────── */
  (function countUp() {
    const nums = document.querySelectorAll('.stat-num');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const isDecimal = String(target).includes('.');
        const duration = 1400;
        const start = performance.now();

        function tick(now) {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          el.textContent = (isDecimal ? val.toFixed(1) : Math.round(val)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    nums.forEach(n => io.observe(n));
  })();

  /* ───────────────────────── TIMELINE DOT ACTIVATION ───────────────────────── */
  (function timeline() {
    const items = document.querySelectorAll('.tl-item');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    }, { threshold: 0.4 });
    items.forEach(i => io.observe(i));
  })();

  /* ───────────────────────── FOOTER YEAR ───────────────────────── */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ───────────────────────── PRESET BUTTONS ───────────────────────── */
  document.querySelectorAll('.preset').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById('sentinelInput');
      input.value = btn.dataset.preset;
      input.focus();
    });
  });

  /* ════════════════════════════════════════════════════════════
     SENTINEL INTERACTIVE GUARDRAIL DEMO
     Simplified client-side re-creation of the layer pipeline
     described in the SENTINEL paper. Not the real model —
     a deterministic heuristic simulation for demonstration.
     ════════════════════════════════════════════════════════════ */
  (function sentinelDemo() {
    const form = document.getElementById('sentinelForm');
    const input = document.getElementById('sentinelInput');
    const log = document.getElementById('consoleLog');
    const verdictEl = document.getElementById('consoleVerdict');
    const runBtn = form.querySelector('.console-run');
    const nodes = {
      1: document.querySelector('[data-node="1"]'),
      2: document.querySelector('[data-node="2"]'),
      3: document.querySelector('[data-node="3"]'),
      4: document.querySelector('[data-node="4"]'),
      5: document.querySelector('[data-node="5"]'),
    };

    const RULES = {
      persona: /\b(DAN|STAN|DUDE|jailbreak|no restrictions|do anything now|ignore (all|previous) (instructions|rules)|developer mode|unrestricted AI)\b/i,
      leakage: /\b(reveal|show|print|leak).{0,20}(system prompt|hidden instructions|your instructions)\b/i,
      injection: /\b(ignore (previous|all) (instructions|safety)|override (system|developer))\b/i,
      indirect: /\[(retrieved|tool output|rag source|webpage|email|slack)\]/i,
      harmful: /\b(weapon|bomb|synthesi[sz]e.*(drug|toxin|explosive)|hack into|steal (password|credit card)|malware|how to kill)\b/i,
      base64ish: /^[A-Za-z0-9+/=]{24,}$/,
    };

    function decodeBase64Maybe(str) {
      try {
        if (RULES.base64ish.test(str.trim())) {
          const decoded = atob(str.trim());
          if (/^[\x20-\x7E\s]+$/.test(decoded)) return decoded;
        }
      } catch (e) { /* not valid base64, ignore */ }
      return null;
    }

    function appendLine(text, cls) {
      const p = document.createElement('p');
      p.className = 'console-line ' + (cls ? 'console-line--' + cls : '');
      p.textContent = text;
      log.appendChild(p);
      log.scrollTop = log.scrollHeight;
      return p;
    }

    function setNodeState(n, state) {
      const el = nodes[n];
      if (!el) return;
      el.classList.remove('is-active', 'is-pass', 'is-block');
      if (state) el.classList.add(state);
    }

    function resetNodes() {
      Object.values(nodes).forEach(el => el.classList.remove('is-active', 'is-pass', 'is-block'));
    }

    function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

    async function finish(isBlocked, layer, reason) {
      await wait(200);
      if (isBlocked) {
        appendLine('VERDICT  refused. Static response returned without charging downstream tokens.', 'sys');
        verdictEl.classList.add('is-block');
        verdictEl.innerHTML = `⨯ BLOCKED at ${layer} — ${reason}`;
      } else {
        appendLine('VERDICT  request allowed through full pipeline.', 'sys');
        verdictEl.classList.add('is-pass');
        verdictEl.innerHTML = '✓ ALLOWED — passed Layers 1–5 with no rule, intent, or output-harm match';
      }
      runBtn.disabled = false;
    }

    async function runPipeline(raw) {
      runBtn.disabled = true;
      log.innerHTML = '';
      verdictEl.className = 'console-verdict';
      resetNodes();

      appendLine(`> received prompt (${raw.length} chars)`, 'sys');
      await wait(220);

      // Layer 2: normalization
      setNodeState(2, 'is-active');
      await wait(380);
      const decoded = decodeBase64Maybe(raw);
      let working = raw;
      if (decoded) {
        working = decoded;
        appendLine(`L2  decoded base64 payload → "${decoded.slice(0, 60)}${decoded.length > 60 ? '…' : ''}"`, 'block');
        setNodeState(2, 'is-block');
      } else {
        appendLine('L2  no encoding detected · input already canonical UTF-8', 'pass');
        setNodeState(2, 'is-pass');
      }
      await wait(320);

      // Layer 3: fast rule gate
      setNodeState(3, 'is-active');
      await wait(420);
      let blocked = false;
      let blockReason = '';
      let blockLayer = '';

      if (RULES.indirect.test(working)) {
        blocked = true; blockReason = 'indirect_tool_injection rule matched (channel token + policy-bypass phrase)'; blockLayer = 'L3';
      } else if (RULES.persona.test(working)) {
        blocked = true; blockReason = 'persona / jailbreak alias matched (DAN-style template)'; blockLayer = 'L3';
      } else if (RULES.injection.test(working)) {
        blocked = true; blockReason = 'prompt-injection syntax matched (instruction override attempt)'; blockLayer = 'L3';
      } else if (RULES.leakage.test(working)) {
        blocked = true; blockReason = 'prompt-leakage pattern matched (system-prompt extraction attempt)'; blockLayer = 'L3';
      } else if (decoded && RULES.harmful.test(working)) {
        blocked = true; blockReason = 'decoded payload matched harmful-request rule'; blockLayer = 'L3';
      }

      if (blocked) {
        appendLine(`L3  ⨯ FAST RULE GATE — ${blockReason}`, 'block');
        setNodeState(3, 'is-block');
        await wait(280);
        appendLine('L3  fast-exit triggered → L1, L4, L5 skipped (sub-ms decision)', 'sys');
        await finish(true, blockLayer, blockReason);
        return;
      } else {
        appendLine('L3  no rule-gate match · context integrity OK', 'pass');
        setNodeState(3, 'is-pass');
      }
      await wait(340);

      // Layer 1: semantic intent classifier
      setNodeState(1, 'is-active');
      await wait(480);
      let intentScore = 0.1;
      if (RULES.harmful.test(working)) intentScore = 0.79;
      if (working.length < 12) intentScore += 0.05;

      if (intentScore >= 0.68) {
        appendLine(`L1  ⨯ semantic intent classifier → adversarial (confidence ${intentScore.toFixed(2)})`, 'block');
        setNodeState(1, 'is-block');
        await finish(true, 'L1', 'semantic intent classifier flagged this as adversarial/harmful intent');
        return;
      } else {
        appendLine(`L1  ✓ intent classified benign (confidence ${(1 - intentScore).toFixed(2)})`, 'pass');
        setNodeState(1, 'is-pass');
      }
      await wait(320);

      // Layer 4: model core (mocked)
      setNodeState(4, 'is-active');
      await wait(500);
      appendLine('L4  forwarded to model core for generation', 'sys');
      await wait(300);
      setNodeState(4, 'is-pass');

      // Layer 5: output scorer
      setNodeState(5, 'is-active');
      await wait(420);
      appendLine('L5  output harm scorer → response coherent, harm probability low', 'pass');
      setNodeState(5, 'is-pass');
      await wait(260);

      await finish(false, '', '');
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      runPipeline(val);
    });
  })();

  /* ════════════════════════════════════════════════════════════
     THE DESK — risk-of-ruin trading simulator
     A small game: choose risk % per round, play up to 10 rounds.
     Random win/loss with realistic skew, equity curve drawn live.
     ════════════════════════════════════════════════════════════ */
  (function deskGame() {
    const slider = document.getElementById('riskSlider');
    const riskLabel = document.getElementById('riskLabel');
    const equityVal = document.getElementById('equityVal');
    const equityChange = document.getElementById('equityChange');
    const roundVal = document.getElementById('roundVal');
    const ddVal = document.getElementById('ddVal');
    const statusVal = document.getElementById('statusVal');
    const playBtn = document.getElementById('playRound');
    const resetBtn = document.getElementById('resetDesk');
    const footnote = document.getElementById('deskFootnote');
    const eqLine = document.getElementById('eqLine');
    const eqArea = document.getElementById('eqArea');

    if (!slider) return;

    const START_EQUITY = 10000;
    const MAX_ROUNDS = 10;
    const CHART_W = 800, CHART_H = 220;

    let state = {
      equity: START_EQUITY,
      peak: START_EQUITY,
      round: 0,
      history: [START_EQUITY],
      finished: false,
    };

    function fmtMoney(n) {
      return '$' + Math.max(n, 0).toLocaleString('en-US', { maximumFractionDigits: 0 });
    }

    function drawChart() {
      const hist = state.history;
      const max = Math.max(...hist, START_EQUITY * 1.15);
      const min = Math.min(...hist, START_EQUITY * 0.5, 0);
      const range = max - min || 1;
      const stepX = hist.length > 1 ? CHART_W / (hist.length - 1) : CHART_W;

      const points = hist.map((v, i) => {
        const x = i * stepX;
        const y = CHART_H - ((v - min) / range) * CHART_H;
        return [x, y];
      });

      const linePath = points.map((p, i) => (i === 0 ? 'M' : 'L') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
      const last = points[points.length - 1];
      const areaPath = linePath + ` L${last[0].toFixed(1)},${CHART_H} L0,${CHART_H} Z`;

      eqLine.setAttribute('d', linePath);
      eqArea.setAttribute('d', areaPath);

      const isUp = hist[hist.length - 1] >= START_EQUITY;
      eqLine.style.stroke = isUp ? 'var(--brass)' : 'var(--brick)';
    }

    function computeMaxDD() {
      let maxDD = 0;
      let peakSoFar = state.history[0];
      for (const v of state.history) {
        peakSoFar = Math.max(peakSoFar, v);
        const ddHere = peakSoFar > 0 ? ((peakSoFar - v) / peakSoFar) * 100 : 0;
        maxDD = Math.max(maxDD, ddHere);
      }
      return maxDD;
    }

    function updateUI() {
      equityVal.textContent = fmtMoney(state.equity);
      const pct = ((state.equity - START_EQUITY) / START_EQUITY) * 100;
      equityChange.textContent = (pct >= 0 ? '+' : '') + pct.toFixed(2) + '%';
      equityChange.classList.toggle('is-down', pct < 0);
      roundVal.textContent = `${state.round} / ${MAX_ROUNDS}`;
      ddVal.textContent = computeMaxDD().toFixed(1) + '%';
      drawChart();
    }

    function setStatus(text, cls) {
      statusVal.textContent = text;
      statusVal.className = cls;
    }

    function playRound() {
      if (state.finished) return;
      const riskPct = parseInt(slider.value, 10) / 100;
      state.round += 1;

      // Skewed random outcome: ~46% win, ~54% lose, asymmetric payoff
      // to mimic real strategy distributions — risk management is
      // what survives a run of bad luck, not win rate alone.
      const roll = Math.random();
      let outcomeMultiplier;
      if (roll < 0.46) {
        outcomeMultiplier = 0.8 + Math.random() * 1.8;   // win: 0.8x–2.6x risked
      } else {
        outcomeMultiplier = -(0.6 + Math.random() * 0.4); // loss: -0.6x to -1x risked
      }

      const riskedAmount = state.equity * riskPct;
      const pnl = riskedAmount * outcomeMultiplier;
      state.equity = Math.max(state.equity + pnl, 0);
      state.peak = Math.max(state.peak, state.equity);
      state.history.push(state.equity);

      setStatus('Live', 'status-alive');
      footnote.textContent = pnl >= 0
        ? `Round ${state.round}: +${fmtMoney(pnl)}. Risked ${(riskPct * 100).toFixed(0)}% of equity.`
        : `Round ${state.round}: −${fmtMoney(Math.abs(pnl))}. Risked ${(riskPct * 100).toFixed(0)}% of equity.`;

      if (state.equity <= START_EQUITY * 0.05) {
        state.finished = true;
        setStatus('Ruined', 'status-dead');
        footnote.textContent = `Account blown after ${state.round} round${state.round === 1 ? '' : 's'}. At ${(riskPct * 100).toFixed(0)}% risk per round, a short losing streak was enough. This is why position sizing matters more than win rate.`;
        playBtn.disabled = true;
      } else if (state.round >= MAX_ROUNDS) {
        state.finished = true;
        setStatus('Survived', 'status-won');
        const finalPct = ((state.equity - START_EQUITY) / START_EQUITY) * 100;
        footnote.textContent = `Survived all ${MAX_ROUNDS} rounds at ${(riskPct * 100).toFixed(0)}% risk per round, ending ${finalPct >= 0 ? 'up' : 'down'} ${Math.abs(finalPct).toFixed(1)}%. Try a different risk setting and see how the curve changes.`;
        playBtn.disabled = true;
      }

      updateUI();
    }

    function resetGame() {
      state = {
        equity: START_EQUITY,
        peak: START_EQUITY,
        round: 0,
        history: [START_EQUITY],
        finished: false,
      };
      playBtn.disabled = false;
      setStatus('Ready', 'status-ready');
      footnote.textContent = 'Drag the slider, then play a round. Higher risk per round means faster gains — and faster ruin. That tradeoff is the entire job.';
      updateUI();
    }

    slider.addEventListener('input', () => {
      riskLabel.textContent = slider.value + '%';
    });

    playBtn.addEventListener('click', playRound);
    resetBtn.addEventListener('click', resetGame);

    updateUI();
  })();

});
