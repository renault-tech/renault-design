# Banco de dados de componentes de interface

Pesquisa concluída em 14/12/2026, em 12 frentes: sistemas oficiais, acessibilidade, bibliotecas React/web, blocos prontos, padrões de UX, galerias, dados e dashboards, formulários e comércio, movimento, ícones e mídia, tokens e fontes brasileiras.

## Conclusão principal

O melhor caminho não é copiar um catálogo gigante da internet. É criar um **catálogo próprio de conceitos**, em português, ligando cada conceito às fontes e implementações que o representam.

Exemplo: o conceito **Voltar ao topo** existe uma única vez no banco. Ligados a ele ficam o nome em inglês, sinônimos, variantes, estados, regras de acessibilidade, exemplos de bibliotecas, referências visuais, licença de cada fonte e uma frase pronta para pedir ao Claude ou a outra plataforma.

Isso evita o problema dos catálogos com 3 mil, 12 mil ou 600 mil itens: muitos são repetições do mesmo componente com cores, autores e nomes diferentes.

## Tamanho recomendado

- **Base atual:** 120 itens do PDF.
- **Primeira versão útil:** cerca de 300 conceitos bem descritos.
- **Banco maduro:** 450 a 700 conceitos canônicos.
- **Variantes, estados e relações:** vários milhares de registros ligados.
- **Referências externas:** centenas de links qualificados, sem copiar capturas, textos ou código protegido.

Um banco com 500 conceitos certos, buscáveis em português e inglês, vale mais para criar sites do que 12 mil cards repetidos.

## O que a pesquisa encontrou

### 1. Fontes normativas e sistemas oficiais

Servem para definir nome, função, anatomia, estados e acessibilidade.

- Material Design 3: componentes, tokens, cor, tipografia e movimento.
- Apple Human Interface Guidelines: padrões nativos e Liquid Glass, mas conteúdo proprietário.
- Microsoft Fluent 2, IBM Carbon, Atlassian, Adobe Spectrum e Salesforce Lightning: interfaces corporativas, tabelas, formulários densos, status e tokens.
- Shopify Polaris: administração de lojas, produtos e pedidos.
- GOV.UK, U.S. Web Design System e gov.br: serviços públicos, formulários, erros, autenticação e acessibilidade.
- WAI-ARIA Authoring Practices Guide e WCAG 2.2: teclado, foco, nomes acessíveis e critérios testáveis.

### 2. Bibliotecas implementáveis

Servem para ligar o conceito a código e variantes reais.

- shadcn/ui: registry JSON, CLI, blocos e modelo excelente de registro estruturado.
- Radix UI: comportamento acessível sem visual pronto.
- Material UI, Ant Design, Chakra UI, Mantine, Bootstrap e daisyUI: catálogos amplos.
- PrimeReact e PrimeVue: fortes em tabelas empresariais, mas as linhas atuais mudaram de licença e não devem ser tratadas automaticamente como MIT.

### 3. Blocos e seções prontas

Servem para páginas completas e marketing.

- shadcn Blocks, Flowbite, Preline, HyperUI, Tailark, Magic UI e Aceternity UI.
- Shadcnblocks e 21st.dev têm escala grande, mas boa parte é paga ou tem licença por autor.
- Tailwind Plus fechou para novos clientes em 2026; deve ficar só como referência histórica de taxonomia.

### 4. Padrões de UX e produtos corporativos

Servem para fluxos e arquétipos de tela, não só peças isoladas.

- UI-Patterns.com: vocabulário problema e solução.
- PatternFly e AWS Cloudscape: consoles, recursos, tabelas e dashboards.
- SAP Fiori: list report, object page, worklist, overview page e analytical list page.
- Oracle Redwood: densidade, cartões, painéis e dados, com documentação pública limitada.

### 5. Galerias de referência visual

Servem para descobrir tendências e composições, não como fonte normativa.

- Mobbin, Refero, Land-book, Lapa Ninja, Awwwards, Page Flows, Unsection, SaaSFrame e Curated.
- Navbar Gallery, Footer Design e 404s são úteis para taxonomias de um elemento específico.
- API ou MCP de uma galeria não significa licença para copiar seu acervo. Guardar só metadados permitidos e links.

### 6. Dados, dashboards e gráficos

