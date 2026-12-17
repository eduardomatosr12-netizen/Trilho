import React, { useState, useCallback } from 'react';

interface BibleBook {
  id: string;
  name: string;
  testament: 'AT' | 'NT';
  chapters: number;
}

const BIBLE_BOOKS: BibleBook[] = [
  // Antigo Testamento
  { id: 'genesis', name: 'Gênesis', testament: 'AT', chapters: 50 },
  { id: 'exodo', name: 'Êxodo', testament: 'AT', chapters: 40 },
  { id: 'salmos', name: 'Salmos', testament: 'AT', chapters: 150 },
  { id: 'proverbios', name: 'Provérbios', testament: 'AT', chapters: 31 },
  { id: 'isaías', name: 'Isaías', testament: 'AT', chapters: 66 },
  // Novo Testamento
  { id: 'mateus', name: 'Mateus', testament: 'NT', chapters: 28 },
  { id: 'marcos', name: 'Marcos', testament: 'NT', chapters: 16 },
  { id: 'lucas', name: 'Lucas', testament: 'NT', chapters: 24 },
  { id: 'joão', name: 'João', testament: 'NT', chapters: 21 },
  { id: 'atos', name: 'Atos dos Apóstolos', testament: 'NT', chapters: 28 },
];

const SAMPLE_TEXT: Record<string, string> = {
  'joão_1': `No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus. Ele estava no princípio com Deus. Todas as coisas foram feitas por intermédio dele, e sem ele nada do que foi feito se fez. Nele estava a vida, e a vida era a luz dos homens. A luz brilha nas trevas, e as trevas não prevaleceram contra ela.

Houve um homem enviado por Deus, cujo nome era João. Este veio para dar testemunho, para testemunhar acerca da luz, para que todos creissem por meio dele. Ele não era a luz, mas veio para dar testemunho acerca da luz.

A verdadeira luz, que ilumina todo homem, estava vindo ao mundo. Ele estava no mundo, e o mundo foi feito por intermédio dele, mas o mundo não o reconheceu. Veio para o que era seu, e os seus não o receberam. Mas a todos quantos o receberam, aos que crêem no seu nome, deu-lhes o poder de se tornarem filhos de Deus; os quais não nasceram do sangue, nem da vontade da carne, nem da vontade do homem, mas de Deus.

E o Verbo se fez carne e habitou entre nós, cheio de graça e de verdade; e vimos a sua glória, glória como do Unigênito do Pai. João deu testemunho a seu respeito, clamando: "Este era aquele de quem eu dizia: 'O que vem depois de mim está antes de mim, porque era antes de mim.'" Porque da sua plenitude todos nós recebemos, e graça sobre graça. Pois a lei foi dada por intermédio de Moisés; a graça e a verdade vieram por meio de Jesus Cristo. Ninguém jamais viu a Deus. O Unigênito, que é Deus e está no seio do Pai, esse o revelou.`,

  'salmos_23': `O Senhor é o meu pastor, nada me faltará. Em verdes pastagens me faz repousar; leva-me tranqüilo às águas de descanso; refrigera a minha alma. Guia-me pelas veredas da justiça, por amor do seu nome.

Andando eu também pelo vale da sombra da morte, não temerei mal algum, porque tu estás comigo; a tua vara e o teu cajado me dão consolação. Preparas uma mesa diante de mim na presença dos meus adversários; unges a minha cabeça com óleo; o meu cálice transborda.

Certamente que a bondade e a misericórdia me seguirão todos os dias da minha vida; e habitarei na casa do Senhor por longos dias.`,

  'mateus_5_1': `Vendo as multidões, Jesus subiu ao monte; e, sentando-se, aproximaram-se dele os seus discípulos. Então, abrindo a sua boca, os ensinava, dizendo:

Bem-aventurados os pobres em espírito, porque deles é o reino dos céus.

Bem-aventurados os que choram, porque serão consolados.

Bem-aventurados os mansos, porque herdarão a terra.

Bem-aventurados os que têm fome e sede de justiça, porque serão fartos.

Bem-aventurados os misericordiosos, porque alcançarão misericórdia.

Bem-aventurados os puros de coração, porque verão a Deus.

Bem-aventurados os pacificadores, porque serão chamados filhos de Deus.

Bem-aventurados os que sofrem perseguição por causa da justiça, porque deles é o reino dos céus.`,

  'genesis_1_1': `No princípio, Deus criou os céus e a terra. A terra estava informe e deserta, e havia trevas sobre o abismo, e o Espírito de Deus pairava sobre as águas. E disse Deus: "Haja luz." E houve luz. E viu Deus que a luz era boa; e separou Deus a luz das trevas. E chamou Deus à luz Dia, e às trevas chamou Noite. E foi a tarde e foi a manhã: um dia.`,

  'atos_2_42': `E perseveravam na doutrina dos apóstolos e na comunhão, no partimento do pão e nas orações. E sobre toda a alma havia temor; e muitas maravilhas e sinais foram feitos pelos apóstolos. E todos os que criam estavam juntos e tinham tudo em comum. Vendiam as suas propriedades e bens e repartiam com todos, segundo a necessidade de cada um. E, perseverando unânimes cada dia no templo e partindo o pão em suas casas, comiam com alegria e singeleza de coração, louvando a Deus e tendo simpatia de todo o povo. E o Senhor acrescentava à igreja, cada dia, aqueles que se haviam de salvar.`,
};

