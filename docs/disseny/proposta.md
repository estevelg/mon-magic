# El Món Màgic: proposta de disseny i de noves funcionalitats

Això és un esbós per decidir. El disseny nou encara no s'ha aplicat al joc.

**Com mirar-ho:** obre `docs/disseny/esbos.html` al navegador (funciona sense connexió). La barra negra de dalt no és del joc: serveix per saltar de pantalla i de perfil. Prova els tres perfils (Infantil 3, 2n i 6è), perquè el món es veu diferent. Els nens i les dades són inventats, i en recarregar tot torna a començar.

![Abans i ara](captures/0-abans-i-ara.png)

## 1. Primer, un error que esborra progrés

**Ja està arreglat** (1-1-2027, amb proves automàtiques), igual que el botó 👧 tallat al mòbil. Queda explicat aquí perquè se sàpiga què passava.

**Què passava:** si una nena toca el seu perfil i, sense entrar a Números, Lletres ni Música, toca 👧 per tornar enrere, perd totes les estrelles i l'historial. Si abans havia jugat una altra nena, es queda amb les estrelles i l'historial de l'altra. Ho he reproduït dues vegades amb perfils de prova: un ha passat de 73 estrelles a 0, i un altre de 48 a 112, que eren les de l'altre perfil.

**Per què:** en sortir es desa l'estat de l'última partida, encara que no sigui d'aquest perfil (`showProfileScreen` crida `persistProfile`).

**Solució:** carregar les dades del perfil a l'estat quan s'entra al perfil (`startGame`), o bé no desar si no s'ha triat cap àrea. Són poques línies, més una prova. També corregeix que les estrelles surtin a 0 a la pantalla de triar àrea.

## 2. Què falla avui

| Problema | Què he vist |
|---|---|
| **No es pot canviar de jugadora al mòbil** | En una pantalla de 360 px, del botó 👧 només se'n veuen 4 píxels. |
| **La lletra depèn de cada aparell** | Es demana Comic Sans. On no hi és (Android, per exemple) surt una lletra genèrica. |
| **Textos que costen de llegir** | Blanc sobre verd, blau, rosa o lila: contrast d'entre 1,8 i 2,4, quan el mínim recomanat és 4,5. Hi ha textos d'11 i 12 px. |
| **Botons petits** | Icones de 38 px i la ✕ d'esborrar perfil de 26 px. Per a dits petits en calen 48 o més. |
| **Esborrar és massa a mà** | La ✕ és a la pantalla de les nenes, enganxada al seu nom. |
| **Tot pesa igual** | Targetes blanques dins d'una targeta blava dins d'una altra de blanca. Les tres àrees només es distingeixen per l'emoji. |
| **Poc espai aprofitat** | A la tauleta el joc ocupa mitja pantalla i la resta queda buida. Alguna paraula llarga, com «violoncel», surt del botó. |
| **Igual per a 3 anys que per a 12** | Mateixa mida, mateixos dibuixos i mateix to. |
| **Accessibilitat** | Perfils i àrees no es poden triar amb teclat, i no es respecta qui demana menys moviment. |

El pes no és cap problema: el joc actual són 62 KB comprimits i carrega de seguida.

## 3. La idea: un sol paisatge, tres mirades

El Món Màgic passa a ser un lloc de debò, de la muntanya al mar. Cada àrea hi té casa, color i forma.

| Àrea | Lloc | Color | Forma dels botons |
|---|---|---|---|
| **Música** | La vall de l'Eco, amb el campanar | Gerd `#A92850` | Tambor, ben rodona |
| **Lletres** | La fageda a la tardor, amb lletres a les fulles | Or `#F0B02B` i marró `#7A4106` | Fulla |
| **Números** | La cala, amb el far i les veles numerades | Blau mar `#0B6680` | Còdol |

**El mateix món creix amb elles**, i així els grans no el troben infantil:

