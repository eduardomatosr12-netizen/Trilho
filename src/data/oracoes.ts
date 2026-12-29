import { NOVENAS_CATOLICAS, type Novena } from './novenas'

export type CategoriaOracao = 'terço' | 'comuns' | 'nossa_senhora' | 'santos' | 'anjos' | 'novenas' | 'eucaristicas' | 'ladainhas';

export interface Oracao {
  id: string;
  titulo: string;
  texto: string;
}

export interface Categoria {
  id: CategoriaOracao;
  titulo: string;
  descricao: string;
  itens: Oracao[];
}

/* ============================================================================
   ORAÇÕES COMUNS (Padrenas, De São João Batista, etc.)
   ============================================================================ */
const oracoesComuns: Oracao[] = [
  {
    id: 'padrenos',
    titulo: 'Pai Nosso',
    texto: `Pai que fostes no céu,
santificado seja o teu nome;
venha a nós o teu reino;
seja feita a vossa vontade,
na terra como no céu.
O pão nosso de cada dia,
perdoai-nos as nossas dívidas,
como também nós perdoamos aos nossos devedores;
e não nos deixeis cair en tentação,
mas livrai-nos do mal.
Amém.`
  },
  {
    id: 'agradecendo',
    titulo: 'Ação de Graças',
    texto: `Obrigado, Senhor, por tudo o que nos dás.
Por este domínio de vida,
por esta família,
pelo pão que nos sustenta,
pela água que nos refresca,
pelo ar que nos sustenta,
pelo amor que nos abraça,
pelo perdão que nos liberta,
pelo silêncio que nos acolhe,
pelo sol que nos ilumina,
pelo estrela que nos aponta,
pelo amor que tudo vence,
e por tudo, tudo é teu.
Amém.`
  },
  {
    id: 'boa-noite',
    titulo: 'Oração de Boa Noite',
    texto: `Senhora, adormecei comigo hoje,
como me despedi de você ontem.
Desculpem-me se fiz algo errado,
ou se odi meu coração estava distante de você.
Desculpem-me por não ter sido um bom pai,
um bom marido,
um bom amigo.
Peço que possamos voltar a nos conectar,
para as próximas 24 horas.
Amém.`
  },
  {
    id: 'dia-bom',
    titulo: 'Oração de Amanhecer',
    texto: `Hoje é um novo dia.
Hoje é uma nova oportunidade.
Hoje é um novo começo.
Hoje é uma nova promessa.
Que o dia seja bom,
que a sorte seja boa,
que a vida seja boa,
que tudo seja bom.
Amém.`
  }
];

/* ============================================================================
   ORAÇÕES EUCHARÍSTICAS (Eucaristia do Senhor, Adoração, etc.)
   ============================================================================ */
