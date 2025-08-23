export interface Perfume {
  id: string;
  name: string;
  brand: string;
  size: string;
  gender: 'masculino' | 'feminino' | 'unissex';
  type: 'EDP' | 'EDT' | 'Spray Corporal' | 'Hidratante';
  notes: string[];
  imageUrl: string;
}

export const FRAGRANCE_NOTES = [
  'Rosa', 'Oud', 'Âmbar', 'Almíscar', 'Bergamota', 'Jasmim', 'Sândalo', 
  'Patchouli', 'Vanilla', 'Cedro', 'Madeira', 'Especiarias', 'Frutas Cítricas',
  'Flores Brancas', 'Couro', 'Tabaco', 'Incenso', 'Açafrão', 'Cardamomo',
  'Ylang Ylang', 'Neroli', 'Vetiver', 'Madeira de Cashmere', 'Notas Aquáticas',
  'Frutas Vermelhas', 'Chocolate', 'Café', 'Mel', 'Lavanda', 'Menta'
];

export const PERFUME_DATABASE: Perfume[] = [
  {
    id: 'ameerati-al-arab-prive-rose',
    name: 'AMEERATI AL ARAB PRIVE ROSE',
    brand: 'Ameerati',
    size: '100ML',
    gender: 'unissex',
    type: 'EDP',
    notes: ['Rosa', 'Oud', 'Âmbar', 'Almíscar', 'Açafrão'],
    imageUrl: 'https://m.media-amazon.com/images/I/51nb4KjVfiL.jpg'
  },
  {
    id: 'afnan-9-dive',
    name: 'AFNAN 9 DIVE',
    brand: 'Afnan',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Notas Aquáticas', 'Bergamota', 'Âmbar', 'Madeira', 'Almíscar'],
    imageUrl: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=600&fit=crop'
  },
  {
    id: 'asad-preto-100ml',
    name: 'ASAD PRETO',
    brand: 'Asad',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Couro', 'Tabaco', 'Âmbar', 'Especiarias'],
    imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=600&fit=crop'
  },
  {
    id: 'asad-bourbon',
    name: 'ASAD BOURBON',
    brand: 'Asad',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Vanilla', 'Âmbar', 'Madeira', 'Especiarias', 'Tabaco'],
    imageUrl: 'https://images.unsplash.com/photo-1594736797933-d0cce2c6b421?w=400&h=600&fit=crop'
  },
  {
    id: 'asad-preto-30ml',
    name: 'ASAD PRETO',
    brand: 'Asad',
    size: '30ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Couro', 'Tabaco', 'Âmbar', 'Especiarias'],
    imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=600&fit=crop'
  },
  {
    id: 'asad-spray-corporal',
    name: 'ASAD SPRAY CORPORAL',
    brand: 'Asad',
    size: '200ML',
    gender: 'masculino',
    type: 'Spray Corporal',
    notes: ['Almíscar', 'Madeira', 'Frutas Cítricas', 'Lavanda'],
    imageUrl: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=600&fit=crop'
  },
  {
    id: 'art-of-universe',
    name: 'ART OF UNIVERSE',
    brand: 'Lattafa',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Âmbar', 'Vanilla', 'Oud', 'Especiarias', 'Madeira'],
    imageUrl: 'https://tripletraders.com/cdn/shop/products/63707b20b778ce7bf81c7f29_300x300.png'
  },
  {
    id: 'alpine-homme-sport-30ml',
    name: 'ALPINE HOMME SPORT',
    brand: 'Alpine',
    size: '30ML',
    gender: 'masculino',
    type: 'EDT',
    notes: ['Frutas Cítricas', 'Notas Aquáticas', 'Madeira', 'Almíscar'],
    imageUrl: 'https://images.unsplash.com/photo-1565375492082-e0f54c11e6e7?w=400&h=600&fit=crop'
  },
  {
    id: 'alpine-homme-sport-100ml',
    name: 'ALPINE HOMME SPORT',
    brand: 'Alpine',
    size: '100ML',
    gender: 'masculino',
    type: 'EDT',
    notes: ['Frutas Cítricas', 'Notas Aquáticas', 'Madeira', 'Almíscar'],
    imageUrl: 'https://images.unsplash.com/photo-1565375492082-e0f54c11e6e7?w=400&h=600&fit=crop'
  },
  {
    id: 'ameerati-gold',
    name: 'AMEERATI GOLD',
    brand: 'Ameerati',
    size: '100ML',
    gender: 'unissex',
    type: 'EDP',
    notes: ['Oud', 'Âmbar', 'Rosa', 'Açafrão', 'Madeira'],
    imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop'
  },
  {
    id: 'attar-al-wesal',
    name: 'ATTAR AL WESAL',
    brand: 'Attar',
    size: '100ML',
    gender: 'unissex',
    type: 'EDP',
    notes: ['Oud', 'Rosa', 'Almíscar', 'Âmbar', 'Incenso'],
    imageUrl: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=400&h=600&fit=crop'
  },
  {
    id: 'al-noble-safeer',
    name: 'AL NOBLE SAFEER',
    brand: 'Al Noble',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Sândalo', 'Âmbar', 'Especiarias', 'Madeira'],
    imageUrl: 'https://images.unsplash.com/photo-1594736797933-d0cce2c6b421?w=400&h=600&fit=crop'
  },
  {
    id: 'ameerati-asdaaf-red',
    name: 'AMEERATI ASDAAF RED',
    brand: 'Ameerati',
    size: '100ML',
    gender: 'unissex',
    type: 'EDP',
    notes: ['Rosa', 'Frutas Vermelhas', 'Âmbar', 'Vanilla', 'Almíscar'],
    imageUrl: 'https://images.unsplash.com/photo-1603116592886-e4b07651f572?w=400&h=600&fit=crop'
  },
  {
    id: 'badee-al-oud',
    name: 'BADEE AL OUD OUD FOR GLORY',
    brand: 'Badee Al Oud',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Âmbar', 'Couro', 'Especiarias', 'Sândalo'],
    imageUrl: 'https://images.unsplash.com/photo-1585386059149-b2d8b2cd099e?w=400&h=600&fit=crop'
  },
  {
    id: 'bareeq-al-dhahab',
    name: 'BAREEQ AL DHAHAB',
    brand: 'Bareeq',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Âmbar', 'Açafrão', 'Rosa', 'Madeira'],
    imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop'
  },
  {
    id: 'club-de-nuit-intense',
    name: 'CLUB DE NUIT INTENSE',
    brand: 'Armaf',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Bergamota', 'Patchouli', 'Âmbar', 'Vanilla', 'Almíscar'],
    imageUrl: 'https://armaf.com/cdn/shop/files/75.png'
  },
  {
    id: 'como-moiselle',
    name: 'COMO MOISELLE',
    brand: 'Como',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Jasmim', 'Patchouli', 'Vanilla', 'Almíscar'],
    imageUrl: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d32?w=400&h=600&fit=crop'
  },
  {
    id: 'durrat-at-aroos',
    name: 'DURRAT AT AROOS',
    brand: 'Durrat',
    size: '85ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Flores Brancas', 'Âmbar', 'Almíscar', 'Vanilla'],
    imageUrl: 'https://images.unsplash.com/photo-1594736797933-d0cce2c6b421?w=400&h=600&fit=crop'
  },
  {
    id: 'fakhar-rose',
    name: 'FAKHAR ROSE',
    brand: 'Lattafa',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Oud', 'Âmbar', 'Almíscar', 'Açafrão'],
    imageUrl: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=600&fit=crop'
  },
  {
    id: 'fakhar-gold',
    name: 'FAKHAR GOLD',
    brand: 'Lattafa',
    size: '100ML',
    gender: 'unissex',
    type: 'EDP',
    notes: ['Oud', 'Âmbar', 'Especiarias', 'Rosa', 'Madeira'],
    imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=600&fit=crop'
  },
  {
    id: 'fakhar-preto',
    name: 'FAKHAR PRETO',
    brand: 'Lattafa',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Couro', 'Tabaco', 'Âmbar', 'Especiarias'],
    imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=600&fit=crop'
  },
  {
    id: 'glacier-bold',
    name: 'GLACIER BOLD',
    brand: 'Glacier',
    size: '100ML',
    gender: 'masculino',
    type: 'EDT',
    notes: ['Frutas Cítricas', 'Notas Aquáticas', 'Madeira', 'Almíscar', 'Âmbar'],
    imageUrl: 'https://images.unsplash.com/photo-1565375492082-e0f54c11e6e7?w=400&h=600&fit=crop'
  },
  {
    id: 'haya-lattafa',
    name: 'HAYA',
    brand: 'Lattafa',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Flores Brancas', 'Rosa', 'Vanilla', 'Âmbar', 'Almíscar'],
    imageUrl: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d32?w=400&h=600&fit=crop'
  },
  {
    id: 'hidratante-angel',
    name: 'HIDRATANTE ANGEL',
    brand: 'Angel',
    size: '200ML',
    gender: 'feminino',
    type: 'Hidratante',
    notes: ['Vanilla', 'Flores Brancas', 'Almíscar', 'Mel'],
    imageUrl: 'https://images.unsplash.com/photo-1603116592886-e4b07651f572?w=400&h=600&fit=crop'
  },
  {
    id: 'mayar',
    name: 'MAYAR',
    brand: 'Mayar',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Jasmim', 'Âmbar', 'Vanilla', 'Almíscar'],
    imageUrl: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d32?w=400&h=600&fit=crop'
  },
  {
    id: 'pink-eclipse',
    name: 'PINK ECLIPSE',
    brand: 'Maison Alhambra',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Frutas Vermelhas', 'Vanilla', 'Almíscar', 'Âmbar'],
    imageUrl: 'https://images.unsplash.com/photo-1603116592886-e4b07651f572?w=400&h=600&fit=crop'
  },
  {
    id: 'perseus-exclusif',
    name: 'PERSEUS EXCLUSIF',
    brand: 'Perseus',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Âmbar', 'Vanilla', 'Oud', 'Especiarias', 'Madeira'],
    imageUrl: 'https://images.unsplash.com/photo-1594736797933-d0cce2c6b421?w=400&h=600&fit=crop'
  },
  {
    id: 'sabah-al-ward',
    name: 'SABAH AL WARD',
    brand: 'Sabah',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Flores Brancas', 'Âmbar', 'Almíscar', 'Vanilla'],
    imageUrl: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=600&fit=crop'
  },
  {
    id: 'sultan-al-lail',
    name: 'SULTAN AL LAIL',
    brand: 'Sultan',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Âmbar', 'Especiarias', 'Madeira', 'Incenso'],
    imageUrl: 'https://images.unsplash.com/photo-1585386059149-b2d8b2cd099e?w=400&h=600&fit=crop'
  },
  {
    id: 'shagaf-al-ward',
    name: 'SHAGAF AL WARD',
    brand: 'Shagaf',
    size: '100ML',
    gender: 'unissex',
    type: 'EDP',
    notes: ['Rosa', 'Oud', 'Âmbar', 'Açafrão', 'Almíscar'],
    imageUrl: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=400&h=600&fit=crop'
  },
  {
    id: 'toro-pour-homme',
    name: 'TORO POUR HOMME',
    brand: 'Toro',
    size: '30ML',
    gender: 'masculino',
    type: 'EDT',
    notes: ['Bergamota', 'Lavanda', 'Âmbar', 'Madeira', 'Almíscar'],
    imageUrl: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=600&fit=crop'
  },
  {
    id: 'watani',
    name: 'WATANI',
    brand: 'Watani',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Jasmim', 'Âmbar', 'Vanilla', 'Almíscar'],
    imageUrl: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d32?w=400&h=600&fit=crop'
  },
  {
    id: 'yara-rose-100ml',
    name: 'YARA ROSÉ',
    brand: 'Lattafa',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Frutas Vermelhas', 'Vanilla', 'Almíscar', 'Âmbar'],
    imageUrl: 'https://graceofmelanin.com/cdn/shop/products/il_fullxfull.3705430559_ssot_300x300.jpg'
  },
  {
    id: 'yara-moi-100ml',
    name: 'YARA MOI',
    brand: 'Lattafa',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Vanilla', 'Âmbar', 'Almíscar', 'Flores Brancas', 'Mel'],
    imageUrl: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d32?w=400&h=600&fit=crop'
  },
  {
    id: 'yara-tous-30ml',
    name: 'YARA TOUS',
    brand: 'Lattafa',
    size: '30ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Frutas Cítricas', 'Vanilla', 'Almíscar'],
    imageUrl: 'https://images.unsplash.com/photo-1603116592886-e4b07651f572?w=400&h=600&fit=crop'
  },
  {
    id: 'yara-candy-30ml',
    name: 'YARA CANDY',
    brand: 'Lattafa',
    size: '30ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Vanilla', 'Chocolate', 'Âmbar', 'Almíscar', 'Mel'],
    imageUrl: 'https://images.unsplash.com/photo-1603116592886-e4b07651f572?w=400&h=600&fit=crop'
  },
  {
    id: 'yara-rose-30ml',
    name: 'YARA ROSÉ',
    brand: 'Lattafa',
    size: '30ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Frutas Vermelhas', 'Vanilla', 'Almíscar', 'Âmbar'],
    imageUrl: 'https://graceofmelanin.com/cdn/shop/products/il_fullxfull.3705430559_ssot_300x300.jpg'
  },
  {
    id: 'yara-moi-30ml',
    name: 'YARA MOI',
    brand: 'Lattafa',
    size: '30ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Vanilla', 'Âmbar', 'Almíscar', 'Flores Brancas', 'Mel'],
    imageUrl: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d32?w=400&h=600&fit=crop'
  },
  {
    id: 'souvenir-floral-bouquet',
    name: 'SOUVENIR FLORAL BOUQUET',
    brand: 'Afnan',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Flores Brancas', 'Rosa', 'Jasmim', 'Vanilla', 'Almíscar'],
    imageUrl: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=600&fit=crop'
  }
];

export function findMatchingPerfumes(selectedNotes: string[], selectedGender?: string): Perfume[] {
  return PERFUME_DATABASE.filter(perfume => {
    // Filter by gender if specified
    if (selectedGender && selectedGender !== 'todos') {
      if (perfume.gender !== selectedGender && perfume.gender !== 'unissex') {
        return false;
      }
    }
    
    const matches = perfume.notes.filter(note => selectedNotes.includes(note));
    return matches.length >= 2;
  }).sort((a, b) => {
    const aMatches = a.notes.filter(note => selectedNotes.includes(note)).length;
    const bMatches = b.notes.filter(note => selectedNotes.includes(note)).length;
    return bMatches - aMatches;
  });
}