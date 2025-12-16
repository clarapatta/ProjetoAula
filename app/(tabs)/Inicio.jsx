// C:\Users\Aluno 2 DEV\OneDrive - SESISENAISP - Escolas\PPDM\APPS\ProjetoAula\app\(tabs)\Inicio.jsx
import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    ScrollView,
    SectionList // Importado
} from "react-native";
import { router } from "expo-router";

// Importar o menu.json (VERIFIQUE O CAMINHO)
import menuData from '../../assets/data/menu.json';

const imageMap = {
    'Brus.jpg': require('../../assets/images/Brus.jpg'),
    'Capre.jpg': require('../../assets/images/Capre.jpg'),
    'Riso.jpg': require('../../assets/images/Riso.jpg'),
    'File.jpg': require('../../assets/images/File.jpg'),
    'Mous.jpg': require('../../assets/images/Mous.jpg'),
    'Tor.jpg': require('../../assets/images/Tor.jpg'),
};

const Inicio = () => {
    const opcoesMenu = [
        { id: "1", titulo: "Início", rota: "/Inicio" },
        { id: "2", titulo: "Carrinho", rota: "/Carrinho" },
        { id: "3", titulo: "Login", rota: "/AppRestaurante" },
    ];

    // Transformar menuData para o formato que SectionList espera
    const sectionsCardapio = menuData.map(categoria => ({
        title: categoria.category,
        data: categoria.items,
    }));

    // Função para renderizar cada item do cardápio
    const renderCardapioItem = ({ item }) => {
        return (
            <View style={styles.container2}>
                <Text style={styles.nome}>{item.name}</Text>
                <Image source={imageMap[item.image]} style={styles.produto} />
                <Text style={styles.descricao}>{item.description}</Text>
                <Text style={styles.preco}>R$ {item.price.toFixed(2)}</Text>
            </View>
        );
    };

    return (
        <ScrollView style={styles.scroll}> {/* ScrollView principal mantida por enquanto */}

            {/* Header */}
            <View style={styles.header}>
                <Image
                    source={require('@/assets/images/Logo.jpg')} // Seu logo
                    style={styles.logo}
                />
                <Text style={styles.title}>Sabor Gourmet</Text>
            </View>

            <View style={styles.container}> {/* Seu container principal */}

                {/* Menu de Navegação */}
                <View style={styles.menu}>
                    {opcoesMenu.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.botaoMenu}
                            onPress={() => router.push(item.rota)}
                        >
                            <Text style={styles.textoBotao}>{item.titulo}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Apresentação */}
                <View style={styles.apresent}>
                    <Text style={styles.descricaoApresentacao}>
                        Sabor Gourmet é um restaurante que oferece uma experiência
                        gastronômica requintada, combinando ingredientes frescos e de alta
                        qualidade com técnicas culinárias inovadoras.
                    </Text>
                    <Text style={styles.horario}>
                        Horário: Segunda à Sábado - 19h às 00h
                    </Text>
                </View>

                {/* Cardápio usando SectionList */}
                <View style={styles.containercar}>
                    <SectionList
                        sections={sectionsCardapio}
                        keyExtractor={(item, index) => item.id + index}
                        renderItem={renderCardapioItem}
                        renderSectionHeader={({ section: { title } }) => (
                            <Text style={styles.Text}>{title}</Text>
                        )}
                        scrollEnabled={false} // Para evitar conflito com a ScrollView externa
                        contentContainerStyle={styles.cardapioListContainer}
                    />
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    // Seus estilos existentes (ajuste se necessário)
    scroll: {
        backgroundColor: "#fff", // Ou #f9f9f9 se o container principal cobrir tudo
    },
    container: {
        flex: 1, // Garante que o conteúdo interno se expanda se necessário
        backgroundColor: "#f9f9f9", // Cor de fundo para a área de conteúdo
        // padding: 16, // Pode ser removido se a SectionList e outros componentes gerenciam seu próprio padding
    },
    header: {
        alignItems: 'center',
        backgroundColor: '#0f4571',
        paddingVertical: 30,
        // marginBottom: 30, // Removido para um layout mais fluido com o conteúdo abaixo
    },
    logo: {
        width: 90,
        height: 90,
        borderRadius: 45,
        marginBottom: 10,
    },
    title: {
        fontSize: 24,
        color: "#fff",
        fontWeight: "bold",
    },
    menu: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginVertical: 20, // Adiciona espaço antes e depois do menu
        paddingHorizontal: 10, // Para não colar os botões nas bordas
    },
    botaoMenu: {
        backgroundColor: "#3498db",
        paddingVertical: 10,
        paddingHorizontal: 12, // Um pouco menos de padding para caberem melhor
        borderRadius: 8,
        marginHorizontal: 4, // Espaço entre os botões
        flex: 1, // Faz com que os botões tentem ocupar espaço igual
        alignItems: 'center', // Centraliza o texto no botão
    },
    textoBotao: {
        color: "#fff",
        fontWeight: "bold",
        textAlign: 'center',
    },
    apresent: {
        marginVertical: 20, // Adiciona espaço vertical
        paddingHorizontal: 16, // Padding para o texto da apresentação
        backgroundColor: '#fff', // Um fundo para destacar a apresentação
        padding: 15,
        borderRadius: 8,
        marginHorizontal: 10, // Para não colar nas bordas
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 1,
    },
    descricaoApresentacao: {
        fontSize: 16,
        color: "#333",
        textAlign: "center",
        marginBottom: 10,
        lineHeight: 22, // Para melhor legibilidade
    },
    horario: {
        textAlign: "center",
        fontStyle: "italic",
        color: "#666",
        fontSize: 14,
    },
    containercar: { // Container para a SectionList do cardápio
        // paddingBottom: 30, // O contentContainerStyle da SectionList pode cuidar disso
        marginHorizontal: 10, // Alinha com a apresentação
    },
    cardapioListContainer: { // Estilo para o container interno da SectionList
        paddingBottom: 20,
    },
    Text: { // Título da Categoria (Section Header)
        fontSize: 22,
        fontWeight: "bold",
        color: "#0A1F44",
        marginVertical: 20,
        textAlign: "center",
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        paddingBottom: 10,
    },
    container2: { // Estilo para cada item do cardápio
        backgroundColor: "#fff",
        padding: 16,
        marginBottom: 20,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    produto: { // Imagem do produto
        width: "100%",
        height: 200,
        borderRadius: 10,
        resizeMode: "cover",
        marginTop: 10,
        marginBottom: 10, // Adicionado espaço abaixo da imagem
    },
    nome: { // Nome do prato
        fontSize: 18,
        fontWeight: "bold",
        color: "#8B0000",
        marginBottom: 8,
    },
    descricao: { // Descrição do prato
        color: "#333",
        fontSize: 14,
        lineHeight: 18, // Melhorar legibilidade
        marginBottom: 8, // Adicionado espaço abaixo da descrição
    },
    preco: { // Preço do prato
        color: "#006400",
        fontWeight: "bold",
        fontSize: 16,
        marginTop: 8, // Espaço acima do preço
        marginBottom: 10, // Espaço abaixo do preço
    },
    Button: { // Botão "Adicionar ao Carrinho"
        backgroundColor: "#3B82F6",
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 8,
        alignSelf: "center",
        marginTop: 10, // Reduzido um pouco o marginTop
    },
    TextButton: { // Texto do botão
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});

export default Inicio;