export interface ParagrafoCatecismoCIC {
  numero: number
  texto: string
}

export interface CapituloCatecismoCIC {
  titulo: string
  paragrafos: ParagrafoCatecismoCIC[]
}

export interface ParteCatecismoCIC {
  numero: number
  titulo: string
  capitulos: CapituloCatecismoCIC[]
}

export interface CatecismoCompleto {
  titulo: string
  subtitulo: string
  fonte: string
  totalParagrafos: number
  partes: ParteCatecismoCIC[]
}

// Import the JSON data directly
import catecismoData from './catecismo-completo.json'

// Re-export as CATECISMO_COMPLETO for use in components
export const CATECISMO_COMPLETO: CatecismoCompleto = catecismoData as CatecismoCompleto

export async function loadCatecismoCompleto(): Promise<CatecismoCompleto> {
  return CATECISMO_COMPLETO
}

export default loadCatecismoCompleto