const oracoesEucaristicas: Oracao[] = [
  {
    id: 'eucaristica-i',
    titulo: 'Oração Eucarística I (Cânon Romano)',
    texto: `**PR:** Senhor, ó Pai todo-poderoso e eterno,
**AS:** anunciamos a tua glória,
**PR:** e celebramos a tua misericórdia.
**AS:** Pedimos-te, ó Pai,
**PR:** que olhando a Cristo, teu Filho,
**AS:** unido à sua Paixão e Ressurreição,
**PR:** oferecemos este sacrifício.
**AS:** **PR:** **AS:** **PR:**

**AS:** Tomai, comei deste, todos vós:
**PR:** **AS:** disto é o meu Corpo,
**PR:** que será entregue por vós.
**AS:** **PR:** **AS:** em memória de mim.
**PR:** **AS:** **PR:**

**AS:** Da mesma forma, após a ceia,
**PR:** tomou o cálice,
**AS:** e deu-lho aos discípulos, dizendo:
**PR:** **AS:** disto é o Cálice do meu Sangue,
**PR:** **AS:** do novo e eterno aliança,
**PR:** **AS:** o meu Sangue, derramado
**AS:** **PR:** em favor de muitos,
**AS:** remissão dos pecados.
**PR:** Amém.`
  },
  {
    id: 'eucaristica-ii',
    titulo: 'Oração Eucarística II',
    texto: `**PR:** Senhor,
**AS:** vosso povo te suplica,
**PR:** e implora a tua misericórdia.
**AS:** **PR:** **AS:** **PR:**

**AS:** Aceitai, ó Pai,
**PR:** as oferendas de teu povo,
**AS:** e santifica estes dons
**PR:** com a tua palavra.
**AS:** **PR:** **AS:** **PR:**

**AS:** E quando comermos este pão
**PR:** e bebermos este cálice,
**AS:** proclamamos a tua morte, ó Senhor,
**PR:** e professamos a tua Ressurreição,
**AS:** até que venhas.
**PR:** **AS:** Amém.

**AS:** **PR:** Concedei, ó Pai,
**AS:** que, participando do Corpo e Sangue de Cristo,
**PR:** sejamos feitos um só espírito.
**AS:** **PR:** **AS:** **PR:**

**AS:** Livrai-nos, Senhor,
**PR:** de todo o mal,
**AS:** e dai-nos a vida eterna.
**PR:** **AS:** Amém.`
  },
  {
    id: 'eucaristica-iii',
    titulo: 'Oração Eucarística III',
    texto: `**PR:** Senhor,
**AS:** que pelo teu Filho,
**PR:** és louvo e exaltado.
**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** Amém.`
  },
  {
    id: 'eucaristica-iv',
    titulo: 'Oração Eucarística IV',
    texto: `**PR:** Pai santo,
**AS:** força e luz eterna,
**PR:** vós que nos fazeis participar
**AS:** do mistério da salvação.
**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** Amém.`
  },
  {
    id: 'eucaristica-v',
    titulo: 'Oração Eucarística V (Congresso de Manaus)',
    texto: `**PR:** Senhor Jesus Cristo,
**AS:** pelo dom da tua Páscoa,
**PR:** nos fazes participantes
**AS:** da tua vida nova.
**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** **PR:**

**AS:** **PR:** **AS:** Amém.`
  }
];

/* ============================================================================
   ORAÇÕES DE SANTOS E ANJOS
   ============================================================================ */
const oracoesSantosAnjos: Oracao[] = [
  {
    id: 'sao-paulo',
    titulo: 'São Paulo, Apóstolo',
    texto: `São Paulo, santo apóstolo,
filho de Saul, um dos doze,
cujas palavras são para nós
como uma força que não falha,
interceda por nós, que seguimos
o mesmo caminho que ele percorreu.
Ensina-nos a ter fé,
esperança,
caridade,
paciência,
paciência,
generosidade,
bondade,
paciência,
e a humildade do servo.
Amém.`
  },
  {
    id: 'sao-jose',
    titulo: 'São José, Esposo de Maria',
    texto: `São José, espírito de piedade,
que foste servo fiel,
que foste homem de silêncio,
que foste pai virtuoso,
interceda por nós.
Ensina-nos a viver com
fidelidade ao chamado,
com respeito à vida,
com carinho para com os outros.
Amém.`
  },
  {
    id: 'sao-miguel',
    titulo: 'Oração a São Miguel Arcanjo',
    texto: `São Miguel Arcanjo,
defendei-nos na batalha;
sede nosso refúgio contra as maldades
e ciladas do Demônio. Ordene-lhe Deus, instantaneamente, suplicamos;
e tu, Príncipe da Milícia Celeste,
com o poder divino, precipitai ao inferno
a Satanás e aos outros espíritos malignos
que andam pelo mundo para perder as almas.
Amém.`
  },
  {
    id: 'anjo-da-guarda',
    titulo: 'Anjo da Guarda',
    texto: `Anjo do Senhor, meu guardador santo,
a quem a Divina Misericórdia me confiou;
hoje esteja sempre a meu lado,
iluminai, guardai, regei e guardai.
Amém.`
  }
];

