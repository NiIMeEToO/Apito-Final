# Apito Final

Apito Final é um site de futebol com tela inicial, carrossel, cartões, listas de times e jogadores, pesquisa por abas, contato, login e painel de acessibilidade. Foi feito em HTML, CSS e JavaScript puros, sem frameworks.
## Como abrir
Abra `index.html` no navegador.

## Arquivos
- `index.html`: estrutura das telas
- `style.css`: cores (variáveis), layout e temas claro/escuro
- `script.js`: rotas, pesquisa, carrossel, formulários e acessibilidade
# Passo a passo da construção:
1.	Planejamento. Escolhi o tema (futebol) e listei os itens obrigatórios do enunciado: cartões, abas de pesquisa, contato com formulário, carrossel, imagens, cartões explicativos, modo claro e escuro, rodapé, login e painel de acessibilidade.
2.	Paleta de cores. Defini verde gramado, amarelo de cartão e neutros esverdeados, com valores próprios para o modo escuro, e medi o contraste de cada par com a fórmula do WCAG.
3.	Variáveis no CSS. Declarei todas as cores como variáveis (--bg, --fg, --pitch, --card e outras) no seletor :root. Nenhum componente usa um código de cor direto.
4.	Temas. O modo escuro redefine as mesmas variáveis dentro de :root[data-theme="dark"] e de @media (prefers-color-scheme: dark). O JavaScript escreve data-theme na tag html quando o usuário escolhe Claro ou Escuro, e remove o atributo quando escolhe Sistema.
5.	Estrutura e telas. Fiz cada tela como uma div com a classe view. A função route() lê location.hash, mostra só a tela correspondente com o atributo hidden e marca o item atual do menu.
6.	Cartões e dados. Guardei jogadores, clubes e Copas em listas no JavaScript. A função cardHtml() gera o cartão de cada item, e acrescentar um item exige só uma linha na lista.
7.	Pesquisa, abas e filtros. As abas usam role="tab" e as setas do teclado. A busca remove acentos com normalize('NFD'), filtra a lista a cada tecla e atualiza o contador. As telas Times e Jogadores usam botões de filtro.
8.	Favoritos. O botão de favorito grava a lista no localStorage, dentro de try/catch para não quebrar se o navegador bloquear o armazenamento.
9.	Carrossel. Os quatro slides ficam lado a lado numa faixa, e o JavaScript desloca a faixa com translateX. Incluí setas, pontos, pausa, teclado e deslize no celular. As imagens são SVG desenhados no próprio código.
10.	Formulários. Contato e login usam o evento submit com preventDefault(). A validação mostra o erro abaixo do campo e leva o foco ao primeiro campo inválido. Nenhum dado é enviado a servidor.
11.	Painel de acessibilidade. Inclui tema, tamanho da fonte (de 80% a 150%, por uma variável de escala), alto contraste, espaçamento maior e redução de animações. As escolhas ficam guardadas no navegador.
12.	Análise de contraste. A tela “Contraste das cores” calcula a luminância relativa de cada par de cores do tema ativo e mostra a razão e o resultado em AA e AAA.
13.	Responsividade. Usei grid com auto-fill, flex-wrap e uma regra para telas de até 760 px, que empilha as colunas.
14.	Publicação. Subi os arquivos ao GitHub em commits por etapa e ativei o GitHub Pages na branch main.

# Apito Final

Apito Final ("Final Whistle") is a football website with a home screen, carousel, cards, team and player lists, tabbed search, contact, login, and an accessibility panel. It was built with plain HTML, CSS, and JavaScript, with no frameworks.
## How to open
Open `index.html` in your browser.

## Files
- `index.html`: structure of the screens
- `style.css`: colors (variables), layout, and light/dark themes
- `script.js`: routes, search, carousel, forms, and accessibility
# Step-by-step construction:
1. Planning. I chose the theme (football) and listed the required items from the assignment: cards, search tabs, a contact form, carousel, images, explanatory cards, light and dark modes, footer, login, and accessibility panel.
2. Color palette. I defined pitch green, card yellow, and greenish neutrals, with their own values for dark mode, and measured the contrast of each pair using the WCAG formula. 
3. CSS variables. I declared all colors as variables (--bg, --fg, --pitch, --card, and others) in the :root selector. No component uses a direct color code.
4. Themes. Dark mode redefines the same variables inside :root[data-theme="dark"] and @media (prefers-color-scheme: dark). JavaScript writes data-theme on the html tag when the user chooses Light or Dark, and removes the attribute when they choose System.
5. Structure and screens. I made each screen a div with the class view. The route() function reads location.hash, shows only the matching screen using the hidden attribute, and marks the current menu item.
6. Cards and data. I stored players, clubs, and World Cups in JavaScript lists. The cardHtml() function generates the card for each item, and adding an item takes just one line in the list.
7. Search, tabs, and filters. The tabs use role="tab" and the arrow keys. The search removes accents with normalize('NFD'), filters the list on every keystroke, and updates the counter. The Teams and Players screens use filter buttons.
8. Favorites. The favorite button saves the list to localStorage, inside a try/catch so nothing breaks if the browser blocks storage.
9. Carousel. The four slides sit side by side in a strip, and JavaScript shifts the strip with translateX. I included arrows, dots, pause, keyboard support, and swipe on mobile. The images are SVGs drawn in the code itself.
10. Forms. Contact and login use the submit event with preventDefault(). Validation shows the error below the field and moves focus to the first invalid field. No data is sent to a server.
11. Accessibility panel. It includes theme, font size (from 80% to 150%, via a scale variable), high contrast, larger spacing, and reduced motion. The choices are saved in the browser. 
12. Contrast analysis. The “Color contrast” screen calculates the relative luminance of each color pair in the active theme and shows the ratio and the AA and AAA results.
13. Responsiveness. I used grid with auto-fill, flex-wrap, and a rule for screens up to 760 px that stacks the columns.   
14. Publishing. I uploaded the files to GitHub in step-by-step commits and enabled GitHub Pages on the main branch.
