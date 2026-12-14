# Prompt revisado para o Claude

Quero criar um aplicativo local profissional chamado provisoriamente **Atlas de Interface**: uma biblioteca visual e editável de componentes, blocos, padrões e seções de sites, para ajudar pessoas que não conhecem os nomes técnicos a escolher, personalizar e exportar elementos para os próprios sites.

Nesta primeira fase, ele deve rodar localmente no computador, sem Supabase, Vercel, contas de usuário, backend ou deploy. Quando eu falo em editar “online”, quero dizer editar ao vivo na tela: a pessoa muda forma, cor, tamanho, transparência e posição e vê imediatamente como o item vai ficar antes de copiar o código. Depois de validar o modelo local, eu decido se vale colocar na internet.

Use como base o repositório já selecionado nesta sessão. Antes de propor a arquitetura, leia a estrutura real do repositório e me diga quais arquivos, dados e tecnologias encontrou. Não presuma uma stack sem conferir.

## Objetivo do produto

O usuário deve conseguir:

1. Buscar um item por nome em português, nome em inglês ou descrição do problema. Exemplo: “seta para voltar ao início da página” deve encontrar **Voltar ao topo / Back to Top**.
2. Navegar por categorias e filtrar por tipo, uso, contexto, framework, licença e acessibilidade.
3. Ver uma prévia visual própria e interativa de cada item.
4. Abrir o item em uma área de edição com uma simulação de página em tamanhos de computador, tablet e celular.
5. Alterar características visuais e de comportamento e ver o resultado em tempo real.
6. Salvar suas versões como presets, duplicar, renomear, comparar, desfazer, refazer e restaurar o original.
7. Exportar a configuração escolhida em JSON versionado e também gerar HTML/CSS, React/Tailwind quando fizer sentido e um prompt pronto para outra IA ou plataforma aplicar o item no site.

## Banco de dados

Parta dos 120 itens já existentes no material do projeto, se eles estiverem no repositório. A primeira versão deve mirar cerca de 300 conceitos bem organizados, não milhares de itens repetidos.

Cada conceito deve existir uma única vez e conter, no mínimo:

- id estável;
- nome em português e nome técnico em inglês;
- sinônimos e termos de busca;
- tipo: componente, bloco, padrão, página, fluxo, layout, estado, movimento, token ou asset;
- categoria e família;
- descrição própria e curta;
- quando usar e quando evitar;
- anatomia, variantes e estados;
- comportamento, responsividade e acessibilidade;
- itens parecidos e a diferença prática;
- itens que combinam;
- esquema das propriedades editáveis;
- valores padrão;
- fontes e implementações relacionadas;
- licença e data de conferência de cada fonte;
- prompt curto e prompt completo.

Não copie catálogos, capturas, textos longos, ilustrações ou código pago de terceiros. As prévias devem ser próprias, em HTML, CSS ou SVG. Galerias externas servem apenas como referência e link.

Inclua uma camada brasileira para Pix, boleto, parcelamento, CEP, CPF/CNPJ, endereço, LGPD, gov.br e Libras.

## Editor visual

O editor deve gerar os controles a partir do esquema de propriedades de cada item, em vez de criar uma tela manual para cada componente.

Propriedades possíveis, conforme o item:

- variante e estado;
- texto, ícone e conteúdo de exemplo;
- cores de fundo, texto, borda e destaque;
- paleta de amostras em grade recolhível, seletor de cor personalizada e verificação de contraste;
- largura, altura, preenchimento, espaçamento, fonte, raio da borda, sombra e opacidade;
- sliders acompanhados de campo numérico e unidade;
- alinhamento e distribuição;
- comportamento no clique, hover, foco, abertura e fechamento;
- movimento, duração, curva de animação e alternativa com movimento reduzido;
- visibilidade por tamanho de tela;
- posição no fluxo, absoluta, fixa ou sticky, quando isso fizer sentido para o item.

Para itens posicionáveis, permita arrastar dentro da simulação da página. Mostre guias, encaixe em grade e âncoras como topo, base, esquerda, direita e centro. Salve a posição por âncora e deslocamento responsivo, não apenas por coordenadas absolutas em pixels. Também permita ajustar a posição por campos numéricos, para uso por teclado e precisão.

