// storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

// Salvar receita nos favoritos
export const salvarFavorito = async (receita) => {
  try {
    const json = await AsyncStorage.getItem('favoritos');
    const favoritos = json ? JSON.parse(json) : [];

    const existe = favoritos.some(item => item.nome === receita.nome);
    if (!existe) {
      favoritos.push(receita);
      await AsyncStorage.setItem('favoritos', JSON.stringify(favoritos));
    }
  } catch (e) {
    console.error("Erro ao salvar favorito:", e);
  }
};

// Buscar receitas favoritas
export const pegarFavoritos = async () => {
  try {
    const json = await AsyncStorage.getItem('favoritos');
    return json ? JSON.parse(json) : [];
  } catch (e) {
    console.error("Erro ao buscar favoritos:", e);
    return [];
  }
};

export const removerFavorito = async (nomeReceita) => {
  try {
    const json = await AsyncStorage.getItem('favoritos');
    let favoritos = json ? JSON.parse(json) : [];
    favoritos = favoritos.filter(item => item.nome !== nomeReceita);
    await AsyncStorage.setItem('favoritos', JSON.stringify(favoritos));
  } catch (e) {
    console.error("Erro ao remover favorito:", e);
  }
};
