/*
 * Transforma o Bíblia Figueiredo combinado (json/biblia.json, CC BY 4.0)
 * no esquema usado pela aplicação:
 *   { [bookId]: { name, testament, chapters, chapters_data: { "1": [{verse, text}], ... } } }
 * Depois valida: 73 livros, João (21 caps, cap 2 = 25 vers., cap 4 = 54 vers.), Salmos (150 caps).
 */
const fs = require('fs');
const path = require('path');

const SOURCE = path.resolve(__dirname, '..', '_biblia.json');
const OUT = path.resolve(__dirname, '..', 'src', 'data', 'biblia-catolica.json');

const b = JSON.parse(fs.readFileSync(SOURCE, 'utf8'));
const livros = b.livros;
if (!Array.isArray(livros)) throw new Error('biblia.json sem campo "livros"');

const SIGLA_MAP = {
  /* Antigo Testamento - 46 livros */
  GEN: { id: 'genesis', name: 'Gênesis', testament: 'AT' },
  EXO: { id: 'exodo', name: 'Êxodo', testament: 'AT' },
  LEV: { id: 'levitico', name: 'Levítico', testament: 'AT' },
  NUM: { id: 'numeros', name: 'Números', testament: 'AT' },
  DEU: { id: 'deuteronomio', name: 'Deuteronômio', testament: 'AT' },
  JOS: { id: 'josue', name: 'Josué', testament: 'AT' },
  JDG: { id: 'juizes', name: 'Juízes', testament: 'AT' },
  RUT: { id: 'rute', name: 'Rute', testament: 'AT' },
  '1SA': { id: '1-samuel', name: '1 Samuel', testament: 'AT' },
  '2SA': { id: '2-samuel', name: '2 Samuel', testament: 'AT' },
  '1KI': { id: '1-reis', name: '1 Reis', testament: 'AT' },
  '2KI': { id: '2-reis', name: '2 Reis', testament: 'AT' },
  '1CH': { id: '1-cronicas', name: '1 Crônicas', testament: 'AT' },
  '2CH': { id: '2-cronicas', name: '2 Crônicas', testament: 'AT' },
  EZR: { id: 'esdras', name: 'Esdras', testament: 'AT' },
  NEH: { id: 'neemias', name: 'Neemias', testament: 'AT' },
  TOB: { id: 'tobias', name: 'Tobias', testament: 'AT' },
  JDT: { id: 'judite', name: 'Judite', testament: 'AT' },
  EST: { id: 'ester', name: 'Ester', testament: 'AT' },
  '1MA': { id: '1-macabeus', name: '1 Macabeus', testament: 'AT' },
  '2MA': { id: '2-macabeus', name: '2 Macabeus', testament: 'AT' },
  JOB: { id: 'jo', name: 'Jó', testament: 'AT' },
  PSA: { id: 'salmos', name: 'Salmos', testament: 'AT' },
  PRO: { id: 'proverbios', name: 'Provérbios', testament: 'AT' },
  ECC: { id: 'eclesiastes', name: 'Eclesiastes', testament: 'AT' },
  SNG: { id: 'cantares', name: 'Cantares', testament: 'AT' },
  WIS: { id: 'sabedoria', name: 'Sabedoria', testament: 'AT' },
  SIR: { id: 'eclesiastico', name: 'Eclesiástico', testament: 'AT' },
  ISA: { id: 'isaias', name: 'Isaías', testament: 'AT' },
  JER: { id: 'jeremias', name: 'Jeremias', testament: 'AT' },
  LAM: { id: 'lamentacoes', name: 'Lamentações', testament: 'AT' },
  BAR: { id: 'baruc', name: 'Baruc', testament: 'AT' },
  EZK: { id: 'ezequiel', name: 'Ezequiel', testament: 'AT' },
  DAN: { id: 'daniel', name: 'Daniel', testament: 'AT' },
  HOS: { id: 'oseias', name: 'Oseias', testament: 'AT' },
  JOL: { id: 'joel', name: 'Joel', testament: 'AT' },
  AMO: { id: 'amos', name: 'Amós', testament: 'AT' },
  OBA: { id: 'obadias', name: 'Obadias', testament: 'AT' },
  JON: { id: 'jonas', name: 'Jonas', testament: 'AT' },
  MIC: { id: 'miqueias', name: 'Miqueias', testament: 'AT' },
  NAM: { id: 'naum', name: 'Naum', testament: 'AT' },
  HAB: { id: 'habacuque', name: 'Habacuque', testament: 'AT' },
  ZEP: { id: 'sofonias', name: 'Sofonias', testament: 'AT' },
  HAG: { id: 'ageu', name: 'Ageu', testament: 'AT' },
  ZEC: { id: 'zacarias', name: 'Zacarias', testament: 'AT' },
  MAL: { id: 'malaquias', name: 'Malaquias', testament: 'AT' },
  /* Novo Testamento - 27 livros */
  MAT: { id: 'mateus', name: 'Mateus', testament: 'NT' },
  MRK: { id: 'marcos', name: 'Marcos', testament: 'NT' },
  LUK: { id: 'lucas', name: 'Lucas', testament: 'NT' },
  JHN: { id: 'joao', name: 'João', testament: 'NT' },
  ACT: { id: 'atos', name: 'Atos dos Apóstolos', testament: 'NT' },
  ROM: { id: 'romanos', name: 'Romanos', testament: 'NT' },
  '1CO': { id: '1-corintios', name: '1 Coríntios', testament: 'NT' },
  '2CO': { id: '2-corintios', name: '2 Coríntios', testament: 'NT' },
  GAL: { id: 'galatas', name: 'Gálatas', testament: 'NT' },
  EPH: { id: 'efesios', name: 'Efésios', testament: 'NT' },
  PHP: { id: 'filipenses', name: 'Filipenses', testament: 'NT' },
  COL: { id: 'colossenses', name: 'Colossenses', testament: 'NT' },
  '1TH': { id: '1-tessalonicenses', name: '1 Tessalonicenses', testament: 'NT' },
  '2TH': { id: '2-tessalonicenses', name: '2 Tessalonicenses', testament: 'NT' },
  '1TI': { id: '1-timoteo', name: '1 Timóteo', testament: 'NT' },
  '2TI': { id: '2-timoteo', name: '2 Timóteo', testament: 'NT' },
  TIT: { id: 'tito', name: 'Tito', testament: 'NT' },
  PHM: { id: 'filemon', name: 'Filemom', testament: 'NT' },
  HEB: { id: 'hebreus', name: 'Hebreus', testament: 'NT' },
  JAS: { id: 'tiago', name: 'Tiago', testament: 'NT' },
  '1PE': { id: '1-pedro', name: '1 Pedro', testament: 'NT' },
  '2PE': { id: '2-pedro', name: '2 Pedro', testament: 'NT' },
  '1JN': { id: '1-joao', name: '1 João', testament: 'NT' },
  '2JN': { id: '2-joao', name: '2 João', testament: 'NT' },
  '3JN': { id: '3-joao', name: '3 João', testament: 'NT' },
  JUD: { id: 'judas', name: 'Judas', testament: 'NT' },
  REV: { id: 'apocalipse', name: 'Apocalipse', testament: 'NT' },
};

