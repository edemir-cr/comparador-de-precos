import { Pressable, StyleSheet, Text, TextInput, TextInputProps } from 'react-native';

type BotaoProps = { titulo: string; onPress: () => void; claro?: boolean };

export function Botao({ titulo, onPress, claro }: BotaoProps) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[s.botao, claro && s.claro]}>
      <Text style={[s.textoBotao, claro && s.textoClaro]}>{titulo}</Text>
    </Pressable>
  );
}

export function Campo(props: TextInputProps) {
  return <TextInput accessibilityLabel={props.placeholder} placeholderTextColor="#64748b" autoCapitalize="none" {...props} style={s.campo} />;
}

export const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#f1f5f9' },
  conteudo: { padding: 16, gap: 12 },
  titulo: { fontSize: 26, fontWeight: '700', color: '#0f172a' },
  cartao: { backgroundColor: '#fff', borderRadius: 14, padding: 16, gap: 6 },
  linha: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  forte: { fontWeight: '700', color: '#0f172a' },
  suave: { color: '#475569' },
  erro: { color: '#b91c1c' },
  ok: { color: '#15803d', fontWeight: '600' },
  campo: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 10, padding: 12, fontSize: 16 },
  botao: { backgroundColor: '#1f4d3a', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center' },
  claro: { backgroundColor: '#e2e8f0' },
  textoBotao: { color: '#fff', fontWeight: '600' },
  textoClaro: { color: '#0f172a' },
});
