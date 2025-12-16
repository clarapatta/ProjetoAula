import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { salvarFavorito } from "./utils/storage";

const ListaReceitas = () => {
  const opcoesMenu = [{ id: "2", titulo: "Favoritos", rota: "/Favoritos" }];

  return (
    <ScrollView style={styles.scroll}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("@/assets/images/image (6).png")}
          style={styles.logo}
        />
        <Text style={styles.title}>Delícias da Vó Lindaura</Text>
      </View>

      <View style={styles.container}>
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

        {/* Apresentação */}
        <View style={styles.apresent}>
          <Text style={styles.descricaoApresentacao}>
            Bem-vindo ao Receitas da Vó Lindaura! Este é um cantinho especial
            onde tradição e sabor se encontram. Aqui você encontra uma deliciosa
            seleção de receitas caseiras, com ingredientes simples e um passo a
            passo fácil de seguir, exatamente como a vó Lindaura fazia.
            Prepare-se para cozinhar com carinho e reviver sabores
            inesquecíveis!
          </Text>
        </View>

        {/* Lista de Receitas */}
        <View style={styles.containercar}></View>
        {renderSessao("Receitas", [
          {
            nome: "Bolo de Sorvete",
            imagem: require("@/assets/images/bolodesorvete.png"),
            ingredientes: [
              "1 lata de leite condensado.",
              "1 colher (sopa) de margarina.",
              "4 colheres (sopa) de chocolate em pó.",
              "1 xícara (chá) de leite.",
              "1 lata de creme de leite sem soro.",
              "1 e 1/2 litro de sorvete de creme.",
              "1 caixa de chocolate Bis picado.",
            ],
            modoPreparo: [
              "Em uma panela, misture o leite condensado, a margarina, o chocolate em pó e o leite.",
              "Leve ao fogo brando, mexendo sempre até dar ponto de brigadeiro mole.",
              "Desligue o fogo e misture o creme de leite.",
              "Em uma forma de furo central com 22 cm de diâmetro, coloque metade do sorvete e pressione.",
              "Leve ao freezer por 10 minutos.",
              "Em seguida despeje o brigadeiro ainda quente e por cima, coloque o restante do sorvete, pressionando mais uma vez.",
              "Leve ao freezer por 6 horas ou até o sorvete firmar novamente.",
              "Desenforme e cubra com o Bis picado.",
              "Sirva em seguida.",
            ],
          },
          {
            nome: "Bombom de Uva na Travessa",
            imagem: require("@/assets/images/bombomdeuva.jpg"),
            ingredientes: [
              "Para a Base de Uvas:",
              "2 caixas de uvas verdes (sem sementes).",
              "1 colher de sopa de açúcar (opcional).",
              "Para o Creme Branco:",
              "1 lata de leite condensado",
              "1 colher de sopa de manteiga",
              "2 colheres de sopa de amido de milho.",
              "500 ml de leite.",
              "1 caixa de creme de leite.",
              "1 colher de chá de essência de baunilha.",
              "Para a Cobertura de Chocolate:",
              "1 lata de leite condensado.",
              "2 colheres de sopa de chocolate em pó (ou achocolatado, para uma versão mais doce)",
              "1 colher de sopa de manteiga.",
              "1 colher de sopa de manteiga.",
            ],
            modoPreparo: [
              "1. Preparando as Uvas:",
              "Lave bem as uvas e seque-as.",
              "Distribua-as no fundo de uma travessa grande. Se preferir, polvilhe um pouco de açúcar sobre as uvas para realçar o sabor doce (opcional).",
              "2. Creme Branco:",
              "Em uma panela, dissolva o amido de milho no leite.",
              "Adicione o leite condensado e a manteiga e leve ao fogo médio, mexendo até engrossar.",
              "Após atingir a consistência de um creme, retire do fogo e adicione o creme de leite e a essência de baunilha. Misture bem.",
              "Despeje esse creme sobre as uvas na travessa e deixe esfriar.",
              "3. Cobertura de Chocolate:",
              "Em uma panela, misture o leite condensado, o chocolate em pó e a manteiga.",
              "Cozinhe em fogo médio, mexendo sempre até atingir o ponto de brigadeiro mole.",
              "Retire do fogo e misture o creme de leite, formando um brigadeiro cremoso.",
              "Despeje a cobertura de chocolate sobre o creme branco, espalhando bem.",
              "4. Finalização:",
              "Deixe esfriar e leve à geladeira por, no mínimo, 4 horas para firmar bem.",
              "Antes de servir, se desejar, decore com granulado ou raspas de chocolate.",
            ],
          },
          {
            nome: "Brownie Gateau",
            imagem: require("@/assets/images/brow.png"),
            ingredientes: [
              "Para a Massa:",
              "3 ovos tamanho grande (50 a 54 g)",
              "100 g de açúcar refinado",
              "200 g de chocolate meio amargo derretido",
              "115 g de manteiga",
              "70 g de farinha",
              "1 g de sal",
              "100 g de nozes picadas",
              "Para o Chantilly:",
              "300 g de creme de leite fresco",
              "20 g de açúcar refinado",
              "5 g de canela",
            ],
            modoPreparo: [
              "Massa:",
              "1. Derreta o chocolate até derreter completamente. Caso seu chocolate virar uma massa, em vez de um líquido, é sinal que ele está desidratado. Para hidratá-lo, a dica da Simone Izumi é: coloque óleo de coco ou manteiga de cacau derretida aos poucos e mexendo com uma espátula de silicone até ele voltar a ficar líquido.",
              "2. Derreta a manteiga até o estado líquido enquanto isso.",
              "3. Junte o chocolate e a manteiga derretida em uma tigela.",
              "4. Misture até homogeneizar e virar uma calda bem fina.",
              "5. Reserve.",
              "6. Bata os ovos com o açúcar refinado com um batedor de arame (fouet) por cerca de 2 minutos até homogeneizar e virar um líquido amarelo.",
              "7. Adicione a mistura do chocolate na base de ovos aos poucos.",
              "8. Misture em velocidade baixa.",
              "9. Acrescente um pouco da farinha de trigo e o sal.",
              "10. Mexa.",
              "11. Despeje o resto.",
              "12. Bata o mínimo somente para incorporar.",
              "13. Coloque as nozes.",
              "14. Mexa.",
              "15. Coloque toda a massa em uma assadeira untada de diâmetro 15 cm.",
              "16. Leve para assar a 180°C por cerca de 30 a 40 minutos, ou até que o miolo esteja firme e afundado, porém com cremosidade.",
              "Chantilly:",
              "1. Misture todos os ingredientes na tigela da batedeira.",
              "2. Bata até obter ponto de chantilly."
            ],
          },
          {
            nome: "Mousse de Maracujá",
            imagem: require("@/assets/images/moussedemaracuja.jpg"),
            ingredientes: [
              "1 colher (chá) de gelatina em pó sem sabor",
              "1 Leite MOÇA® (lata ou caixinha) 395 g",
              "1 lata de NESTLÉ® Creme de Leite",
              "1 xícara (chá) de suco de maracujá concentrado"
            ],
            modoPreparo: [
              "1. Em um recipiente refratário, dissolva a gelatina na água fria.",
              "2. Leve ao micro-ondas, por 30 segundos para dissolver. Reserve.",
              "3. Em um liquidificador, bata o Leite MOÇA, o NESTLÉ Creme de Leite, o suco de maracujá e a gelatina. Coloque em taças individuais.",
              "4. Leve à geladeira até ficar firme, por cerca de 2 horas. Sirva."
            ],
          },
          {
            nome: "Mousse de Ninho Trufado",
            imagem: require("@/assets/images/MousseNinhoTrufado.jpg"),
            ingredientes: [
              "395g de leite condensado",
              "270g de creme de leite (150g para a mousse e 120g para a ganache)",
              "250g de leite Ninho",
              "250ml de chantilly",
              "100g de chocolate meio amargo"
            ],
            modoPreparo: [
              "Preparação da Mousse: Em uma tigela, misture 395g de leite condensado com 150g de creme de leite e 250g de leite Ninho. Bata o chantilly até ficar firme e incorpore delicadamente à mistura.",
              "Preparação da Ganache: Derreta 100g de chocolate meio amargo e misture com 120g de creme de leite até obter uma textura lisa. Você pode fazer isso em banho-maria ou então no micro-ondas.",
              "Montagem e finalização: Com uma espátula, coloque um pouco da ganache nas laterais de uma travessa de vidro de 17x25cm. Despeje toda a mousse. E então, às colheradas, coloque a ganache sobre a mousse e faça voltas com a colher para criar uma impressão de textura marmorizada. Leva à geladeira por 4 horas antes de servir."
            ],
          },
          {
            nome: "Pão de Mel Gourmet",
            imagem: require("@/assets/images/paomel.jpg"),
            ingredientes: [
              "45 g de chocolate em pó 32% cacau",
              "75 g de açúcar mascavo",
              "240 g de farinha de trigo",
              "10 g de bicarbonato de sódio",
              "2 g de canela em pó",
              "1 g de cravo-da-índia em pó",
              "3 g de fermento em pó",
              "150 g de mel",
              "50 g de ovo",
              "250 ml de leite",
              "25 g de manteiga",
              "1 lata de leite condensado cozido na pressão por 35 minutos (deixe esfriar completamente para abrir a lata) para rechear",
              "800 g de chocolate meio amargo ou ao leite derretido para banhar"
            ],
            modoPreparo: [
              "Junte os ingredientes secos em uma tigela, adicione o mel, o ovo, o leite e a manteiga e misture bem. Distribua em fôrmas próprias para pão de mel untadas e enfarinhadas, preenchendo até a metade de cada uma.",
              "Asse em forno médio preaquecido (180 ºC) por cerca de 30 minutos ou até perderem o brilho e firmarem (faça o teste do palito). Coloque-os para esfriar sobre uma grade.",
              "Abra cada pão de mel ao meio, recheie com o doce de leite, banhe no chocolate e deixe secar.",
              "Obs.: Essa massa não pode ser batida na batedeira."
            ],
          },
          {
            nome: "Pavê",
            imagem: require("@/assets/images/Pave.jpg"),
            ingredientes: [
              "Creme branco e de chocolate:",
              "790 mililitros ou 2 latas de leite",
              "790 gramas ou 2 latas de leite condensado",
              "4 gemas",
              "2 colheres de sobremesa de amido de milho",
              "4 colheres de sopa de chocolate em pó",
              "Montagem:",
              , "1 pacote de biscoito champanhe",
              "1 xícara de achocolatado para umedecer os bicoitos",
              "Creme branco",
              "Creme de chocolate"
            ],
            modoPreparo: [
              "Creme branco e de chocolate:",
              "Em uma panela, coloque 790 mililitros de leite, 790 gramas de leite condensado, 4 gemas, 2 colheres de sobremesa de amido de milho e mexa até engrossar.",
              "Quando engrossar, use um fouet para misturar o creme.",
              "Divida o creme em duas tigelas.",
              "Em uma das tigelas, adicione 4 colheres de sopa de chocolate em pó para fazer o creme de chocolate. Misture.",
              "Leve os cremes para a geladeira por, no mínimo, 1 hora.",
              "Montagem:",
              "Umedeça os biscoitos champanhe em achocolatado.",
              "Cubra o fundo de um recipiente de vidro com os biscoitos champanhe.",
              "Depois, intercale camadas de creme branco e creme de chocolate.",
              "Leve à geladeira por 4 horas.",
              "Decore com biscoito champanhe e sirva."
            ]
          },
          {
            nome: "Torta de Palha Italiana",
            imagem: require("@/assets/images/Palha.jpg"),
            ingredientes: [
              "2 latas de leite condensado",
              "2 caixinha de creme de leite",
              "200g de chocolate em barra",
              "1 pacote de biscoito maizena"
            ],
            modoPreparo: [
              "Para fazer a torta:",
              "1. Coloque todo o leite condensado, o creme de leite e o chocolate em uma panela.",
              "2. Mexa os ingredientes, de preferência com a ajuda de um fouet.",
              "3. Depois, cozinhe em fogo médio, até dar o ponto de brigadeiro de colher.",
              "4. Atingindo o ponto de brigadeiro de colher, deixe-o esfriar.",
              "5. Em seguida, monte a “torta” de palha italiana em uma forma de fundo removível untada – ou em um refratário de sua preferência."
            ],
            "Montagem da torta": [
              "1. Coloque uma camada de brigadeiro.",
              "2. Adicione em cima uma camada de bolacha maizena.",
              "3. Construa as outras camadas intercalando o brigadeiro com os biscoitos.",
              "4. Finalize com biscoitos triturados.",
              "5. Caso tenha montado na forma de fundo removível, deixe na geladeira por 6 horas.",
              "6. Após esse período, desenforme e coloque em um prato.",
              "7. Se for montada na travessa, já está pronta para servir."
            ],
          },
          {
            nome: "Torta Escocesa",
            imagem: require("@/assets/images/TortaEscocesa.jpg"),
            ingredientes: [
              "Base:",
              "2 xícaras (240g) de farinha de trigo",
              "6 colheres de sopa (60g) de açúcar",
              "4 colheres de sopa (40g) de chocolate em pó (32% cacau)",
              "5 colheres de sopa (40g) de amendoim torrado sem pele e sem sal (ou castanha a gosto)",
              "6 colheres de sopa (120g) de manteiga sem sal",
              "1 ovo pequeno",
              "Caramelo:",
              "1 xícara (180g) de açúcar",
              "4 colheres de sopa (80g) de manteiga",
              "1 caixinha (395g) de leite condensado",
              "2 caixinhas (400g) de creme de leite",
              "1 pitada de sal",
              "Cobertura:",
              "300g de chocolate meio amargo (200g derretidos + 100g picados)",
            ],
            modoPreparo: [
              "Base:",
              "Misture a farinha, o açúcar, o chocolate em pó e o amendoim em uma tigela.",
              "Adicione a manteiga em pedaços e misture até formar uma farofa úmida.",
              "Acrescente o ovo levemente batido e misture até a massa ficar levemente pegajosa.",
              "Forre uma forma (30x20cm) com papel manteiga, espalhe a massa de forma uniforme e leve à geladeira por 15 minutos.",
              "Fure a massa com um garfo e leve ao forno pré-aquecido a 200°C por 25 minutos, até a massa ficar firme, mas com leve crocância. Reserve.",
              "Caramelo:",
              "Em uma panela, derreta o açúcar em fogo baixo até atingir a cor de guaraná.",
              "Adicione a manteiga e mexa até que se incorpore.",
              "Acrescente o leite condensado e o creme de leite, mexendo constantemente até o caramelo desgrudar do fundo da panela.",
              "Despeje o caramelo quente sobre a base já assada e espalhe uniformemente. Deixe esfriar em temperatura ambiente.",
              "Cobertura:",
              "Derreta 200g de chocolate em banho-maria ou no micro-ondas (em intervalos de 30 segundos).",
              "Misture os 100g restantes de chocolate picado ao chocolate derretido até que esteja completamente derretido.",
              "Despeje o chocolate sobre o caramelo já frio, espalhando de forma uniforme.",
              "Leve à geladeira por 15 minutos para o chocolate endurecer.",
              "Finalização:",
              "Retire a torta da geladeira e desenforme puxando o papel manteiga.",
              "Aqueça levemente uma faca e faça cortes no chocolate antes de cortar a torta inteira.",
              "Corte em pedaços e sirva."
            ]
          },
          {
            nome: "Torta Holandesa",
            imagem: require("@/assets/images/TortaHolandesa.jpg"),
            ingredientes: [
              "Creme:",
              "200 g de manteiga",
              "200 g de açúcar",
              "3 gemas",
              "2 latas de creme de leite gelado",
              "Cobertura:",
              "300 ml de leite",
              "20 g de açúcar",
              "100 g de achocolatado em pó tipo Nescau",
              "30 g de margarina",
              "Montagem:",
              "1 pacote de biscoito Calipso",
              "1 pacote de biscoito maria",
              "Soro do creme de leite que sobrou",
              "Baunilha líquida"
            ],
            modoPreparo: [
              "Cobertura:",
              "1. Despeje o leite.",
              "2. Adicione o açúcar, o achocolatado em pó e a manteiga.",
              "3. Mexa um pouco, só até o achocolatado mistura, mas a manteiga não precisa derreter totalmente.",
              "4. Deixe em fogo médio até reduzir e engrossar por, aproximadamente 10 minutos. Mas vai depender do tipo de equipamento que você usar.",
              "5. Leve a cobertura para gelar de um dia para o outro.",
              "Creme:",
              "1. Coloque a manteiga na batedeira.",
              "2. Peneire o açúcar por cima, para não ficar aqueles pedacinhos maiores na receita.",
              "3. Acrescente as gemas.",
              "4. Bata até formar uma espécie de purê.",
              "5. Adicione o creme de leite, que precisa estar gelado, porque ele precisa estar sólido para dar consistência, e o soro que sobrar será usado na montagem, então reserve ele.",
              "6. Bata até formar um creme branco e homogêneo.",
              "Montagem:",
              "1. Disponha as bolachas maria na base de uma forma com fundo removível redonda.",
              "2. Coloque as bolachas Calipso em volta da forma.",
              "3. Despeje o creme.",
              "4. Hidrate o resto das bolachas maria no soro do creme de leite que você tinha reservado até cobrir bem o creme. Esta camada serve para dar sustentação à torta holandesa.",
              "5. Finalize com a cobertura de chocolate."
            ],
          },
        ])}
      </View>
    </ScrollView>
  );
};

