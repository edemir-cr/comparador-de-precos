import { useState } from 'react';
import { Text, View } from 'react-native';
import { api, Usuario } from '../services/api';
import { Botao, Campo, s } from '../components/ui';

export default function Login({ aoEntrar }: { aoEntrar: (u: Usuario) => void }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const entrar = () => api<Usuario>('entrar', { email: email.trim(), senha }).then(aoEntrar).catch((e: Error) => setErro(e.message));

  return (
    <View style={s.conteudo}>
      <Text style={s.titulo}>Entrar</Text>
      <Campo placeholder="E-mail" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <Campo placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry />
      {!!erro && <Text style={s.erro}>{erro}</Text>}
      <Botao titulo="Entrar" onPress={entrar} />
    </View>
  );
}
