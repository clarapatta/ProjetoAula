import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { pegarFavoritos, removerFavorito } from './utils/storage';

export default function Favoritos() {
  const [favoritos, setFavoritos] = useState([]);

  const carregar = async () => {
    const dados = await pegarFavoritos();
    setFavoritos(dados);
  };

  useEffect(() => {
    carregar();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Receitas Favoritadas</Text>
      {favoritos.map((item, idx) => (
        <View key={idx} style={styles.card}>
          <Text style={styles.nome}>{item.nome}</Text>

          {/* Imagem com fallback para require se necessário */}
          <Image
            source={item.imagem?.uri ? { uri: item.imagem.uri } : item.imagem}
            style={styles.imagem}
          />

          {/* Ingredientes */}
          <Text style={styles.subtitulo}>Ingredientes:</Text>
          {Array.isArray(item.ingredientes) ? (
            item.ingredientes.map((ing, i) => (
              <Text key={i} style={styles.texto}>{`• ${ing}`}</Text>
            ))
          ) : (
            <Text style={styles.texto}>{item.ingredientes}</Text>
          )}

          {/* Modo de Preparo */}
          <Text style={styles.subtitulo}>Modo de Preparo:</Text>
          {Array.isArray(item.modoPreparo) ? (
            item.modoPreparo.map((passo, i) => (
              <Text key={i} style={styles.texto}>{`• ${passo}`}</Text>
            ))
          ) : (
            <Text style={styles.texto}>{item.modoPreparo}</Text>
          )}

          {/* Botão de remover */}
          <TouchableOpacity
            onPress={async () => {
              await removerFavorito(item.nome);
              carregar();
            }}
            style={styles.botaoRemover}
          >
            <Text style={styles.textoBotao}>Remover</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#9ED1D3" },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: '#5E3B2C' },
  card: { marginBottom: 20, backgroundColor: '#FADADD', padding: 16, borderRadius: 10 },
  nome: { fontWeight: 'bold', fontSize: 18, color: '#D14F45' },
  imagem: { height: 150, borderRadius: 10, marginVertical: 10 },
  subtitulo: { fontSize: 16, fontWeight: "bold", color: "#D14F45", marginTop: 10 },
  texto: { color: "#5E3B2C", fontSize: 14, marginBottom: 5 },
  botaoRemover: {
    marginTop: 15,
    paddingVertical: 10,
    backgroundColor: "#D14F45",
    borderRadius: 8,
    alignItems: "center",
  },
  textoBotao: { color: "#FFF5E1", fontWeight: "bold" },
});