- TanStack Table: comportamento de tabela sem visual.
- AG Grid e AG Charts: recursos empresariais, separando Community MIT de Enterprise pago.
- Tremor e Tremor Blocks: KPIs e blocos analíticos.
- Recharts, Apache ECharts, D3, Observable Plot e Vega-Lite: gráficos, mapas, redes, funis, Sankey, heatmaps e pequenos múltiplos.

### 7. Formulários, autenticação e comércio

- Baymard: pesquisa forte de checkout, majoritariamente paga.
- Stripe, Shopify e Algolia: pagamento, checkout hospedado, busca e filtros, com acoplamento ao fornecedor.
- FIDO Passkey Central e OWASP: passkeys, MFA, recuperação e segurança.
- Falta uma camada brasileira própria para Pix, boleto, parcelamento, CEP, CPF/CNPJ, endereço e LGPD.

### 8. Movimento e microinterações

- Motion: springs, layout, gestos, presença e scroll em React.
- GSAP: timelines, pin, scrub, parallax e scroll storytelling. É gratuito inclusive comercialmente, mas não é MIT.
- Anime.js: stagger, SVG e timelines sem React.
- Lottie e dotLottie: loaders, sucesso, erro e estados vazios animados.
- Codrops: descoberta de efeitos, com licença e qualidade variáveis.

### 9. Ícones, ilustrações e mídia

- Lucide, Heroicons, Phosphor, Material Symbols, Tabler e Iconify.
- Simple Icons exige verificação de marca e licença por logotipo.
- unDraw e Storyset ajudam em conceitos de ilustração, mas não autorizam montar um acervo redistribuível.
- Unsplash, Pexels e Openverse exigem campo de licença, autor, atribuição e direitos separados.

### 10. Tokens, cor, tipografia e layout

- W3C Design Tokens 2025.10: modelo canônico de token, alias e tema.
- Style Dictionary: exportação para CSS, Tailwind, Figma e plataformas nativas.
- Radix Colors: escalas de 12 passos com papéis de uso.
- Open Props, Tailwind, Utopia e Material 3: espaçamento, grid, breakpoints, tipografia fluida e temas.

### 11. Brasil e português

- GovBR-DS: 41 Web Components e nomes de serviços brasileiros.
- WCAG 2.2 em português, eMAG, ABNT NBR 17225:2025 e Lei de Linguagem Simples.
- PO UI da TOTVS: biblioteca brasileira Angular sob MIT.
- Bold, GaYa/NatDS, Mondrian, NuDS e Itaú ajudam como referência, mas vários são internos ou têm documentação predominantemente em inglês.
- O banco precisa de um dicionário próprio pt-BR, porque as fontes misturam português, inglês e nomes de marca.

## Estrutura recomendada do banco

### Camada 1: conceitos canônicos

Um registro para cada ideia: botão, modal, drawer, hero, checkout, KPI, voltar ao topo.

Campos principais:

- identificador estável;
- nome em português;
- nome técnico em inglês;
- sinônimos e termos que a pessoa pode digitar;
- tipo: componente, bloco, padrão, página, layout, estado, movimento, token ou asset;
- categoria e família;
- descrição própria e curta;
- quando usar e quando não usar;
- anatomia;
- variantes;
- estados;
- comportamento;
- teclado, foco e acessibilidade;
- responsividade;
- movimento e alternativa com movimento reduzido;
- itens parecidos e diferença prática;
- itens que combinam;
- frase pronta para pedir;
- modelo de prompt mais completo.

### Camada 2: implementações

Liga o conceito a bibliotecas reais.

- fonte e URL;
- nome usado naquela biblioteca;
- framework;
- versão ou geração;
- data da conferência;
- acesso gratuito, pago ou com login;
- licença do código;
- licença da documentação, Figma, fonte, ícone e marca, quando forem diferentes;
- existência de registry JSON, API, MCP, GitHub, npm ou llms.txt.

### Camada 3: referências visuais

Liga o conceito a galerias e exemplos reais, guardando apenas metadados e link. A miniatura do aplicativo deve ser uma prévia própria, em wireframe, SVG ou CSS, e não uma captura copiada.

### Camada 4: assets e tokens

Ícones, ilustrações, fotos, animações, cores, tipografia, espaçamento, sombras, raios, breakpoints e temas. Cada asset precisa de autor, licença, atribuição e proibições.

## Categorias iniciais

