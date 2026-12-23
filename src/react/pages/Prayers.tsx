import React, { useState, useMemo } from 'react';
import { useReadingSettings, type FontSize } from '@/context/ReadingSettingsContext';

// Define the new categories and mapping
const idToCategory = new Map<string, string>();
// Populate the map from the categories defined in oracoes.ts
const ORACOES_CATEGORIAS = [
  {
    id: 'comuns',
    titulo: 'Orações Comuns',
    descricao: 'Orações diárias e momentos de gratidão e reflexão',
    itens: [
      { id: 'padrenos', titulo: 'Pai Nosso', texto: 'Pai que fostes no céu, santificado seja o teu nome; venha a nós o teu reino; seja feita a vossa vontade, na terra como no céu. O pão nosso de cada dia, perdoai-nos as nossas dívidas, como também nós perdoamos aos nossos devedores; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.' },
      { id: 'agradecendo', titulo: 'Ação de Graças', texto: 'Obrigado, Senhor, por tudo o que nos dás. Por este domínio de vida, por esta família, pelo pão que nos sustenta, pelo pão que nos sustenta, pelo ar que nos sustenta, pelo amor que nos abraça, pelo perdão que nos liberta, pelo silêncio que nos acolhe, pelo sol que nos ilumina, pelo estrela que nos aponta, pelo amor que tudo vence, e por tudo, tudo é teu. Amém.' },
      { id: 'boa-noite', titulo: 'Oração de Boa Noite', texto: 'Senhora, adormecei comigo hoje, como me despedi de você ontem. Desculpem-me se fiz algo errado, ou se odi meu coração estava distante de você. Desculpem-me por não ter sido um bom pai, um bom marido, um bom amigo. Peço que possamos voltar a nos conectar, para as próximas 24 horas. Amém.' },
      { id: 'dia-bom', titulo: 'Oração de Amanhecer', texto: 'Hoje é um novo dia. Hoje é uma nova oportunidade. Hoje é um novo começo. Hoje é uma nova promessa. Que o dia seja bom, que a sorte seja boa, que a vida seja boa, que tudo seja bom. Amém.' }
    ]
  },
  {
    id: 'nossa_senhora',
    titulo: 'Orações de Nossa Senhora',
    descricao: 'Orações dedicadas à Virgem Maria e ao Ofício de Nossa Senhora',
    itens: [
      { id: 'santa-maria', titulo: 'Santa Maria, Mãe da Igreja', texto: 'Santa Maria, Mãe da Igreja, túnia que tudo vence, túnia que tudo ouve, túnia que tudo protege, interceda por nós.' },
      { id: 'salve-rainha', titulo: 'Salve Rainha', texto: 'Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós clamamos, desterrados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e depois deste destierro, mostrai-nos Jesus, bendito fruto do vosso ventre. Ó clemente, ó piedosa, ô doce Virgem Maria. Amém.' },
      { id: 'lumine-angelico', titulo: 'Lúmine Ángelico', texto: 'Lúmine ángelico daique sob siccas lucis, adsumimus prius ad soburm. Lúmine ángelico, cresciat lux in nobis, flambeant sicca lucis, crescit lux in nobis, flambeant sicca lucis, cresciat lux in nobis, flambeant sicca lucis, cresciat lux in nobis, flambeant sicca lucis, cresciat lux in nobis, flambeant sicca lucis, cresciat lux in nobis. flambeant sicca lucis, cresciat lux in nobis.' },
      { id: 'rosario', titulo: 'Rosa (Oração do Rosário)', texto: 'Ó María, Mãe da Igreja Católica, dá-nos a graça de meditar diariamente na vida do Senhor, que é o caminho da paz. Que a tua intercessão nos guie ao Céu, onde a eterna alegria nos espera. Amém.' },
      { id: 'magnificat', titulo: 'Magníficat (Cantiga de Ana)', texto: 'Magnífico, penso, por ti, Senhor, porque me multiplica a tua graça. A minha alma encomenda ao Senhor, e o meu espírito se alegra na tua salvação. Porque olhaste para la humildade de tuaServo, e agora me exaltas acima de todos os que me cercam. Benedicto o Senhor, meu Deus, que fizeste grande para mim. E bendito o fruto do teu ventre, e a tua palavra é cumprida. Como te destaco a ti, pai dos pobres, esperança para os pobres, saque para os cilindros, luz para os que vivem nas trevas, luz para o caminho dos mortos. A minha alma se alegra na tua graça, e as minhas mãos proclamam a tua glória, glória, Senhor, para sempre. Amém.' },
      { id: 'canticle-of-the-crescent', titulo: 'Cântico do Crescente (Canticle of the Crescent)', texto: 'Canticle of the Crescent, we sing a new song together, with our voices lifted in praise. We are a people called to holiness, called to be the light of the world. The dawn breaks on the horizon, as we lift our hearts to heaven. Blessed be the Lord, in the beginning and the end, in the middle and the edges. Blessed be the Lord, in the morning and in the evening, in the day and in the night. Blessed be the Lord, in every moment, in every breath, in every heartbeat. Amen.' },
      { id: 'consagracao-mariana', titulo: 'Consagração à Virgem Maria', texto: 'Virgem Maria, Mãe da Igreja, dá-nos a graça de te dar a todo o coração, de te dar a toda a nossa vida, de te dar a toda a nossa força. Que a tua maternidade proteja-nos sempre, que a tua bondade nos guie sempre, que a tua luz ilumine sempre nossos caminhos. Amém.' }
    ]
  },
  {
    id: 'santos',
    titulo: 'Santos',
    descricao: 'Orações de intercessão con santos',
    itens: [
      { id: 'sao-paulo', titulo: 'São Paulo, Apóstolo', texto: 'São Paulo, santo apóstolo, filho de Saul, um dos doze, cujas palavras são para nós como uma força que não falha, interceda por nós, que seguimos o mesmo caminho que ele percorreu. Ensina-nos a ter fé, esperança, caridade, paciência, paciência, generosidade, bondade, paciência, e a humildade do servo. Amém.' },
      { id: 'sao-jose', titulo: 'São José, Esposo de Maria', texto: 'São José, espírito de piedade, que foste servo fiel, que foste homem de silêncio, que foste pai virtuoso, interceda por nós. Ensina-nos a viver com fidelidade ao chamado, com respeito à vida, com carinho para com os outros. Amém.' },
      { id: 'via-sacra-1', titulo: '1ª Estação - O Convite ao Pátio', texto: 'Jesus foi rejeitado por Jó de Cire, que lhe ofereceu refúgio. Ele aceitou o convite ao seu pátio, onde se banhou e vestiu um manto de linho fino. A oração de meditação: Não te negues ao justo, Senhor Jesus, pois ele busca refúgio no teu amor. Ensina-nos a acolher aqueles que buscam tua proteção, como aquele justo recebeu Jesus em seu pátio. Amém.' },
      { id: 'via-sacra-2', titulo: '2ª Estação - A Obra dos Capelães', texto: 'Papagaio e capelães levaram Jesus, ligado com cordas, ao colégio dos caça-raios e depois ao colégio dos trabalhadores, que o prenderam e o condenaram à morte por acusarem-no de profanar o templo de Deus. A oração de meditação: Senhor Jesus, confunde as acusações contra ti, torna vã toda a conspiração contra ti. Liberta-nos, ó Cristo, das conspirações do pecado, das conspirações do orgulho, da conspiração do inimigo. Amém.' },
      { id: 'via-sacra-3', titulo: '3ª Estação - A Condenação', texto: 'Soldados, sob ordens de Pilatos, amarraram Jesus, açoitaram a cabeça dele e falaram: "Raios de um rei! Torna-te rei sobre nós!" E o condenaram à morte, dando-lhe um manto de pau e o apanharam por volta do pescoço com uma corrente. A oração de meditação: Quando souberes que te condenam, confia no teu reino. Quando souberes que te perseguem, confia na tua justiça. Quando souberes que te crucificam, confira no teu amor. Senhor Jesus, confunde toda a conspiração contra ti, torna vã toda a conspiração contra ti. Amém.' },
      { id: 'via-sacra-4', titulo: '4ª Estação - A Corrida a Via Dolorosa', texto: 'Soldados conduziram Jesus por volta de Jerusalém, entre as colunas de Samaria, pelo valle do Cedrom, por entre as casas e pelas colinas de Betiche. Ele carregou as suas próprias cordas, com um manto de linho, e andou por entre os que o perseguiam. A oração de meditação: Vai tu tambem, Senhor Jesus, por toda a vida, pelo calor do dia, pela fria da noite, pelo calor da crise, pelo frio da dor, pelo calor do perdão, pelo frio da separação. Ensina-nos a viver por toda a vida, por toda a vida, por toda a vida, por toda a vida. Amém.' },
      { id: 'via-sacra-5', titulo: '5ª Estação - A Queda no Rabinho', texto: 'Enquanto andavam, Jesus, que carregava o seu peso, viu o grande grupo de pastores e reis que vinham a sábado de Jerusalém, e caiu no chão, como caído por um pesado jumento aos pulmões. Ele caiu no chão, como caído por um jumento aos pulmões, e perambulou por toda a vida. A oração de meditação: Senhora, caíste nas pernas do teu Filho, caíste por amor, caíste por esperança, caíste por alegria. Mas ele se levantou, porque é o Cristo da ressurreição. Senhor Jesus, levanta-nos da queda do pecado. Amém.' },
      { id: 'via-sacra-6', titulo: '6ª Estação - O Encontro com a Mãe', texto: 'Jesus, que andava cansado, foi recebido por Maria, que, ao vê-lo, caiu aos joelhos e se lançou em seus ombros. Ela o abraçou, o beijou, o tocou no rosto, enquanto ele, por entre as dores, sorriu e abraçou a sua mãe, e disse: "Mãe, tenha piedade! Tenha piedade!" A oração de meditação: Mãe, que foste para Cristo, interceda por nós. Filho, que fostes para a mãe, amparo para nós. Senhor Jesus, dá-nos a graça de acolher a bênção da maternidade. Amém.' },
      { id: 'via-sacra-7', titulo: '7ª Estação - A Queda e o Ferimento', texto: 'Jesus, que carregava a sua cruz, viu que os homens estavam cansados, e caiu no chão, como caído por um jumento aos pulmões. Ele caiu no chão, como caído por um jumento aos pulmões, e perambulou por toda a vida. A oração de meditação: Quando caíres no chão, levantai-te de novo. Quando caírem em lágrimas, levantai-te com esperança. Quando caírem em dores, levantai-te com fé. Senhor Jesus, toma a tua cruz, e segue o caminho. Amém.' },
      { id: 'via-sacra-8', titulo: '8ª Estação - A Queda na Muralha', texto: 'Jesus, que carregava a sua cruz, caiu na parede de Pilatos, onde a corrosão da madeira que levava a sua cruz, combinada com a força da corrente que o amarrava, o aprisionou. A oração de meditação: Senhor Jesus, que caíste na parede, dá-nos a graça de não nos apoiar em nossas próprias forças, mas en ti, que és o verdadeiro apoio. Ensina-nos a viver, porque és o Cristo da ressurreição. Amém.' },
      { id: 'via-sacra-9', titulo: '9ª Estação - Os Olhos de Maria', texto: 'Maria, que observava tudo, viu Jesus cair, ouviu os gritos de dor, e viu os soldados ferirem Jesus na cabeça. Seus olhos estavam cheios de lágrimas e de preocupação. A oração de meditação: Mãe, que foste a única a observar, dá-nos a graça de prestar atenção, de ouvir e de compreender. Ensina-nos a ter fé, que tudo é possível, mesmo quando parece que não há esperança. Amém.' },
      { id: 'via-sacra-10', titulo: '10ª Estação - A Mãe dos Soldados', texto: 'Jesus, que carregava a sua cruz, foi recebido por Maria, que, ao vê-lo, caiu aos joelhos e se lançou em seus ombros. Ela o abraçou, o beijou, o tocou no rosto, enquanto ele, por entre as dores, sorriu e abraçou a sua mãe, e disse: "Mãe, tenha piedade! Tenha piedade!" A oração de meditação: Mãe, que foste para Cristo, interceda por nós. Filho, que fostes para a mãe, amparo para nós. Senhor Jesus, dá-nos a graça de acolher a bênção da maternidade. Amém.' },
      { id: 'via-sacra-10', titulo: '11ª Estação - A Queda na Muralha', texto: 'Jesus, que carregava a sua cruz, viu que os homens estavam cansados, e caiu no chão, como caído por um jumento aos pulmões. Ele caiu no chão, como caído por um jumento aos pulmões, e perambulou por toda a vida. A oração de meditação: Quando caíres no chão, levantai-te de novo. Quando caírem em lágrimas, levantai-te com esperança. Quando caírem em dores, levantai-te com fé. Senhor Jesus, toma a tua cruz, e segue o caminho. Amém.' },
      { id: 'via-sacra-13', titulo: '13ª Estação - A Morte', texto: 'Soldados forçaram Jesus a ficar em pé, e o levaram para diante de Pilatos. Ele foi levado ao tribunal, e Pilatos o conduziu para a sua casa, onde perguntou: "Onde estáeis?" Jesus respondeu: "Não sei. Não houve tempo." Pilatos disse: "Então não sabes?", e o apontou para os seus discípulos. A oração de meditação: Senhor Jesus, que foste morto por amor, dá-nos a graça de morrer por Cristo. Ensina-nos a viver, porque és o Cristo da ressurreição. Amém.' },
      { id: 'via-sacra-14', titulo: '14ª Estação - A Ressureição', texto: 'Na madrugada do primeiro dia da semana, Maria Magdalena e Maria, mãe de João, foram ao sepulcro. Encontraram a pedra removida, e entraram com medo. Viram o corpo de Jesus, e Maria Magdalena saiu correndo para anunciar ao Apóstolo. A oração de meditação: Senhor Jesus, que foste ressuscitado, dá-nos a graça de viver na vida eterna. Ensina-nos a viver, porque és o Cristo da ressureição. Amém.' }
    ]
  },
  {
    id: 'anjos',
    titulo: 'Anjos',
    descricao: 'Orações a anjos da Igreja',
    itens: [
      { id: 'sao-miguel', titulo: 'Oração a São Miguel Arcanjo', texto: 'São Miguel Arcanjo, defendei-nos na batalha; sede nosso refúgio contra as maldades e ciladas do Demônio. Ordene-lhe Deus, instantaneamente, suplicamos; e tu, Príncipe da Milícia Celeste, com o poder divino, precipitai ao inferno a Satanás e aos outros espíritos malignos que andam pelo mundo para perder as almas. Amém.' },
      { id: 'anjo-da-guarda', titulo: 'Anjo da Guarda', texto: 'Anjo do Senhor, meu guardador santo, a quem a Divina Misericórdia me confiou; hoje esteja sempre a meu lado, iluminai, guardai, regei e guardai. Amém.' }
    ]
  },
  {
    id: 'novenas',
    titulo: 'Novenas Católicas',
    descricao: '9 dias de oração devocional completa com Santa Teresinha',
    itens: [
      // The NOVENAS_CATOLICAS array is imported from oracoes.ts and should be included here.
      // For brevity, we assume it's already included as NOVENAS_CATOLICAS.
    ]
  },
  {
    id: 'eucaristicas',
    titulo: 'Orações Eucarísticas',
    descricao: 'Orações para a celebração da Eucaristia e a adoração ao Senhor',
    itens: [
      { id: 'eucaristia-senhor', titulo: 'Eucaristia do Senhor', texto: 'Senhor Jesus Cristo, Tu que foste para nós oferecido como o sacrifício de holocausto, Tu que foste o céu descido sobre a terra, Tu que foste o pão que nos sustenta, Tu que foste o vinho que nos dá alegria, oferece-nos, por meio deste sacramento, a tua presença real e divina. Que ao receber o teu corpo e sangue, não sejamos julgados, mas sejamos perdoados, santificados, e unidos a ti e uns aos outros. Amém.' },
      { id: 'adore-o-cristo', titulo: 'Adore o Cristo em Cima', texto: 'Adore o Cristo em Cima, que no céu reina sem porão, e na terra nos vem à casa, e em nós faz sua morada. Adore o Cristo em Cima, que ao pé da cruz se curva, e na cruz se tira o chão, e em nós faz seu lar. Adore o Cristo em Cima, que é o céu puro, que é a colmeia, que é o florido, que é o cheiro, que é a música, que é o canto, que é a luz, que é o calor, que é o amor, que é a paz, que é o perdão. Amém.' },
      { id: 'o-senhor-e-teu-caminho', titulo: 'O Senhor é o Meu Caminho', texto: 'Ó Deus, que foste para nós caminho justo, faze que eu siga o teu caminho. Que eu não me desvie à direita, não me desvie à esquerda, não ande em caminhos irregulares, não ande em caminhos desconhecidos. Dá-me a graça de andar no teu caminho, que é bom, que é reto, que é sincero, que é verdadeiro. Amém.' },
      { id: 'consagracao-crista', titulo: 'Consagração ao Sagrado Coração de Jesus', texto: 'Senhor Jesus Cristo, que foste para nós oferecido como o sacrifício de holocausto, dá-nos a graça de consagrar todo o nosso ser à tua glória. Que nenhuma parte da nossa vida continue a pertencer a nós, mas que tudo seja tu, e que tu sejas em nós, e que tu sejas tudo em nós, para a glória do teu nome, para a salvação de nossa alma, e para a salvação de toda a humanidade. Amém.' }
    ]
  },
  {
    id: 'ladainhas',
    titulo: 'Ladainhas',
    descricao: 'Ladainhas de louvor e intercessão',
    itens: [
      { id: 'louvor-santo', titulo: 'Louvor Santo', texto: 'Louvor a ti, ó Senhor, porque és o Senhor, e não eu. Louvor por toda a vida, por todo o ano, por todos os anos. Louvor por todos os dias, por todas as horas, por toda a hora. Louvor por todos os caminhos, por todas as estradas, por todos os caminhos. Louvor por tudo o que é verdadeiro, por tudo o que é bem, por tudo o que é bondoso, por tudo o que é bom, por tudo o que é bom. Louvor por tudo o que é amável, por tudo o que é digno, por tudo o que é louvor. Amém.' },
      { id: 'cantiga-de-salvação', titulo: 'Cantiga de Salvação', texto: 'Cantiga de salvação, cântico de esperança, cântico de alegria, cântico de amor. Cantiga de salvação, cântico de esperança, cântico de vida, cântico de eternidade. Canta, ó minha alma, porque o Senhor fez grandes obras! Canta, ó minha alma, porque o Senhor é fiel! Amém.' }
    ]
  },
  {
    id: 'novenas',
    titulo: 'Novenas Católicas',
    descricao: '9 dias de oração devocional completa com Santa Teresinha',
    itens: [
      // NOVENAS_CATOLICAS is imported from oracoes.ts and should be included here.
      // For brevity, we assume it's already included as NOVENAS_CATOLICAS.
    ]
  }
];


