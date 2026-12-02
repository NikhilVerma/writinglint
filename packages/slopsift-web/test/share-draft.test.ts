import assert from 'node:assert/strict';
import { test } from 'node:test';
import { randomBytes } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { encodeDraft, decodeDraft, draftPrefix } from '../src/client/share-draft.js';

test('shared drafts round-trip through a URL fragment', async () => {
  for (const text of ['', '🎉\n東京 # &=', 'sample paragraph\n'.repeat(8000)]) {
    const hash = await encodeDraft(text);
    assert.match(hash, /^#draft=v1\.[a-zA-Z0-9_-]+$/);
    assert.equal(await decodeDraft(new URL(hash, 'https://example.org/editor/').hash), text);
  }
});

test('corrupt, oversized and excessively expanded links fail', async () => {
  await assert.rejects(decodeDraft(draftPrefix + 'abc'));
  await assert.rejects(encodeDraft(randomBytes(20_000).toString('hex')), RangeError);
  await assert.rejects(decodeDraft(draftPrefix + gzipSync('x'.repeat(300_000)).toString('base64url')), RangeError);
});