1. Fundamentos e layout
2. Navegação
3. Ações
4. Formulários e entrada
5. Busca e filtros
6. Feedback e estados
7. Sobreposições: modal, drawer, popover e menus
8. Conteúdo e mídia
9. Dados, tabelas e dashboards
10. Gráficos e visualização
11. Marketing e landing pages
12. Comércio eletrônico
13. Autenticação, conta e permissões
14. Administração e SaaS
15. Governo e serviços públicos
16. Movimento e microinterações
17. Acessibilidade
18. Tokens e temas
19. Ícones, ilustrações e mídia
20. Páginas e fluxos completos

## Ideia do aplicativo HTML

Nome provisório: **Atlas de Interface**.

### Tela principal

- Busca grande no topo, aceitando português, inglês e descrição do problema. Exemplo: digitar “seta para subir a página” encontra **Voltar ao topo**.
- Grade visual de cards com prévia própria do componente.
- Filtros por tipo, categoria, uso, contexto, framework, licença, acessibilidade e movimento.
- Alternância entre grade visual e lista compacta.
- Ordenação por relevância, nome, categoria e itens mais usados.

### Detalhe do item

Ao clicar, abre um painel lateral com:

- prévia maior e, quando possível, demonstração interativa;
- nome em português e inglês;
- explicação objetiva;
- quando usar e quando evitar;
- variantes e estados;
- diferenças para itens parecidos;
- acessibilidade e teclado;
- comportamento no celular;
- fontes e implementações;
- licença e data de conferência;
- botão para copiar a frase pronta;
- botão para adicionar à cesta de prompt.

### Cesta de prompt

O recurso mais útil para o seu uso: selecionar vários itens e montar um pedido completo.

Exemplo: announcement bar + sticky header + hero + bento grid + pricing + FAQ + mega footer. O aplicativo gera um texto organizado com ordem, comportamento, estados, celular e acessibilidade, pronto para colar no Claude ou em outra plataforma.

### Recursos pessoais

- favoritos;
- coleções por projeto;
- itens recentes;
- notas próprias;
- importar e exportar JSON;
- funcionar offline em um HTML autocontido;
- busca rápida sem servidor na primeira versão.

## Regras de qualidade e licença

1. Descrições sempre escritas por nós, em português.
2. Não copiar capturas, ilustrações, textos longos ou código pago.
3. Licença registrada por artefato: código, documentação, Figma, fonte, ícone, imagem e marca podem ter regras diferentes.
4. Toda fonte com preço, escala, licença ou API carrega data de conferência.
5. Separar fonte normativa, biblioteca implementável, bloco pronto, padrão de UX, galeria, asset e conteúdo pago.
6. Item sem fonte confiável entra como rascunho, não como fato.
7. Nomes iguais em sistemas diferentes não são fundidos sem comparar significado.

## Plano de construção

### Etapa 1: migrar o PDF

Transformar os 120 itens em registros estruturados, mantendo nome, termo em inglês, explicação, frase pronta e diferenças entre parecidos. Criar prévias próprias em SVG/CSS.

### Etapa 2: fechar as lacunas

Adicionar cerca de 180 conceitos que faltam, principalmente:

- acessibilidade e foco;
- autenticação, passkeys, MFA e permissões;
- Pix, boleto, parcelamento, CEP e documentos brasileiros;
- busca instantânea e filtros avançados;
- dashboards, KPIs e tipos de gráfico;
- arquétipos corporativos e governamentais;
- movimento, scroll e microinterações;
- tokens, temas e layout;
- estados de erro, vazio, carregamento, sucesso e indisponibilidade;
- páginas e fluxos completos.

### Etapa 3: aplicativo de consulta

HTML autocontido com busca, filtros, grade visual, detalhe, favoritos, coleções e cesta de prompt.

### Etapa 4: crescimento controlado

Chegar a 450 a 700 conceitos, com implementações ligadas e revisão periódica de fontes, licenças e links.

## Minha recomendação

Começar com **300 conceitos muito bem organizados**, não com milhares de itens raspados. O valor do aplicativo estará em encontrar rápido, entender a diferença entre itens parecidos, ver uma prévia clara e sair com um prompt pronto.

A base técnica inicial pode ser um único arquivo JSON embutido no HTML. Quando o banco crescer, o mesmo formato pode migrar para arquivos JSON separados ou SQLite sem refazer o aplicativo.
