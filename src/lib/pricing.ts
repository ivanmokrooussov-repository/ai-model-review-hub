import data from '../data/api-pricing.json';

export type SourceRef = {
  id: string;
  provider: string;
  title: string;
  url: string;
};

export type ModelRate = {
  id: string;
  provider: string;
  name: string;
  tier: 'budget' | 'flagship';
  status: 'current' | 'deprecated';
  inputPerMillion: number;
  cachedInputPerMillion: number | null;
  outputPerMillion: number;
  batchInputPerMillion: number | null;
  batchOutputPerMillion: number | null;
  longContextNote: string | null;
  sourceIds: string[];
  checked: string;
  notes: string;
};

export type Workload = {
  requests: number;
  inputTokens: number;
  outputTokens: number;
  /** 0–100. Percentage of input tokens assumed to hit cache. */
  cachePercent?: number;
};

export const pricingChecked = data.checked;
export const pricingNote = data.note;
export const pricingUpcomingChanges = data.upcomingChanges;
export const pricingDatasetVersion = data.datasetVersion;
export const pricingMethodology = data.methodology;
export const pricingSources = data.sources as SourceRef[];
export const models = data.models as ModelRate[];

export const exampleWorkload: Workload = {
  requests: 1000,
  inputTokens: 1500,
  outputTokens: 500,
  cachePercent: 0,
};

/** Common workload presets for the calculator. */
export const workloadPresets = [
  { id: 'guide', label: 'Guide example', requests: 1000, inputTokens: 1500, outputTokens: 500 },
  { id: 'email', label: 'Email drafting', requests: 800, inputTokens: 600, outputTokens: 350 },
  { id: 'code', label: 'Code review', requests: 400, inputTokens: 3500, outputTokens: 900 },
  { id: 'rag', label: 'RAG chatbot', requests: 5000, inputTokens: 2200, outputTokens: 450 },
  { id: 'notes', label: 'Meeting notes', requests: 300, inputTokens: 4000, outputTokens: 1200 },
  { id: 'classify', label: 'Bulk classification', requests: 10000, inputTokens: 400, outputTokens: 20 },
] as const;

const providerOrder = ['OpenAI', 'Anthropic', 'Google', 'xAI', 'DeepSeek'];

export const providers = providerOrder.filter((provider) => models.some((model) => model.provider === provider));

export const tierLabel: Record<ModelRate['tier'], string> = {
  budget: 'Budget & mid-tier',
  flagship: 'Flagship',
};

export function sourceById(id: string): SourceRef | undefined {
  return pricingSources.find((source) => source.id === id);
}

export function estimate(model: ModelRate, workload: Workload) {
  const cachePercent = Math.min(100, Math.max(0, workload.cachePercent ?? 0)) / 100;
  const cachedTokens = workload.inputTokens * cachePercent;
  const uncachedTokens = workload.inputTokens * (1 - cachePercent);

  const uncachedRate = model.inputPerMillion;
  const cachedRate = model.cachedInputPerMillion ?? model.inputPerMillion;

  const inputCost =
    ((workload.requests * uncachedTokens) / 1_000_000) * uncachedRate +
    ((workload.requests * cachedTokens) / 1_000_000) * cachedRate;

  const outputCost = ((workload.requests * workload.outputTokens) / 1_000_000) * model.outputPerMillion;

  return {
    inputCost,
    outputCost,
    total: inputCost + outputCost,
  };
}

export function estimateBatch(model: ModelRate, workload: Workload) {
  if (model.batchInputPerMillion == null || model.batchOutputPerMillion == null) return null;
  const inputCost = ((workload.requests * workload.inputTokens) / 1_000_000) * model.batchInputPerMillion;
  const outputCost = ((workload.requests * workload.outputTokens) / 1_000_000) * model.batchOutputPerMillion;
  return {
    inputCost,
    outputCost,
    total: inputCost + outputCost,
  };
}

export function modelsByCost(workload: Workload): Array<ModelRate & { total: number }> {
  return models
    .map((model) => ({ ...model, total: estimate(model, workload).total }))
    .sort((a, b) => a.total - b.total || a.name.localeCompare(b.name));
}

export function currentBudgetModels(workload: Workload = exampleWorkload) {
  return modelsByCost(workload).filter((model) => model.tier === 'budget' && model.status === 'current');
}
