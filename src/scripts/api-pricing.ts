import { formatNumber, formatUsd } from '../lib/format';

function readNumber(input: HTMLInputElement | null): number {
  if (!input) return 0;
  const value = Number(input.value);
  if (!Number.isFinite(value) || value < 0) return 0;
  return value;
}

function syncRange(numberInput: HTMLInputElement, rangeInput: HTMLInputElement) {
  const max = Number(rangeInput.max);
  const value = readNumber(numberInput);
  rangeInput.value = String(Math.min(value, Number.isFinite(max) ? max : value));
}

function paramNumber(params: URLSearchParams, key: string, fallback: string): string {
  const value = params.get(key);
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? String(parsed) : fallback;
}

export function initPricingCalculator(root: HTMLElement) {
  const requests = root.querySelector<HTMLInputElement>('input[data-requests]');
  const requestsRange = root.querySelector<HTMLInputElement>('[data-requests-range]');
  const inputTokens = root.querySelector<HTMLInputElement>('input[data-input-tokens]');
  const inputRange = root.querySelector<HTMLInputElement>('[data-input-range]');
  const outputTokens = root.querySelector<HTMLInputElement>('input[data-output-tokens]');
  const outputRange = root.querySelector<HTMLInputElement>('[data-output-range]');
  const cachePercent = root.querySelector<HTMLInputElement>('input[data-cache-percent]');
  const cacheRange = root.querySelector<HTMLInputElement>('[data-cache-range]');
  const summary = root.querySelector<HTMLElement>('[data-workload-summary]');
  const cheapest = root.querySelector<HTMLElement>('[data-cheapest]');
  const empty = root.querySelector<HTMLElement>('[data-empty]');
  const body = root.querySelector<HTMLElement>('[data-price-body]');
  const reset = root.querySelector<HTMLButtonElement>('[data-reset]');

  if (!requests || !requestsRange || !inputTokens || !inputRange || !outputTokens || !outputRange || !body) return;

  const defaults = {
    requests: root.dataset.defaultRequests ?? '1000',
    inputTokens: root.dataset.defaultInput ?? '1500',
    outputTokens: root.dataset.defaultOutput ?? '500',
    cachePercent: root.dataset.defaultCache ?? '0',
  };

  const params = new URLSearchParams(window.location.search);
  requests.value = paramNumber(params, 'requests', defaults.requests);
  inputTokens.value = paramNumber(params, 'input', defaults.inputTokens);
  outputTokens.value = paramNumber(params, 'output', defaults.outputTokens);
  if (cachePercent) cachePercent.value = paramNumber(params, 'cache', defaults.cachePercent);
  syncRange(requests, requestsRange);
  syncRange(inputTokens, inputRange);
  syncRange(outputTokens, outputRange);
  if (cachePercent && cacheRange) syncRange(cachePercent, cacheRange);

  function writeUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set('requests', requests.value);
    url.searchParams.set('input', inputTokens.value);
    url.searchParams.set('output', outputTokens.value);
    url.searchParams.set('cache', cachePercent?.value ?? '0');
    window.history.replaceState(null, '', url);
  }

  function render() {
    const workload = {
      requests: readNumber(requests),
      inputTokens: readNumber(inputTokens),
      outputTokens: readNumber(outputTokens),
      cachePercent: cachePercent ? readNumber(cachePercent) : 0,
    };
    const provider =
      root.querySelector<HTMLButtonElement>('[data-filter="provider"][aria-pressed="true"]')?.dataset.value ?? 'all';
    const tier =
      root.querySelector<HTMLButtonElement>('[data-filter="tier"][aria-pressed="true"]')?.dataset.value ?? 'all';
    const status =
      root.querySelector<HTMLButtonElement>('[data-filter="status"][aria-pressed="true"]')?.dataset.value ?? 'all';

    const rows = [...body.querySelectorAll<HTMLTableRowElement>('[data-row]')];
    for (const row of rows) {
      const inputRate = Number(row.dataset.input);
      const cachedRate = row.dataset.cached ? Number(row.dataset.cached) : inputRate;
      const outputRate = Number(row.dataset.output);

      const cachePct = Math.min(100, Math.max(0, workload.cachePercent)) / 100;
      const cachedTokens = workload.inputTokens * cachePct;
      const uncachedTokens = workload.inputTokens * (1 - cachePct);

      const total =
        ((workload.requests * uncachedTokens) / 1_000_000) * inputRate +
        ((workload.requests * cachedTokens) / 1_000_000) * cachedRate +
        ((workload.requests * workload.outputTokens) / 1_000_000) * outputRate;

      row.dataset.total = String(total);
      const cell = row.querySelector<HTMLElement>('[data-monthly]');
      if (cell) cell.textContent = formatUsd(total);
    }

    rows.sort(
      (a, b) =>
        Number(a.dataset.total) - Number(b.dataset.total) ||
        (a.dataset.name ?? '').localeCompare(b.dataset.name ?? ''),
    );
    for (const row of rows) body.append(row);

    const visible = rows.filter((row) => {
      const show =
        (provider === 'all' || row.dataset.provider === provider) &&
        (tier === 'all' || row.dataset.tier === tier) &&
        (status === 'all' || row.dataset.status === status);
      row.hidden = !show;
      return show;
    });

    if (summary) {
      const cacheText =
        workload.cachePercent > 0 ? ` Cached input assumed: ${formatNumber(workload.cachePercent)}%.` : ' Cached input is not included.';
      summary.textContent = `${formatNumber(workload.requests)} requests, ${formatNumber(workload.inputTokens)} input tokens, and ${formatNumber(workload.outputTokens)} output tokens each.${cacheText}`;
    }
    if (cheapest) {
      const winner = visible[0];
      cheapest.textContent = winner
        ? `Lowest estimate in this view: ${winner.dataset.name} at ${formatUsd(Number(winner.dataset.total))} per month.`
        : 'No models match these filters.';
    }
    if (empty) empty.hidden = visible.length > 0;
    writeUrl();
  }

  function bindPair(numberInput: HTMLInputElement, rangeInput: HTMLInputElement) {
    numberInput.addEventListener('input', () => {
      syncRange(numberInput, rangeInput);
      render();
    });
    rangeInput.addEventListener('input', () => {
      numberInput.value = rangeInput.value;
      render();
    });
    numberInput.addEventListener('wheel', () => numberInput.blur(), { passive: true });
  }

  bindPair(requests, requestsRange);
  bindPair(inputTokens, inputRange);
  bindPair(outputTokens, outputRange);
  if (cachePercent && cacheRange) bindPair(cachePercent, cacheRange);

  root.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const group = button.dataset.filter;
      root.querySelectorAll<HTMLButtonElement>(`[data-filter="${group}"]`).forEach((item) => {
        item.setAttribute('aria-pressed', 'false');
      });
      button.setAttribute('aria-pressed', 'true');
      render();
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((button) => {
    button.addEventListener('click', () => {
      const r = button.dataset.presetRequests;
      const i = button.dataset.presetInput;
      const o = button.dataset.presetOutput;
      if (r) requests.value = r;
      if (i) inputTokens.value = i;
      if (o) outputTokens.value = o;
      if (cachePercent) cachePercent.value = '0';
      syncRange(requests, requestsRange);
      syncRange(inputTokens, inputRange);
      syncRange(outputTokens, outputRange);
      if (cachePercent && cacheRange) syncRange(cachePercent, cacheRange);
      render();
    });
  });

  reset?.addEventListener('click', () => {
    requests.value = defaults.requests;
    inputTokens.value = defaults.inputTokens;
    outputTokens.value = defaults.outputTokens;
    if (cachePercent) cachePercent.value = defaults.cachePercent;
    syncRange(requests, requestsRange);
    syncRange(inputTokens, inputRange);
    syncRange(outputTokens, outputRange);
    if (cachePercent && cacheRange) syncRange(cachePercent, cacheRange);
    render();
  });

  render();
}
