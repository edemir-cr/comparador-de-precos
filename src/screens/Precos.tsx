import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { usePrecos } from '../hooks/usePrecos';
import { Botao, Campo, s } from '../components/ui';
import { reais } from '../utils/formato';

const VAZIO = { produto: '', loja: '', valor: '' };

export default function Precos() {
  const [busca, setBusca] = useState('');
  const [novo, setNovo] = useState(VAZIO);
  const [erro, setErro] = useState('');
  const { grupos, salvar } = usePrecos(busca);

  const enviar = () => salvar(novo.produto, novo.loja, novo.valor)
    .then(() => { setNovo(VAZIO); setErro(''); })
    .catch((e: Error) => setErro(e.message));

  return (
    <ScrollView contentContainerStyle={s.conteudo}>
      <Text style={s.titulo}>Comparar preços</Text>
      <Campo placeholder="Qual produto?" value={busca} onChangeText={setBusca} />
      {Object.entries(grupos).map(([nome, lojas]) => (
        <View key={nome} style={s.cartao}>
          <Text style={s.forte}>{nome}</Text>
          {lojas.map((l, i) => (
            <View key={l.loja} style={s.linha}>
              <Text style={s.suave}>{l.loja}</Text>
              <Text style={i ? s.forte : s.ok}>{reais(l.valor)}</Text>
            </View>
          ))}
          {lojas.length > 1 && <Text style={s.ok}>Economia de {reais(lojas[lojas.length - 1].valor - lojas[0].valor)} em {lojas[0].loja}</Text>}
        </View>
      ))}
      <View style={s.cartao}>
        <Text style={s.forte}>Informar um preço</Text>
        <Campo placeholder="Produto" value={novo.produto} onChangeText={(produto) => setNovo({ ...novo, produto })} />
        <Campo placeholder="Loja" value={novo.loja} onChangeText={(loja) => setNovo({ ...novo, loja })} />
        <Campo placeholder="Preço" value={novo.valor} onChangeText={(valor) => setNovo({ ...novo, valor })} keyboardType="decimal-pad" />
        {!!erro && <Text style={s.erro}>{erro}</Text>}
        <Botao titulo="Salvar preço" onPress={enviar} />
      </View>
    </ScrollView>
  );
}
