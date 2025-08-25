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
    imageUrl: 'https://cdn.awsli.com.br/2429/2429224/produto/282295032/ce40d4ec0907d8ed91f7673ec2ec8500-is10j982jr.jpg'
  },
  {
    id: 'afnan-9-dive',
    name: 'AFNAN 9 DIVE',
    brand: 'Afnan',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Notas Aquáticas', 'Bergamota', 'Âmbar', 'Madeira', 'Almíscar'],
    imageUrl: 'https://www.giraofertas.com.br/wp-content/uploads/2024/03/9-AM-Dive-Afnan-Eau-de-Parfum-Unissex-04-247x247.jpg'
  },
  {
    id: 'asad-preto-100ml',
    name: 'ASAD PRETO',
    brand: 'Asad',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Couro', 'Tabaco', 'Âmbar', 'Especiarias'],
    imageUrl: 'https://images.tcdn.com.br/img/img_prod/1101389/decant_perfume_arabe_masculino_asad_lattafa_1827_2_041bb138ba10689204375004efd66dd0.jpg'
  },
  {
    id: 'asad-bourbon',
    name: 'ASAD BOURBON',
    brand: 'Asad',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Vanilla', 'Âmbar', 'Madeira', 'Especiarias', 'Tabaco'],
    imageUrl: 'https://acdn-us.mitiendanube.com/stores/002/525/466/products/bourbon-site-37097dd9d7edaabb7217418740522700-1024-1024.png'
  },
  {
    id: 'asad-preto-30ml',
    name: 'ASAD PRETO',
    brand: 'Asad',
    size: '30ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Couro', 'Tabaco', 'Âmbar', 'Especiarias'],
    imageUrl: 'https://down-br.img.susercontent.com/file/br-11134207-7r98o-m9apypcrk30900'
  },
  {
    id: 'asad-spray-corporal',
    name: 'ASAD SPRAY CORPORAL',
    brand: 'Asad',
    size: '200ML',
    gender: 'masculino',
    type: 'Spray Corporal',
    notes: ['Almíscar', 'Madeira', 'Frutas Cítricas', 'Lavanda'],
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_870094-MLU75259341752_032024-O.webp'
  },
  {
    id: 'art-of-universe',
    name: 'ART OF UNIVERSE',
    brand: 'Lattafa',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Âmbar', 'Vanilla', 'Oud', 'Especiarias', 'Madeira'],
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_867103-MLA83986935626_052025-O.webp'
  },
  {
    id: 'alpine-homme-sport-30ml',
    name: 'ALPINE HOMME SPORT',
    brand: 'Alpine',
    size: '30ML',
    gender: 'masculino',
    type: 'EDT',
    notes: ['Frutas Cítricas', 'Notas Aquáticas', 'Madeira', 'Almíscar'],
    imageUrl: 'https://cdn.awsli.com.br/300x300/2068/2068705/produto/361559527/8-kwu1dn79nm.jpg'
  },
  {
    id: 'alpine-homme-sport-100ml',
    name: 'ALPINE HOMME SPORT',
    brand: 'Alpine',
    size: '100ML',
    gender: 'masculino',
    type: 'EDT',
    notes: ['Frutas Cítricas', 'Notas Aquáticas', 'Madeira', 'Almíscar'],
    imageUrl: 'https://product-data.raiadrogasil.io/images/9808168.webp'
  },
  {
    id: 'ameerati-gold',
    name: 'AMEERATI GOLD',
    brand: 'Ameerati',
    size: '100ML',
    gender: 'unissex',
    type: 'EDP',
    notes: ['Oud', 'Âmbar', 'Rosa', 'Açafrão', 'Madeira'],
    imageUrl: 'https://product-data.raiadrogasil.io/images/5039135.webp'
  },
  {
    id: 'attar-al-wesal',
    name: 'ATTAR AL WESAL',
    brand: 'Attar',
    size: '100ML',
    gender: 'unissex',
    type: 'EDP',
    notes: ['Oud', 'Rosa', 'Almíscar', 'Âmbar', 'Incenso'],
    imageUrl: 'https://acdn-us.mitiendanube.com/stores/002/174/962/products/15af61889473f8222304f7c1b703bd0c-d3797f6738e2d9ab0317146573173123-1024-1024.jpg'
  },
  {
    id: 'al-noble-safeer',
    name: 'AL NOBLE SAFEER',
    brand: 'Al Noble',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Sândalo', 'Âmbar', 'Especiarias', 'Madeira'],
    imageUrl: 'https://imgs.casasbahia.com.br/1563554738/3xg.jpg?imwidth=500'
  },
  {
    id: 'ameerati-asdaaf-red',
    name: 'AMEERATI ASDAAF RED',
    brand: 'Ameerati',
    size: '100ML',
    gender: 'unissex',
    type: 'EDP',
    notes: ['Rosa', 'Frutas Vermelhas', 'Âmbar', 'Vanilla', 'Almíscar'],
    imageUrl: 'https://dcdn-us.mitiendanube.com/stores/001/896/319/products/asdaaf-4-5cd9779ed0d079798617521676743586-1024-1024.webp'
  },
  {
    id: 'badee-al-oud',
    name: 'BADEE AL OUD OUD FOR GLORY',
    brand: 'Badee Al Oud',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Âmbar', 'Couro', 'Especiarias', 'Sândalo'],
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4ock0kw4x1TSZ1peVTFcGso6EQ1FwX133Lg&s'
  },
  {
    id: 'bareeq-al-dhahab',
    name: 'BAREEQ AL DHAHAB',
    brand: 'Bareeq',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Âmbar', 'Açafrão', 'Rosa', 'Madeira'],
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF2EXO2ruus1OfLWp5eHFkuGrm5Iy-jAkv1w&s'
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
    imageUrl: 'https://cdn.awsli.com.br/2500x2500/2429/2429224/produto/273225582/cc83463549aafe79bd88c452ff0151ec-6gy88v507u.jpeg'
  },
  {
    id: 'durrat-at-aroos',
    name: 'DURRAT AT AROOS',
    brand: 'Durrat',
    size: '85ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Flores Brancas', 'Âmbar', 'Almíscar', 'Vanilla'],
    imageUrl: 'https://res.cloudinary.com/beleza-na-web/image/upload/w_1500,f_auto,fl_progressive,q_auto:eco,w_800/v1/imagens/product/20043656/d6721997-706d-44f4-b53e-a635875a84b6-durrat-al-aroos-al-wataniah-feminino-eau-de-parfum-85ml.png'
  },
  {
    id: 'fakhar-rose',
    name: 'FAKHAR ROSE',
    brand: 'Lattafa',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Oud', 'Âmbar', 'Almíscar', 'Açafrão'],
    imageUrl: 'https://d5gag3xtge2og.cloudfront.net/producao/33550921/G/e4b2561f_50f0_4c64_886e_ed7f7dbb6ed8_bareeq_al_dhahab_al_wataniah_masculino_eau_de_parfum_100ml.png'
  },
  {
    id: 'fakhar-gold',
    name: 'FAKHAR GOLD',
    brand: 'Lattafa',
    size: '100ML',
    gender: 'unissex',
    type: 'EDP',
    notes: ['Oud', 'Âmbar', 'Especiarias', 'Rosa', 'Madeira'],
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZCia9lpmSvt-bkNCRdPDRUaqDScetLUf9rw&s'
  },
  {
    id: 'fakhar-preto',
    name: 'FAKHAR PRETO',
    brand: 'Lattafa',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Couro', 'Tabaco', 'Âmbar', 'Especiarias'],
    imageUrl: 'https://imgs.casasbahia.com.br/1564913704/2xg.jpg?imwidth=500'
  },
  {
    id: 'glacier-bold',
    name: 'GLACIER BOLD',
    brand: 'Glacier',
    size: '100ML',
    gender: 'masculino',
    type: 'EDT',
    notes: ['Frutas Cítricas', 'Notas Aquáticas', 'Madeira', 'Almíscar', 'Âmbar'],
    imageUrl: 'https://m.media-amazon.com/images/I/51wvLHM4hvL._UF350,350_QL80_.jpg'
  },
  {
    id: 'haya-lattafa',
    name: 'HAYA',
    brand: 'Lattafa',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Flores Brancas', 'Rosa', 'Vanilla', 'Âmbar', 'Almíscar'],
    imageUrl: 'https://cdn.awsli.com.br/2616/2616403/produto/297888856/imagem-do-whatsapp-de-2024-08-24---s--14-14-27_39ccfe5f-p4rmcb6ymr.jpg'
  },
  {
    id: 'hidratante-angel',
    name: 'HIDRATANTE ANGEL',
    brand: 'Angel',
    size: '200ML',
    gender: 'feminino',
    type: 'Hidratante',
    notes: ['Vanilla', 'Flores Brancas', 'Almíscar', 'Mel'],
    imageUrl: 'https://acdn-us.mitiendanube.com/stores/002/525/466/products/angel-hidratante-eisabelle-106a5652b0f824ed2f17464152147874-1024-1024.png'
  },
  {
    id: 'mayar',
    name: 'MAYAR',
    brand: 'Mayar',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Jasmim', 'Âmbar', 'Vanilla', 'Almíscar'],
    imageUrl: 'https://epocacosmeticos.vteximg.com.br/arquivos/ids/820047-800-800/17431690103126.jpg?v=638791181605030000'
  },
  {
    id: 'pink-eclipse',
    name: 'PINK ECLIPSE',
    brand: 'Maison Alhambra',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Frutas Vermelhas', 'Vanilla', 'Almíscar', 'Âmbar'],
    imageUrl: 'https://acdn-us.mitiendanube.com/stores/002/954/202/products/4-3ed384701c1ae0a63817482719393294-1024-1024.png'
  },
  {
    id: 'perseus-exclusif',
    name: 'PERSEUS EXCLUSIF',
    brand: 'Perseus',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Âmbar', 'Vanilla', 'Oud', 'Especiarias', 'Madeira'],
    imageUrl: 'https://cdn.awsli.com.br/2429/2429224/produto/227168405/dc4d9ba3-7036-489d-98d6-869e968a51eb-ddv05beinn.jpg'
  },
  {
    id: 'sabah-al-ward',
    name: 'SABAH AL WARD',
    brand: 'Sabah',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Flores Brancas', 'Âmbar', 'Almíscar', 'Vanilla'],
    imageUrl: 'https://m.media-amazon.com/images/I/71Mf0DCFl9L._UF350,350_QL80_.jpg'
  },
  {
    id: 'sultan-al-lail',
    name: 'SULTAN AL LAIL',
    brand: 'Sultan',
    size: '100ML',
    gender: 'masculino',
    type: 'EDP',
    notes: ['Oud', 'Âmbar', 'Especiarias', 'Madeira', 'Incenso'],
    imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_912090-MLU72804729177_112023-O.webp'
  },
  {
    id: 'shagaf-al-ward',
    name: 'SHAGAF AL WARD',
    brand: 'Shagaf',
    size: '100ML',
    gender: 'unissex',
    type: 'EDP',
    notes: ['Rosa', 'Oud', 'Âmbar', 'Açafrão', 'Almíscar'],
    imageUrl: 'https://shopluxo.vtexassets.com/arquivos/ids/225303/Al-Wataniah-Shagaf-Al-Ward-Eau-de-Parfum-3.jpg?v=637908182830670000'
  },
  {
    id: 'toro-pour-homme',
    name: 'TORO POUR HOMME',
    brand: 'Toro',
    size: '30ML',
    gender: 'masculino',
    type: 'EDT',
    notes: ['Bergamota', 'Lavanda', 'Âmbar', 'Madeira', 'Almíscar'],
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCvL8gIge8dBWU1WwMh9CIQzBbj2eC9LBBXA&s'
  },
  {
    id: 'watani',
    name: 'WATANI',
    brand: 'Watani',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Jasmim', 'Âmbar', 'Vanilla', 'Almíscar'],
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROV8rm6E0MK7-rNJQPKO0qJQyNPUj5gj9zjA&s'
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
    imageUrl: 'https://m.media-amazon.com/images/I/51wIz1dLJ2L._UF1000,1000_QL80_.jpg'
  },
  {
    id: 'yara-tous-30ml',
    name: 'YARA TOUS',
    brand: 'Lattafa',
    size: '30ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Rosa', 'Frutas Cítricas', 'Vanilla', 'Almíscar'],
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnmNUUKPVzIxdeNnZVEYI1Y4dSRVysWA3C7A&s'
  },
  {
    id: 'yara-candy-30ml',
    name: 'YARA CANDY',
    brand: 'Lattafa',
    size: '30ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Vanilla', 'Chocolate', 'Âmbar', 'Almíscar', 'Mel'],
    imageUrl: 'https://cdn.awsli.com.br/2429/2429224/produto/315680887/img_4172-oysx8r2imj-3j136jvtoy.jpg'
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
    imageUrl: 'https://acdn-us.mitiendanube.com/stores/001/167/965/products/lattafa-yara-moi-a99a85c97b200c0ce717225131005689-1024-1024.jpg'
  },
  {
    id: 'souvenir-floral-bouquet',
    name: 'SOUVENIR FLORAL BOUQUET',
    brand: 'Afnan',
    size: '100ML',
    gender: 'feminino',
    type: 'EDP',
    notes: ['Flores Brancas', 'Rosa', 'Jasmim', 'Vanilla', 'Almíscar'],
    imageUrl: 'https://www.giraofertas.com.br/wp-content/uploads/2022/08/Souvenir-Floral-Bouquet-Afnan-Eau-de-Parfum-Feminino-05-510x510.jpg'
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