import assert from 'node:assert/strict';
import { test } from 'node:test';

import { resolveSelection } from '../../src/utils/modelSelection.ts';

const config = {
  defaultProvider: 'openrouter',
  providers: [
    { id: 'openrouter', models: [{ id: 'codex' }] },
    { id: 'google', models: [{ id: 'gemini-a' }, { id: 'gemini-b' }] },
  ],
};

test('empty selection takes the backend default provider and its first model', () => {
  assert.deepEqual(resolveSelection(config, { provider: '', model: '' }, false), {
    provider: 'openrouter',
    model: 'codex',
  });
});

test('stale cached provider falls back to the default instead of staying blank', () => {
  assert.deepEqual(resolveSelection(config, { provider: 'ollama', model: 'qwen3:8b' }, false), {
    provider: 'openrouter',
    model: 'codex',
  });
});

test('valid selection is preserved', () => {
  const current = { provider: 'google', model: 'gemini-b' };
  assert.deepEqual(resolveSelection(config, current, false), current);
});

test('unknown model for a known provider resets to that provider first model', () => {
  assert.deepEqual(resolveSelection(config, { provider: 'google', model: 'gone' }, false), {
    provider: 'google',
    model: 'gemini-a',
  });
});

test('custom model is kept for a known provider', () => {
  const current = { provider: 'google', model: 'my-model' };
  assert.deepEqual(resolveSelection(config, current, true), current);
});

test('no providers yields an empty selection', () => {
  assert.deepEqual(
    resolveSelection({ providers: [], defaultProvider: '' }, { provider: 'x', model: 'y' }, false),
    { provider: '', model: '' }
  );
});

test('provider with no models yields an empty model', () => {
  const empty = { defaultProvider: 'a', providers: [{ id: 'a', models: [] }] };
  assert.deepEqual(resolveSelection(empty, { provider: '', model: '' }, false), {
    provider: 'a',
    model: '',
  });
});