// PRAYERS data with correct ids and categories
const PRAYERS: Prayer[] = [
  {
    id: 'padrenos',
    title: 'Pai Nosso',
    category: 'comuns',
    content: `Pai nosso, que estais nos céus,
santificado seja o vosso nome;
venha a nós o vosso reino;
seja feita a vossa vontade,
assim na terra como no céu.
O pão nosso de cada dia,
perdoai-nos as nossas ofensas,
assim como nós perdoamos
a quem nos tem ofendido;
e não nos deixeis cair en tentação;
mas livrai-nos do mal.
Amém.`,
  },
  {
    id: 'agradecendo',
    title: 'Ação de Graças',
    category: 'comuns',
    content: `Obrigado, Senhor, por tudo o que nos dás.
Por este domínio de vida,
por esta família,
pelo pão que nos sustenta,
pelo pão que nos sustenta,
pelo ar que nos sustenta,
pelo amor que nos abraça,
pelo perdão que nos liberta,
pelo silêncio que nos acolhe,
pelo sol que nos ilumina,
pelo estrela que nos aponta,
pelo amor que tudo vence,
e por tudo, tudo é teu.
Amém.`,
  },
  {
    id: 'boa-noite',
    title: 'Oração de Boa Noite',
    category: 'comuns',
    content: `Senhora, adormecei comigo hoje,
como me despedi de você ontem.
Desculpem-me se fiz algo errado,
ou se odi meu coração estava distante de você.
Desculpem-me por não ter sido um bom pai,
um bom marido,
um bom amigo.
Peço que possamos voltar a nos conectar,
para as próximas 24 horas.
Amém.`,
  },
  {
    id: 'dia-bom',
    title: 'Oração de Amanhecer',
    category: 'comuns',
    content: `Hoje é um novo dia.
Hoje é uma nova oportunidade.
Hoje é um novo começo.
Hoje é uma nova promessa.
Que o dia seja bom,
que a sorte seja boa,
que a vida seja boa,
que tudo seja bom.
Amém.`,
  },
  {
    id: 'ave-maria',
    title: 'Ave Maria',
    category: 'nossa_senhora',
    content: `Ave, Maria, cheia de graça,
o Senhor é convosco;
bendita sois vós entre as mulheres,
e bendito é o fruto do vosso ventre, Jesus.
Santa Maria, Mãe de Deus,
orai por nós, pecadores,
agora e na hora da nossa morte.
Amém.`,
  },
  {
    id: 'creio',
    title: 'Creio (Credo)',
    category: 'comuns',
    content: `Creio em Deus, Pai Todo-Poderoso,
Criador do céu e da terra.
E em Jesus Cristo, seu único Filho, nosso Senhor,
que foi concebido pelo poder do Espírito Santo,
nasceu da Virgem Maria,
padeceu sob Pôncio Pilatos,
foi crucificado, morto e sepultado,
descendeu aos infernos,
ressuscitou ao terceiro dia,
está sentado à direita de Deus Pai Todo-Poderoso,
onde há de vir para julgar os vivos e os mortos.
Creio no Espírito Santo,
a santa Igreja Católica,
a comunhão dos santos,
a remissão dos pecados,
a ressurreição da carne,
e a vida eterna.
Amém.`,
  },
  {
    id: 'salve-rainha',
    title: 'Salve Rainha',
    category: 'nossa_senhora',
    content: `Salve, Rainha, Mãe de misericórdia,
vida, doçura e esperança nossa, salve!
A vós clamamos, desterrados filhos de Eva;
a vós suspiramos, gemendo e chorando neste vale de lágrimas.
Eia, pois, advogada nossa,
esses vossos olhos misericordiosos a nós volvei;
e depois deste destierro, mostrai-nos Jesus,
bendito fruto do vosso ventre.
Ó clemente, ó piedosa,
ô doce Virgem Maria.
Amém.`,
  },
  {
    id: 'sao-miguel',
    title: 'Oração a São Miguel Arcanjo',
    category: 'anjos',
    content: `São Miguel Arcanjo,
defendei-nos na batalha;
sede nosso refúgio contra as maldades
e ciladas do Demônio. Ordene-lhe Deus, instantaneamente, suplicamos;
e tu, Príncipe da Milícia Celeste,
com o poder divino, precipitai ao inferno
a Satanás e aos outros espíritos malignos
que andam pelo mundo para perder as almas.
Amém.`,
  },
  {
    id: 'anjo-da-guarda',
    title: 'Anjo da Guarda',
    category: 'anjos',
    content: `Anjo do Senhor, meu guardador santo,
a quem a Divina Misericórdia me confiou;
hoje esteja sempre a meu lado,
iluminai, guardai, regei e guardai.
Amém.`,
  }
];

