import apiPricing from '../data/api-pricing.json';
import freeTiers from '../data/free-tiers.json';

function csvEscape(value: unknown): string {
  if (value == null) return '';
  const text = Array.isArray(value) ? value.join('; ') : String(value);
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function toCsv(headers: string[], rows: Array<Record<string, unknown>>): string {
  const lines = [headers.join(',')];
  for (const row of rows) {
    lines.push(headers.map((header) => csvEscape(row[header])).join(','));
  }
  return `${lines.join('\n')}\n`;
}

export function apiPricingDataset() {
  return {
    name: 'AI Model & Tool Review Hub API list prices',
    url: 'https://ai.helmhubtools.com/api-pricing/',
    downloadJson: 'https://ai.helmhubtools.com/data/api-pricing.json',
    downloadCsv: 'https://ai.helmhubtools.com/data/api-pricing.csv',
    checked: apiPricing.checked,
    datasetVersion: apiPricing.datasetVersion,
    license: apiPricing.license,
    note: apiPricing.note,
    upcomingChanges: apiPricing.upcomingChanges,
    methodology: apiPricing.methodology,
    sources: apiPricing.sources,
    models: apiPricing.models,
  };
}

export function freeTiersDataset() {
  return {
    name: 'AI Model & Tool Review Hub free API tiers',
    url: 'https://ai.helmhubtools.com/free-tiers/',
    downloadJson: 'https://ai.helmhubtools.com/data/free-tiers.json',
    downloadCsv: 'https://ai.helmhubtools.com/data/free-tiers.csv',
    checked: freeTiers.checked,
    datasetVersion: freeTiers.datasetVersion,
    note: freeTiers.note,
    sources: freeTiers.sources,
    providers: freeTiers.providers,
  };
}

export function apiPricingCsv(): string {
  return toCsv(
    [
      'id',
      'provider',
      'name',
      'tier',
      'status',
      'inputPerMillion',
      'cachedInputPerMillion',
      'outputPerMillion',
      'batchInputPerMillion',
      'batchOutputPerMillion',
      'checked',
      'sourceIds',
      'notes',
    ],
    apiPricing.models,
  );
}

export function freeTiersCsv(): string {
  return toCsv(
    [
      'id',
      'name',
      'hasFreeApi',
      'summary',
      'freeModels',
      'limits',
      'cardRequired',
      'notes',
      'checked',
      'sourceIds',
    ],
    freeTiers.providers,
  );
}

export const citeApiPricing =
  'AI Model & Tool Review Hub, "API list prices" (checked December 27, 2026), https://ai.helmhubtools.com/api-pricing/';

export const citeFreeTiers =
  'AI Model & Tool Review Hub, "Free API tiers" (checked December 27, 2026), https://ai.helmhubtools.com/free-tiers/';
