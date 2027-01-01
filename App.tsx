import { SafeAreaView, StatusBar } from 'react-native';
import Precos from './src/screens/Precos';
import { s } from './src/components/ui';

export default function App() {
  return (
    <SafeAreaView style={s.tela}>
      <StatusBar barStyle="dark-content" />
      <Precos />
    </SafeAreaView>
  );
}
