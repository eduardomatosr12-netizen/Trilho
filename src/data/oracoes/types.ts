export type CategoriaOracao = 'comuns' | 'nossa_senhora' | 'ladainhas' | 'novenas';

export type BlocoOracao =
  | { tipo: 'invocacao'; texto: string; resposta: string }
  | { tipo: 'paragrafo'; texto: string }
  | { tipo: 'vr'; v: string; r: string }
  | { tipo: 'estrofe'; versos: string[] }
  | { tipo: 'nota'; texto: string };

export interface SecaoOracao {
  id: string;
  titulo: string;
  blocos: BlocoOracao[];
}

export interface Oracao {
  id: string;
  titulo: string;
  subtitulo?: string;
  blocos?: BlocoOracao[];
  secoes?: SecaoOracao[];
  texto: string;
}

export interface Categoria {
  id: CategoriaOracao;
  titulo: string;
  descricao: string;
  itens: Oracao[];
}