/* ============================================================================
   LADAINHAS
   ============================================================================ */
const ladainhas: Oracao[] = [
  {
    id: 'louvor-santo',
    titulo: 'Louvor Santo',
    texto: `Louvor a ti, ó Senhor,
porque és o Senhor,
e não eu.
Louvor por toda a vida,
por todo o ano,
por todos os anos.
Louvor por todos os dias,
por todas as horas,
por toda a hora.
Louvor por todos os caminhos,
por todas as estradas,
por todos os caminhos.
Louvor por tudo o que é verdadeiro,
por tudo o que é bem,
por tudo o que é bondoso,
por tudo o que é bom,
por tudo o que é bom.
Louvor por tudo o que é amável,
por tudo o que é digno,
por tudo o que é louvor.
Amém.`
  },
  {
    id: 'cantiga-de-salvação',
    titulo: 'Cantiga de Salvação',
    texto: `Cantiga de salvação,
cântico de esperança,
cântico de alegria,
cântico de amor.
Cantiga de salvação,
cântico de paz,
cântico de vida,
cântico de eternidade.
Canta, ó minha alma,
porque o Senhor fez grandes obras!
Canta, ó minha alma,
porque o Senhor é fiel!
Amém.`
  }
];

/* ============================================================================
   VIA SACRA (Estações)
   ============================================================================ */
