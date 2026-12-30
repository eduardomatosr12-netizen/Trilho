import type { BlocoOracao, Oracao, SecaoOracao } from '../types';

export interface DiaNovenaDef {
  meditacao: BlocoOracao[];
  oracao: string;
}

export interface NovenaDef {
  id: string;
  titulo: string;
  subtitulo: string;
  preparatorias: BlocoOracao[];
  finais: BlocoOracao[];
  dias: DiaNovenaDef[];
}

export function blocosParaTexto(blocos: BlocoOracao[]): string {
  return blocos
    .map((b) => {
      switch (b.tipo) {
        case 'invocacao':
          return `${b.texto}, ${b.resposta}.`;
        case 'vr':
          return `${b.v}\n${b.r}`;
        case 'estrofe':
          return b.versos.join('\n');
        case 'paragrafo':
        case 'nota':
          return b.texto;
      }
    })
    .filter((t) => t.trim().length > 0)
    .join('\n');
}

export function criarNovena(def: NovenaDef): Oracao {
  const rotuloIniciais: BlocoOracao = {
    tipo: 'nota',
    texto: 'Orações Iniciais',
  };
  const rotuloMeditacao: BlocoOracao = {
    tipo: 'nota',
    texto: 'Meditação do Dia',
  };
  const rotuloOrcao: BlocoOracao = {
    tipo: 'nota',
    texto: 'Oração do Dia',
  };
  const rotuloFinais: BlocoOracao = {
    tipo: 'nota',
    texto: 'Orações Finais',
  };

  const secoes: SecaoOracao[] = def.dias.map((dia, idx) => ({
    id: `dia-${idx + 1}`,
    titulo: `Dia ${idx + 1}`,
    blocos: [
      rotuloIniciais,
      ...def.preparatorias,
      rotuloMeditacao,
      ...dia.meditacao,
      rotuloOrcao,
      { tipo: 'paragrafo', texto: dia.oracao },
      rotuloFinais,
      ...def.finais,
    ],
  }));

  return {
    id: def.id,
    titulo: def.titulo,
    subtitulo: def.subtitulo,
    secoes,
    texto: secoes.map((s) => `${s.titulo}\n${blocosParaTexto(s.blocos)}`).join('\n\n'),
  };
}
