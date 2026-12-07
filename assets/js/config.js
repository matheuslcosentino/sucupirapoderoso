/* ==========================================================================
   SUCUPIRA PODEROSO NATURAL — CONFIGURAÇÃO CENTRAL
   Fonte: Instagram @sucupirapoderoso (bio e posts), conferido em 02/12/2026.
   Tudo o que aparece no site sai daqui.
   ========================================================================== */
window.SITE_CONFIG = {
  business: {
    name: 'Sucupira Poderoso Natural',
    product: 'Sucupira Composta',
    note: 'Representante autorizado',
  },

  // Os botões "Comprar agora" do site rolam até os kits (#kits).
  // Os links de checkout ficam em cada kit, mais abaixo em `kits`.
  checkout: {
    label: 'Comprar agora',
  },

  contact: {
    whatsapp: { number: '5547997518673', display: '(47) 99751-8673' },
    instagram: { handle: '@sucupirapoderoso', url: 'https://www.instagram.com/sucupirapoderoso' },
    noCalls: true, // "Não atendemos ligações, apenas WhatsApp"
  },

  messages: {
    support: 'Olá! Vim pelo site e tenho uma dúvida sobre a Sucupira Composta.',
  },

  // Dados do rótulo
  product: {
    ingredients: ['Sucupira', 'Cálcio', 'Canela-de-velho', 'Colágeno tipo 2'],
    capsules: 30,
    mg: 500,
    dose: '1 cápsula ao dia, de preferência antes de dormir',
    days: 30,
  },

  // Posts "Como comprar?" e "Enviamos para todo Brasil". Confira se batem com a Nuvemshop.
  payment: ['Cartão de crédito em até 3x sem juros', 'Cartão de débito', 'PIX'],
  shipping: 'Enviamos para todo o Brasil pelos Correios.',

  // Kits do bloco final "Peça a sua Sucupira Composta".
  // url: link de checkout do kit. Se ficar vazio, o botão abre o WhatsApp pedindo aquele kit.
  // Cada kit é um produto próprio na Nuvemshop; confira se o preço lá bate com o daqui.
  kits: [
    { qty: 1, price: 115.00, installment: 38.33, pix: 105.00, url: 'https://sbstoreitajai.lojavirtualnuvem.com.br/cart-link/1651737753-1' },
    { qty: 3, price: 319.00, installment: 106.33, pix: 289.90, url: 'https://sbstoreitajai.lojavirtualnuvem.com.br/cart-link/1655416533-1', featured: true, badge: 'Mais vendido', tag: 'Melhor custo-benefício' },
    { qty: 5, price: 529.90, installment: 176.64, pix: 479.90, url: 'https://sbstoreitajai.lojavirtualnuvem.com.br/cart-link/1655418433-1' },
  ],
  kitInstallments: 3,

  // Post "Black Friday Sucupira". Some sozinho depois da data final.
  promo: {
    enabled: true,
    tag: 'Black Friday',
    text: 'Comprando 3 unidades, você ganha 10% de desconto no PIX.',
    start: '2026-11-30T00:00:00-03:00',
    end: '2026-12-04T23:59:59-03:00',
    endLabel: 'até 04/12',
  },

  // Benefícios: falam do produto e da rotina, sem prometer cura ou tratamento de doença.
  // featured: true = card grande dourado (linha de cima); os demais viram cards menores.
  benefits: [
    { featured: true, icon: 'bolt', title: 'Ação anti-inflamatória e analgésica', text: 'Alívio rápido e eficaz das dores nas articulações' },
    { featured: true, icon: 'pulse', title: 'Redução do ácido úrico', text: 'Auxilia no controle e diminuição do ácido úrico no organismo' },
    { featured: true, icon: 'heart', title: 'Elimina dores causadas pela fibromialgia, artrite e artrose', text: 'Fórmula especialmente desenvolvida para combater essas condições' },
    { icon: 'sparkle', title: 'Acordar Melhor', text: 'Menos rigidez ao levantar' },
    { icon: 'leaf', title: '100% Natural', text: 'Sem químicos ou efeitos colaterais' },
    { icon: 'clock', title: 'Praticidade', text: 'Apenas 1 cápsula por dia' },
    { icon: 'shield', title: 'Seguro', text: 'Fórmula testada e aprovada' },
    { icon: 'users', title: 'Mais Mobilidade', text: 'Recupere a liberdade de movimento' },
    { icon: 'award', title: 'Resultado Rápido', text: 'Sinta a diferença em poucos dias' },
  ],

  // Mensagens que clientes mandaram no WhatsApp ao receber o pedido.
  // Só primeiro nome e cidade; fotos recortadas sem etiqueta de envio nem foto de perfil.
  // Originais em _originais/feedbacks/.
  feedbacks: {
    enabled: true,
    items: [
      { name: 'Mery', city: 'São Bento do Sul/SC', text: 'Acabei de receber a encomenda, veio tudo certinho, embalagem bem lacrada e obrigado pela rapidez de entrega. Com certeza vou continuar indicando para mais pessoas. Muito obrigado e gratidão 🙏', photo: 'assets/img/clientes/mery', alt: 'Caixa com oito frascos de Sucupira Composta recebida pela cliente' },
      { name: 'Jessica', city: 'Cascavel/PR', text: 'Chegou!', photo: 'assets/img/clientes/jessica', alt: 'Cliente segurando o frasco de Sucupira Composta que recebeu' },
      { name: 'Eliziana', city: 'São Bento do Sul/SC', text: 'Encomenda recebida com sucesso... Mais uma vez, meu muito muito obrigada...' },
      { name: 'Elis Regina', city: 'Lages/SC', text: 'Já recebemos. Eu já tomei um comprimido.', photo: 'assets/img/clientes/elis', alt: 'Frasco de Sucupira Composta dentro da caixa de envio' },
      { name: 'Juliana', city: 'São José/SC', text: 'Chegou certinho.' },
      { name: 'Ademir', city: 'Campo Mourão/PR', text: '👍🙏', photo: 'assets/img/clientes/ademir', alt: 'Dois frascos de Sucupira Composta recebidos pelo cliente' },
      { name: 'L.F.', city: 'Florianópolis/SC', text: 'Comecei a tomar a Sucupira Composta por indicação de uma amiga e foi a melhor escolha! […] É um produto natural, de qualidade […]. Super recomendo!' },
    ],
  },

  faq: [
    { q: 'Como faço meu pedido?', a: 'Clique em “Comprar agora”, escolha o seu kit (1, 3 ou 5 frascos) e finalize o pagamento no checkout da loja. Depois é só aguardar a entrega.' },
    { q: 'Quais são as formas de pagamento?', a: '{pagamentos}.' },
    { q: 'Vocês entregam na minha cidade?', a: '{envio}' },
    { q: 'Quanto tempo dura um frasco?', a: 'Cada frasco tem {capsulas} cápsulas de {mg} mg. Tomando 1 por dia, dura {dias} dias.' },
    { q: 'Como devo tomar?', a: 'A orientação da marca é {dose}. Siga sempre o que está no rótulo.' },
    { q: 'Qualquer pessoa pode tomar?', a: 'O uso da Sucupira Composta não é recomendado para:', list: [
      'Gestantes e mulheres em fase de amamentação',
      'Crianças menores de 12 anos',
      'Pessoas com doenças graves no fígado ou rins',
      'Pessoas com câncer ou que fizeram cirurgia do coração',
    ] },
    { q: 'Posso ligar para tirar dúvidas?', a: 'Não atendemos ligações. Mande sua dúvida pelo WhatsApp {whatsapp} que a gente responde por lá.' },
  ],
};