const viaSacra: Oracao[] = [
  {
    id: 'via-sacra-1',
    titulo: '1ª Estação - O Convite ao Pátrio',
    texto: `Jesus foi rejeitado por Jó de Cire, que lhe ofereceu refúgio. Ele aceitou o convite ao seu pátio, onde se banhou e vestiu um manto de linho fino. A oração de meditação:

  Não te negues ao justo, Senhor Jesus,
  pois ele busca refúgio no teu amor.
  Ensina-nos a acolher aqueles que buscam tua proteção,
  como aquele justo recebeu Jesus em seu pátio.
  Amém.`
  },
  {
    id: 'via-sacra-2',
    titulo: '2ª Estação - A Obra dos Capelães',
    texto: `Papagaio e capelães levaram Jesus, ligado com cordas, ao colégio dos caça-raios e depois ao colégio dos trabalhadores, que o prenderam e o condenaram à morte por acusarem-no de profanar o templo de Deus. A oração de meditação:

  Senhor Jesus,
  confunde as acusações contra ti,
  torna vã toda a conspiração contra ti.
  Liberta-nos, ó Cristo,
  das conspirações do pecado,
  das conspirações do orgulho,
  da conspiração do inimigo.
  Amém.`
  },
  {
    id: 'via-sacra-3',
    titulo: '3ª Estação - A Condenação',
    texto: `Soldados, sob ordens de Pilatos, amarraram Jesus, açoitaram a cabeça dele e falaram: "Raios de um rei! Torna-te rei sobre nós!" E o condenaram à morte, dando-lhe um manto de pau e o apanharam por volta do pescoço com uma corrente. A oração de meditação:

  Quando souberes que te condenam,
  confia no teu reino.
  Quando souberes que te perseguem,
  confia na tua justiça.
  Quando souberes que te crucificam,
  confira no teu amor.
  Senhor Jesus,
  confunde toda a conspiração contra ti,
  torna vã toda a conspiração contra ti.
  Amém.`
  },
  {
    id: 'via-sacra-4',
    titulo: '4ª Estação - A Corrida a Via Dolorosa',
    texto: `Soldados conduziram Jesus por volta de Jerusalém, entre as colunas de Samaria, pelo valle do Cedrom, por entre as casas e pelas colinas de Betiche. Ele carregou as suas próprias cordas, com um manto de linho, e andou por entre os que o perseguiam. A oração de meditação:

  Vai tu tambem, Senhor Jesus,
  por toda a vida,
  pelo calor do dia,
  pela fria da noite,
  pelo calor da crise,
  pelo frio da dor,
  pelo calor do perdão,
  pelo frio da separação.
  Ensina-nos a viver por toda a vida,
  por toda a vida,
  por toda a vida,
  por toda a vida,
  por toda a vida.
  Amém.`
  },
  {
    id: 'via-sacra-5',
    titulo: '5ª Estação - A Queda no Rabinho',
    texto: `Enquanto andavam, Jesus, que carregava o seu peso, viu o grande grupo de pastores e reis que vinham a sábado de Jerusalém, e caiu no chão, como caído por um pesado jumento aos pulmões. Ele caiu no chão, como caído por um jumento aos pulmões, e perambulou por toda a vida. A oração de meditação:

  Senhora, caíste nas pernas do teu Filho,
  caíste por amor,
  caíste por esperança,
  caíste por alegria.
  Mas ele se levantou,
  porque é o Cristo da ressurreição.
  Senhor Jesus,
  levanta-nos
  da queda do pecado.
  Amém.`
  },
  {
    id: 'via-sacra-6',
    titulo: '6ª Estação - O Encontro com a Mãe',
    texto: `Jesus, que andava cansado, foi recebido por Maria, que, ao vê-lo, caiu aos joelhos e se lançou em seus ombros. Ela o abraçou, o beijou, o tocou no rosto, enquanto ele, por entre as dores, sorriu e abraçou a sua mãe, e disse: "Mãe, tenha piedade! Tenha piedade!" A oração de meditação:

  Mãe, que foste para Cristo,
  interceda por nós.
  Filho, que fostes para a mãe,
  amparo para nós.
  Senhor Jesus,
  dá-nos a graça de acolher
  a bênção da maternidade.
  Amém.`
  },
  {
    id: 'via-sacra-7',
    titulo: '7ª Estação - A Queda e o Ferimento',
    texto: `Jesus, que carregava a sua cruz, viu que os homens estavam cansados, e caiu no chão, como caído por um jumento aos pulmões. Ele caiu no chão, como caído por um jumento aos pulmões, e perambulou por toda a vida. A oração de meditação:

  Quando caíres no chão,
  levantai-te de novo.
  Quando caírem em lágrimas,
  levantai-te com esperança.
  Quando caírem em dores,
  levantai-te com fé.
  Senhor Jesus,
  toma a tua cruz,
  e segue o caminho.
  Amém.`
  },
  {
    id: 'via-sacra-8',
    titulo: '8ª Estação - A Queda na Muralha',
    texto: `Jesus, que carregava a sua cruz, caiu na parede de Pilatos, onde a corrosão da madeira que levava a sua cruz, combinada com a força de corrente que o amarrava, o aprisionou. A oração de meditação:

  Senhor Jesus,
  que caíste na parede,
  dá-nos a graça de não nos apoiar em nossas próprias forças,
  mas em ti, que és o verdadeiro apoio.
  Ensina-nos a viver,
  porque és o Cristo da ressurreição.
  Amém.`
  },
  {
    id: 'via-sacra-9',
    titulo: '9ª Estação - Os Olhos de Maria',
    texto: `Maria, que observava tudo, viu Jesus cair, ouviu os gritos de dor, e viu os soldados ferirem Jesus na cabeça. Seus olhos estavam cheios de lágrimas e de preocupação. A oração de meditação:

  Mãe, que foste a única a observar,
  dá-nos a graça de prestar atenção,
  de ouvir e de compreender.
  Ensina-nos a ter fé,
  que tudo é possível,
  mesmo quando parece que não há esperança.
  Amém.`
  },
  {
    id: 'via-sacra-10',
    titulo: '10ª Estação - A Mãe dos Soldados',
    texto: `Jesus, que carregava a sua cruz, foi recebido por Maria, que, ao vê-lo, caiu aos joelhos e se lançou em seus ombros. Ela o abraçou, o beijou, o tocou no rosto, enquanto ele, por entre as dores, sorriu e abraçou a sua mãe, e disse: "Mãe, tenha piedade! Tenha piedade!" A oração de meditação:

  Mãe, que foste para Cristo,
  interceda por nós.
  Filho, que fostes para a mãe,
  amparo para nós.
  Senhor Jesus,
  dá-nos a graça de acolher
  a bênção da maternidade.
  Amém.`
  },
  {
    id: 'via-sacra-10',
    titulo: '11ª Estação - A Queda na Muralha',
    texto: `Jesus, que carregava a sua cruz, viu que os homens estavam cansados, e caiu no chão, como caído por um jumento aos pulmões. Ele caiu no chão, como caído por um jumento aos pulmões, e perambulou por toda a vida. A oração de meditação:

  Quando caíres no chão,
  levantai-te de novo.
  Quando caírem em lágrimas,
  levantai-te com esperança.
  Quando caírem em dores,
  levantai-te com fé.
  Senhor Jesus,
  toma a tua cruz,
  e segue o caminho.
  Amém.`
  },
  {
    id: 'via-sacra-13',
    titulo: '13ª Estação - A Morte',
    texto: `Soldados forçaram Jesus a ficar em pé, e o levaram para diante de Pilatos. Ele foi levado ao tribunal, e Pilatos o conduziu para a sua casa, onde perguntou: "Onde estáeis?" Jesus respondeu: "Não sei. Não houve tempo." Pilatos disse: "Então não sabes?", e o apontou para os seus discípulos. A oração de meditação:

  Senhor Jesus,
  que foste morto por amor,
  dá-nos a graça de morrer por Cristo.
  Ensina-nos a viver,
  porque és o Cristo da ressurreição.
  Amém.`
  },
  {
    id: 'via-sacra-14',
    titulo: '14ª Estação - A Ressurreição',
    texto: `Na madrugada do primeiro dia da semana, Maria Magdalena e Maria, mãe de João, foram ao sepulcro. Encontraram a pedra removida, e entraram con medo. Viram o corpo de Jesus, e Maria Magdalena saiu correndo para anunciar ao Apóstolo. A oração de meditação:

  Senhor Jesus,
  que foste ressuscitado,
  dá-nos a graça de viver na vida eterna.
  Ensina-nos a viver,
  porque és o Cristo da ressurreição.
  Amém.`
  }
];

