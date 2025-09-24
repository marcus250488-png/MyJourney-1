export const bancoDeAlimentos = {
  proteinas: {
    carnesVermelhas: [
      'Patinho Grelhado',
      'Alcatra Grelhada',
      'Filé Mignon Grelhado',
      'Maminha Grelhada',
      'Contrafilé Grelhado',
      'Picanha Grelhada',
      'Coxão Mole Grelhado',
      'Músculo Cozido'
    ],
    carnesPorco: [
      'Lombo de Porco Grelhado',
      'Bisteca de Porco Grelhada',
      'Pernil de Porco Assado',
      'Costela de Porco Assada'
    ],
    aves: [
      'Peito de Frango Grelhado',
      'Coxa de Frango Grelhada',
      'Sobrecoxa de Frango Grelhada',
      'Peito de Peru Grelhado',
      'Frango Desfiado'
    ],
    peixes: [
      'Salmão Grelhado',
      'Tilápia Grelhada',
      'Bacalhau Grelhado',
      'Atum Grelhado',
      'Sardinha Grelhada',
      'Merluza Grelhada'
    ],
    ovos: [
      'Ovos Fritos',
      'Ovos Cozidos',
      'Ovos Mexidos',
      'Omelete Simples',
      'Clara de Ovo'
    ],
    laticinios: [
      'Queijo Mussarela',
      'Queijo Prato',
      'Queijo Cottage',
      'Ricota',
      'Requeijão Light',
      'Iogurte Grego',
      'Leite Desnatado',
      'Leite Semi Desnatado',
      'Leite Integral'
    ],
    suplementos: [
      'Whey Protein',
      'Caseína',
      'Albumina',
      'Proteína Vegetal'
    ]
  },
  
  carboidratos: {
    cereais: [
      'Arroz Branco Cozido',
      'Arroz Integral Cozido',
      'Arroz Parboilizado',
      'Quinoa Cozida',
      'Aveia em Flocos',
      'Granola'
    ],
    paes: [
      'Pão Francês',
      'Pão Integral',
      'Pão de Forma Integral',
      'Pão de Centeio',
      'Torrada Integral',
      'Biscoito Integral'
    ],
    massas: [
      'Macarrão Integral',
      'Macarrão Comum',
      'Lasanha',
      'Nhoque',
      'Espaguete'
    ],
    tuberculos: [
      'Batata Doce Cozida',
      'Batata Inglesa Cozida',
      'Mandioca Cozida',
      'Inhame Cozido',
      'Batata Baroa'
    ],
    frutas: [
      'Banana',
      'Maçã',
      'Pera',
      'Uva',
      'Laranja',
      'Mamão',
      'Abacaxi',
      'Manga',
      'Morango'
    ]
  },
  
  gorduras: {
    oleos: [
      'Azeite de Oliva',
      'Óleo de Coco',
      'Óleo de Canola',
      'Óleo de Girassol'
    ],
    oleaginosas: [
      'Amendoim',
      'Castanha do Pará',
      'Castanha de Caju',
      'Nozes',
      'Amêndoas',
      'Pistache'
    ],
    sementes: [
      'Semente de Girassol',
      'Semente de Abóbora',
      'Chia',
      'Linhaça'
    ],
    abacate: [
      'Abacate'
    ]
  },
  
  vegetais: {
    folhosos: [
      'Alface',
      'Rúcula',
      'Espinafre',
      'Couve',
      'Agrião',
      'Acelga'
    ],
    cruciferos: [
      'Brócolis Cozido',
      'Couve-flor Cozida',
      'Repolho Refogado'
    ],
    raizes: [
      'Cenoura Cozida',
      'Beterraba Cozida',
      'Rabanete'
    ],
    outros: [
      'Chuchu Cozido',
      'Abobrinha Refogada',
      'Berinjela Refogada',
      'Tomate',
      'Pepino',
      'Pimentão',
      'Cebola'
    ]
  },
  
  leguminosas: [
    'Feijão Carioca Cozido',
    'Feijão Preto Cozido',
    'Feijão Fradinho',
    'Lentilha Cozida',
    'Grão de Bico Cozido',
    'Ervilha Cozida',
    'Soja Cozida'
  ]
};