const renderSessao = (titulo, itens) => (
  <>
    <Text style={styles.Text}>{titulo}</Text>
    {itens.map((item, index) => (
      <View key={index} style={styles.container2}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Image source={item.imagem} style={styles.produto} />

        {/* Ingredientes */}
        <Text style={styles.subtitulo}>Ingredientes:</Text>
        <View style={styles.descricao}>
          {item.ingredientes.map((ingrediente, i) => (
            <Text key={i} style={styles.passo}>
              • {ingrediente}
            </Text>
          ))}
        </View>

        {/* Modo de Preparo */}
        <Text style={styles.subtitulo}>Modo de Preparo:</Text>
        <View style={styles.descricao}>
          {item.modoPreparo.map((passo, i) => (
            <Text key={i} style={styles.passo}>
              • {passo}
            </Text>
          ))}
        </View>

        <TouchableOpacity
          onPress={() => salvarFavorito(item)}
          style={styles.Button}
        >
          <Text style={styles.TextButton}>Favoritar</Text>
        </TouchableOpacity>
      </View>
    ))}
  </>
);

const styles = StyleSheet.create({
  scroll: {
    backgroundColor: "#9ED1D3",
  },
  container: {
    flex: 1,
    backgroundColor: "#9ED1D3",
    padding: 16,
  },
  header: {
    alignItems: "center",
    backgroundColor: "#FADADD",
    paddingVertical: 30,
    borderRadius: 12,
    marginBottom: 30,
  },
  logo: {
    width: 90,
    height: 90,
    borderRadius: 20,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    color: "#5E3B2C",
    fontWeight: "bold",
  },
  menu: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  botaoMenu: {
    backgroundColor: "#D14F45",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  textoBotao: {
    color: "#F5DEB3",
    fontWeight: "bold",
  },
  apresent: {
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  descricaoApresentacao: {
    fontSize: 16,
    color: "#5E3B2C",
    textAlign: "center",
    marginBottom: 10,
  },
  containercar: {
    paddingBottom: 30,
  },
  container2: {
    backgroundColor: "#FADADD",
    padding: 16,
    marginBottom: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  produto: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    resizeMode: "cover",
    marginTop: 10,
  },
  Text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#5E3B2C",
    marginVertical: 15,
    textAlign: "center",
  },
  nome: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#D14F45",
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#D14F45",
    marginTop: 10,
    marginBottom: 5,
  },
  descricao: {
    marginTop: 5,
  },
  passo: {
    color: "#5E3B2C",
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
  Button: {
    backgroundColor: "#F8B7C5",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignSelf: "center",
    marginTop: 15,
  },
  TextButton: {
    color: "#5E3B2C",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default ListaReceitas;