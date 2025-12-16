import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    StyleSheet,
    ActivityIndicator,
    TouchableOpacity,
    ImageBackground,
    Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router'; // Importe useRouter

import { pegarLivrosFavoritos, removerLivroFavorito } from "./utils/storageLivros";

const COLORS = {
    salmao: '#EA7E66',
    azulSereno: '#355C7D',
    cinzaEscuro: '#333D3B',
    cinzaMedio: '#69716D',
    branco: '#FFFFFF',
};

const imagemDeFundo = require("../../assets/images/Fundo.png");

const DetalhesLivro = () => {
    const { id } = useLocalSearchParams();
    const router = useRouter(); // Inicialize o useRouter
    const [livro, setLivro] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [isFavorito, setIsFavorito] = useState(false);

    useEffect(() => {
        if (!id) return;
        const checarStatusFavorito = async () => {
            const favoritos = await pegarLivrosFavoritos();
            const livroJaEhFavorito = favoritos.some(item => item.id === id);
            setIsFavorito(livroJaEhFavorito);
        };
        const buscarDetalhesLivro = async () => {
            setCarregando(true);
            try {
                const url = `https://www.googleapis.com/books/v1/volumes/${id}`;
                const response = await fetch(url);
                const data = await response.json();
                setLivro(data);
                // Depois de carregar os detalhes, verificamos se ele é favorito
                await checarStatusFavorito();
            } catch (error) {
                console.error("Erro ao buscar detalhes do livro:", error);
            } finally {
                setCarregando(false);
            }
        };

        buscarDetalhesLivro();
    }, [id]);

    const handleToggleFavorito = async () => {
        if (!livro) return;
        if (isFavorito) {
            await removerLivroFavorito(livro.id);
            setIsFavorito(false);
            Alert.alert("Removido", `'${livro.volumeInfo.title}' foi removido dos favoritos.`);
        } else {
            await salvarLivroFavorito(livro);
            setIsFavorito(true);
            // O alert já é exibido pela função 'salvarLivroFavorito'
        }
    };

    // Função para voltar para a página anterior
    const handleGoBack = () => {
        router.back(); // Ou router.push('/ListaLivros') se quiser especificar a rota
    };

    if (carregando) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color={COLORS.salmao} />
            </View>
        );
    }

    if (!livro) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Não foi possível carregar os detalhes do livro.</Text>
            </View>
        );
    }

    const info = livro.volumeInfo;
    const capa = info?.imageLinks?.thumbnail || 'https://via.placeholder.com/200x300.png?text=Capa+Indisponível';
    const autores = info?.authors?.join(', ') || 'Autor desconhecido';

    return (
        <ImageBackground source={imagemDeFundo} style={styles.background}>
            <ScrollView contentContainerStyle={styles.container}>
                {/* Botão de Voltar */}
                <TouchableOpacity onPress={handleGoBack} style={styles.botaoVoltar}>
                    <Text style={styles.textoBotaoVoltar}>{'Voltar'}</Text>
                </TouchableOpacity>

                <Image source={{ uri: capa }} style={styles.imagemCapa} />
                <View style={styles.boxDetalhes}>
                <Text style={styles.titulo}>{info.title}</Text>
                <Text style={styles.autores}>{autores}</Text>
                <Text style={styles.publicado}>Publicado por: {info.publisher || 'Não informado'} ({info.publishedDate || 'N/A'})</Text>

                <TouchableOpacity onPress={handleToggleFavorito} style={styles.botaoFavorito}>
                    <Text style={styles.textoBotaoFavorito}>
                        {isFavorito ? '❤️  Remover dos Favoritos' : '🤍  Adicionar aos Favoritos'}
                    </Text>
                </TouchableOpacity>

                <View style={styles.secaoDescricao}>
                    <Text style={styles.tituloSecao}>Sinopse</Text>
                    <Text style={styles.descricao}>{info.description?.replace(/<[^>]*>?/gm, '') || 'Sinopse não disponível.'}</Text>
                </View>
                </View>
            </ScrollView>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: { flex: 1 },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.branco, // Fundo branco para loading/erro
    },
    erroTexto: {
        fontSize: 18,
        color: COLORS.cinzaEscuro,
        textAlign: 'center',
    },
    container: {
        padding: 20,
        paddingBottom: 50,
        alignItems: 'center', // Centraliza o conteúdo horizontalmente
    },
    boxDetalhes: {
        backgroundColor: COLORS.branco,
        borderRadius: 20,
        padding: 25,
        marginTop: 80, // Espaço para o botão de voltar
        alignItems: 'center', // Centraliza o conteúdo dentro do card
        // Sombra mais envolvente
        shadowColor: COLORS.azulSereno,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.18,
        shadowRadius: 15,
        elevation: 12,
    },
    botaoVoltar: {
        position: 'absolute',
        top: 40, // Mais afastado da borda superior
        left: 20,
        zIndex: 1,
        backgroundColor: COLORS.azulSereno, // Cor do botão de voltar
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 20, // Mais arredondado
        elevation: 3,
        shadowColor: COLORS.azulSereno,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    textoBotaoVoltar: {
        color: COLORS.branco,
        fontSize: 16,
        fontWeight: 'bold',
    },
    cardDetalhes: {
        backgroundColor: COLORS.branco,
        borderRadius: 20,
        padding: 25,
        marginTop: 80, // Espaço para o botão de voltar
        width: '95%', // Ocupa mais largura da tela
        alignItems: 'center', // Centraliza o conteúdo dentro do card
        // Sombra mais envolvente
        shadowColor: COLORS.azulSereno,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.18,
        shadowRadius: 15,
        elevation: 12,
    },
    imagemCapa: {
        width: 220, // Tamanho fixo para a capa
        height: 330,
        resizeMode: 'contain',
        borderRadius: 15,
        marginBottom: 25,
        marginTop: 80, // Espaço entre a imagem e o topo
    },
    titulo: {
        fontSize: 30, // Título maior
        fontWeight: 'bold',
        textAlign: 'center',
        color: COLORS.azulSereno,
        marginBottom: 10,
        lineHeight: 38, // Melhor espaçamento entre linhas
    },
    autores: {
        fontSize: 19, // Autores ligeiramente maiores
        color: COLORS.cinzaEscuro,
        textAlign: 'center',
        marginBottom: 10,
        fontStyle: 'italic', // Itálico para autores
    },
    publicado: {
        fontSize: 15,
        color: COLORS.cinzaMedio,
        textAlign: 'center',
        marginBottom: 25,
    },
    botaoFavorito: {
        backgroundColor: COLORS.salmao,
        paddingVertical: 16, // Mais padding
        paddingHorizontal: 25,
        borderRadius: 30, // Mais arredondado
        alignItems: 'center',
        marginBottom: 30, // Mais espaço
        elevation: 6,
        shadowColor: COLORS.salmao,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        flexDirection: 'row', // Para alinhar o coração e o texto
        justifyContent: 'center',
    },
    textoBotaoFavorito: {
        color: COLORS.branco,
        fontSize: 17,
        fontWeight: 'bold',
        marginLeft: 5, // Espaço entre o coração e o texto
    },
    secaoDescricao: {
        backgroundColor: COLORS.salmaoClaro, // Fundo mais claro para a sinopse
        padding: 20, // Mais padding
        borderRadius: 15, // Mais arredondado
        width: '100%', // Ocupa a largura total do card
        // Sombra leve para a seção
        shadowColor: 'rgba(0,0,0,0.1)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    tituloSecao: {
        fontSize: 22, // Título de seção maior
        fontWeight: 'bold',
        color: COLORS.cinzaEscuro,
        marginBottom: 12, // Mais espaço
        textAlign: 'center', // Centraliza o título da sinopse
    },
    descricao: {
        fontSize: 16.5, // Descrição um pouco maior
        color: COLORS.cinzaMedio,
        lineHeight: 25, // Melhor espaçamento entre linhas
        textAlign: 'justify', // Justifica o texto para um visual mais organizado
    }
});

export default DetalhesLivro;