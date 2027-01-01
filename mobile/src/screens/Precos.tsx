import { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { api, Preco, reais, Usuario } from '../services/api';
import { Botao, Campo, s } from '../components/ui';

type Props = { usuario: Usuario | null; pedirLogin: () => void };

export default function Precos({ usuario, pedirLogin }: Props) {
  const [busca, setBusca] = useState('');
  const [precos, setPrecos] = useState<Preco[]>([]);
  const [novo, setNovo] = useState({ produto: '', loja: '', valor: '' });
  const [erro, setErro] = useState('');

  const buscar = () => api<Preco[]>(`precos&busca=${encodeURIComponent(busca)}`).then((d) => { setPrecos(d); setErro(''); }).catch((e: Error) => setErro(e.message));
  useEffect(() => { buscar(); }, []);

  const salvar = () => api('precos', novo).then(() => { setNovo({ produto: '', loja: '', valor: '' }); buscar(); }).catch((e: Error) => setErro(e.message));
  // A API já devolve cada produto do preço menor para o maior
  const grupos = precos.reduce<Record<string, Preco[]>>((g, p) => ({ ...g, [p.produto]: [...(g[p.produto] || []), p] }), {});

  return (
    <ScrollView contentContainerStyle={s.conteudo}>
      <Text style={s.titulo}>Comparar preços</Text>
      <Campo placeholder="Qual produto?" value={busca} onChangeText={setBusca} onSubmitEditing={buscar} />
      <Botao titulo="Buscar" onPress={buscar} />
      {!!erro && <Text style={s.erro}>{erro}</Text>}
      {Object.entries(grupos).map(([nome, lojas]) => (
        <View key={nome} style={s.cartao}>
          <Text style={s.forte}>{nome}</Text>
          {lojas.map((l, i) => (
            <View key={l.loja} style={s.linha}>
              <Text style={s.suave}>{l.loja}</Text>
              <Text style={i ? s.forte : s.ok}>{reais(l.valor)}</Text>
            </View>
          ))}
          {lojas.length > 1 && <Text style={s.ok}>Economia de {reais(Number(lojas[lojas.length - 1].valor) - Number(lojas[0].valor))} em {lojas[0].loja}</Text>}
        </View>
      ))}
      {usuario ? (
        <View style={s.cartao}>
          <Text style={s.forte}>Informar um preço</Text>
          <Campo placeholder="Produto" value={novo.produto} onChangeText={(produto) => setNovo({ ...novo, produto })} />
          <Campo placeholder="Loja" value={novo.loja} onChangeText={(loja) => setNovo({ ...novo, loja })} />
          <Campo placeholder="Preço" value={novo.valor} onChangeText={(valor) => setNovo({ ...novo, valor })} keyboardType="decimal-pad" />
          <Botao titulo="Salvar preço" onPress={salvar} />
        </View>
      ) : <Botao titulo="Entrar para informar preços" claro onPress={pedirLogin} />}
    </ScrollView>
  );
}
