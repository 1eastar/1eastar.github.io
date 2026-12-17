(() => {
  'use strict';
  const dataElement = document.getElementById('webvariants-data');
  if (!dataElement) return;
  const data = JSON.parse(dataElement.textContent);
  const $ = (id) => document.getElementById(id);
  const format = (number) => Number(number).toFixed(2);
  const safeText = (value) => String(value).replace(/[&<>"']/g, (character) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));

  document.querySelectorAll('[data-variant]').forEach((button) => {
    button.addEventListener('click', () => {
      const variant = data.variants.find((item) => item.id === button.dataset.variant);
      if (!variant) return;
      document.querySelectorAll('[data-variant]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      $('variant-type').textContent = variant.type;
      $('variant-title').textContent = variant.title;
      $('variant-description').textContent = variant.description;
      $('variant-cue').textContent = variant.cue;
      $('code-variant').textContent = variant.label;
      $('variant-code').textContent = variant.code;
      $('variant-observation').textContent = variant.observation;
    });
  });

  const rankModels = (variant) => {
    const ordered = [...data.models].sort((first, second) => second[variant] - first[variant]);
    return ordered.map((model, index) => ({...model, rank: ordered.findIndex((candidate) => candidate[variant] === model[variant]) + 1}));
  };
  const renderRanking = (target, variant) => {
    const ordered = rankModels(variant);
    $(target).innerHTML = ordered.map((model) => {
      const width = Math.max(0, Math.min(100, Number(model[variant]) * 5));
      return `<li><span class="rank">${model.rank}</span><div class="rank-model"><span>${safeText(model.name)}</span><div class="bar-track"><span class="rank-bar" style="width:${width}%"></span></div></div><span class="rank-value">${format(model[variant])}</span></li>`;
    }).join('');
    return ordered;
  };
  const updateResults = () => {
    const id = $('result-variant').value;
    const variant = data.variants.find((item) => item.id === id);
    if (!variant) return;
    const ordered = renderRanking('selected-ranking', id);
    $('selected-ranking-title').textContent = variant.label;
    if (id === 'default') {
      $('ranking-reading').textContent = 'The same Default reference is shown in both panels. Choose another implementation to compare scores and rankings.';
      return;
    }
    const leaders = ordered.filter((item) => item[id] === ordered[0][id]);
    const leaderNames = leaders.map((item) => item.name).join(' and ');
    let reading = `${leaderNames} ${leaders.length > 1 ? 'share the lead' : 'leads'} under ${variant.label} at ${format(ordered[0][id])}%.`;
    const drops = data.models.filter((model) => model.default > 0 && model[id] < model.default)
      .map((model) => ({...model, drop: (1 - model[id] / model.default) * 100}))
      .sort((first, second) => second.drop - first.drop);
    if (drops.length) {
      const model = drops[0];
      reading += ` ${model.name} drops from ${format(model.default)}% to ${format(model[id])}% (${model.drop.toFixed(1)}% relative to Default).`;
    }
    $('ranking-reading').textContent = reading;
  };
  renderRanking('baseline-ranking', 'default');
  updateResults();
  $('result-variant').addEventListener('change', updateResults);

  const allocations = [
    {tasks:176, implementations:1},
    {tasks:88, implementations:2},
    {tasks:44, implementations:4},
  ];
  const updateBudget = () => {
    const model = data.training[Number($('budget-model').value)];
    if (!model) return;
    $('budget-bars').innerHTML = allocations.map((allocation, index) => {
      const score = Number(model.budget[index]);
      return `<div class="budget-row"><div><strong>${allocation.tasks} tasks</strong><span>${allocation.implementations} implementation${allocation.implementations === 1 ? '' : 's'} per task</span></div><div class="budget-track"><span style="width:${score / 60 * 100}%"></span></div><strong>${format(score)}</strong></div>`;
    }).join('');
  };
  $('budget-model').addEventListener('change', updateBudget);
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

  const dialog = $('figure-dialog');
  $('open-figure').addEventListener('click', () => dialog.showModal());
  $('close-figure').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
})();
