// Comunicação com a API em PHP
const BASE = process.env.EXPO_PUBLIC_API_URL ?? '';

export type Usuario = { id: number; nome: string; papel: 'cliente' | 'admin' };
export type Produto = { id: number; nome: string; descricao: string; preco: string; estoque: number };
export type Pedido = { id: number; status: string; itens: string; total: string };
export type Preco = { produto: string; loja: string; valor: string; data: string };

export async function api<T = unknown>(rota: string, dados?: object): Promise<T> {
  let resposta;
  try {
    resposta = await fetch(`${BASE}/api.php?r=${rota}`, dados ? {
      method: 'POST', credentials: 'include',
      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados),
    } : { credentials: 'include' });
  } catch {
    throw new Error('Sem conexão com o servidor. Confira o endereço em .env.');
  }
  const corpo: any = await resposta.json().catch(() => ({}));
  if (!resposta.ok) throw new Error(corpo.erro || 'Erro no servidor.');
  return corpo as T;
}

export const reais = (v: number | string) => 'R$ ' + Number(v).toFixed(2).replace('.', ',');
