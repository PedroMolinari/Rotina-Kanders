import { useCallback, useRef, useState } from 'react';
import { CARTINHAS } from '../data/cartinhas';

/** Estado local e temporário das cartinhas: favoritas e carta aberta. */
export function useCartinhas(initialFavorites: string[] = []) {
  const [favorites, setFavorites] = useState<string[]>(initialFavorites);
  const [openId, setOpenId] = useState<string | null>(null);
  const lastId = useRef<string | null>(null); // última carta aberta, para a surpresa não repetir

  const open = useCallback((id: string) => {
    lastId.current = id;
    setOpenId(id);
  }, []);

  const close = useCallback(() => setOpenId(null), []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const surprise = useCallback(() => {
    const others = CARTINHAS.filter((c) => c.id !== lastId.current);
    const pool = others.length > 0 ? others : CARTINHAS;
    if (pool.length === 0) return;
    open(pool[Math.floor(Math.random() * pool.length)].id);
  }, [open]);

  return { favorites, openId, open, close, toggleFavorite, surprise };
}

export type CartinhasApi = ReturnType<typeof useCartinhas>;
