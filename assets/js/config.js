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

  // >>> COLE AQUI O LINK DE CHECKOUT DA NUVEMSHOP <<<
  // Enquanto estiver vazio, os botões "Comprar" abrem o WhatsApp com a mensagem abaixo.
  checkout: {
    url: 'https://sbstoreitajai.lojavirtualnuvem.com.br/cart-link/1651737753-1',
    label: 'Comprar agora',
  },

  contact: {
    whatsapp: { number: '5547997518673', display: '(47) 99751-8673' },
    instagram: { handle: '@sucupirapoderoso', url: 'https://www.instagram.com/sucupirapoderoso' },
    noCalls: true, // "Não atendemos ligações, apenas WhatsApp"
  },

  messages: {
    buyFallback: 'Olá! Vim pelo site e quero comprar a Sucupira Composta.',
    support: 'Olá! Vim pelo site e tenho uma dúvida sobre a Sucupira Composta.',
  },

  // Dados do rótulo
  product: {
    ingredients: ['Sucupira', 'Cálcio', 'Canela-de-velho'],
    capsules: 30,
    mg: 500,
    dose: '1 cápsula ao dia, de preferência antes de dormir',
    days: 30,
  },

  // Posts "Como comprar?" e "Enviamos para todo Brasil". Confira se batem com a Nuvemshop.
  payment: ['Cartão de crédito em até 12x', 'Cartão de débito', 'PIX'],
  shipping: 'Enviamos para todo o Brasil pelos Correios.',

  // Post "Black Friday Sucupira". Some sozinho depois da data final.
  promo: {
    enabled: true,
    tag: 'Black Friday',
    text: 'Comprando 3 unidades, você ganha 10% de desconto no PIX.',
    start: '2026-11-30T00:00:00-03:00',
    end: '2026-12-04T23:59:59-03:00',
    endLabel: 'até 04/12',
  },

  // Post "Feedback de cliente" (trechos literais; […] marca os cortes)
  testimonial: {
    enabled: true,
    text: 'Comecei a tomar a Sucupira Composta por indicação de uma amiga e foi a melhor escolha! […] É um produto natural, de qualidade […]. Super recomendo para quem busca qualidade de vida!',
    author: 'L.F.',
    city: 'Florianópolis / SC',
  },

  faq: [
    { q: 'Como faço meu pedido?', a: 'Clique em “Comprar agora”, escolha a quantidade e finalize o pagamento no checkout da loja. Depois é só aguardar a entrega.' },
    { q: 'Quais são as formas de pagamento?', a: '{pagamentos}.' },
    { q: 'Vocês entregam na minha cidade?', a: '{envio}' },
    { q: 'Quanto tempo dura um frasco?', a: 'Cada frasco tem {capsulas} cápsulas de {mg} mg. Tomando 1 por dia, dura {dias} dias.' },
    { q: 'Como devo tomar?', a: 'A orientação da marca é {dose}. Siga sempre o que está no rótulo.' },
    { q: 'Qualquer pessoa pode tomar?', a: 'Antes de usar, converse com seu médico ou farmacêutico, principalmente se você estiver grávida ou amamentando, tiver alguma doença, usar medicamentos ou for oferecer o produto a uma criança.' },
    { q: 'Posso ligar para tirar dúvidas?', a: 'Não atendemos ligações. Mande sua dúvida pelo WhatsApp {whatsapp} que a gente responde por lá.' },
  ],
};
