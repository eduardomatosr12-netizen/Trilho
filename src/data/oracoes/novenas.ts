import type { Categoria } from './types';
import { criarNovena, type NovenaDef } from './novenas/helpers';
import { NOVENAS_GRUPO_A } from './novenas/grupo-a';
import { NOVENAS_GRUPO_B } from './novenas/grupo-b';
import { NOVENAS_GRUPO_C } from './novenas/grupo-c';
import { NOVENAS_GRUPO_D } from './novenas/grupo-d';
import { NOVENAS_GRUPO_E } from './novenas/grupo-e';

const DEFINICOES: NovenaDef[] = [
  NOVENAS_GRUPO_A[0],
  NOVENAS_GRUPO_A[1],
  NOVENAS_GRUPO_B[0],
  NOVENAS_GRUPO_B[1],
  NOVENAS_GRUPO_B[2],
  NOVENAS_GRUPO_C[0],
  NOVENAS_GRUPO_C[1],
  NOVENAS_GRUPO_C[2],
  NOVENAS_GRUPO_D[0],
  NOVENAS_GRUPO_D[1],
  NOVENAS_GRUPO_D[2],
  NOVENAS_GRUPO_E[0],
  NOVENAS_GRUPO_E[1],
  NOVENAS_GRUPO_A[2],
];

export const ORACOES_NOVENAS: Categoria = {
  id: 'novenas',
  titulo: 'Novenas',
  descricao:
    'Novenas tradicionais católicas com orações iniciais, meditação e oração própria para cada um dos nove dias.',
  itens: DEFINICOES.map(criarNovena),
};