// Mapeamento dos alimentos do cardápio atual para suas categorias
export const mapeamentoAlimentos = {
  // Café da Manhã
  'Pão francês: 50g': { categoria: 'carboidratos', subcategoria: 'paes' },
  'Ovos fritos: 100g': { categoria: 'proteinas', subcategoria: 'ovos' },
  'Fatia de mussarela: 30g': { categoria: 'proteinas', subcategoria: 'laticinios' },
  'Requeijão leve: 30g': { categoria: 'proteinas', subcategoria: 'laticinios' },
  'Leite integral: 200ml': { categoria: 'proteinas', subcategoria: 'laticinios' },
  
  // Lanche da Manhã
  'Whey pro fit: 30g': { categoria: 'proteinas', subcategoria: 'suplementos' },
  'Leite semi desnatado: 200ml': { categoria: 'proteinas', subcategoria: 'laticinios' },
  'Banana média: 100g': { categoria: 'carboidratos', subcategoria: 'frutas' },
  'Creatina: 5g': { categoria: 'proteinas', subcategoria: 'suplementos' },
  
  // Almoço
  'Peito de frango grelhado: 150g': { categoria: 'proteinas', subcategoria: 'aves' },
  'Arroz branco cozido: 150g': { categoria: 'carboidratos', subcategoria: 'cereais' },
  'Feijão carioca cozido: 100g': { categoria: 'leguminosas', subcategoria: null },
  'Chuchu cozido: 100g': { categoria: 'vegetais', subcategoria: 'outros' },
  'Azeite: 10g': { categoria: 'gorduras', subcategoria: 'oleos' },
  
  // Café da Tarde
  'Fatia mussarela: 30g': { categoria: 'proteinas', subcategoria: 'laticinios' },
  
  // Jantar
  'Arroz branco cozido: 100g': { categoria: 'carboidratos', subcategoria: 'cereais' },
  'Feijão cozido: 100g': { categoria: 'leguminosas', subcategoria: null },
  'Beterraba cozida: 100g': { categoria: 'vegetais', subcategoria: 'raizes' }
};

// Valores nutricionais aproximados por 100g (para recálculo de macros)
export const valoresNutricionais = {
  // Proteínas - Carnes Vermelhas
  'Patinho Grelhado': { kcal: 180, protein: 32, carbs: 0, fat: 5 },
  'Alcatra Grelhada': { kcal: 200, protein: 30, carbs: 0, fat: 8 },
  'Filé Mignon Grelhado': { kcal: 190, protein: 28, carbs: 0, fat: 8 },
  
  // Proteínas - Aves
  'Peito de Frango Grelhado': { kcal: 165, protein: 31, carbs: 0, fat: 3.6 },
  'Coxa de Frango Grelhada': { kcal: 180, protein: 25, carbs: 0, fat: 8 },
  
  // Proteínas - Peixes
  'Salmão Grelhado': { kcal: 208, protein: 25, carbs: 0, fat: 12 },
  'Tilápia Grelhada': { kcal: 128, protein: 26, carbs: 0, fat: 2.6 },
  
  // Proteínas - Ovos
  'Ovos Fritos': { kcal: 155, protein: 13, carbs: 0.6, fat: 11 },
  'Ovos Cozidos': { kcal: 155, protein: 13, carbs: 1.1, fat: 11 },
  
  // Proteínas - Laticínios
  'Queijo Mussarela': { kcal: 280, protein: 25, carbs: 2.2, fat: 20 },
  'Requeijão Light': { kcal: 140, protein: 8, carbs: 3, fat: 11 },
  'Leite Integral': { kcal: 61, protein: 3.2, carbs: 4.8, fat: 3.2 },
  'Leite Semi Desnatado': { kcal: 47, protein: 3.3, carbs: 4.8, fat: 1.7 },
  
  // Proteínas - Suplementos
  'Whey Protein': { kcal: 380, protein: 80, carbs: 5, fat: 2 },
  
  // Carboidratos - Cereais
  'Arroz Branco Cozido': { kcal: 128, protein: 2.7, carbs: 28, fat: 0.3 },
  'Arroz Integral Cozido': { kcal: 123, protein: 2.6, carbs: 25, fat: 1 },
  
  // Carboidratos - Pães
  'Pão Francês': { kcal: 300, protein: 9, carbs: 58, fat: 3.1 },
  'Pão Integral': { kcal: 253, protein: 13, carbs: 43, fat: 4.2 },
  
  // Carboidratos - Frutas
  'Banana': { kcal: 89, protein: 1.1, carbs: 23, fat: 0.3 },
  'Maçã': { kcal: 52, protein: 0.3, carbs: 14, fat: 0.2 },
  
  // Gorduras - Óleos
  'Azeite de Oliva': { kcal: 884, protein: 0, carbs: 0, fat: 100 },
  'Óleo de Coco': { kcal: 862, protein: 0, carbs: 0, fat: 100 },
  
  // Vegetais
  'Chuchu Cozido': { kcal: 20, protein: 1, carbs: 4.5, fat: 0.1 },
  'Beterraba Cozida': { kcal: 44, protein: 1.6, carbs: 10, fat: 0.2 },
  'Brócolis Cozido': { kcal: 35, protein: 2.4, carbs: 7, fat: 0.4 },
  
  // Leguminosas
  'Feijão Carioca Cozido': { kcal: 76, protein: 4.8, carbs: 13.6, fat: 0.5 },
  'Feijão Preto Cozido': { kcal: 77, protein: 4.5, carbs: 14, fat: 0.5 }
};
