(function(){
    var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
    var root=document.documentElement;
    function store(k,v){try{if(v===undefined){return localStorage.getItem(k)}localStorage.setItem(k,v)}catch(e){return null}}
  
  
    /*  Idiomas (PT, EN, ES)  */
    /* O texto original em português é a chave do dicionário. Cada item é [pt, en, es]. */
    var LANGS={pt:'pt-BR',en:'en',es:'es'};
    var lang=store('af-lang');if(!LANGS[lang])lang='pt';
    var DICT={};
    [["Pular para o conteúdo","Skip to content","Saltar al contenido"],["Início","Home","Inicio"],["Times","Teams","Equipos"],["Jogadores","Players","Jugadores"],["Pesquisa","Search","Búsqueda"],["Contato","Contact","Contacto"],["Entrar","Sign in","Iniciar sesión"],["Acessibilidade","Accessibility","Accesibilidad"],["Idioma","Language","Idioma"],["Tema","Theme","Tema"],["Claro","Light","Claro"],["Escuro","Dark","Oscuro"],["Sistema","System","Sistema"],["Tamanho da fonte:","Font size:","Tamaño de la fuente:"],["Alto contraste","High contrast","Alto contraste"],["Espaçamento maior entre letras e linhas","Wider spacing between letters and lines","Mayor espaciado entre letras y líneas"],["Reduzir animações","Reduce animations","Reducir animaciones"],["Ver análise de contraste das cores","See the color contrast analysis","Ver el análisis de contraste de colores"],["Restaurar padrão","Restore defaults","Restablecer valores"],["Futebol brasileiro e mundial","Brazilian and world football","Fútbol brasileño y mundial"],["O jogo todo,","The whole game,","Todo el partido,"],["do apito inicial","from the opening whistle","desde el pitazo inicial"],["ao final","to the final whistle","hasta el pitazo final"],["Pesquise jogadores, clubes e Copas do Mundo, entenda as regras com cartões explicativos e guarde seus favoritos.","Search players, clubs and World Cups, learn the rules with explainer cards and save your favorites.","Busca jugadores, clubes y Mundiales, entiende las reglas con tarjetas explicativas y guarda tus favoritos."],["Pesquisar agora","Search now","Buscar ahora"],["Fale com a gente","Get in touch","Habla con nosotros"],["Jogo para lembrar · 30/06/2002","Match to remember · 06/30/2002","Partido para recordar · 30/06/2002"],["Brasil","Brazil","Brasil"],["Alemanha","Germany","Alemania"],["Yokohama. Ronaldo marcou os dois gols e o Brasil conquistou o pentacampeonato.","Yokohama. Ronaldo scored both goals and Brazil won its fifth World Cup.","Yokohama. Ronaldo marcó los dos goles y Brasil conquistó su quinto título mundial."],["Em destaque","Featured","Destacados"],["Quatro cenas do futebol. Use as setas ou os pontos para navegar.","Four scenes from football. Use the arrows or the dots to navigate.","Cuatro escenas del fútbol. Usa las flechas o los puntos para navegar."],["O campo: 105 × 68 metros","The pitch: 105 × 68 meters","La cancha: 105 × 68 metros"],["Medidas usadas em jogos internacionais. A área do gol mede 5,5 m e a grande área, 16,5 m.","Dimensions used in international matches. The goal area measures 5.5 m and the penalty area, 16.5 m.","Medidas usadas en partidos internacionales. El área chica mide 5,5 m y el área grande, 16,5 m."],["A bola, 32 gomos","The ball, 32 panels","El balón, 32 paneles"],["O desenho clássico de 12 pentágonos e 20 hexágonos marcou as Copas do Mundo por décadas.","The classic design of 12 pentagons and 20 hexagons marked World Cups for decades.","El diseño clásico de 12 pentágonos y 20 hexágonos marcó los Mundiales durante décadas."],["Brasil, cinco estrelas","Brazil, five stars","Brasil, cinco estrellas"],["1958, 1962, 1970, 1994 e 2002. É a única seleção presente em todas as edições da Copa do Mundo masculina.","1958, 1962, 1970, 1994 and 2002. It is the only national team to have played in every edition of the men's World Cup.","1958, 1962, 1970, 1994 y 2002. Es la única selección presente en todas las ediciones del Mundial masculino."],["A torcida","The fans","La hinchada"],["O Maracanã recebeu mais de 170 mil pessoas na final de 1950. Hoje a capacidade é menor, perto de 78 mil lugares.","The Maracanã held more than 170,000 people in the 1950 final. Today its capacity is smaller, around 78,000 seats.","El Maracaná recibió a más de 170 mil personas en la final de 1950. Hoy su capacidad es menor, cerca de 78 mil asientos."],["Pausar","Pause","Pausar"],["Reproduzir","Play","Reproducir"],["Cartões do dia","Cards of the day","Tarjetas del día"],["Perfis para começar a explorar. Marque com a estrela os que você quer guardar.","Profiles to start exploring. Mark the ones you want to keep with the star.","Perfiles para empezar a explorar. Marca con la estrella los que quieras guardar."],["Entenda o jogo","Understand the game","Entiende el juego"],["Quatro dúvidas que aparecem em toda roda de torcedores.","Four questions that come up among every group of fans.","Cuatro dudas que aparecen en toda reunión de hinchas."],["Impedimento","Offside","Fuera de juego"],["O atacante está em posição irregular quando, no momento do passe, está mais perto da linha de gol adversária do que a bola e do que o penúltimo defensor. Estar na posição só vira falta se ele participar da jogada. Não existe impedimento em cobrança de lateral, escanteio ou tiro de meta.","An attacker is in an offside position when, at the moment the ball is played to him, he is closer to the opponent's goal line than both the ball and the second-to-last defender. Being in that position is only an offence if he takes part in the play. There is no offside from a throw-in, corner kick or goal kick.","El atacante está en posición de fuera de juego cuando, en el momento del pase, está más cerca de la línea de gol rival que el balón y que el penúltimo defensor. Estar en esa posición solo es falta si participa en la jugada. No hay fuera de juego en saques de banda, tiros de esquina ni saques de meta."],["Pênalti","Penalty","Penal"],["Marcado para falta cometida dentro da grande área. A bola fica na marca, a 11 metros do gol, e só o goleiro defende. Na decisão por pênaltis, cada time faz cinco cobranças alternadas e, se persistir o empate, segue em pares.","Awarded for a foul committed inside the penalty area. The ball is placed on the spot, 11 meters from the goal, and only the goalkeeper defends. In a penalty shootout, each team takes five alternating kicks and, if the tie persists, it continues in pairs.","Se sanciona por una falta cometida dentro del área grande. El balón se coloca en el punto de penal, a 11 metros del arco, y solo defiende el portero. En la tanda de penales, cada equipo ejecuta cinco tiros alternados y, si persiste el empate, se sigue de a pares."],["Esquema 4-3-3","The 4-3-3 formation","Esquema 4-3-3"],["Quatro defensores, três meio-campistas e três atacantes. Os números indicam a quantidade de jogadores por setor, sem contar o goleiro. Dá amplitude ao ataque e exige que os meias ajudem na marcação.","Four defenders, three midfielders and three forwards. The numbers show how many players are in each line, not counting the goalkeeper. It gives the attack width and requires the midfielders to help with marking.","Cuatro defensores, tres mediocampistas y tres delanteros. Los números indican la cantidad de jugadores por línea, sin contar al portero. Da amplitud al ataque y exige que los volantes ayuden en la marca."],["Árbitro de vídeo. Revisa apenas quatro tipos de lance: gol, pênalti, cartão vermelho direto e erro de identidade. A decisão em campo continua sendo do árbitro principal, que pode olhar o monitor na beira do campo.","Video assistant referee. It reviews only four kinds of incident: goals, penalties, direct red cards and mistaken identity. The decision on the field remains with the main referee, who can look at the monitor beside the pitch.","Árbitro de video. Revisa solo cuatro tipos de jugada: gol, penal, tarjeta roja directa y error de identidad. La decisión en el campo sigue siendo del árbitro principal, que puede mirar el monitor al costado de la cancha."],["Números que contam história","Numbers that tell a story","Números que cuentan historia"],["títulos mundiais do Brasil","World Cup titles for Brazil","títulos mundiales de Brasil"],["gols de Ronaldo em Copas","World Cup goals by Ronaldo","goles de Ronaldo en Mundiales"],["prêmios de melhor do mundo para Marta","best-in-the-world awards for Marta","premios a la mejor del mundo para Marta"],["distância da marca do pênalti","distance of the penalty spot","distancia del punto de penal"],["Clubes do Brasil e do mundo, com títulos e história. Filtre por região e marque os seus favoritos.","Clubs from Brazil and around the world, with titles and history. Filter by region and mark your favorites.","Clubes de Brasil y del mundo, con títulos e historia. Filtra por región y marca tus favoritos."],["Craques de todas as épocas. Filtre pela posição em campo e marque os seus favoritos.","Stars of every era. Filter by position on the pitch and mark your favorites.","Cracks de todas las épocas. Filtra por posición en la cancha y marca tus favoritos."],["Escolha uma aba, digite parte do nome e os resultados aparecem enquanto você escreve.","Choose a tab, type part of the name and the results appear as you write.","Elige una pestaña, escribe parte del nombre y los resultados aparecen mientras escribes."],["Clubes","Clubs","Clubes"],["Copas","World Cups","Mundiales"],["Buscar","Search","Buscar"],["Mostrar","Show","Mostrar"],["Ocultar","Hide","Ocultar"],["Todos","All","Todos"],["Só favoritos","Favorites only","Solo favoritos"],["Sugira um jogador, aponte um erro ou mande uma ideia de seção. Todos os campos com asterisco são obrigatórios.","Suggest a player, point out a mistake or send an idea for a section. All fields marked with an asterisk are required.","Sugiere un jugador, señala un error o envía una idea de sección. Todos los campos con asterisco son obligatorios."],["Esta página é um projeto acadêmico. O formulário valida os dados no seu navegador e não envia a mensagem a nenhum servidor.","This page is an academic project. The form validates the data in your browser and does not send the message to any server.","Esta página es un proyecto académico. El formulario valida los datos en tu navegador y no envía el mensaje a ningún servidor."],["Nome *","Name *","Nombre *"],["E-mail *","Email *","Correo electrónico *"],["E-mail","Email","Correo electrónico"],["Assunto","Subject","Asunto"],["Sugestão de conteúdo","Content suggestion","Sugerencia de contenido"],["Erro em uma informação","Error in some information","Error en una información"],["Outro","Other","Otro"],["Mensagem *","Message *","Mensaje *"],["Enviar mensagem","Send message","Enviar mensaje"],["Com a conta você mantém seus favoritos ligados ao seu nome e personaliza o site.","With an account you keep your favorites linked to your name and personalize the site.","Con la cuenta mantienes tus favoritos ligados a tu nombre y personalizas el sitio."],["Demonstração: qualquer e-mail válido e senha com 6 ou mais caracteres entram. Nada é enviado nem guardado além do nome exibido neste navegador.","Demo: any valid email and a password with 6 or more characters will sign you in. Nothing is sent, and nothing is stored beyond the displayed name in this browser.","Demostración: entra cualquier correo válido con una contraseña de 6 o más caracteres. No se envía nada ni se guarda más que el nombre mostrado en este navegador."],["Senha","Password","Contraseña"],[", você está dentro.",", you are signed in.",", sesión iniciada."],["Seus favoritos aparecem na aba Pesquisa, no filtro “Só favoritos”.","Your favorites appear in the Search tab, under the “Favorites only” filter.","Tus favoritos aparecen en la pestaña Búsqueda, con el filtro “Solo favoritos”."],["Sair","Sign out","Cerrar sesión"],["Contraste das cores","Color contrast","Contraste de colores"],["Razões calculadas na hora, com as cores do tema que está ativo agora. Troque o tema no painel de acessibilidade e a tabela se atualiza. A meta do WCAG 2.2 é 4,5:1 para texto comum (nível AA), 3:1 para texto grande e componentes, e 7:1 para o nível AAA.","Ratios calculated on the spot, using the colors of the theme that is active right now. Change the theme in the accessibility panel and the table updates. The WCAG 2.2 target is 4.5:1 for regular text (level AA), 3:1 for large text and components, and 7:1 for level AAA.","Razones calculadas al momento, con los colores del tema activo ahora. Cambia el tema en el panel de accesibilidad y la tabla se actualiza. La meta de WCAG 2.2 es 4,5:1 para texto normal (nivel AA), 3:1 para texto grande y componentes, y 7:1 para el nivel AAA."],["Pares de cor usados no site","Color pairs used on the site","Pares de colores usados en el sitio"],["Uso","Use","Uso"],["Amostra","Sample","Muestra"],["Razão","Ratio","Razón"],["AA texto","AA text","Texto AA"],["AAA texto","AAA text","Texto AAA"],["Psicologia das cores aplicada","Applied color psychology","Psicología del color aplicada"],["Verde gramado","Grass green","Verde césped"],["Campo e confiança","Pitch and trust","Cancha y confianza"],["Remete ao gramado, a ar livre e a equilíbrio. É a cor principal de botões, abas e rodapé.","Evokes the grass, the outdoors and balance. It is the main color of buttons, tabs and the footer.","Remite al césped, al aire libre y al equilibrio. Es el color principal de botones, pestañas y pie de página."],["Amarelo cartão","Card yellow","Amarillo tarjeta"],["Atenção e energia","Attention and energy","Atención y energía"],["É a cor do cartão de advertência. Fica reservada para chamadas e destaques, sempre com texto escuro por cima.","It is the color of the caution card. It is reserved for calls to action and highlights, always with dark text on top.","Es el color de la tarjeta de advertencia. Se reserva para llamadas y destacados, siempre con texto oscuro encima."],["Neutros esverdeados","Greenish neutrals","Neutros verdosos"],["Leitura longa","Long reading","Lectura larga"],["Branco e preto puros cansam a vista. Fundos e textos com leve tom verde mantêm contraste alto com mais conforto.","Pure white and pure black tire the eyes. Backgrounds and text with a slight green tint keep contrast high with more comfort.","El blanco y el negro puros cansan la vista. Fondos y textos con un leve tono verde mantienen el contraste alto con más comodidad."],["Site de futebol feito como projeto final da disciplina Desenvolvimento de Interfaces.","Football website built as the final project for the Interface Development course.","Sitio de fútbol hecho como proyecto final de la asignatura Desarrollo de Interfaces."],["Navegar","Navigate","Navegar"],["Análise de contraste","Contrast analysis","Análisis de contraste"],["Navegação por teclado","Keyboard navigation","Navegación por teclado"],["Tema claro e escuro","Light and dark theme","Tema claro y oscuro"],["Dados de futebol de caráter ilustrativo; confira em fontes oficiais. Projeto acadêmico, sem fins comerciais.","Football data is illustrative; check it against official sources. Academic project, not for profit.","Los datos de fútbol son ilustrativos; compruébalos en fuentes oficiales. Proyecto académico, sin fines comerciales."],["Apito Final, página inicial","Apito Final, home page","Apito Final, página de inicio"],["Principal","Main","Principal"],["Diminuir fonte","Decrease font size","Reducir fuente"],["Fonte padrão","Default font size","Fuente predeterminada"],["Aumentar fonte","Increase font size","Aumentar fuente"],["Final da Copa de 2002","2002 World Cup final","Final del Mundial de 2002"],["Imagens em destaque","Featured images","Imágenes destacadas"],["Campo de futebol visto de cima, com linhas brancas sobre o gramado","Football pitch seen from above, with white lines on the grass","Cancha de fútbol vista desde arriba, con líneas blancas sobre el césped"],["Bola de futebol branca e preta sobre fundo amarelo","Black and white football on a yellow background","Balón de fútbol blanco y negro sobre fondo amarillo"],["Taça dourada sobre fundo verde escuro","Golden trophy on a dark green background","Copa dorada sobre fondo verde oscuro"],["Arquibancada de estádio com torcedores em fileiras coloridas","Stadium stand with fans in colorful rows","Tribuna de estadio con hinchas en filas de colores"],["Slide anterior","Previous slide","Diapositiva anterior"],["Próximo slide","Next slide","Siguiente diapositiva"],["Filtrar times por região","Filter teams by region","Filtrar equipos por región"],["Filtrar jogadores por posição","Filter players by position","Filtrar jugadores por posición"],["Tipo de pesquisa","Search type","Tipo de búsqueda"],["Ex.: Marta, Palmeiras, 1970","E.g.: Marta, Palmeiras, 1970","Ej.: Marta, Palmeiras, 1970"],["Jogador","Player","Jugador"],["Clube","Club","Club"],["Copa","World Cup","Mundial"],["★ Favorito","★ Favorite","★ Favorito"],["☆ Favoritar","☆ Add favorite","☆ Marcar favorito"],["Nenhum resultado. Tente outra palavra ou limpe o filtro de favoritos.","No results. Try another word or clear the favorites filter.","Sin resultados. Prueba otra palabra o quita el filtro de favoritos."],["Internacional","International","Internacional"],["Goleiro","Goalkeeper","Portero"],["Defensor","Defender","Defensor"],["Meio-campista","Midfielder","Mediocampista"],["Atacante","Forward","Delantero"],["Ponta-direita","Right winger","Extremo derecho"],["Lateral-direito","Right-back","Lateral derecho"],["Meia","Attacking midfielder","Mediapunta"],["Informe seu nome com pelo menos 2 letras.","Enter your name with at least 2 letters.","Escribe tu nombre con al menos 2 letras."],["Digite um e-mail válido, como nome@exemplo.com.","Enter a valid email, such as name@example.com.","Escribe un correo válido, como nombre@ejemplo.com."],["Escreva uma mensagem com pelo menos 10 caracteres.","Write a message with at least 10 characters.","Escribe un mensaje con al menos 10 caracteres."],["Digite um e-mail válido.","Enter a valid email.","Escribe un correo válido."],["A senha precisa ter 6 ou mais caracteres.","The password must have 6 or more characters.","La contraseña debe tener 6 o más caracteres."],["Texto principal sobre fundo","Main text on background","Texto principal sobre el fondo"],["Texto secundário sobre fundo","Secondary text on background","Texto secundario sobre el fondo"],["Texto secundário sobre cartão","Secondary text on card","Texto secundario sobre la tarjeta"],["Texto de botão primário","Primary button text","Texto del botón principal"],["Verde de destaque (links) sobre fundo","Highlight green (links) on background","Verde de acento (enlaces) sobre el fondo"],["Texto do cartão amarelo","Yellow card text","Texto de la tarjeta amarilla"],["Mensagem de erro sobre fundo","Error message on background","Mensaje de error sobre el fondo"],["Anel de foco sobre fundo","Focus ring on background","Anillo de foco sobre el fondo"],["Passa","Pass","Cumple"],["Falha","Fail","Falla"],["Não","No","No"],["Seleção Brasileira","Brazil national team","Selección brasileña"],["Campeão em 1958, 1962 e 1970","Champion in 1958, 1962 and 1970","Campeón en 1958, 1962 y 1970"],["Único jogador a vencer três Copas do Mundo. Fez seu primeiro gol em Copa aos 17 anos.","The only player to win three World Cups. He scored his first World Cup goal at 17.","Único jugador en ganar tres Mundiales. Marcó su primer gol en un Mundial a los 17 años."],["6 vezes melhor do mundo","Six-time world's best","Seis veces la mejor del mundo"],["Eleita melhor jogadora do mundo pela FIFA de 2006 a 2010 e em 2018. Maior artilheira da história das Copas Femininas.","Named FIFA world player of the year from 2006 to 2010 and in 2018. Top scorer in the history of the Women's World Cup.","Elegida mejor jugadora del mundo por la FIFA de 2006 a 2010 y en 2018. Máxima goleadora en la historia de los Mundiales Femeninos."],["Pentacampeão em 2002","World Cup winner in 2002","Campeón del mundo en 2002"],["Artilheiro da Copa de 2002 com 8 gols e dono de 15 gols em Copas, recorde brasileiro.","Top scorer of the 2002 World Cup with 8 goals and holder of 15 World Cup goals, a Brazilian record.","Goleador del Mundial de 2002 con 8 goles y dueño de 15 goles en Mundiales, récord brasileño."],["Campeão em 1958 e 1962","Champion in 1958 and 1962","Campeón en 1958 y 1962"],["Driblador lendário. Na Copa de 1962, assumiu o protagonismo após a lesão de Pelé.","Legendary dribbler. At the 1962 World Cup he took the lead after Pelé's injury.","Regateador legendario. En el Mundial de 1962 asumió el protagonismo tras la lesión de Pelé."],["Capitão do penta","Captain of the fifth title","Capitán del pentacampeonato"],["Disputou três finais seguidas de Copa (1994, 1998, 2002) e ergueu a taça em 2002.","He played three consecutive World Cup finals (1994, 1998, 2002) and lifted the trophy in 2002.","Disputó tres finales consecutivas de Mundial (1994, 1998, 2002) y levantó la copa en 2002."],["7 Copas do Mundo","7 World Cups","7 Mundiales"],["Jogou sete edições da Copa do Mundo Feminina, entre 1995 e 2019.","She played seven editions of the Women's World Cup, between 1995 and 2019.","Jugó siete ediciones del Mundial Femenino, entre 1995 y 2019."],["Campeão em 2022","Champion in 2022","Campeón en 2022"],["Levou a Argentina ao título no Catar e foi eleito melhor jogador do torneio.","He led Argentina to the title in Qatar and was voted best player of the tournament.","Llevó a Argentina al título en Catar y fue elegido el mejor jugador del torneo."],["Ídolo rubro-negro","Red-and-black idol","Ídolo rojinegro"],["Principal craque do Flamengo campeão da Libertadores e do Mundial de 1981.","Star of the Flamengo team that won the 1981 Libertadores and World Club title.","Principal figura del Flamengo campeón de la Libertadores y del Mundial de Clubes de 1981."],["Campeão em 1994","Champion in 1994","Campeón en 1994"],["Goleiro do tetra. Na semifinal de 1998, defendeu dois pênaltis contra a Holanda.","Goalkeeper of the fourth title. In the 1998 semifinal he saved two penalties against the Netherlands.","Portero del tetracampeonato. En la semifinal de 1998 atajó dos penales contra Países Bajos."],["Maior artilheiro da seleção masculina","Top scorer for the men's national team","Máximo goleador de la selección masculina"],["Passou os 77 gols de Pelé pela seleção em 2023. Campeão olímpico em 2016.","Passed Pelé's 77 goals for the national team in 2023. Olympic champion in 2016.","Superó los 77 goles de Pelé con la selección en 2023. Campeón olímpico en 2016."],["Madri, Espanha","Madrid, Spain","Madrid, España"],["Barcelona, Espanha","Barcelona, Spain","Barcelona, España"],["Mundial: 2000 e 2012","Club World Cup: 2000 and 2012","Mundial de Clubes: 2000 y 2012"],["Campeão mundial em 1981. Tem uma das maiores torcidas do país.","World champion in 1981. It has one of the largest fan bases in the country.","Campeón mundial en 1981. Tiene una de las mayores hinchadas del país."],["Venceu o primeiro Mundial de Clubes da FIFA, em 2000, disputado no Brasil.","Won the first FIFA Club World Cup, in 2000, played in Brazil.","Ganó el primer Mundial de Clubes de la FIFA, en 2000, disputado en Brasil."],["Bicampeão seguido da Libertadores em 2020 e 2021 e tetracampeão em 2026, contra o Estudiantes.","Back-to-back Libertadores champion in 2020 and 2021 and four-time champion in 2026, against Estudiantes.","Bicampeón consecutivo de la Libertadores en 2020 y 2021 y tetracampeón en 2026, contra Estudiantes."],["Clube de Pelé. Bicampeão mundial em 1962 e 1963.","Pelé's club. Two-time world champion in 1962 and 1963.","El club de Pelé. Bicampeón mundial en 1962 y 1963."],["Tricampeão da Libertadores e três vezes campeão mundial.","Three-time Libertadores champion and three-time world champion.","Tricampeón de la Libertadores y tres veces campeón mundial."],["Campeão mundial em 1983, com gol de Renato Gaúcho.","World champion in 1983, with a goal by Renato Gaúcho.","Campeón mundial en 1983, con gol de Renato Gaúcho."],["Recordista da Liga dos Campeões","Record holder in the Champions League","Máximo ganador de la Liga de Campeones"],["É o clube com mais títulos da principal competição europeia.","It is the club with the most titles in Europe's top competition.","Es el club con más títulos de la principal competición europea."],["Clube de Messi por 17 anos","Messi's club for 17 years","El club de Messi durante 17 años"],["Messi estreou no time principal em 2004 e saiu em 2021.","Messi debuted in the first team in 2004 and left in 2021.","Messi debutó en el primer equipo en 2004 y se fue en 2021."],["Libertadores: 6 títulos","Libertadores: 6 titles","Libertadores: 6 títulos"],["Um dos maiores campeões da Libertadores, com a torcida da La Bombonera.","One of the biggest Libertadores champions, with the fans of La Bombonera.","Uno de los mayores campeones de la Libertadores, con la hinchada de La Bombonera."],["Uruguai","Uruguay","Uruguay"],["Suécia","Sweden","Suecia"],["México","Mexico","México"],["Estados Unidos","United States","Estados Unidos"],["Coreia e Japão","Korea and Japan","Corea y Japón"],["Catar","Qatar","Catar"],["Primeira Copa","First World Cup","Primer Mundial"],["Primeiro título do Brasil","Brazil's first title","Primer título de Brasil"],["Tri brasileiro","Brazil's third title","Tri brasileño"],["Tetra","Fourth title","Tetracampeonato"],["Penta","Fifth title","Pentacampeonato"],["Copa em casa","World Cup at home","Mundial en casa"],["Primeira Copa no Oriente Médio","First World Cup in the Middle East","Primer Mundial en Medio Oriente"],["Campeão: Uruguai","Champion: Uruguay","Campeón: Uruguay"],["Campeão: Brasil","Champion: Brazil","Campeón: Brasil"],["Campeã: Alemanha","Champion: Germany","Campeona: Alemania"],["Campeã: Argentina","Champion: Argentina","Campeona: Argentina"],["Treze seleções disputaram. O Uruguai venceu a Argentina na final, em Montevidéu.","Thirteen national teams took part. Uruguay beat Argentina in the final, in Montevideo.","Participaron trece selecciones. Uruguay venció a Argentina en la final, en Montevideo."],["O “Maracanazo”: o Uruguai virou o jogo contra o Brasil diante de quase 200 mil pessoas, segundo registros da época.","The “Maracanazo”: Uruguay turned the match around against Brazil in front of nearly 200,000 people, according to records from the time.","El “Maracanazo”: Uruguay dio vuelta el partido contra Brasil ante casi 200 mil personas, según registros de la época."],["Pelé tinha 17 anos. O Brasil bateu a Suécia por 5 a 2 na final.","Pelé was 17. Brazil beat Sweden 5–2 in the final.","Pelé tenía 17 años. Brasil venció a Suecia por 5 a 2 en la final."],["Brasil 4 × 1 Itália. O Brasil ficou com a taça Jules Rimet definitivamente.","Brazil 4 × 1 Italy. Brazil kept the Jules Rimet trophy for good.","Brasil 4 × 1 Italia. Brasil se quedó definitivamente con la copa Jules Rimet."],["Primeira final decidida nos pênaltis. Brasil 0 (3) × (2) 0 Itália.","First final decided on penalties. Brazil 0 (3) × (2) 0 Italy.","Primera final decidida por penales. Brasil 0 (3) × (2) 0 Italia."],["Brasil 2 × 0 Alemanha, com dois gols de Ronaldo.","Brazil 2 × 0 Germany, with two goals by Ronaldo.","Brasil 2 × 0 Alemania, con dos goles de Ronaldo."],["A Alemanha venceu o Brasil por 7 a 1 na semifinal, em Belo Horizonte.","Germany beat Brazil 7–1 in the semifinal, in Belo Horizonte.","Alemania venció a Brasil por 7 a 1 en la semifinal, en Belo Horizonte."],["Final de 3 a 3 contra a França e vitória argentina nos pênaltis.","A 3–3 final against France and an Argentine win on penalties.","Final 3 a 3 contra Francia y victoria argentina en los penales."]].forEach(function(r){DICT[r[0]]={en:r[1],es:r[2]}});
    function tr(s){
      if(lang==='pt')return s;
      var k=s.replace(/\s+/g,' ').trim();if(!k)return s;
      var e=DICT[k];if(e)return e[lang];
      var m,en=lang==='en';
      if((m=k.match(/^(\d+) resultados?$/)))return m[1]+' '+(en?(m[1]==='1'?'result':'results'):(m[1]==='1'?'resultado':'resultados'));
      if((m=k.match(/^(\d+) itens?(?: em “(.+)”)?$/))){var n=+m[1];return n+' '+(en?(n===1?'item':'items'):(n===1?'elemento':'elementos'))+(m[2]?(en?' in “':' en “')+tr(m[2])+'”':'')}
      if((m=k.match(/^Olá, (.+)$/)))return (en?'Hello, ':'Hola, ')+m[1];
      if((m=k.match(/^Favoritar (.+)$/)))return en?'Favorite '+tr(m[1]):'Marcar '+tr(m[1])+' como favorito';
      if((m=k.match(/^Ir para o slide (\d+)$/)))return (en?'Go to slide ':'Ir a la diapositiva ')+m[1];
      if((m=k.match(/^(\d+) de (\d+)$/)))return en?m[1]+' of '+m[2]:k;
      if((m=k.match(/^(\d+),(\d+):1$/)))return en?m[1]+'.'+m[2]+':1':k;
      if((m=k.match(/^fundado em (\d+)$/)))return (en?'founded in ':'fundado en ')+m[1];
      if((m=k.match(/^Obrigado, (.+?)\. Sua mensagem passou pela validação\. Como este é um projeto de demonstração, ela não foi enviada a ninguém\.$/)))
        return en?'Thank you, '+m[1]+'. Your message passed validation. Since this is a demo project, it was not sent to anyone.':'Gracias, '+m[1]+'. Tu mensaje pasó la validación. Como este es un proyecto de demostración, no se envió a nadie.';
      if(k.indexOf(' · ')>0)return k.split(' · ').map(tr).join(' · ');
      return s;
    }
    var txtMap=new WeakMap(),attrMap=new WeakMap(),ATTRS=['aria-label','placeholder','title','alt'];
    function translateDom(rootEl){
      var w=document.createTreeWalker(rootEl,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
        var t=n.parentNode&&n.parentNode.nodeName;
        return (t==='SCRIPT'||t==='STYLE'||!n.nodeValue.trim())?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
      var list=[],n;while((n=w.nextNode()))list.push(n);
      list.forEach(function(node){
        var rec=txtMap.get(node),cur=node.nodeValue;
        if(!rec||(cur!==rec.orig&&cur!==rec.out))rec={orig:cur,out:cur};
        var m=rec.orig.match(/^(\s*)([\s\S]*?)(\s*)$/),out=m[1]+tr(m[2])+m[3];
        if(out!==cur)node.nodeValue=out;
        rec.out=out;txtMap.set(node,rec);
      });
      $$('[aria-label],[placeholder],[title],[alt]',rootEl).forEach(function(el){
        var rec=attrMap.get(el)||{};
        ATTRS.forEach(function(a){
          if(!el.hasAttribute(a))return;
          var cur=el.getAttribute(a),r=rec[a];
          if(!r||(cur!==r.orig&&cur!==r.out))r={orig:cur,out:cur};
          var out=tr(r.orig);if(out!==cur)el.setAttribute(a,out);
          r.out=out;rec[a]=r;
        });
        attrMap.set(el,rec);
      });
    }
    var i18nPending=false,i18nCfg={childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS},i18nObs=null;
    function i18nRun(){
      if(i18nObs)i18nObs.disconnect();
      translateDom(document.body);
      if(i18nObs)i18nObs.observe(document.body,i18nCfg);
    }
    function setLang(l){
      if(!LANGS[l])return;
      lang=l;store('af-lang',l);root.lang=LANGS[l];
      $$('[data-lang-set]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.langSet===lang)});
      renderResults();route();i18nRun();
    }
    function initI18n(){
      root.lang=LANGS[lang];
      $$('[data-lang-set]').forEach(function(b){
        b.setAttribute('aria-pressed',b.dataset.langSet===lang);
        b.addEventListener('click',function(){setLang(b.dataset.langSet)});
      });
      i18nObs=new MutationObserver(function(){
        if(i18nPending)return;i18nPending=true;
        requestAnimationFrame(function(){i18nPending=false;i18nRun()});
      });
      i18nRun();
    }
  
    /*  Torcida (arte do slide 4) */
    var crowd=$('#crowd'),cols=['#F2C200','#fff','#4FCB84','#8CB4FF','#E4572E'],h='';
    for(var r=0;r<9;r++){for(var c=0;c<40;c++){var x=10+c*20+(r%2)*8,y=20+r*27;h+='<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+cols[(c*7+r*3)%cols.length]+'" opacity=".9"/>'}}
    crowd.innerHTML=h;
  
    /*  Acessibilidade  */
    var st={theme:store('af-theme')||'system',scale:parseFloat(store('af-scale'))||1,contrast:store('af-contrast')==='1',spacing:store('af-spacing')==='1',motion:store('af-motion')==='1'};
    function apply(){
      if(st.theme==='system')root.removeAttribute('data-theme');else root.setAttribute('data-theme',st.theme);
      root.style.setProperty('--scale',st.scale);
      if(st.contrast)root.setAttribute('data-contrast','high');else root.removeAttribute('data-contrast');
      root.style.setProperty('--ls',st.spacing?'.04em':'0');root.style.setProperty('--ws',st.spacing?'.12em':'0');
      document.body.style.lineHeight=st.spacing?'1.9':'';
      if(st.motion)root.setAttribute('data-motion','off');else root.removeAttribute('data-motion');
      $$('[data-theme-set]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.themeSet===st.theme)});
      $('#sizeOut').textContent=Math.round(st.scale*100)+'%';
      $('#optContrast').checked=st.contrast;$('#optSpacing').checked=st.spacing;$('#optMotion').checked=st.motion;
      store('af-theme',st.theme);store('af-scale',String(st.scale));store('af-contrast',st.contrast?'1':'0');store('af-spacing',st.spacing?'1':'0');store('af-motion',st.motion?'1':'0');
      syncAuto();requestAnimationFrame(renderContrast);
    }
    var panel=$('#a11yPanel'),tg=$('#a11yToggle');
    function openPanel(o){panel.hidden=!o;tg.setAttribute('aria-expanded',o)}
    tg.addEventListener('click',function(){openPanel(panel.hidden)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){openPanel(false);tg.focus()}});
    document.addEventListener('click',function(e){if(!panel.hidden&&!panel.contains(e.target)&&e.target!==tg)openPanel(false)});
    $$('[data-theme-set]').forEach(function(b){b.addEventListener('click',function(){st.theme=b.dataset.themeSet;apply()})});
    $('#sizeUp').addEventListener('click',function(){st.scale=Math.min(1.5,Math.round((st.scale+.1)*10)/10);apply()});
    $('#sizeDown').addEventListener('click',function(){st.scale=Math.max(.8,Math.round((st.scale-.1)*10)/10);apply()});
    $('#sizeReset').addEventListener('click',function(){st.scale=1;apply()});
    $('#optContrast').addEventListener('change',function(e){st.contrast=e.target.checked;apply()});
    $('#optSpacing').addEventListener('change',function(e){st.spacing=e.target.checked;apply()});
    $('#optMotion').addEventListener('change',function(e){st.motion=e.target.checked;apply()});
    $('#a11yReset').addEventListener('click',function(){st={theme:'system',scale:1,contrast:false,spacing:false,motion:false};apply()});
    $('#a11yLink').addEventListener('click',function(){openPanel(false)});
    var mq=window.matchMedia('(prefers-color-scheme: dark)');
    (mq.addEventListener?mq.addEventListener('change',function(){requestAnimationFrame(renderContrast)}):0);
  
    /*  Contraste (WCAG 2.x)  */
    function lum(rgb){var a=rgb.map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}
    function toRGB(css){var p=document.createElement('span');p.style.color=css;document.body.appendChild(p);var c=getComputedStyle(p).color;document.body.removeChild(p);var m=c.match(/[\d.]+/g);return m.slice(0,3).map(Number)}
    function ratio(a,b){var l1=lum(a),l2=lum(b),hi=Math.max(l1,l2),lo=Math.min(l1,l2);return (hi+.05)/(lo+.05)}
    var pairs=[['Texto principal sobre fundo','--fg','--bg'],['Texto secundário sobre fundo','--muted','--bg'],['Texto secundário sobre cartão','--muted','--surface'],['Texto de botão primário','--pitch-fg','--pitch'],['Verde de destaque (links) sobre fundo','--pitch','--bg'],['Texto do cartão amarelo','--card-fg','--card'],['Mensagem de erro sobre fundo','--danger','--bg'],['Anel de foco sobre fundo','--focus','--bg']];
    function renderContrast(){
      var body=$('#contrastBody');if(!body)return;
      var cs=getComputedStyle(root);
      body.innerHTML=pairs.map(function(p){
        var f=toRGB('var('+p[1]+')'),b=toRGB('var('+p[2]+')'),r=ratio(f,b);
        var aa=r>=4.5,aaa=r>=7;
        return '<tr><th scope="row" style="text-transform:none;letter-spacing:0;font-size:1rem;color:inherit">'+p[0]+'</th>'+
          '<td><span class="sw" style="color:var('+p[1]+');background:var('+p[2]+')">Aa</span></td>'+
          '<td class="num">'+r.toFixed(2).replace('.',',')+':1</td>'+
          '<td class="'+(aa?'pass':'fail')+'">'+(aa?'Passa':'Falha')+'</td>'+
          '<td class="'+(aaa?'pass':'fail')+'">'+(aaa?'Passa':'Não')+'</td></tr>';
      }).join('');
    }
  
    /*  Dados  */
    var data={
      jogadores:[
        {n:'Pelé',s:'Atacante · Santos',t:'Campeão em 1958, 1962 e 1970',d:'Único jogador a vencer três Copas do Mundo. Fez seu primeiro gol em Copa aos 17 anos.'},
        {n:'Marta',s:'Atacante · Seleção Brasileira',t:'6 vezes melhor do mundo',d:'Eleita melhor jogadora do mundo pela FIFA de 2006 a 2010 e em 2018. Maior artilheira da história das Copas Femininas.'},
        {n:'Ronaldo',s:'Atacante · Inter, Barcelona, Real Madrid',t:'Pentacampeão em 2002',d:'Artilheiro da Copa de 2002 com 8 gols e dono de 15 gols em Copas, recorde brasileiro.'},
        {n:'Garrincha',s:'Ponta-direita · Botafogo',t:'Campeão em 1958 e 1962',d:'Driblador lendário. Na Copa de 1962, assumiu o protagonismo após a lesão de Pelé.'},
        {n:'Cafu',s:'Lateral-direito · Roma, Milan',t:'Capitão do penta',d:'Disputou três finais seguidas de Copa (1994, 1998, 2002) e ergueu a taça em 2002.'},
        {n:'Formiga',s:'Meio-campista · Seleção Brasileira',t:'7 Copas do Mundo',d:'Jogou sete edições da Copa do Mundo Feminina, entre 1995 e 2019.'},
        {n:'Lionel Messi',s:'Atacante · Barcelona, PSG, Inter Miami',t:'Campeão em 2022',d:'Levou a Argentina ao título no Catar e foi eleito melhor jogador do torneio.'},
        {n:'Zico',s:'Meia · Flamengo',t:'Ídolo rubro-negro',d:'Principal craque do Flamengo campeão da Libertadores e do Mundial de 1981.'},
        {n:'Taffarel',s:'Goleiro · Internacional, Parma',t:'Campeão em 1994',d:'Goleiro do tetra. Na semifinal de 1998, defendeu dois pênaltis contra a Holanda.'},
        {n:'Neymar',s:'Atacante · Santos, Barcelona, PSG',t:'Maior artilheiro da seleção masculina',d:'Passou os 77 gols de Pelé pela seleção em 2023. Campeão olímpico em 2016.'}
      ],
      clubes:[
        {n:'Flamengo',s:'Rio de Janeiro · fundado em 1895',t:'Libertadores: 1981, 2019, 2022, 2025',d:'Campeão mundial em 1981. Tem uma das maiores torcidas do país.'},
        {n:'Corinthians',s:'São Paulo · fundado em 1910',t:'Mundial: 2000 e 2012',d:'Venceu o primeiro Mundial de Clubes da FIFA, em 2000, disputado no Brasil.'},
        {n:'Palmeiras',s:'São Paulo · fundado em 1914',t:'Libertadores: 1999, 2020, 2021, 2026',d:'Bicampeão seguido da Libertadores em 2020 e 2021 e tetracampeão em 2026, contra o Estudiantes.'},
        {n:'Santos',s:'Santos · fundado em 1912',t:'Libertadores: 1962, 1963, 2011',d:'Clube de Pelé. Bicampeão mundial em 1962 e 1963.'},
        {n:'São Paulo',s:'São Paulo · fundado em 1930',t:'Libertadores: 1992, 1993, 2005',d:'Tricampeão da Libertadores e três vezes campeão mundial.'},
        {n:'Grêmio',s:'Porto Alegre · fundado em 1903',t:'Libertadores: 1983, 1995, 2017',d:'Campeão mundial em 1983, com gol de Renato Gaúcho.'},
        {n:'Real Madrid',s:'Madri, Espanha · fundado em 1902',t:'Recordista da Liga dos Campeões',d:'É o clube com mais títulos da principal competição europeia.'},
        {n:'Barcelona',s:'Barcelona, Espanha · fundado em 1899',t:'Clube de Messi por 17 anos',d:'Messi estreou no time principal em 2004 e saiu em 2021.'},
        {n:'Boca Juniors',s:'Buenos Aires, Argentina · fundado em 1905',t:'Libertadores: 6 títulos',d:'Um dos maiores campeões da Libertadores, com a torcida da La Bombonera.'}
      ],
      copas:[
        {n:'1930 · Uruguai',s:'Primeira Copa',t:'Campeão: Uruguai',d:'Treze seleções disputaram. O Uruguai venceu a Argentina na final, em Montevidéu.'},
        {n:'1950 · Brasil',s:'Maracanã',t:'Campeão: Uruguai',d:'O “Maracanazo”: o Uruguai virou o jogo contra o Brasil diante de quase 200 mil pessoas, segundo registros da época.'},
        {n:'1958 · Suécia',s:'Primeiro título do Brasil',t:'Campeão: Brasil',d:'Pelé tinha 17 anos. O Brasil bateu a Suécia por 5 a 2 na final.'},
        {n:'1970 · México',s:'Tri brasileiro',t:'Campeão: Brasil',d:'Brasil 4 × 1 Itália. O Brasil ficou com a taça Jules Rimet definitivamente.'},
        {n:'1994 · Estados Unidos',s:'Tetra',t:'Campeão: Brasil',d:'Primeira final decidida nos pênaltis. Brasil 0 (3) × (2) 0 Itália.'},
        {n:'2002 · Coreia e Japão',s:'Penta',t:'Campeão: Brasil',d:'Brasil 2 × 0 Alemanha, com dois gols de Ronaldo.'},
        {n:'2014 · Brasil',s:'Copa em casa',t:'Campeã: Alemanha',d:'A Alemanha venceu o Brasil por 7 a 1 na semifinal, em Belo Horizonte.'},
        {n:'2022 · Catar',s:'Primeira Copa no Oriente Médio',t:'Campeã: Argentina',d:'Final de 3 a 3 contra a França e vitória argentina nos pênaltis.'}
      ]
    };
    var favs=[];try{favs=JSON.parse(store('af-favs')||'[]')}catch(e){favs=[]}
    function key(k,n){return k+':'+n}
    function cardHtml(k,it){
      var f=favs.indexOf(key(k,it.n))>-1,tag={jogadores:'Jogador',clubes:'Clube',copas:'Copa'}[k];
      return '<article class="card"><span class="tag'+(k==='clubes'?' green':'')+'">'+tag+'</span><h3>'+it.n+'</h3><p><strong>'+it.t+'</strong></p><p>'+it.d+'</p>'+
        '<div class="meta"><span>'+it.s+'</span><button type="button" class="fav" data-fk="'+key(k,it.n)+'" aria-pressed="'+f+'" aria-label="Favoritar '+it.n+'">'+(f?'★ Favorito':'☆ Favoritar')+'</button></div></article>';
    }
    function bindFav(scope){
      $$('.fav',scope).forEach(function(b){b.addEventListener('click',function(){
        var k=b.dataset.fk,i=favs.indexOf(k);if(i>-1)favs.splice(i,1);else favs.push(k);
        store('af-favs',JSON.stringify(favs));
        var on=favs.indexOf(k)>-1;b.setAttribute('aria-pressed',on);b.textContent=on?'★ Favorito':'☆ Favoritar';
        $$('.fav[data-fk="'+k.replace(/"/g,'\\"')+'"]').forEach(function(o){o.setAttribute('aria-pressed',on);o.textContent=on?'★ Favorito':'☆ Favoritar'});
        if($('#onlyFav').value==='fav')renderResults();
      })});
    }
    $('#featured').innerHTML=cardHtml('jogadores',data.jogadores[0])+cardHtml('jogadores',data.jogadores[1])+cardHtml('clubes',data.clubes[0])+cardHtml('copas',data.copas[5]);
    bindFav($('#featured'));
  
    /*  Pesquisa com abas  */
    var kind='jogadores';
    function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
    function renderResults(){
      var q=norm($('#q').value.trim()),only=$('#onlyFav').value==='fav';
      var list=data[kind].filter(function(it){
        var pt=it.n+' '+it.s+' '+it.t+' '+it.d,all=pt+' '+[it.n,it.s,it.t,it.d].map(tr).join(' ');
        var hit=!q||norm(all).indexOf(q)>-1;
        return hit&&(!only||favs.indexOf(key(kind,it.n))>-1);
      });
      var g=$('#resGrid');
      g.innerHTML=list.length?list.map(function(it){return cardHtml(kind,it)}).join(''):'<div class="empty">Nenhum resultado. Tente outra palavra ou limpe o filtro de favoritos.</div>';
      g.style.display=list.length?'':'block';
      $('#count').textContent=list.length+(list.length===1?' resultado':' resultados');
      bindFav(g);
    }
    var tabs=$$('[role=tab]');
    function selectTab(t,focus){
      tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});
      kind=t.dataset.k;$('#resultados').setAttribute('aria-labelledby',t.id);if(focus)t.focus();renderResults();
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){selectTab(t)});
      t.addEventListener('keydown',function(e){
        var n=null;if(e.key==='ArrowRight')n=tabs[(i+1)%tabs.length];else if(e.key==='ArrowLeft')n=tabs[(i+tabs.length-1)%tabs.length];else if(e.key==='Home')n=tabs[0];else if(e.key==='End')n=tabs[tabs.length-1];
        if(n){e.preventDefault();selectTab(n,true)}
      });
    });
    $('#q').addEventListener('input',renderResults);$('#onlyFav').addEventListener('change',renderResults);
    renderResults();
  
    /*  Páginas Times e Jogadores  */
    var posMap={'Ponta-direita':'Atacante','Lateral-direito':'Defensor','Meia':'Meio-campista'};
    function posOf(it){var p=it.s.split(' · ')[0];return posMap[p]||p}
    function regOf(it){return /Espanha|Argentina/.test(it.s)?'Internacional':'Brasil'}
    function setupBrowse(k,prefix,opts,fn){
      var chips=$('#'+prefix+'Chips'),grid=$('#'+prefix+'Grid'),cnt=$('#'+prefix+'Count'),cur='Todos';
      chips.innerHTML=['Todos'].concat(opts).map(function(o){return '<button type="button" class="chip" data-v="'+o+'" aria-pressed="'+(o===cur)+'">'+o+'</button>'}).join('');
      function render(){
        var list=data[k].filter(function(it){return cur==='Todos'||fn(it)===cur});
        grid.innerHTML=list.map(function(it){return cardHtml(k,it)}).join('');
        cnt.textContent=list.length+(list.length===1?' item':' itens')+(cur==='Todos'?'':' em “'+cur+'”');
        bindFav(grid);
      }
      $$('.chip',chips).forEach(function(b){b.addEventListener('click',function(){cur=b.dataset.v;$$('.chip',chips).forEach(function(x){x.setAttribute('aria-pressed',x===b)});render()})});
      render();
    }
    setupBrowse('clubes','times',['Brasil','Internacional'],regOf);
    setupBrowse('jogadores','jog',['Goleiro','Defensor','Meio-campista','Atacante'],posOf);
  
    /*  Carrossel  */
    var slides=$$('.slide'),idx=0,timer=null,paused=false,track=$('#track'),dots=$('#dots');
    slides.forEach(function(_,i){var b=document.createElement('button');b.className='dot';b.type='button';b.setAttribute('aria-label','Ir para o slide '+(i+1));b.addEventListener('click',function(){go(i)});dots.appendChild(b)});
    function go(i){
      idx=(i+slides.length)%slides.length;track.style.transform='translateX(-'+idx*100+'%)';
      $$('.dot').forEach(function(d,j){d.setAttribute('aria-current',j===idx)});
      slides.forEach(function(s,j){s.setAttribute('aria-hidden',j!==idx);$$('a,button',s).forEach(function(x){x.tabIndex=j===idx?0:-1})});
    }
    function autoplayAllowed(){return !paused&&!st.motion&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches}
    function syncAuto(){
      clearInterval(timer);timer=null;
      var pp=$('#playPause');if(!pp)return;
      var allowed=autoplayAllowed();
      pp.textContent=allowed?'Pausar':'Reproduzir';pp.setAttribute('aria-pressed',!allowed);
      track.setAttribute('aria-live',allowed?'off':'polite');
      if(allowed)timer=setInterval(function(){go(idx+1)},6000);
    }
    $('#prev').addEventListener('click',function(){go(idx-1)});
    $('#next').addEventListener('click',function(){go(idx+1)});
    $('#playPause').addEventListener('click',function(){
      if(st.motion||window.matchMedia('(prefers-reduced-motion: reduce)').matches){st.motion=false;paused=false;apply();return}
      paused=!paused;syncAuto();
    });
    var car=$('.carousel');
    car.addEventListener('focusin',function(){clearInterval(timer)});
    car.addEventListener('focusout',function(){syncAuto()});
    car.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){go(idx-1)}else if(e.key==='ArrowRight'){go(idx+1)}});
    var sx=null;car.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
    car.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(idx+(dx<0?1:-1));sx=null});
    go(0);
  
    /*  Formulários  */
    function setErr(input,msgEl,msg){msgEl.textContent=msg;if(msg)input.setAttribute('aria-invalid','true');else input.removeAttribute('aria-invalid')}
    var mailRe=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    $('#contactForm').addEventListener('submit',function(e){
      e.preventDefault();var ok=true,first=null;
      var n=$('#cNome'),m=$('#cMail'),g=$('#cMsg');
      function chk(el,err,bad,msg){if(bad){setErr(el,err,msg);ok=false;if(!first)first=el}else setErr(el,err,'')}
      chk(n,$('#eNome'),n.value.trim().length<2,'Informe seu nome com pelo menos 2 letras.');
      chk(m,$('#eMail'),!mailRe.test(m.value.trim()),'Digite um e-mail válido, como nome@exemplo.com.');
      chk(g,$('#eMsg'),g.value.trim().length<10,'Escreva uma mensagem com pelo menos 10 caracteres.');
      var okBox=$('#cOk');
      if(!ok){okBox.hidden=true;first.focus();return}
      okBox.hidden=false;okBox.textContent='Obrigado, '+n.value.trim().split(' ')[0]+'. Sua mensagem passou pela validação. Como este é um projeto de demonstração, ela não foi enviada a ninguém.';
      e.target.reset();
    });
    var user=store('af-user');
    function renderUser(){
      var li=$('#loginLink');
      $('#loginForm').hidden=!!user;$('#logged').hidden=!user;
      if(user){li.textContent=user;$('#loggedName').textContent='Olá, '+user}else li.textContent='Entrar';
    }
    $('#loginForm').addEventListener('submit',function(e){
      e.preventDefault();var m=$('#lMail'),p=$('#lPass'),ok=true,first=null;
      if(!mailRe.test(m.value.trim())){setErr(m,$('#eLMail'),'Digite um e-mail válido.');ok=false;first=m}else setErr(m,$('#eLMail'),'');
      if(p.value.length<6){setErr(p,$('#eLPass'),'A senha precisa ter 6 ou mais caracteres.');ok=false;first=first||p}else setErr(p,$('#eLPass'),'');
      if(!ok){first.focus();return}
      var nm=m.value.split('@')[0];user=nm.charAt(0).toUpperCase()+nm.slice(1);store('af-user',user);p.value='';renderUser();$('#logout').focus();
    });
    $('#logout').addEventListener('click',function(){user=null;try{localStorage.removeItem('af-user')}catch(e){}renderUser();$('#lMail').focus()});
    $('#showPass').addEventListener('click',function(){var p=$('#lPass'),on=p.type==='password';p.type=on?'text':'password';this.textContent=on?'Ocultar':'Mostrar';this.setAttribute('aria-pressed',on)});
  
    /*  Rotas por hash - */
    var titles={inicio:'Início',times:'Times',jogadores:'Jogadores',pesquisa:'Pesquisa',contato:'Contato',login:'Entrar',acessibilidade:'Contraste das cores'};
    function route(){
      var h=(location.hash||'#inicio').slice(1);if(!titles[h])h='inicio';
      $$('.view').forEach(function(v){v.hidden=v.id!=='v-'+h});
      $$('[data-nav]').forEach(function(a){if(a.dataset.nav===h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
      document.title='Apito Final · '+tr(titles[h]);
      if(h==='acessibilidade')renderContrast();
    }
    window.addEventListener('hashchange',function(){route();window.scrollTo(0,0);$('#conteudo').focus({preventScroll:true})});
    renderUser();apply();route();initI18n();
  })();