Nem todo item deve ser arrastável. Uma hero section, por exemplo, normalmente fica no fluxo da página. O esquema do item deve declarar quais propriedades ele aceita.

## Prévia

Use uma área de prévia própria, com molduras de computador, tablet e celular, zoom, fundo claro e escuro e simulação de rolagem quando necessário. Se usar iframe, ele deve ser isolado e seguro. Não crie um navegador próprio.

A prévia deve mostrar o item dentro de uma página de exemplo, para o usuário entender proporção, posição e relação com o restante do site.

## Persistência local

Separe duas camadas:

1. **Catálogo base:** versionado no repositório e incorporado ao aplicativo local, somente leitura durante o uso normal.
2. **Presets do usuário:** versões personalizadas salvas no navegador com IndexedDB ou localStorage, com exportação e importação em JSON para backup e transferência entre computadores.

Não crie conta no Supabase, Vercel ou serviço equivalente, não adicione backend, autenticação, sincronização ou deploy nesta fase. Também não coloque token do GitHub nem segredo no aplicativo.

O resultado preferencial é um HTML autocontido, sem CDN, fonte, imagem ou biblioteca externa, que abra localmente no navegador e funcione sem internet. Se a estrutura do repositório exigir arquivos-fonte separados durante o desenvolvimento, planeje uma etapa de geração do HTML final autocontido. Não dependa de buscar JSON local por `fetch`, porque isso pode falhar ao abrir o arquivo diretamente.

A arquitetura dos dados deve permitir uma eventual versão online no futuro sem refazer o catálogo, mas essa possibilidade não deve complicar o modelo local atual.

## Exportação

O JSON exportado deve ser uma especificação versionada, não apenas uma lista solta de cores e tamanhos. Ele deve identificar o conceito, a versão do esquema, a variante, as propriedades, a posição responsiva, os estados, a acessibilidade e as fontes.

Além do JSON, planeje exportação para:

- variáveis CSS;
- HTML e CSS;
- React com Tailwind, quando aplicável;
- prompt completo para Claude, outra IA ou plataforma de criação de sites.

## Experiência e visual

Quero algo profissional, bonito, rápido e fácil para quem não conhece os nomes técnicos. Evite visual genérico de dashboard. A busca e a prévia visual são o centro do produto.

A tela principal deve ter busca grande, categorias, filtros, grade visual de cards e alternância para lista compacta. Ao abrir um item, o editor deve mostrar biblioteca, prévia e inspetor de propriedades sem esconder o resultado.

Inclua favoritos, coleções por projeto, itens recentes, cesta de prompt para combinar vários itens e comparação entre itens parecidos.

Garanta acessibilidade: foco visível, navegação por teclado, nomes acessíveis, contraste, alvos de toque adequados e respeito a movimento reduzido.

## Skills

Use a hierarquia adequada sem acionar tudo ao mesmo tempo:

- `frontend-design` lidera a direção visual da tela nova;
- `web-design-guidelines` faz a auditoria final de acessibilidade e UX;
- `impeccable` entra somente se eu pedir crítica e polimento de uma tela já existente;
- testes de navegador entram na etapa de implementação, se a skill correspondente estiver instalada.

Se alguma skill não estiver disponível nesta sessão, diga isso e continue sem inventar que ela foi usada.

## Entrega desta primeira etapa

Nesta etapa, **não implemente ainda**. Entregue:

1. leitura do que existe no repositório;
2. brainstorm do produto, com ideias novas e riscos;
3. arquitetura recomendada do banco de dados local e da persistência no navegador, sem backend;
4. esquema de um registro e de um preset exportado, com um exemplo completo do botão Voltar ao topo;
5. mapa de telas e fluxo principal;
6. mockup visual da tela principal e do editor;
7. escopo do MVP, o que fica para depois e critérios de aceite;
8. perguntas objetivas somente sobre decisões que mudem a arquitetura.

Pare depois do planejamento e do mockup e aguarde minha aprovação antes de escrever código, criar arquivos, fazer commit, push, merge ou deploy.
