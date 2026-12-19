(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const { variants, models, training, observations } = JSON.parse($('webvariants-data').textContent);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const press = (button, on) => button.setAttribute('aria-pressed', String(on));
  const format = number => number.toFixed(2);
  const percent = fraction => Number((fraction * 100).toFixed(1)) + '%';

  // Keep anchor navigation native, including the browser's history and back button.
  const menu = $('menu');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    $('nav-links').classList.toggle('open', open);
  }
  menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) toggleMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      toggleMenu(false);
      menu.focus();
    }
  });
  const links = all('.nav-links a');
  const progress = document.querySelector('.scroll-progress');
  function onScroll() {
    const position = scrollY / Math.max(document.documentElement.scrollHeight - innerHeight, 1);
    progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, position)) + ')';
    const current = links.filter(link => $(link.hash.slice(1)).getBoundingClientRect().top < innerHeight * .35).pop();
    links.forEach(link => {
      if (link === (position >= .999 ? links[links.length - 1] : current)) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      reveal.unobserve(entry.target);
    }
  });
  all('.intro, .panel, .figure, .notes, .stats').forEach(el => reveal.observe(el));

  // Figure 2 is simulated so the controls themselves always remain accessible.
  const demo = document.querySelector('.demo');
  const mail = $('mail');
  const buttons = all('[data-variant]');
  const body = $('mail-body');
  const original = body.textContent;
  const responses = {
    Reply: 'Reply draft opened for Mina Park.',
    Forward: 'Forward draft opened. Choose a recipient to continue.',
    Delete: 'Message moved to Trash.',
    More: 'More actions · Mark unread, archive, or mute.'
  };
  let index = 0;
  let playing = !motion.matches;
  let visible = false;
  let timer, restore;
  function positionAgent() {
    const action = mail.dataset.mode === 'poor' ? 'More' : 'Reply';
    const target = mail.querySelector('[data-action="' + action + '"]');
    mail.style.setProperty('--target', target.offsetLeft + target.offsetWidth * .65 + 'px');
  }
  function showVariant(next) {
    index = next;
    const item = variants[next];
    buttons.forEach((button, i) => press(button, i === next));
    mail.dataset.mode = item.id;
    $('lens-type').textContent = item.id === 'div' ? 'HTML' : 'Accessibility tree';
    $('signal').textContent = item.observation;
    $('cue').textContent = item.cue;
    clearTimeout(restore);
    if (body.textContent !== original) body.textContent = original;
    mail.querySelector('.subject button').setAttribute('aria-pressed', 'false');
    positionAgent();
    if (!motion.matches) {
      mail.querySelector('.lens').animate([{ opacity: .35 }, { opacity: 1 }], { duration: 380 });
    }
  }
  function syncDemo() {
    clearInterval(timer);
    $('play').setAttribute('aria-label', playing ? 'Pause demo' : 'Play demo');
    $('play').firstElementChild.className = playing ? 'fa fa-pause' : 'fa fa-play';
    if (playing && visible && !document.hidden && !document.querySelector('dialog[open]')) {
      timer = setInterval(() => showVariant((index + 1) % variants.length), 4300);
    }
  }
  function setPlaying(value) {
    playing = value;
    syncDemo();
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncDemo();
  }).observe(demo);
  document.addEventListener('visibilitychange', syncDemo);
  motion.addEventListener('change', () => setPlaying(false));
  $('play').onclick = () => setPlaying(!playing);
  buttons.forEach((button, i) => button.onclick = () => {
    setPlaying(false);
    showVariant(i);
  });
  all('[data-action]').forEach(button => {
    button.onclick = () => {
      setPlaying(false);
      clearTimeout(restore);
      const action = button.dataset.action;
      if (action === 'Star') {
        const starred = button.getAttribute('aria-pressed') !== 'true';
        press(button, starred);
        body.textContent = starred ? 'Message starred.' : 'Star removed.';
      } else body.textContent = responses[action];
      restore = setTimeout(() => { body.textContent = original; }, 2400);
    };
  });
  new ResizeObserver(positionAgent).observe(mail.querySelector('[data-action="Reply"]'));
  addEventListener('resize', positionAgent);
  showVariant(0);
  const hero = $('top');
  hero.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || motion.matches) return;
    const box = hero.getBoundingClientRect();
    hero.style.setProperty('--dx', ((event.clientX / box.width - .5) * 24) + 'px');
    hero.style.setProperty('--dy', ((event.clientY - box.top) / box.height - .5) * 22 + 'px');
  });
  hero.addEventListener('pointerleave', () => {
    hero.style.setProperty('--dx', '0px');
    hero.style.setProperty('--dy', '0px');
  });
  all('[data-dialog]').forEach(button => {
    const dialog = $(button.dataset.dialog);
    button.onclick = () => { dialog.showModal(); syncDemo(); };
    dialog.onclose = syncDemo;
    dialog.onclick = event => {
      if (event.target === dialog || event.target.closest('.close')) dialog.close();
    };
  });

  // Illustrative outcomes only. One check represents three successful attempts.
  const example = ['11111', '10010', '01000', '00000', '00000'];
  const rows = all('.matrix tbody tr');
  const cells = rows.map(row => Array.from(row.querySelectorAll('button')));
  const checked = cell => cell.getAttribute('aria-pressed') === 'true';

  function updateScores() {
    const counts = cells.map(row => row.filter(checked).length);
    const covered = counts.filter(Boolean).length;
    const wins = counts.reduce((sum, count) => sum + count, 0);
    const possible = covered * variants.length;
    const c = covered / rows.length;
    const r = covered ? wins / possible : 0;
    const f = covered ? 2 * c * r / (c + r) : 0;
    rows.forEach((row, i) => row.classList.toggle('covered', counts[i] > 0));
    ['coverage', 'robustness', 'f1'].forEach((id, i) => {
      const value = percent([c, r, f][i]);
      $(id).textContent = value;
      $(id).parentElement.nextElementSibling.firstElementChild.style.width = value;
    });
    $('count-c').textContent = covered + ' of ' + rows.length + ' tasks covered';
    $('count-r').textContent = covered ? wins + ' of ' + possible + ' cells checked across covered rows' : 'No covered tasks, so R = 0.';
    $('count-f').textContent = covered ? '2 × C × R / (C + R) = ' + percent(f) : 'Both scores are zero.';
    return { covered, wins, possible };
  }

  const emptyHint = 'Check one cell to cover your first task. Then add a check in the same row to increase robustness.';
  function resetExample(clear) {
    cells.forEach((row, i) => row.forEach((cell, j) => press(cell, !clear && example[i][j] === '1')));
    updateScores();
    $('lesson').textContent = clear ? emptyHint :
      'Try adding a check to Forward, then one to Star. Which check increases the number of tasks covered?';
  }
  $('clear').onclick = () => resetExample(true);
  $('reset-example').onclick = () => resetExample(false);
  cells.forEach((row, i) => row.forEach(cell => {
    cell.onclick = () => {
      const added = !checked(cell);
      const wasCovered = row.some(checked);
      press(cell, added);
      const { covered, wins, possible } = updateScores();
      const task = rows[i].querySelector('th').textContent;
      const lesson = $('lesson');
      if (!covered) {
        lesson.textContent = emptyHint;
      } else if (covered === rows.length && wins === possible) {
        lesson.textContent = 'The agent now solves every task on every implementation. All three scores reach 100%.';
      } else if (!wasCovered) {
        lesson.textContent = task + ' is now covered. ' + (covered === 1 ?
          'The agent solves it on one of five implementations, so robustness starts at 20%.' :
          'Coverage rises. This row adds one check and five cells to the robustness calculation, so robustness ' +
          (wins === covered ? 'stays at 20%.' : 'falls.'));
      } else if (!row.some(checked)) {
        lesson.textContent = task + ' lost its last check. Coverage falls, and robustness now excludes all five cells in this row.';
      } else {
        lesson.textContent = task + ' is still covered, so coverage stays the same. The agent now succeeds on ' +
          row.filter(checked).length + ' of five implementations for this task, so robustness ' + (added ? 'rises.' : 'falls.');
      }
    };
  }));
  resetExample(false);

  // Rows with equal scores share the first rank in the tie.
  const selectors = [$('side-1'), $('side-2')];
  let selected = models.findIndex(model => model.name === 'OpenWebRL-4B');
  function drawFlow() {
    const keys = selectors.map(select => select.value);
    const orders = keys.map(key => models.slice().sort((a, b) => b[key] - a[key]));
    const rank = (model, side) => {
      const key = keys[side];
      return orders[side].findIndex(other => other[key] === model[key]) + 1;
    };
    const paths = $('paths');
    paths.replaceChildren();
    $('left-ranks').replaceChildren();
    $('right-ranks').replaceChildren();
    function highlight(index) {
      selected = index;
      all('.flow [data-model]').forEach(item => item.classList.toggle('active', Number(item.dataset.model) === index));
      const active = paths.querySelector('.active');
      if (active !== paths.lastElementChild) paths.append(active);
      const model = models[index];
      const summary = selectors.map(select => format(model[select.value]) + '% on ' + select.selectedOptions[0].textContent);
      const delta = model[keys[1]] - model[keys[0]];
      $('rank-note').textContent = model.name + ' · ' + model.observation + ' · ' + summary.join(' → ') +
        ' (' + (delta > 0 ? '+' : '') + format(delta) + ' percentage points)';
    }
    models.forEach((model, index) => {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const [y1, y2] = orders.map(order => 5 + order.indexOf(model) * 10);
      path.setAttribute('d', 'M0 ' + y1 + ' C45 ' + y1 + ' 55 ' + y2 + ' 100 ' + y2);
      path.dataset.model = index;
      path.onpointerenter = () => highlight(index);
      paths.append(path);
    });
    orders.forEach((order, side) => {
      const parent = side ? $('right-ranks') : $('left-ranks');
      order.forEach(model => {
        const index = models.indexOf(model);
        const key = keys[side];
        const position = rank(model, side);
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.model = index;
        button.setAttribute('aria-label', model.name + ', rank ' + position + ', ' + format(model[key]) + '%');
        button.innerHTML = '<b></b><span></span><strong></strong>';
        button.children[0].textContent = position;
        button.children[1].textContent = model.name;
        button.children[2].textContent = format(model[key]);
        button.onpointerenter = button.onfocus = button.onclick = () => highlight(index);
        parent.append(button);
      });
    });
    highlight(selected);
    selectors.forEach((select, i) => {
      Array.from(select.options).forEach(option => { option.disabled = option.value === selectors[1 - i].value; });
    });
  }
  selectors.forEach(select => select.onchange = drawFlow);
  drawFlow();

  // Share a ±10 percentage point scale across all models.
  function updateObservations() {
    const model = observations[$('observation-model').value];
    all('.deltas li').forEach(row => {
      const key = row.dataset.implementation;
      const delta = model.visual[key] - model.text[key];
      const bar = row.querySelector('i');
      row.classList.toggle('negative', delta < 0);
      bar.style.width = (Math.abs(delta) * 5) + '%';
      row.querySelector('strong').textContent = (delta > 0 ? '+' : '') + format(delta);
      row.title = 'Text ' + format(model.text[key]) + '% → Text + screenshot ' + format(model.visual[key]) + '%';
    });
  }
  $('observation-model').onchange = updateObservations;
  updateObservations();

  function updateBudget() {
    const model = training[Number($('budget-model').value)];
    const allocation = +$('allocation').value;
    const versions = 2 ** allocation;
    const score = model.budget[allocation];
    $('versions').textContent = versions;
    $('task-count').textContent = 176 / versions;
    $('allocation').setAttribute('aria-valuetext', versions + ' per task, ' + 176 / versions + ' tasks');
    $('budget-value').textContent = format(score) + '%';
    document.querySelector('.allocation .meter span').style.width = score + '%';
    $('budget-change').textContent = allocation ?
      format(model.budget[0] - score) + ' points below the 176-task score · Figure 7' :
      'Highest score across all three allocations · Figure 7';
  }
  $('budget-model').onchange = $('allocation').oninput = updateBudget;
  updateBudget();

  $('copy-citation').addEventListener('click', async () => {
    const citation = $('citation-text').textContent;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(citation);
      } else {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents($('citation-text'));
        selection.removeAllRanges();
        selection.addRange(range);
        if (!document.execCommand('copy')) throw new Error('Copy unavailable');
        selection.removeAllRanges();
      }
      $('copy-status').textContent = 'Citation copied to clipboard.';
    } catch {
      $('copy-status').textContent = 'Select the BibTeX text above and copy it manually.';
    }
  });
})();
