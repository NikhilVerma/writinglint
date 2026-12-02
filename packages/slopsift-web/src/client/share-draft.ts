export const draftPrefix = '#draft=v1.';
const maxBytes = 256 * 1024;
const maxFragment = 16_384;

export async function encodeDraft(text: string): Promise<string> {
  if (text.length > maxBytes) throw new RangeError('Draft too large');
  const source = new Blob([text]);
  if (source.size > maxBytes) throw new RangeError('Draft too large');
  const compressed = await new Response(source.stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();
  if (compressed.byteLength * 4 / 3 + draftPrefix.length > maxFragment) throw new RangeError('Link too long');
  return draftPrefix + btoa(String.fromCharCode(...new Uint8Array(compressed)))
    .replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

export async function decodeDraft(hash: string): Promise<string> {
  const payload = hash.slice(draftPrefix.length);
  if (!hash.startsWith(draftPrefix) || hash.length > maxFragment || !/^[\w-]+$/.test(payload)) throw new Error('Invalid draft link');
  const bytes = Uint8Array.from(atob(payload.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
  let size = 0;
  let result = '';
  for (;;) {
    const chunk = await reader.read();
    if (chunk.done) return result + decoder.decode();
    size += chunk.value.length;
    if (size > maxBytes) {
      await reader.cancel();
      throw new RangeError('Draft too large');
    }
    result += decoder.decode(chunk.value, { stream: true });
  }
}