/* ============================================================================
   OFÍCIO DE NÓS SENHORA (Horas do Ofício)
   ============================================================================ */
const oficioNossaSenhora: Oracao[] = [
  {
    id: 'lumine-angelico',
    titulo: 'Lúmine Ángelico',
    texto: `Lúmine ángelico daique sob siccas lucis,
adsumimus prius ad soburm.
Lúmine ángelico,
cresciat lux in nobis,
flambeant sicca lucis,
crescit lux in nobis,
flambeant sicca lucis,
cresciat lux in nobis,
flambeant sicca lucis,
cresciat lux in nobis,
flambeant sicca lucis,
cresciat lux in nobis.
flambeant sicca lucis,
cresciat lux in nobis.`
  },
  {
    id: 'rosario',
    titulo: 'Rosa (Oração do Rosário)',
    texto: `Ó María, Mãe da Igreja Católica,
dá-nos a graça de meditar diariamente na vida do Senhor,
que é o caminho da paz.
Que a tua intercessão
nos guie ao Céu,
onde a eterna alegria nos espera.
Amém.`
  },
  {
    id: 'magnificat',
    titulo: 'Magníficat (Cantiga de Ana)',
    texto: `Magnífico, penso, por ti, Senhor,
porque me multiplica a tua graça.
A minha alma encomenda ao Senhor,
e o meu espírito se alegra na tua salvação.
Porque olhaste para la humildade de tuaServo,
e agora me exaltas
acima de todos os que me cercam.
Benedicto o Senhor, meu Deus,
que fizeste grande para mim.
E bendito o fruto do teu ventre,
e a tua palavra é cumprida.
Como te destaco a ti, pai dos pobres,
esperança para os pobres,
saque para os cilindros,
luz para os que vivem nas trevas,
luz para o caminho dos mortos.
A minha alma se alegra na tua graça,
e as minhas mãos proclamam a tua glória,
glória, Senhor, para sempre.
Amém.`
  },
  {
    id: 'canticle-of-the-crescent',
    titulo: 'Cântico do Crescente (Canticle of the Crescent)',
    texto: `Canticle of the Crescent,
we sing a new song together,
with our voices lifted in praise.
We are a people called to holiness,
called to be the light of the world.
The dawn breaks on the horizon,
as we lift our hearts to heaven.
Blessed be the Lord,
in the beginning and the end,
in the middle and the edges.
Blessed be the Lord,
in the morning and in the evening,
in the day and in the night.
Blessed be the Lord,
in every moment,
in every breath,
in every heartbeat.
Amen.
We are called to holiness,
called to be the light of the world.
Blessed be the Lord,
in the beginning and the end,
in the middle and the edges.
Blessed be the Lord,
in the morning and in the evening,
in the day and in the night.
Blessed be the Lord,
in every moment,
in every breath,
in every heartbeat.
Amen.`
  }
];

