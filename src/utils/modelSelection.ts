export interface ModelOption {
  id: string;
}

export interface ProviderOption {
  id: string;
  models: ModelOption[];
}

export interface ModelConfigPayload {
  providers: ProviderOption[];
  defaultProvider: string;
}

export interface Selection {
  provider: string;
  model: string;
}

/**
 * Keep the current selection when the backend still offers it; otherwise fall
 * back to the backend default so a stale cached provider cannot blank the UI.
 */
export function resolveSelection(
  config: ModelConfigPayload,
  current: Selection,
  isCustomModel: boolean
): Selection {
  const currentProvider = config.providers.find((p) => p.id === current.provider);
  if (currentProvider) {
    const modelKnown = currentProvider.models.some((m) => m.id === current.model);
    if (modelKnown || isCustomModel) return current;
    return { provider: currentProvider.id, model: currentProvider.models[0]?.id ?? '' };
  }
  const fallback =
    config.providers.find((p) => p.id === config.defaultProvider) ?? config.providers[0];
  return fallback
    ? { provider: fallback.id, model: fallback.models[0]?.id ?? '' }
    : { provider: '', model: '' };
}
