import type { Categoria } from './types';
import { ORACOES_COMUNS } from './comuns';
import { ORACOES_NOSSA_SENHORA } from './nossa-senhora';
import { ORACOES_LADAINHAS } from './ladainhas';

export const ORACOES_CATEGORIAS: Categoria[] = [
  ORACOES_COMUNS,
  ORACOES_NOSSA_SENHORA,
  ORACOES_LADAINHAS,
];

export type { BlocoOracao, Categoria, CategoriaOracao, Oracao, SecaoOracao } from './types';
export { ORACOES_COMUNS } from './comuns';
export { ORACOES_NOSSA_SENHORA } from './nossa-senhora';
export { ORACOES_LADAINHAS } from './ladainhas';
