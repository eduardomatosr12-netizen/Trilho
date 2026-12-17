import React, { useState, useMemo } from 'react';

interface Prayer {
  id: string;
  title: string;
  category: string;
  content: string;
}

const PRAYERS: Prayer[] = [
  {
    id: 'pai-nosso',
    title: 'Pai Nosso',
    category: 'Oração do Senhor',
    content: `Pai nosso, que estais nos céus,
santificado seja o vosso nome;
venha a nós o vosso reino;
seja feita a vossa vontade,
assim na terra como no céu.
O pão nosso de cada dia dai-nos hoje;
perdoai-nos as nossas ofensas,
assim como nós perdoamos
a quem nos tem ofendido;
e não nos deixeis cair em tentação;
mas livrai-nos do mal.
Amém.`,
  },
  {
    id: 'ave-maria',
    title: 'Ave Maria',
    category: 'Nossa Senhora',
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
    category: 'Profissão de Fé',
    content: `Creio em Deus, Pai Todo-Poderoso,
Criador do céu e da terra.
E em Jesus Cristo, seu único Filho, nosso Senhor,
que foi concebido pelo poder do Espírito Santo,
nasceu da Virgem Maria,
padeceu sob Pôncio Pilatos,
foi crucificado, morto e sepultado,
descendeu ao inferno,
ressuscitou ao terceiro dia,
subiu aos céus,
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
    category: 'Nossa Senhora',
    content: `Salve, Rainha, Mãe de misericórdia,
vida, doçura e esperança nossa, salve!
A vós clamamos, desterrados filhos de Eva;
a vós suspiramos, gemendo e chorando neste vale de lágrimas.
Eia, pois, advogada nossa,
esses vossos olhos misericordiosos a nós volvei;
e depois deste destierro, mostrai-nos Jesus,
bendito fruto do vosso ventre.
Ó clemente, ó piedosa,
ó doce Virgem Maria.
Amém.`,
  },
  {
    id: 'sao-miguel',
    title: 'Oração a São Miguel Arcanjo',
    category: 'Proteção',
    content: `São Miguel Arcanjo,
defendei-nos na batalha;
sede nosso refúgio contra as maldades
e ciladas do Demônio. Ordene-lhe Deus, instantemente, suplicamos;
e tu, Príncipe da Milícia Celeste,
com o poder divino, precipitai ao inferno
a Satanás e aos outros espíritos malignos
que andam pelo mundo para perder as almas.
Amém.`,
  },
  {
    id: 'anjo-da-guarda',
    title: 'Anjo da Guarda',
    category: 'Proteção',
    content: `Anjo do Senhor, meu guardador santo,
a quem a Divina Misericórdia me confiou;
hoje esteja sempre a meu lado,
iluminai, guardai, regei e guardai.
Amém.`,
  },
];

const CATEGORIES = ['Todas', ...Array.from(new Set(PRAYERS.map((p) => p.category)))];

export default function Prayers() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todas');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return PRAYERS.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.content.toLowerCase().includes(search.toLowerCase());
      const matchesCat = category === 'Todas' || p.category === category;
      return matchesSearch && matchesCat;
    });
  }, [search, category]);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="page-content">
      <h2>Orações Católicas</h2>
      <p style={{ marginBottom: '1rem' }}>
        Oração tradicional da Igreja para rezar em qualquer momento.
      </p>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: '8px 12px', fontSize: '0.95rem', borderRadius: '6px', border: '1px solid #d0c8c0' }}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Buscar oração..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '8px 12px', fontSize: '0.95rem', borderRadius: '6px', border: '1px solid #d0c8c0', flex: 1, minWidth: '200px' }}
        />
      </div>

      {filtered.length === 0 ? (
        <p>Nenhuma oração encontrada.</p>
      ) : (
        filtered.map((p) => {
          const isExpanded = expandedId === p.id;
          return (
            <div key={p.id} className="prayer-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                <div>
                  <h4 style={{ margin: '0 0 4px 0' }}>{p.title}</h4>
                  <span style={{ fontSize: '0.8rem', color: '#2c5f8a', fontWeight: 600, textTransform: 'uppercase' }}>{p.category}</span>
                </div>
                <button
                  onClick={() => toggle(p.id)}
                  style={{ padding: '4px 10px', fontSize: '1.1rem', lineHeight: 1, background: 'none', border: '1px solid #d0c8c0', borderRadius: '4px' }}
                >
                  {isExpanded ? '▲' : '▼'}
                </button>
              </div>
              {isExpanded && (
                <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #eee' }}>
                  <p>{p.content}</p>
                </div>
              )}
            </div>
          );
        })
      )}

      <p style={{ fontSize: '0.85rem', color: '#888', fontStyle: 'italic', marginTop: '1rem' }}>
        Total: {filtered.length} oração(ões)
      </p>
    </section>
  );
}