const out = {};
for (const livro of livros) {
  const m = SIGLA_MAP[livro.livro];
  if (!m) throw new Error('Sigla desconhecida: ' + livro.livro);

  const chapters_data = {};
  for (const cap of livro.capitulos) {
    if (!Array.isArray(cap.versiculos) || cap.versiculos.length === 0) {
      throw new Error(`${m.name} capítulo ${cap.cap} sem versículos`);
    }
    chapters_data[String(cap.cap)] = cap.versiculos.map((v) => ({
      verse: v.v,
      text: v.texto,
    }));
  }

  const lastCap = Number(livro.capitulos[livro.capitulos.length - 1].cap);
  if (lastCap !== livro.capitulos.length) {
    throw new Error(`${m.name}: capítulos não sequenciais`);
  }

  out[m.id] = {
    name: m.name,
    testament: m.testament,
    chapters: livro.capitulos.length,
    chapters_data,
  };
}

const keys = Object.keys(out);
if (keys.length !== 73) throw new Error(`Esperados 73 livros, encontrados ${keys.length}`);

const joao = out.joao;
if (joao.chapters !== 21) throw new Error(`João: esperados 21 capítulos, encontrados ${joao.chapters}`);
if (joao.chapters_data['2'].length !== 25) throw new Error(`João 2: esperados 25 versículos, encontrados ${joao.chapters_data['2'].length}`);
if (joao.chapters_data['4'].length !== 54) throw new Error(`João 4: esperados 54 versículos, encontrados ${joao.chapters_data['4'].length}`);

const salmos = out.salmos;
if (salmos.chapters !== 150) throw new Error(`Salmos: esperados 150 capítulos, encontrados ${salmos.chapters}`);

for (const id of ['tobias', 'judite', '1-macabeus', '2-macabeus', 'sabedoria', 'eclesiastico', 'baruc', 'daniel']) {
  if (!out[id]) throw new Error(`Livro ausente: ${id}`);
}

// Verificação rápida de JSON válido (releitura)
JSON.parse(fs.readFileSync(SOURCE, 'utf8'));

fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n', 'utf8');

const stats = fs.statSync(OUT);
console.log(`OK — ${OUT} escrito (${Math.round(stats.size / 1024)} KB, ${keys.length} livros)`);
console.log(`João: ${joao.chapters} capítulos | João 2: ${joao.chapters_data['2'].length} vers. | João 4: ${joao.chapters_data['4'].length} vers.`);
console.log(`Salmos: ${salmos.chapters} capítulos`);
console.log('Livros:', keys.join(', '));