![El món segons l'etapa](captures/1-mapa-per-etapa.png)

- **Infantil, paisatge:** de prop, tot gran, en lletra de pal i amb la pregunta llegida en veu alta.
- **1r a 4t, mapa:** el món sencer.
- **5è i 6è, atles:** el mateix lloc en mapa topogràfic, amb corbes de nivell i línies rectes. Sense confeti.

Cada nena el pot canviar als seus ajustos.

![La portada a l'ordinador](captures/2-perfils-escriptori.png)

**Tipografies** (lliures, llicència OFL, dins del fitxer: cap crida a servidors externs):

- **Andika** per llegir. Està feta per a primers lectors: la *a* i la *g* són com les que s'escriuen a mà, i la I, la l i l'1 no es confonen.
- **Mochiy Pop One** per als títols.
- **Playwrite ES** per a la lletra lligada d'escola.

Per defecte, lletra de pal a Infantil, lligada de 1r a 3r i impremta de 4t a 6è. Així es veu la partida a 2n (les altres captures són d'abans d'aquesta decisió):

![La partida amb lletra lligada](captures/6-lletra-lligada.png)

Totes tenen els accents, la ç i la l·l. Juntes pesen 50 KB. Els textos de les llicències són a `docs/disseny/fonts/`. Andika hi surt com a «Mon Text» perquè la seva llicència demana canviar el nom si es retalla la font.

**A la partida:**

- La mascota avança per un camí de 10 passos, en lloc d'una barra.
- El botó principal és sempre al mateix lloc, a baix.
- En respondre, la correcta es marca amb color i també amb ✓. Si no l'encerta, el color és groc suau, mai vermell, i es conserven els textos d'ara («Gairebé!»).
- En ordenar i tocar, es confirma amb «Ja està». Ara, en ordenar, l'última peça ja envia la resposta i no es pot rectificar.

![La partida](captures/3-partida-mobil.png)

![La partida a la tauleta](captures/4-partida-tauleta.png)

## 4. Funcionalitats, per prioritat

Esforç: **P** petit, **M** mitjà, **G** gran. «Funciona» vol dir que es pot provar a l'esbós.

| # | Què | Què aporta | A l'esbós | Esforç |
|---|---|---|---|---|
| **Primer** | | | | |
| 1 | **Què es treballa a cada curs** (zona de pares) | Saber què es pregunta i com | Funciona, amb 3 cursos | M |
| 2 | **Tipus de lletra:** pal, impremta o lligada | La mateixa lletra que a l'escola | Funciona | P |
| 3 | **Còpia del progrés:** desar-la i recuperar-la | No perdre-ho tot en canviar d'aparell | Funciona | P |
| 4 | **Tornem-hi:** repàs del que s'ha resistit | Practicar just el que costa | Funciona | M |
| **Després** | | | | |
| 5 | **Jugar sense connexió** i posar la icona a la pantalla d'inici | Cotxe, avió, casa els avis | Només descrit | P |
| 6 | **Tria un tema** | Practicar el rellotge si a classe fan el rellotge | Maquetat | P |
| 7 | **El quadern i les troballes** | Veure el camí fet | Funciona la vista; no s'actualitza jugant | M |
| 8 | **Informe per imprimir** | Parlar-ne amb la mestra | Funciona | P |
| **Més endavant** | | | | |
| 9 | **Temps de joc** posat pels pares | Acabar sense discussions | Maquetat: selector i comiat | M |

### Com és cadascuna i com es faria

**1. Què es treballa a cada curs.** A la zona de pares, les tres àrees amb entre 5 i 7 línies curtes: el tema, què es pregunta i com es respon (triar, tocar, ordenar, teclat o escoltar). Es pot mirar qualsevol curs sense canviar el de la nena. Si és el seu curs, cada tema diu «Ja ho domina», «Ho està practicant» o «Encara no ha sortit». Al mòbil es veu una àrea cada vegada, i a la tauleta apaïsada o l'ordinador, les tres de costat.
*Com:* una taula per curs i àrea amb `[tema, què, com, tipus]`, on `tipus` són les claus de `TYPE_LABELS` que hi corresponen i permeten calcular el progrés. Proposo «domina» a partir de 10 preguntes i un 80 % d'encerts. Cal que cada resposta desi també el curs: ara no es fa, i en passar de curs es barrejarien. Textos curts: uns 22 caràcters per al tema i 45 per a la descripció.

**2. Tipus de lletra.** *Com:* un atribut al `<body>` i una variable CSS. Compte amb una cosa: amb lletra de pal, els exercicis de majúscula i minúscula o d'ortografia s'han de quedar tal com són, perquè «a» no es converteixi en «A». L'esbós ja ho fa.

**3. Còpia del progrés.** *Com:* es baixa un fitxer amb el que hi ha a `localStorage` i es torna a carregar, comprovant-lo i demanant confirmació. Conté els noms dels perfils, i per tant s'ha de guardar com a cosa privada.

**4. Tornem-hi.** *Com:* es desen el tema i el nivell del que s'ha fallat, no la pregunta exacta. Així la pregunta surt amb números nous i es practica el concepte, no la memòria.

**5. Sense connexió.** *Com:* tres peces petites més al repositori (`manifest.json`, `sw.js` i icones). S'ha de vigilar que les versions noves arribin bé.

**6. Tria un tema.** *Com:* filtrar la bossa de generadors del curs per tipus.

**7. Quadern i troballes.** Cada tema amaga un objecte (petxina, gla, campana...) i es guanya practicant-lo 10 cops, encertant o no. Se sap què hi ha i com s'aconsegueix, i mai es perd. *Com:* un comptador per tema a cada perfil, perquè ara només es guarden les últimes 200 respostes.

![Quadern i zona de pares](captures/5-quadern-i-pares.png)

**8. Informe.** *Com:* la mateixa zona de pares amb un estil d'impressió.

**9. Temps de joc.** Quan s'acaba, es deixa acabar la ronda i surt un comiat amb el món de nit. No hi ha cap compte enrere. *Com:* minuts jugats avui a cada perfil. Sense PIN és una ajuda, no un bloqueig.

### Què descarto i per què

- **Ratxes diàries, premis a l'atzar i avisos per tornar:** són mecàniques de pressió.
- **Rànquing o comparació entre germanes:** tenen edats i cursos diferents.
- **Comptes, núvol i sincronització:** demanen servidor i dades de menors. La còpia en fitxer ho cobreix.
- **Botiga amb les estrelles:** convertiria aprendre en gastar.
- **Mode dislèxia amb una font especial:** no hi ha proves clares que aquestes fonts ajudin. Ajuda més tenir bona mida, espai i contrast, i això ja és per a tothom.

## 5. Com ho aplicaria

Cada fase es pot publicar sola i el joc funciona en tot moment.

1. **Arreglar:** ~~la pèrdua de progrés i el botó tallat al mòbil~~ (fet); falten contrastos i mides. No cal esperar el disseny nou.
2. **Base visual:** colors, tipografies, botons i la partida nova. Els exercicis i els rangs no es toquen.
3. **El món:** portada, mapa, mascotes i les tres mirades.
4. **Pares:** què es treballa, tipus de lletra, còpia del progrés i informe.
5. **Quadern, Tornem-hi, tria de tema i ús sense connexió.**
6. **Temps de joc**, si el vols.

Tot continua sent HTML, CSS i JavaScript sense compilar. El fitxer creixeria entre 120 i 150 KB. Per al gràfic de preguntes per setmana cal desar la data de cada resposta, que ara no es desa. I a les fonts s'hi han d'afegir els signes √, ≤ i ≥, que surten als cursos alts. Els emojis que surten *dins* dels exercicis es poden quedar: canviar-los tots és molta feina i es pot fer a poc a poc. Les mascotes són les vuit d'ara, redibuixades, i cap nena perd la seva. El crèdit del peu es manté.

En confirmar amb «Ja està» en els exercicis d'ordenar, caldrà adaptar la prova automàtica que simula els tocs.

## 6. Què has de decidir

1. **La direcció.** L'1-1-2027 es van comparar tres camins (`alternatives.html`) i van agradar el paisatge i la festa major. `barreja.html` és el prototip sencer que els ajunta, **aprovat i aplicat a `index.html`** el mateix dia, també amb el quadern, el repàs, triar tema i la zona de pares. Després, l'usuari va demanar l'ordre Números, Lletres, Música: al joc, Números és la muntanya i Música, el mar (al prototip és al revés):

   ![El país en festes](captures/7-pais-en-festes.png)

   - El món continua sent el paisatge, amb les tres mirades per edats.
   - El progrés d'una ronda és un castell: cada pregunta contestada hi suma algú, encertada o no, i no cau mai. La mascota fa d'enxaneta. Amb menys de deu preguntes, el castell té una altra forma.
   - Cada lloc té la seva colla (camisa pròpia) i, al final de la ronda, el seu poble en festes.
   - Els llocs on s'ha fet una ronda durant la setmana queden amb banderoles. Amb els tres, tot el país fa festa.
2. ~~Atles des de 5è, o des de 4t?~~ **Decidit: des de 5è.**
3. ~~Lletra per defecte~~ **Decidit:** pal a Infantil, lligada de 1r a 3r i impremta de 4t a 6è. Es pot canviar a cada perfil.
4. ~~Esborrar i reiniciar~~ **Fet:** només a la zona de pares, com al prototip.
5. **«Un 80 % en 10 preguntes» per dir «ja ho domina»**: aplicat així, es pot canviar.
6. **Vols el límit de temps?** És l'única funció que limita el joc.
7. ~~El nom~~ **Decidit:** «El Món Màgic», perquè ja hi ha lletres i música.
