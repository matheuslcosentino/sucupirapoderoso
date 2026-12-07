# Sucupira Poderoso Natural — Landing page

Site estático (HTML + CSS + JS, sem build) para vender a Sucupira Composta online, com o checkout da Nuvemshop.
Bibliotecas via CDN: GSAP 3.13 + ScrollTrigger e Lenis 1.3.

## Visualizar

Dê dois cliques em `index.html`, ou rode o comando abaixo e acesse `http://localhost:5560`.

```bash
python -m http.server 5560
```

Para ver com animações num PC que está com "efeitos de animação" desligados, use `index.html?animacoes=on`.

## Editar

Tudo fica em `assets/js/config.js`:

- **`kits`:** os 3 kits do bloco final (quantidade, preços e `url` de checkout de cada um). Só os botões dos kits vão para o checkout; os "Comprar agora" do resto do site rolam até os kits. Kit com `url` vazia abre o WhatsApp pedindo aquele kit.
- **`promo`:** faixa da Black Friday com contagem regressiva. Ela aparece só entre `start` e `end` e some sozinha depois.
- **`benefits`:** os cards de benefícios. Os marcados com `featured: true` viram os 3 cards grandes dourados; os demais viram os cards menores logo abaixo. O ícone é o id de um `<symbol>` do `index.html` sem o prefixo `i-`.
- **`feedbacks`:** mensagens de clientes (primeiro nome, cidade, texto e foto opcional). Para incluir um novo, recorte a foto sem etiqueta de envio nem foto de perfil e salve em `assets/img/clientes/`.
- Também ficam lá: WhatsApp de atendimento, dados do rótulo, formas de pagamento, envio e FAQ.

A faixa vermelha abaixo do topo roda sempre, como letreiro, até para quem desligou as animações no sistema, e pausa ao passar o mouse.

O WhatsApp fica só como canal de dúvidas: botão verde flutuante no canto da tela, botão no FAQ e link no rodapé.

## Fontes (conferidas em 02/12/2026)

- **Instagram @sucupirapoderoso:** bio, WhatsApp (47) 99751-8673, rótulo (30 cápsulas de 500 mg; sucupira, cálcio e canela-de-velho), modo de uso, formas de pagamento, envio pelos Correios, promoção de Black Friday, depoimento de cliente e as imagens do produto.

## Feedbacks

Os prints originais do WhatsApp ficam em `_originais/feedbacks/` (não sobem para o site). No site aparecem só o primeiro nome e a cidade. Fotos com etiqueta dos Correios (endereço) não foram usadas.

## O que ficou de fora de propósito

Os posts da marca dizem que o produto é "eficaz contra" artrite, artrose, gota, fibromialgia etc., que é "antitumoral" e que "não tem contraindicações".
Suplementos não podem anunciar tratamento de doenças (regras da ANVISA), e dizer "sem contraindicações" pode levar alguém a usar sem orientação.
Por isso o site descreve o produto e os ingredientes sem prometer efeito sobre doenças e traz um aviso para consultar um profissional de saúde.

Alguns posts citam "colágeno tipo 2", mas o rótulo mostra só sucupira, cálcio e canela-de-velho. Por pedido do dono, o site lista os 4 ingredientes, com o colágeno tipo 2.

## Antes de publicar

1. Abra a loja na Nuvemshop (tirar a senha de "loja em construção"). Enquanto ela estiver fechada, o link de checkout cai na página de senha.
2. Confira se as formas de pagamento da Nuvemshop batem com `payment` (cartão em até 3x sem juros, débito e PIX) e se o desconto da Black Friday está configurado lá.
3. Domínio atual: `https://sucupirapoderoso.vercel.app`. Se mudar, troque em `index.html` (meta tags e JSON-LD), `robots.txt` e `sitemap.xml`. A imagem de prévia do WhatsApp (`assets/img/og-image.jpg`) usa esse endereço.

Envie tudo para a hospedagem, exceto `_originais/` e `.claude/`.