function getSampleText(bookId: string, chapter: number): string {
  const key = `${bookId}_${chapter}`;
  if (SAMPLE_TEXT[key]) return SAMPLE_TEXT[key];
  const book = BIBLE_BOOKS.find((b) => b.id === bookId);
  const bookName = book ? book.name : bookId;
  return `Leitura de exemplo — ${bookName}, capítulo ${chapter}.

Este é um espaço reservado para o texto bíblico. Integre aqui o conteúdo da versão desejada (ex: CNBB, João Ferreira de Almeida). O texto de exemplo completo está disponível para os livros e capítulos sinalizados.`};
}

export default function Bible() {
  const [book, setBook] = useState<BibleBook>(BIBLE_BOOKS[3]); // João
  const [chapter, setChapter] = useState(1);
  const [fontSize, setFontSize] = useState(1); // 1 normal, 2 grande, 3 muito grande

  const testamentFilter = useCallback((t: 'AT' | 'NT') => {
    const books = BIBLE_BOOKS.filter((b) => b.testament === t);
    setBook(books[0]);
    setChapter(1);
  }, []);

  const increaseFont = () => setFontSize((p) => Math.min(p + 1, 3));
  const decreaseFont = () => setFontSize((p) => Math.max(p - 1, 1));

  const px = 16 + (fontSize - 1) * 4;

  return (
    <section className="page-content">
      <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <h2>Bíblia Católica</h2>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '6px', alignItems: 'center' }}>
          <button onClick={decreaseFont} className="" style={{ padding: '4px 10px', fontSize: '0.9rem' }}>A−</button>
          <span style={{ fontSize: '0.85rem', color: '#666' }}>{fontSize === 1 ? 'Normal' : fontSize === 2 ? 'Grande' : 'Muito grande'}</span>
          <button onClick={increaseFont} style={{ padding: '4px 10px', fontSize: '0.9rem' }}>A+</button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#666', textTransform: 'uppercase' }}>Testamento</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                onClick={() => testamentFilter('AT')}
                className={`test-btn ${book.testament === 'AT' ? 'active' : ''}`}
                style={{ padding: '6px 12px', fontSize: '0.9rem', borderRadius: '4px' }}
              >
                Antigo Testamento
              </button>
              <button
                onClick={() => testamentFilter('NT')}
                className={`test-btn ${book.testament === 'NT' ? 'active' : ''}`}
                style={{ padding: '6px 12px', fontSize: '0.9rem', borderRadius: '4px' }}
              >
                Novo Testamento
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginLeft: 'auto' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#666', textTransform: 'uppercase' }}>Livro</span>
            <select
              value={book.id}
              onChange={(e) => {
                const b = BIBLE_BOOKS.find((x) => x.id === e.target.value);
                if (b) setBook(b);
                setChapter(1);
              }}
              style={{ padding: '6px 10px', fontSize: '0.95rem', borderRadius: '4px', border: '1px solid #d0c8c0' }}
            >
              {BIBLE_BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#666', textTransform: 'uppercase' }}>Capítulo</span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={() => setChapter((p) => Math.max(p - 1, 1))}
              disabled={chapter <= 1}
              style={{ padding: '6px 12px', fontSize: '0.95rem', borderRadius: '4px' }}
            >
              Anterior
            </button>
            <span style={{ fontWeight: 600, color: '#2c5f8a', fontSize: '1.1rem', minWidth: '30px', textAlign: 'center', display: 'inline-block' }}>
              {chapter}
            </span>
            <button
              onClick={() => setChapter((p) => Math.min(p + 1, book.chapters))}
              disabled={chapter >= book.chapters}
              style={{ padding: '6px 12px', fontSize: '0.95rem', borderRadius: '4px' }}
            >
              Próximo
            </button>
          </div>
        </div>
      </div>

      <div style={{ fontSize: `${px}px`, lineHeight: 1.8, background: '#fff', border: '1px solid #d0c8c0', borderRadius: '8px', padding: '20px', color: '#333' }}>
        {getSampleText(book.id, chapter).split('\n\n').map((para, i) => (
          <p key={i} style={{ margin: '0 0 1rem 0', whiteSpace: 'pre-line' }}>
            {para}
          </p>
        ))}
      </div>

      <p style={{ fontSize: '0.85rem', color: '#888', fontStyle: 'italic', marginTop: '1rem' }}>
        Versões de exemplo: João 1, Salmos 23, Mateus 5, Gênesis 1, Atos 2. Em breve: seleção de versículos e favoritos.
      </p>
    </section>
  );
}
