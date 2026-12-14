# Resposta para colar no Claude sobre o mockup Renault Design

Gostei da direção visual e do nome Renault Design. A busca por descrição, as categorias, os cards com nome em português e nome técnico, o inspetor à direita, a pré-visualização por aparelho e as abas JSON/CSS/HTML estão no caminho certo.

Antes de implementar, ajuste estes pontos no planejamento e, se necessário, em um segundo mockup:

1. Separe claramente dois modos: **Biblioteca** e **Editor**.
   - Biblioteca: busca, categorias, filtros e grade de itens.
   - Editor: prévia grande no centro, inspetor de propriedades à direita e código em painel recolhível.
   - Não empilhe grade, prévia e código em uma página longa, porque isso não escala para 120 ou 300 itens.

2. Corrija a coerência do estado selecionado.
   - No mockup, a categoria aberta é Botões, mas o inspetor, a prévia e o código mostram Controle deslizante.
   - O item selecionado precisa estar destacado no card e pertencer ao contexto mostrado, ou a tela deve indicar claramente que o usuário entrou no editor daquele item.

3. Gere os controles pelo esquema de cada componente.
   - Para um controle deslizante, faltam valor mínimo, máximo, passo, valor atual, rótulos, marcas, orientação e cores separadas da trilha e do botão de arrastar.
   - Forma, sombra, transparência, fixo na tela e arrastar não devem aparecer automaticamente para todo item. Cada conceito declara quais propriedades aceita.

4. Trate tamanho com mais precisão.
   - O slider de tamanho deve ter campo numérico, unidade e limites adequados ao item.
   - Para o controle deslizante, largura, altura da área de toque, espessura da trilha e diâmetro do botão são medidas diferentes. “Altura 72 px” sozinho não descreve bem o componente.
   - A orientação de alvo mínimo de 44 px é boa, mas deve aparecer como alerta quando o tamanho escolhido ficar abaixo do recomendado.

5. Complete a escolha de cores.
   - Quero a grade de amostras recolhível que pedi, com paletas, cor personalizada e cores separadas quando o item tiver fundo, texto, borda, trilha ou botão.
   - Mostre verificação de contraste quando houver texto sobre fundo.

6. Melhore posição e arraste.
   - Mostre âncora e deslocamentos, por exemplo “base direita, 24 px da direita e 24 px da base”, em vez de depender só de coordenadas x/y.
   - Inclua guias, encaixe em grade e ajuste numérico por teclado.
   - Diferencie posição no fluxo, absoluta, fixa e sticky. Nem todo componente deve poder flutuar ou ser arrastado.

7. Reduza o peso do painel de código.
   - O código deve ficar recolhível ou em gaveta inferior, sem ocupar metade da tela durante a edição visual.
   - Evite dois botões iguais de Copiar JSON. Um deve copiar a aba ativa e o outro pode ser Salvar preset.
   - O JSON precisa de versão do esquema, id estável, variante, propriedades, posição responsiva, estados, acessibilidade e fontes. Use nomes de campos consistentes e documentados.

8. Prepare a biblioteca para crescer.
   - Inclua filtros por tipo, uso e contexto, ordenação, favoritos, recentes e coleções.
   - Os itens “em breve” podem existir no MVP, mas a estrutura já deve comportar os 120 itens atuais e crescer para cerca de 300 conceitos.

9. Mantenha a decisão de produto local.
   - Primeira fase local, em HTML autocontido, sem Supabase, Vercel, contas, backend, deploy ou dependência de internet.
   - “Editar online” significa editar ao vivo na tela e ver a prévia antes de copiar o código.
   - Presets ficam salvos no navegador, com exportação e importação em JSON.

Entregue agora o planejamento ajustado, o esquema de dados, um exemplo completo de registro e preset do botão Voltar ao topo e, se achar necessário, um segundo mockup separando Biblioteca e Editor. Pare antes de implementar e aguarde minha aprovação.