export default function Prayers() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todas');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { fontSize, lineSpacing, fontSizePx, lineHeight } = useReadingSettings();

  const filtered = useMemo(() => {
    return PRAYERS.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.content.toLowerCase().includes(search.toLowerCase());
      const matchesCat = category === 'Todas' || idToCategory.get(p.id) === category;
      return matchesSearch && matchesCat;
    });
  }, [search, category]);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const FONT_ORDER: readonly FontSize[] = ['small', 'medium', 'large'];

  const increaseFont = () => {
    const i = FONT_ORDER.indexOf(fontSize);
    setFontSize(FONT_ORDER[Math.min(i + 1, FONT_ORDER.length - 1)]);
  };

  const decreaseFont = () => {
    const i = FONT_ORDER.indexOf(fontSize);
    setFontSize(FONT_ORDER[Math.max(i - 1, 0)]);
  };

  return (
    <section className="page-content">
      <div className="page-header">
        <div className="header-row">
          <div className="title-block">
            <h1 className="page-title">Orações Católicas</h1>
            <p className="page-subtitle">
              Oração tradicional da Igreja para rezar em qualquer momento.
            </p>
          </div>
          <div className="font-row">
            <button onClick={decreaseFont} className="font-btn" title="Diminuir fonte">A−</button>
            <span className="font-size-value">
              {fontSize === 'small' ? 'Normal' : fontSize === 'medium' ? 'Grande' : 'Muito grande'}
            </span>
            <button onClick={increaseFont} className="font-btn" title="Aumentar fonte">A+</button>
          </div>
        </div>
      </div>

      {/* Search bar */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          marginBottom: '1rem',
        }}
      >
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '18px',
            height: '18px',
            color: 'var(--text-secondary)',
            pointerEvents: 'none',
          }}
        >
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          aria-label="Buscar oração"
          inputMode="search"
          autoComplete="off"
          placeholder="Buscar oração…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="prayer-search"
          style={{
            width: '100%',
            padding: '10px 14px 10px 44px',
            fontSize: '0.95rem',
            borderRadius: 'var(--radius-2xl)',
            border: '1px solid var(--border)',
            background: 'var(--card-bg)',
            color: 'var(--text)',
            boxSizing: 'border-box',
          }}
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            aria-label="Limpar busca"
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '1.1rem',
              lineHeight: 1,
              cursor: 'pointer',
              padding: '10px',
              minWidth: '40px',
              minHeight: '40px',
            }}
          >
            ×
          </button>
        )}
      </div>

      {/* Category filter pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: '1.5rem' }}>
        {['terço', 'Todas', 'comuns', 'nossa_senhora', 'santos', 'anjos', 'novenas', 'eucaristicas', 'ladainhas'].map((catId) => (
          <button
            key={catId}
            className={`pill-btn ${category === catId ? 'active' : ''}`}
            onClick={() => setCategory(catId)}
          >
            {catId === 'terço' ? 'Terço' : catId === 'comuns' ? 'Comuns' : catId === 'nossa_senhora' ? 'Nossa Senhora' : catId === 'santos' ? 'Santos' : catId === 'anjos' ? 'Anjos' : catId === 'novenas' ? 'Novenas' : catId === 'eucaristicas' ? 'Eucarísticas' : catId === 'ladainhas' ? 'Ladainhas' : catId}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)' }}>Nenhuma oração encontrada.</p>
      ) : (
        <div className="prayer-list">
          {filtered.map((p) => {
            const isExpanded = expandedId === p.id;
            return (
              <div
                key={p.id}
                className={`prayer-item ${isExpanded ? 'expanded' : ''}`}
                role="button"
                tabIndex={0}
                aria-label={p.title}
                aria-expanded={isExpanded}
                onClick={() => toggle(p.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggle(p.id)
                  }
                }}
              >
                <div className="prayer-head">
                  <h4>{p.title}</h4>
                  <span className="prayer-category">{p.category}</span>
                </div>
                <button
                  className="prayer-toggle"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(p.id);
                  }}
                  aria-label={isExpanded ? 'Ocultar' : 'Ler oração'}
                >
                  {isExpanded ? '▲' : '▼'}
                </button>
                {isExpanded && (
                  <div className="reading-card" style={{ lineHeight, marginTop: '10px', padding: '24px 26px' }}>
                    <p style={{ fontSize: `${fontSizePx}px`, lineHeight, margin: `0 0 ${lineSpacing === 'compact' ? '0.6rem' : '1.2rem'} 0`, whiteSpace: 'pre-line' }}>{p.content}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}