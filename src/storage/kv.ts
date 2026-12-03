// Armazenamento chave-valor mínimo e seguro.
// - Web/PWA: usa localStorage (síncrono), que permanece no navegador do usuário.
// - Sem localStorage (ex.: Expo Go no celular) ou se ele falhar (modo privado, cota cheia):
//   cai para memória, então o app nunca quebra, mas os dados não sobrevivem ao fechar.

type StorageLike = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
};

const memory = new Map<string, string>();
let cached: StorageLike | null | undefined;

function getStorage(): StorageLike | null {
  if (cached !== undefined) return cached;
  cached = null;
  try {
    const s = (globalThis as unknown as { localStorage?: StorageLike }).localStorage;
    if (s) {
      const probe = '__kanders_probe__';
      s.setItem(probe, '1');
      s.removeItem(probe);
      cached = s;
    }
  } catch {
    cached = null;
  }
  return cached;
}

export function readItem(key: string): string | null {
  const inMemory = memory.get(key);
  if (inMemory !== undefined) return inMemory;
  try {
    return getStorage()?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

/** Retorna true se gravou no armazenamento persistente; false se ficou só na memória. */
export function writeItem(key: string, value: string): boolean {
  try {
    const s = getStorage();
    if (s) {
      s.setItem(key, value);
      memory.delete(key);
      return true;
    }
  } catch {
    // cota cheia ou armazenamento bloqueado: segue para a memória
  }
  memory.set(key, value);
  return false;
}
