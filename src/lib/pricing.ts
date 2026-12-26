import data from '../data/api-pricing.json';

export type ModelRate = {
  id: string;
  provider: string;
  name: string;
  tier: 'budget' | 'flagship';
  inputPerMillion: number;
  cachedInputPerMillion: number | null;
  outputPerMillion: number;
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
] as const;

const providerOrder = ['OpenAI', 'Anthropic', 'Google', 'xAI', 'DeepSeek'];

export const providers = providerOrder.filter((provider) => models.some((model) => model.provider === provider));

export const tierLabel: Record<ModelRate['tier'], string> = {
  budget: 'Budget & mid-tier',
  flagship: 'Flagship',
};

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

export function modelsByCost(workload: Workload): Array<ModelRate & { total: number }> {
  return models
    .map((model) => ({ ...model, total: estimate(model, workload).total }))
    .sort((a, b) => a.total - b.total || a.name.localeCompare(b.name));
}
