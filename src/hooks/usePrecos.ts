import { useEffect, useState } from 'react';
import { gravar, ler } from '../storage/armazem';
import { Preco } from '../types';

const CHAVE = 'precos';
const EXEMPLOS: Preco[] = [
  { produto: 'Arroz 1 kg', loja: 'Mercado A', valor: 6.49 },
  { produto: 'Arroz 1 kg', loja: 'Mercado B', valor: 5.99 },
  { produto: 'Feijão 1 kg', loja: 'Mercado A', valor: 8.29 },
  { produto: 'Feijão 1 kg', loja: 'Mercado B', valor: 8.99 },
  { produto: 'Café 500 g', loja: 'Mercado A', valor: 28.9 },
  { produto: 'Café 500 g', loja: 'Mercado C', valor: 26.5 },
];

const simples = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export function usePrecos(busca: string) {
  const [precos, setPrecos] = useState<Preco[]>([]);
  useEffect(() => { ler(CHAVE, EXEMPLOS).then(setPrecos); }, []);

  // Cada produto com as lojas do preço menor para o maior
  const grupos = precos
    .filter((p) => simples(p.produto).includes(simples(busca)))
    .sort((a, b) => a.produto.localeCompare(b.produto) || a.valor - b.valor)
    .reduce<Record<string, Preco[]>>((g, p) => ({ ...g, [p.produto]: [...(g[p.produto] || []), p] }), {});

  async function salvar(produto: string, loja: string, texto: string) {
    const valor = Number(texto.replace(',', '.'));
    if (!produto.trim() || !loja.trim() || !(valor > 0 && valor <= 99999)) throw new Error('Informe produto, loja e um preço maior que zero.');
    const resto = precos.filter((p) => simples(p.produto) !== simples(produto) || simples(p.loja) !== simples(loja));
    const lista = [...resto, { produto: produto.trim(), loja: loja.trim(), valor }];
    await gravar(CHAVE, lista);
    setPrecos(lista);
  }

  return { grupos, salvar };
}
