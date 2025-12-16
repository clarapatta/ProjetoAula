import React, { useState } from "react"; // useEffect será usado no próximo passo para persistência
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, Alert, Modal } from "react-native";
import { router } from "expo-router";

// Importar o menu.json (VERIFIQUE O CAMINHO)
import menuData from '../../assets/data/menu.json';

// Mapeamento de imagens (VERIFIQUE OS CAMINHOS E ADICIONE TODAS AS IMAGENS)
// Idealmente, importe de um utilitário se usado em múltiplos lugares.
const imageMap = {
    'Brus.jpg': require('../../assets/images/Brus.jpg'),
    'Capre.jpg': require('../../assets/images/Capre.jpg'),
    'Riso.jpg': require('../../assets/images/Riso.jpg'),
    'File.jpg': require('../../assets/images/File.jpg'),
    'Mous.jpg': require('../../assets/images/Mous.jpg'),
    'Tor.jpg': require('../../assets/images/Tor.jpg'),
};

const Carrinho = () => {
    const opcoesMenu = [
        { id: "1", titulo: "Início", rota: "/Inicio" },
        { id: "2", titulo: "Carrinho", rota: "/Carrinho" },
        { id: "3", titulo: "Login", rota: "/AppRestaurante" },
    ];

    // Usar menuData importado para popular o modal.
    // O 'produtosParaModalPorCategoria' é um objeto onde cada chave é o nome de uma categoria
    // e o valor é um array de itens (produtos) daquela categoria.
    const produtosParaModalPorCategoria = menuData.reduce((acc, categoria) => {
        acc[categoria.category] = categoria.items.map(item => ({
            id: item.id,
            categoria: categoria.category,
            nome: item.name,
            imagem: imageMap[item.image], // Busca a imagem já processada pelo require
            descricao: item.description,
            preco: item.price, // Preço já é um número
        }));
        return acc;
    }, {});

    // Estado para gerenciar os ITENS ADICIONADOS AO CARRINHO pelo usuário
    const [itensCarrinho, setItensCarrinho] = useState([]);
    const [formaPagamento, setFormaPagamento] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);

    // Função para adicionar um item do modal ao carrinho
    const adicionarAoCarrinho = (produtoDoModal) => {
        const itemExistente = itensCarrinho.find(item => item.id === produtoDoModal.id);
        if (itemExistente) {
            setItensCarrinho(
                itensCarrinho.map(item =>
                    item.id === produtoDoModal.id
                        ? { ...item, quantidade: item.quantidade + 1 }
                        : item
                )
            );
        } else {
            // O produtoDoModal já tem id, nome, preco, imagem (do imageMap), descricao
            setItensCarrinho([...itensCarrinho, { ...produtoDoModal, quantidade: 1 }]);
        }
        Alert.alert("Produto adicionado", `${produtoDoModal.nome} foi adicionado ao carrinho!`);
        setModalVisible(false); // Fecha o modal após adicionar
    };

    const aumentarQuantidade = (id) => {
        setItensCarrinho(
            itensCarrinho.map(item =>
                item.id === id ? { ...item, quantidade: item.quantidade + 1 } : item
            )
        );
    };

    const diminuirQuantidade = (id) => {
        setItensCarrinho(
            itensCarrinho.map(item =>
                item.id === id && item.quantidade > 1
                    ? { ...item, quantidade: item.quantidade - 1 }
                    : item
            ).filter(item => item.quantidade > 0) // Opcional: remover se quantidade chegar a 0 por aqui
        );
    };

    const removerItem = (id) => {
        setItensCarrinho(itensCarrinho.filter(item => item.id !== id));
    };

    const calcularTotal = () => {
        return itensCarrinho.reduce(
            (total, item) => total + (item.preco * item.quantidade),
            0
        ).toFixed(2);
    };

    const confirmarPedido = () => {
        if (itensCarrinho.length === 0) {
            Alert.alert("Carrinho vazio", "Adicione itens ao carrinho para fazer um pedido.");
            return;
        }
        if (!formaPagamento) {
            Alert.alert("Atenção", "Por favor, selecione uma forma de pagamento.");
            return;
        }
        Alert.alert(
            "Pedido Confirmado",
            `Seu pedido foi realizado com sucesso!\nForma de pagamento: ${formaPagamento}\nTotal: R$ ${calcularTotal()}`,
            [{ text: "OK", onPress: () => {
                setItensCarrinho([]);
                setFormaPagamento(null);
            }}]
        );
    };

    return (
        <ScrollView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Image
                    source={require('@/assets/images/Logo.jpg')}
                    style={styles.logo}
                />
                <Text style={styles.title}>Sabor Gourmet</Text>
            </View>

            {/* Menu */}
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

            {/* Conteúdo do Carrinho */}
            <View style={styles.containerCar}>
                <View style={styles.carrinhoHeader}>
                    <Text style={styles.subtitulo}>Meu Carrinho</Text>
                    <TouchableOpacity
                        style={styles.botaoAdicionarItem}
                        onPress={() => setModalVisible(true)}
                    >
                        <Text style={styles.textoBotaoAdicionar}>+ Adicionar Item</Text>
                    </TouchableOpacity>
                </View>

                {itensCarrinho.length === 0 ? (
                    <Text style={styles.carrinhoVazio}>Seu carrinho está vazio</Text>
                ) : (
                    itensCarrinho.map((item) => ( // 'item' aqui é um item que está NO CARRINHO
                        <View key={item.id} style={styles.itemCard}>
                            <Text style={styles.nome}>{item.nome}</Text>
                            {/* A imagem do item no carrinho já deve ser o 'require' correto */}
                            <Image source={item.imagem} style={styles.produto} />
                            <Text style={styles.descricao}>{item.descricao}</Text>
                            <Text style={styles.preco}>R$ {item.preco.toFixed(2)}</Text>

                            <View style={styles.controleQuantidade}>
                                <TouchableOpacity
                                    style={styles.botaoQuantidade}
                                    onPress={() => diminuirQuantidade(item.id)}
                                >
                                    <Text style={styles.textoQuantidade}>-</Text>
                                </TouchableOpacity>
                                <Text style={styles.quantidade}>{item.quantidade}</Text>
                                <TouchableOpacity
                                    style={styles.botaoQuantidade}
                                    onPress={() => aumentarQuantidade(item.id)}
                                >
                                    <Text style={styles.textoQuantidade}>+</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.botaoRemover}
                                    onPress={() => removerItem(item.id)}
                                >
                                    <Text style={styles.textoRemover}>Remover</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))
                )}

                {itensCarrinho.length > 0 && (
                    <>
                        <View style={styles.totalContainer}>
                            <Text style={styles.totalTexto}>Total:</Text>
                            <Text style={styles.totalValor}>R$ {calcularTotal()}</Text>
                        </View>
                        <View style={styles.formasPagamento}>
                            <Text style={styles.subtitulo}>Forma de Pagamento:</Text>
                            {['Cartão de Crédito', 'Cartão de Débito', 'PIX'].map(opcao => (
                                <TouchableOpacity
                                    key={opcao}
                                    style={[
                                        styles.opcaoPagamento,
                                        formaPagamento === opcao && styles.opcaoPagamentoSelecionada
                                    ]}
                                    onPress={() => setFormaPagamento(opcao)}
                                >
                                    <Text style={styles.textoPagamento}>{opcao}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                        <TouchableOpacity
                            style={styles.botaoPagar}
                            onPress={confirmarPedido}
                        >
                            <Text style={styles.textoBotaoPagar}>Confirmar Pedido</Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>

            {/* Modal para adicionar produtos ao carrinho */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalTitle}>Adicionar ao Carrinho</Text>
                        <ScrollView style={styles.produtosList}>
                            {Object.keys(produtosParaModalPorCategoria).map((categoriaNome) => (
                                <View key={categoriaNome}>
                                    <Text style={styles.categoriaTitulo}>{categoriaNome}</Text>
                                    {produtosParaModalPorCategoria[categoriaNome].map((produto) => (
                                        <View key={produto.id} style={styles.produtoItem}>
                                            {/* 'produto.imagem' já é o resultado do require */}
                                            <Image source={produto.imagem} style={styles.produtoThumb} />
                                            <View style={styles.produtoInfo}>
                                                <Text style={styles.produtoNome}>{produto.nome}</Text>
                                                <Text style={styles.produtoPreco}>R$ {produto.preco.toFixed(2)}</Text>
                                            </View>
                                            <TouchableOpacity
                                                style={styles.botaoAdicionar}
                                                onPress={() => adicionarAoCarrinho(produto)}
                                            >
                                                <Text style={styles.textoAdicionar}>+</Text>
                                            </TouchableOpacity>
                                        </View>
                                    ))}
                                </View>
                            ))}
                        </ScrollView>
                        <TouchableOpacity
                            style={styles.botaoFecharModal}
                            onPress={() => setModalVisible(false)}
                        >
                            <Text style={styles.textoFecharModal}>Fechar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </ScrollView>
    );
};

// Seus estilos existentes (verifique se não há conflitos ou necessidade de ajustes)
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9F9F9',
    },
    header: {
        alignItems: 'center',
        backgroundColor: '#0f4571',
        paddingVertical: 30,
        // Retirei o borderRadius e marginBottom para um visual mais de "banner"
        // borderRadius: 12,
        // marginBottom: 30,
    },
    logo: {
        width: 60, // Um pouco menor para um header mais compacto
        height: 60,
        borderRadius: 30,
        // marginRight: 12, // Removido, pois o título está centralizado
        marginBottom: 5, // Espaço entre logo e título
    },
    title: {
        color: '#FFFFFF',
        fontSize: 22,
        fontWeight: 'bold',
    },
    menu: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#e0e0e0', // Cor de fundo para o menu
        paddingVertical: 10,
        // marginBottom: 15, // Adiciona um espaço abaixo do menu
    },
    botaoMenu: {
        backgroundColor: '#3498db',
        paddingVertical: 8,
        paddingHorizontal: 12, // Ajustado
        borderRadius: 5,
        flex: 1, // Para os botões ocuparem espaço semelhante
        marginHorizontal: 4, // Pequeno espaço entre botões
        alignItems: 'center', // Centralizar texto
    },
    textoBotao: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    containerCar: {
        padding: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        margin: 16, // Margem em volta do container do carrinho
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    carrinhoHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        paddingBottom: 10,
    },
    subtitulo: {
        fontSize: 20, // Um pouco menor para subtítulos
        fontWeight: 'bold',
        color: '#0A1F44',
    },
    botaoAdicionarItem: {
        backgroundColor: '#4CAF50', // Verde para adicionar
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 6,
    },
    textoBotaoAdicionar: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    carrinhoVazio: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginVertical: 30, // Mais espaço vertical
        padding: 10,
    },
    itemCard: { // Card para cada item no carrinho
        marginBottom: 15, // Espaço entre os itens
        padding: 15,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        backgroundColor: '#fdfdfd', // Um branco levemente diferente
    },
    nome: { // Nome do produto no card do carrinho
        fontSize: 17, // Um pouco maior
        fontWeight: 'bold',
        color: '#333', // Cor mais neutra
        marginBottom: 5,
    },
    produto: { // Imagem do produto no card do carrinho
        width: '100%',
        height: 150, // Altura um pouco menor para o carrinho
        borderRadius: 8, // Bordas arredondadas
        resizeMode: 'cover',
        marginVertical: 8,
    },
    descricao: { // Descrição no card do carrinho
        fontSize: 13, // Um pouco menor
        color: '#555',
        marginBottom: 5,
        lineHeight: 16,
    },
    preco: { // Preço no card do carrinho
        fontSize: 15,
        fontWeight: 'bold',
        color: '#28a745', // Verde para preço
        marginBottom: 10, // Espaço antes dos controles
    },
    controleQuantidade: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        // justifyContent: 'space-between', // Removido para permitir que o botão remover fique à direita
    },
    botaoQuantidade: {
        backgroundColor: '#e0e0e0', // Cor mais suave
        width: 32, // Menor
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textoQuantidade: {
        color: '#333', // Cor do texto
        fontSize: 16, // Um pouco menor
        fontWeight: 'bold',
    },
    quantidade: {
        fontSize: 16,
        fontWeight: '500',
        paddingHorizontal: 15, // Mais espaço
        minWidth: 30,
        textAlign: 'center',
    },
    botaoRemover: {
        backgroundColor: '#FF6B6B', // Um vermelho mais suave
        paddingVertical: 7,
        paddingHorizontal: 10,
        borderRadius: 5,
        marginLeft: 'auto', // Empurra o botão para a direita
    },
    textoRemover: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 12, // Texto menor para o botão
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 15, // Mais padding
        borderTopWidth: 1,
        borderColor: '#E0E0E0',
        marginTop: 15,
    },
    totalTexto: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    totalValor: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#28a745',
    },
    formasPagamento: {
        marginTop: 20, // Mais espaço
        marginBottom: 10,
    },
    opcaoPagamento: {
        backgroundColor: '#F5F5F5',
        padding: 12, // Um pouco menos de padding
        borderRadius: 8,
        marginVertical: 6, // Menos espaço vertical
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    opcaoPagamentoSelecionada: {
        backgroundColor: '#d1e7ff', // Azul claro para selecionado
        borderColor: '#3B82F6', // Borda azul
    },
    textoPagamento: {
        fontSize: 16,
        color: '#333',
    },
    botaoPagar: {
        backgroundColor: '#28a745', // Verde para pagar
        paddingVertical: 15, // Mais padding
        borderRadius: 8,
        marginTop: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3,
        elevation: 2,
    },
    textoBotaoPagar: {
        color: '#FFFFFF',
        fontSize: 17, // Texto maior
        fontWeight: 'bold',
    },
    // Estilos para o modal (já estavam bons, pequenos ajustes se necessário)
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.6)', // Mais escuro o fundo
    },
    modalView: {
        width: '90%',
        maxHeight: '85%', // Um pouco maior
        backgroundColor: 'white',
        borderRadius: 15, // Menos arredondado
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 20, // Um pouco menor
        fontWeight: 'bold',
        marginBottom: 20, // Mais espaço
        textAlign: 'center',
        color: '#0f4571',
    },
    produtosList: {
        // maxHeight: 400, // Pode ser dinâmico ou definido pelo maxHeight da modalView
    },
        categoriaTitulo: { // Título da categoria dentro do Modal
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0f4571', // Cor primária
        marginTop: 15,
        marginBottom: 10, // Mais espaço abaixo
        paddingBottom: 8, // Espaço para a linha
        borderBottomWidth: 1,
        borderBottomColor: '#EAEAEA', // Linha mais suave
    },
    produtoItem: { // Cada item na lista do modal
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12, // Mais padding vertical
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0', // Linha bem suave entre itens
    },
    produtoThumb: { // Miniatura da imagem no modal
        width: 50, // Um pouco menor
        height: 50,
        borderRadius: 8, // Menos arredondado
        marginRight: 12, // Mais espaço
    },
    produtoInfo: { // Informações do produto no modal
        flex: 1, // Para ocupar o espaço restante
    },
    produtoNome: { // Nome do produto no modal
        fontSize: 16,
        fontWeight: '600', // Um pouco menos bold que o título
        color: '#333',
    },
    produtoPreco: { // Preço do produto no modal
        fontSize: 14,
        color: '#28a745', // Verde para preço
        marginTop: 4,
    },
    botaoAdicionar: { // Botão de adicionar no modal
        backgroundColor: '#4CAF50', // Verde
        width: 32, // Consistente com botões de quantidade
        height: 32,
        borderRadius: 16, // Círculo
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10, // Espaço à esquerda
    },
    textoAdicionar: {
        color: '#FFF',
        fontSize: 18, // Tamanho do "+"
        fontWeight: 'bold',
        lineHeight: 20, // Ajuste para centralizar melhor o "+"
    },
    botaoFecharModal: {
        backgroundColor: '#6c757d', // Cinza para fechar
        paddingVertical: 12, // Mais padding
        paddingHorizontal: 25,
        borderRadius: 8,
        marginTop: 20, // Mais espaço acima
        alignSelf: 'center', // Centralizar
    },
    textoFecharModal: {
        color: '#fff', // Texto branco
        fontWeight: 'bold',
        fontSize: 15,
    },
});

export default Carrinho;