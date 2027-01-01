import AsyncStorage from '@react-native-async-storage/async-storage';

// Guarda os dados no próprio celular
export async function ler<T>(chave: string, padrao: T): Promise<T> {
  const texto = await AsyncStorage.getItem(chave);
  return texto ? (JSON.parse(texto) as T) : padrao;
}

export const gravar = (chave: string, valor: unknown) => AsyncStorage.setItem(chave, JSON.stringify(valor));
