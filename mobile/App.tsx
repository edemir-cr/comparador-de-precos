import { useState } from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import Login from './src/screens/Login';
import Precos from './src/screens/Precos';
import { Botao, s } from './src/components/ui';
import { Usuario } from './src/services/api';

export default function App() {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [login, setLogin] = useState(false);

  return (
    <SafeAreaView style={s.tela}>
      <StatusBar barStyle="dark-content" />
      {login ? (
        <>
          <Login aoEntrar={(u) => { setUsuario(u); setLogin(false); }} />
          <Botao titulo="Voltar" claro onPress={() => setLogin(false)} />
        </>
      ) : <Precos usuario={usuario} pedirLogin={() => setLogin(true)} />}
    </SafeAreaView>
  );
}