/* ============================================================================
   CONSAGRAÇÕES (Rituais e Promessas)
   ============================================================================ */
const consagracoes: Oracao[] = [
  {
    id: 'consagracao-crista',
    titulo: 'Consagração ao Senhor Jesus Cristo',
    texto: `Senhor Jesus Cristo,
que foste para nós oferecido como sacrifício de holocausto,
dá-nos a graça de consagrar todo o nosso ser à tua glória.
Que nenhuma parte da nossa vida
continue a pertencer a nós,
mas que tudo seja tu,
e que tu sejas em nós,
e que tu sejas tudo em nós,
para a glória do teu nome,
para a salvação de nossa alma,
e para a salvação de toda a humanidade.
Amém.`
  },
  {
    id: 'consagracao-mariana',
    titulo: 'Consagração à Virgem Maria',
    texto: `Virgem Maria, Mãe da Igreja,
dá-nos a graça de te dar a todo o coração,
de te dar a toda a nossa vida,
de te dar a toda a nossa força.
Que a tua maternidade
proteja-nos sempre,
que a tua bondade
nos guie sempre,
que a tua luz
ilumine sempre nossos caminhos.
Amém.`
  }
];

/* ============================================================================
   CATEGORIAS COMPLETAS
   ============================================================================ */
export const ORACOES_CATEGORIAS: Categoria[] = [
  {
    id: 'terço',
    titulo: 'Terço',
    descricao: 'Oração do Rosário e mistérios católicos',
    itens: [
      {
        id: 'terço-main',
        titulo: 'Terço',
        texto: 'Clique aqui para abrir o Terço completo',
      },
    ],
  },
  {
    id: 'comuns',
    titulo: 'Orações Comuns',
    descricao: 'Orações diárias e momentos de gratidão e reflexão',
    itens: oracoesComuns
  },
  {
    id: 'nossa_senhora',
    titulo: 'Orações de Nossa Senhora',
    descricao: 'Orações dedicadas à Virgem Maria e ao Ofício de Nossa Senhora',
    itens: [
      // Santa Maria (de oracoesSantosAnjos)
      ...oracoesSantosAnjos.filter(o => o.id === 'santa-maria'),
      // Salve Rainha (adicionado)
      {
        id: 'salve-rainha',
        titulo: 'Salve Rainha',
        texto: `Salve, Rainha, Mãe de misericórdia,
vida, doçura e esperança nossa, salve!
A vós clamamos, desterrados filhos de Eva;
a vós suspiramos, gemendo e chorando neste vale de lágrimas.
Eia, pois, advogada nossa,
esses vossos olhos misericordiosos a nós volvei;
e depois deste destierro, mostrai-nos Jesus,
bendito fruto do vosso ventre.
Ó clemente, ó piedosa,
ô doce Virgem Maria.
Amém.`
      },
      // Ofício de Nossa Senhora
      ...oficioNossaSenhora,
      // Consagração mariana
      {
        id: 'consagracao-mariana',
        titulo: 'Consagração à Virgem Maria',
        texto: `Virgem Maria, Mãe da Igreja,
dá-nos a graça de te dar a todo o coração,
de te dar a toda a nossa vida,
de te dar a toda a nossa força.
Que a tua maternidade
proteja-nos sempre,
que a tua bondade
nos guie sempre,
que a tua luz
ilumine sempre nossos caminhos.
Amém.`
      },
    ]
  },
  {
    id: 'santos',
    titulo: 'Santos',
    descricao: 'Orações de intercessão com os santos',
    itens: [
      // São Paulo
      {
        id: 'sao-paulo',
        titulo: 'São Paulo, Apóstolo',
        texto: `São Paulo, santo apóstolo,
filho de Saul, um dos doze,
cujas palavras são para nós
como uma força que não falha,
interceda por nós, que seguimos
o mesmo caminho que ele percorreu.
Ensina-nos a ter fé,
esperança,
caridade,
paciência,
paciência,
generosidade,
bondade,
paciência,
e a humildade do servo.
Amém.`
      },
      // São José
      {
        id: 'sao-jose',
        titulo: 'São José, Esposo de Maria',
        texto: `São José, espírito de piedade,
que foste servo fiel,
que foste homem de silêncio,
que foste pai virtuoso,
interceda por nós.
Ensina-nos a viver com
fidelidade ao chamado,
com respeito à vida,
com carinho para com os outros.
Amém.`
      },
      // Via Sacra (14 estações)
      ...viaSacra,
    ]
  },
  {
    id: 'anjos',
    titulo: 'Anjos',
    descricao: 'Orações a anjos da Igreja',
    itens: [
      {
        id: 'sao-miguel',
        titulo: 'Oração a São Miguel Arcanjo',
        texto: `São Miguel Arcanjo,
defendei-nos na batalha;
sede nosso refúgio contra as maldades
e ciladas do Demônio. Ordene-lhe Deus, instantaneamente, suplicamos;
e tu, Príncipe da Milícia Celeste,
com o poder divino, precipitai ao inferno
a Satanás e aos outros espíritos malignos
que andam pelo mundo para perder as almas.
Amém.`
      },
      {
        id: 'anjo-da-guarda',
        titulo: 'Anjo da Guarda',
        texto: `Anjo do Senhor, meu guardador santo,
a quem a Divina Misericórdia me confiou;
hoje esteja sempre a meu lado,
iluminai, guardai, regei e guardai.
Amém.`
      },
    ]
  },
  {
    id: 'novenas',
    titulo: 'Novenas Católicas',
    descricao: '9 dias de oração devocional completa com Santa Teresinha',
    itens: NOVENAS_CATOLICAS.map((n) => ({
      id: n.id,
      titulo: n.titulo,
      texto: `${n.oracaoInicial}\n\n${n.oracaoFinal}`,
    })),
  },
  {
    id: 'eucaristicas',
    titulo: 'Orações Eucarísticas',
    descricao: 'Orações para a celebração da Eucaristia e a adoração ao Senhor',
    itens: oracoesEucaristicas
  },
  {
    id: 'ladainhas',
    titulo: 'Ladainhas',
    descricao: 'Ladainhas de louvor e intercessão',
    itens: ladainhas
  }
];

export type { Novena };
export { NOVENAS_CATOLICAS };