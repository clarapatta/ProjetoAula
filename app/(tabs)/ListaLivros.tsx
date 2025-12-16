import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
  ImageBackground,
} from "react-native";
import { router } from "expo-router"; // Importando o router para navegação

const COLORS = {
  salmao: '#EA7E66',
  coralClaro: '#F4A18C',
  amareloCafe: '#F6A800',
  cinzaEscuro: '#333D3B',
  cinzaMedio: '#69716D',
  azulSereno: '#355C7D',
  branco: '#FFFFFF',
};

const imagemDeFundo = require("../../assets/images/Fundo.png");

const ListaLivros = () => {
  const opcoesMenu = [{ id: "2", titulo: "Favoritos", rota: "/LivrosFavoritos" }];
  const [livros, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [livroExpandidoId, setLivroExpandidoId] = useState<string | null>(null);

  useEffect(() => {
    const buscarLivros = async () => {
      try {
        const termoDeBusca = "romance";
        const url = `https://www.googleapis.com/books/v1/volumes?q=${termoDeBusca}&maxResults=10`;
        const response = await fetch(url);
        const data = await response.json();
        if (data.items) {
          setLivros(data.items);
        }
      } catch (error) {
        console.error("Ocorreu um erro ao buscar os livros:", error);
      } finally {
        setCarregando(false);
      }
    };
    buscarLivros();
  }, []);
  
  const handleToggleExpandir = (livroId: string) => {
    // Esta função impede que o clique no "Ver Mais" propague para o card e navegue para outra tela.
    // E também expande/contrai a sinopse.
    setLivroExpandidoId(livroExpandidoId === livroId ? null : livroId);
  };

  const renderizarLivro = (livro) => {
    const capa = livro.volumeInfo.imageLinks?.thumbnail
      ? { uri: livro.volumeInfo.imageLinks.thumbnail }
      : require("../../assets/images/placeholder.png");
    const autores = livro.volumeInfo.authors ? livro.volumeInfo.authors.join(", ") : "Autor desconhecido";
    
    const estaExpandido = livro.id === livroExpandidoId;
    const descricao = livro.volumeInfo.description || '';
    
    return (
      // Envolvemos todo o card em um TouchableOpacity para navegação
      <TouchableOpacity
        key={livro.id}
        style={styles.cardLivro}
        activeOpacity={0.8} // Um pouco de feedback visual ao clicar
        // Navega para a tela de detalhes passando o ID do livro
        onPress={() => router.push(`/DetalhesLivros?id=${livro.id}`)}
      >
        <Text style={styles.tituloLivro}>{livro.volumeInfo.title}</Text>
        
        <Image source={capa} style={styles.imagemCapa} />

        <View style={styles.secaoInfo}>
            <Text style={styles.subtituloInfo}>Autor(es):</Text>
            <Text style={styles.textoInfo}>{autores}</Text>
        </View>

        {descricao && (
          <View style={styles.secaoInfo}>
            <Text style={styles.subtituloInfo}>Sinopse:</Text>
            <Text style={styles.textoInfo}>
              {estaExpandido ? descricao : `${descricao.substring(0, 150)}...`}
            </Text>
            {descricao.length > 150 && (
              // Usamos um TouchableOpacity aqui também, mas seu onPress é diferente.
              // Ele apenas expande a sinopse, não navega.
              <TouchableOpacity onPress={() => handleToggleExpandir(livro.id)}>
                <Text style={styles.linkVerMais}>
                  {estaExpandido ? "Ver Menos" : "Ver Mais"}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
        
        {/* O botão de favoritar foi REMOVIDO daqui. */}
      </TouchableOpacity>
    );
  };

  return (
    <ImageBackground source={imagemDeFundo} style={styles.background}>
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.scrollViewContainer}>
          <View style={styles.header}>
            <Image source={require("../../assets/images/LogoSemFundo.png")} style={styles.logo} />

          </View>
          <View style={styles.menu}>
              {opcoesMenu.map((item) => (
                <TouchableOpacity key={item.id} style={styles.botaoMenu} onPress={() => router.push(item.rota as any)}>
                  <Text style={styles.textoBotaoMenu}>{item.titulo}</Text>
                </TouchableOpacity>
              ))}
            </View>
          <Text style={styles.tituloSecao}>Livros Encontrados</Text>
          
          {carregando ? (
            <ActivityIndicator size="large" color={COLORS.salmao} />
          ) : (
            livros.map(renderizarLivro)
          )}
        </ScrollView>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
    background: { flex: 1 },
    overlay: {
        flex: 1,
        // Fundo semitransparente mais suave para um toque aconchegante
        backgroundColor: 'rgba(255, 255, 255, 0.6)',
    },
    scrollViewContainer: {
        paddingHorizontal: 20, // Aumenta o padding para respiro
        paddingVertical: 30, // Aumenta o padding vertical
    },
    header: {
        alignItems: "center",
        backgroundColor: COLORS.branco, // Fundo branco sólido para a cabeçalho
        paddingVertical: 25, // Aumenta o padding vertical
        borderRadius: 20, // Cantos mais arredondados
        marginBottom: 30, // Mais espaço abaixo do header
        // Sombra mais suave e moderna
        shadowColor: COLORS.cinzaEscuro,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 8,
    },
    logo: {
        width: 200, // Levemente menor para equilíbrio
        height: 160,
        resizeMode: 'contain', // Garante que a logo se ajuste
        marginBottom: 10,
    },
    title: {
        fontSize: 28, // Fonte maior para o título principal
        fontWeight: "bold", // Mais negrito
        color: COLORS.azulSereno,
        letterSpacing: 0.5, // Leve espaçamento entre letras
    },
    // Novo estilo para o botão global de favoritos
    botaoFavoritosGlobal: {
        backgroundColor: COLORS.salmao,
        paddingVertical: 14,
        paddingHorizontal: 25,
        borderRadius: 30, // Bordas bem arredondadas para um visual amigável
        alignSelf: 'center', // Centraliza o botão
        marginBottom: 30,
        elevation: 6, // Sombra para dar profundidade
        shadowColor: COLORS.salmao,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    botaoMenu: {
        backgroundColor: COLORS.salmao,
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 30, // Bordas arredondadas
        marginBottom: 15, // Espaço entre os botões
        alignItems: 'center',
        shadowColor: COLORS.salmao,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        color: COLORS.branco, // Cor do texto do botão
    },
    textoBotaoFavoritosGlobal: {
        color: COLORS.branco,
        fontWeight: "bold",
        fontSize: 17,
        letterSpacing: 0.5,
    },
    tituloSecao: {
        fontSize: 24, // Título de seção maior
        fontWeight: "bold",
        color: COLORS.cinzaEscuro,
        textAlign: "center",
        marginBottom: 25, // Mais espaço
        textShadowColor: 'rgba(0, 0, 0, 0.1)', // Leve sombra no texto
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
    cardLivro: {
        backgroundColor: COLORS.branco,
        borderRadius: 20, // Cantos mais arredondados
        padding: 25, // Aumenta o padding interno
        marginBottom: 25, // Mais espaço entre os cards
        // Sombra mais pronunciada e colorida
        shadowColor: COLORS.azulSereno, // Cor da sombra em tom azul
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 10,
        overflow: 'hidden', // Garante que bordas arredondadas funcionem com imagem
    },
    tituloLivro: {
        fontSize: 24, // Título do livro maior
        fontWeight: 'bold',
        color: COLORS.azulSereno,
        textAlign: 'center',
        marginBottom: 15, // Espaçamento consistente
        lineHeight: 30, // Melhor espaçamento entre linhas
    },
    imagemCapa: {
        width: '80%', // Ligeiramente menor para mais respiro lateral
        height: 250, // Altura ajustada
        resizeMode: 'contain',
        alignSelf: 'center',
        borderRadius: 10, // Arredondamento da imagem
        marginBottom: 20,
        borderColor: COLORS.salmao, // Cor da borda
    },
    secaoInfo: {
        marginBottom: 18, // Espaçamento maior entre seções
    },
    subtituloInfo: {
        fontSize: 17, // Subtítulo ligeiramente maior
        fontWeight: '700', // Mais negrito
        color: COLORS.cinzaEscuro,
        marginBottom: 6, // Espaço menor para o texto abaixo
    },
    textoInfo: {
        fontSize: 16, // Texto principal um pouco maior
        color: COLORS.cinzaMedio,
        lineHeight: 24, // Aumenta o espaçamento entre linhas para legibilidade
    },
    linkVerMaisContainer: {
        alignSelf: 'flex-end', // Alinha o botão "Ver Mais" à direita
        marginTop: 10,
        paddingHorizontal: 10, // Aumenta a área de toque
        paddingVertical: 5,
        borderRadius: 5,
        backgroundColor: COLORS.salmao, // Cor de fundo para o link
    },
    linkVerMais: {
        color: COLORS.salmao, // Cor do texto do link
        fontWeight: 'bold',
        fontSize: 15,
    },
    loadingIndicator: {
        marginTop: 50, // Adiciona espaço acima do indicador de carregamento
    }
});

export default ListaLivros;