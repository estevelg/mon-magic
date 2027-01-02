# CLAUDE.md — Context del projecte "El Món Màgic"

> Aquest fitxer el llegeix Claude Code automàticament en obrir el projecte.
> Conté tot el context perquè puguis continuar el treball on el vam deixar.

## Què és això

Un joc educatiu de matemàtiques en **català**. Es deia
"El Món Màgic dels Números" fins al 2027-01-01. Va néixer per a les dues filles de
l'usuari (una acabant Infantil-3 i l'altra acabant 1r de Primària) i des del
2026-07-13 cada perfil tria el seu **curs** — d'Infantil 3 (P3) fins a 6è de
Primària — amb l'itinerari de continguts corresponent (vegeu el punt 2). Des del
2026-07-14 hi ha **tres àrees**: Números 🔢 (matemàtiques), Lletres 📚 (llengua
catalana, punt 12) i Música 🎵 (punt 13); es trien en una pantalla després del
perfil, i cada àrea té el seu nivell adaptatiu. El 2026-07-26, arran de la
queixa que hi havia poca varietat, s'hi van afegir **91 reptes nous** (33 de
mates, 30 de lletres i 28 de música), **tres formats de resposta** més enllà de
triar una opció (punt 14) i bancs de dades molt més grans.

Tot el joc viu en un únic fitxer estàtic: **`index.html`** (HTML + CSS + JS vanilla, sense
frameworks ni backend). Funciona obrint el fitxer directament al navegador.

## Estat actual (on ho vam deixar)

El joc ja té implementat:

1. **Selecció de perfils** ("Qui juga avui?"): cada nena crea un perfil amb nom,
   mascota (emoji) i **curs** (`i3`, `i4`, `i5`, `p1`…`p6`). Els perfils antics
   amb grup d'edat es migren sols en carregar (petits→`i4`, grans→`p1`) i el curs
   es pot canviar en qualsevol moment des de la zona de pares.
2. **Itinerari curricular per curs** (LOMLOE: RD 95/2022 d'Infantil i RD 157/2022
   de Primària; a Catalunya, Decret 175/2022). El RD organitza per cicles; aquí es
   reparteix per cursos de manera progressiva. La font de veritat és el mapa
   `GENS` d'`index.html` (una llista de generadors per curs, amb els rangs de cada
   nivell adaptatiu com a paràmetres). Resum:
   - **I3**: comptar i buscar números fins a 3/4/5, on n'hi ha més, colors, formes
     bàsiques, gran/petit, patrons, quin és diferent, toca el color, el dau
     (subitització) i trens llarg/curt. 2-3 opcions de resposta. Des del
     2026-07-26: on és (dins/fora i a dalt/a baix), quin és igual, toca'ls tots i
     ordena els grups de menys a més.
     +2027-01-01: dia i nit, i què va primer.
   - **I4**: el conjunt "petits" original (comptar fins a 10, sumes/restes visuals
     petites, formes, colors, patrons, gran/petit, busca el número, problemes ≤10)
     més els reptes de varietat afegits el 2026-07-13: quin és diferent, toca el
     color, el dau i trens llarg/curt. 2-3 opcions. Des del 2026-07-26: on és,
     toca'ls tots, ordenar grups, el nombre d'abans i el de després (≤10) i sumar
     els punts de dos daus.
     +2027-01-01: primer/segon/últim, la balança (què pesa més) i ordenar una
     història.
   - **I5**: comptar fins a 20 (també amb distractors barrejats), sumes/restes
     visuals ≤10, ordenar 3 nombres ≤10, seqüències +1, busca el número fins a 15,
     més quin és diferent, toca el color, el dau i trens llarg/curt. Des del
     2026-07-26: abans i després (≤20), quants en falten per arribar al total,
     ordenar 4 nombres tocant-los, toca'ls tots i els dos daus.
     +2027-01-01: ordinals, mesurar amb blocs, ordenar una història i el robot
     que segueix fletxes.
   - **1r (`p1`)**: el conjunt "grans" original (especificació exacta a
     `docs/prompt-original.md`, amb dos canvis demanats per l'usuari el 2027-01-01:
     nombres fins a 199 al nivell 3 en lloc de 99, i "Quantes en queden?" amb els
     femenins): sumes/restes ≤20 sense portar, incògnita, dobles/meitats, comparar ≤199, seqüències, geometria, rellotge en punt,
     ordenar, problemes d'un pas, monedes senceres. El 2026-07-26 s'hi van
     **afegir** (sense tocar cap dels anteriors) quatre reptes que ja eren al
     temari de 1r: descomposició en desenes i unitats d'11 a 20 (hi faltava),
     abans i després (ara fins a 199), ordenar nombres tocant-los i sumes/restes amb
     teclat numèric, amb els mateixos rangs per nivell que `genAddition`.
     El 2027-01-01 s'hi van afegir (també sense tocar els originals) igualtats
     certes o falses, pesar amb blocs i el robot.
   - **2n**: sumes/restes fins a 199 (sense portar al nivell 1, portant després),
     dobles/meitats ≤40, parells i senars, comparar/ordenar
     ≤199, seqüències de 2/5/10 en 10, rellotge en punt i la mitja en notació
     catalana de quarts ("Dos quarts de deu" per a les 9:30, mai "les nou i
     mitja"), diners amb monedes i bitllets d'euro (els cèntims, a 3r). Les hores en punt es
     construeixen amb `enPunt(h)`, que posa l'article en singular a la una
     ("La 1 en punt"); les mitges, amb `dosQuartsDe(h)`, que apostrofa davant
     de vocal ("Dos quarts d'una", "Dos quarts d'onze"). Des del 2026-07-26:
     gràfics de pictogrames, operacions amb teclat i el calendari (dies de la setmana i mesos).
     +2027-01-01: valor de les xifres, polígons, cossos geomètrics, atzar
     (segur/potser/impossible), equilibrar una igualtat i el robot (triar el
     camí). El mateix dia se'n van **treure les taules i els múltiples**: són de 3r.
   - **3r**: sumes/restes ≤999 portant, totes les taules, divisió exacta,
     fraccions (identificar i fracció de quantitat), rellotge digital (quarts i de
     5 en 5 minuts), mesures (m/cm/km/mm), perímetre, problemes de dos passos.
     Des del 2026-07-26: simetria (eix vertical, amb lletres), quanta estona
     passa, gràfics amb diferències i operacions amb teclat.
     +2027-01-01: valor de les xifres, el canvi d'una compra i el robot amb
     bucles.
   - **4t**: nombres ≤9.999, multiplicació per una xifra amb factors de 2 xifres,
     divisió amb residu, fraccions (comparar i equivalents),
     angles (recte/agut/obtús), superfície comptant quadrats, mesures (kg/g, l/ml, h/min).
     Des del 2026-07-26: cossos geomètrics (cub, esfera, cilindre, con,
     piràmide), arrodonir a la desena i a la centena, divisions amb teclat i
     toca els nombres d'una taula.
     +2027-01-01: valor de les xifres, el canvi amb cèntims, la moda, rectes
     paral·leles i perpendiculars, atzar i el robot amb bucles.
   - **5è**: decimals amb dècims (des del 2027-01-01; abans, a 4t) i centèsims (comparar/sumar/restar), fraccions (suma amb
     el mateix denominador, de quantitats), múltiples i divisors, percentatges
     (50/25/10/20), operacions combinades (prioritat), mitjana, àrea del rectangle
     i del triangle. Des del 2026-07-26: atzar i probabilitat (segur / possible /
     impossible), arrodonir decimals, unitats de temps i toca els divisors.
     +2027-01-01: coordenades (primer quadrant), gràfics de sectors,
     fracció = decimal = percentatge i el robot amb condicions.
   - **6è**: operacions combinades amb parèntesis, decimals ×10/×100 i per enter,
     fraccions amb denominadors diferents senzills, percentatges amb descomptes,
     proporcionalitat, mitjana, temperatures (enters en context), múltiples i
     divisors, àrees. Des del 2026-07-26: volum del cub i de l'ortoedre,
     quadrats i cubs, moda i mediana, i escales de plànol.
     +2027-01-01: coordenades, equivalències fracció/decimal/percentatge, rang,
     radi i diàmetre, i el robot amb condicions.
3. **Dificultat adaptativa** (3 nivells dins de cada curs): puja/baixa sola segons
   encerts, errors i velocitat de resposta. Els llindars de temps depenen de
   l'etapa del curs (`TEMPS_ETAPA`: infantil / cicle inicial / mitjà / superior —
   als cursos alts es dona més temps perquè les operacions són més llargues).
4. **Persistència per perfil**: estrelles, nivell, millor nivell i historial es desen
   a `localStorage` (clau `mates-profiles`). Si `localStorage` no està disponible o les
   dades són corruptes, el joc arrenca de zero sense petar. Reiniciar el progrés es fa
   a la zona de pares. **Editar** un perfil (nom, mascota i curs) i **esborrar-lo** es fa amb
   «Edita els perfils», a la portada (demanat per l'usuari el 2027-01-01), i també des de la
   zona de pares. Esborrar i reiniciar demanen sempre confirmació.
5. **Text-to-speech en català** (botó 🔊), amb workarounds per bugs de Chrome. Es
   detecta si l'entorn permet la veu i, si no, s'amaga el botó.
6. **El quadern** (substitueix el dashboard des del 2027-01-01): vegeu el punt 19.
7. **Mascota animada** i **confeti** en encertar (sense confeti a 5è i 6è); reforç sempre
   positiu en fallar.
8. **Zona de pares**: enllaç discret al peu de la portada, **sense PIN** (decisió de
   l'usuari). Una pestanya per perfil (`pintaPares`) amb: preguntes, encerts, estrelles i
   nivells; què li convé practicar (i un botó per posar-ho a «Tornem-hi»); **què es treballa
   al curs**, amb l'estat de cada tema; preguntes per setmana; detall per repte; evolució del
   nivell; canvi de curs i de lletra; imprimir l'informe; desar i recuperar una còpia.
   Els textos de «què es treballa» són al banc `QUE_ES_TREBALLA` (sota `GENS_MUSICA`): per
   curs i àrea, línies `[tipus que descriu, QUÈ es pregunta, COM es respon, nom curt]`. Han
   de ser certs respecte als generadors: si s'afegeix un repte o es canvia un rang, cal
   repassar-los. El test falla si un `type` queda sense descriure, però no pot comprovar
   els rangs que diu el text.
9. **Navegació**: botó "↩️ Torna enrere" al formulari de perfil nou (visible només
   si ja existeix algun perfil); al mapa, el botó amb la mascota i el nom
   desa i torna a la selecció de jugadora; a la partida, la ✕ torna al mapa.
10. **Sons** (2026-07-13): efectes generats amb Web Audio (cap fitxer d'àudio):
    arpegi alegre en encertar, dues notes suaus i gens estridents en fallar,
    escaleta en pujar de nivell i fanfara al final del bloc (amb ≥7 encerts).
    Botó de la campana al mapa i a la partida per silenciar-los; la preferència es desa a
    localStorage (clau `mates-so`). Tot amb try/catch: si Web Audio no hi és,
    el joc continua en silenci.
11. **Blocs de 10 preguntes** (2026-07-13): les partides van per rondes de 10, amb
    castell de 10 com a progrés del bloc (abans barra; al principi mostrava la
    ratxa d'encerts — canvi respecte a `docs/prompt-original.md`) i pantalla final
    amb el recompte, missatge sempre positiu i botons "Una altra ronda!" / "Plego
    per avui". La tria de reptes va amb **bossa barrejada** (`bossaGens`): es
    baralla la llista de generadors del curs i es consumeix sencera abans de
    repetir-ne cap, així un bloc de 10 queda ben variat (també substitueix
    l'anti-repetició per reintents del prompt original).
12. **Àrea de Lletres** (2026-07-14): itinerari de llengua catalana estil
    Ludilletres a Infantil i currículum de català a Primària (mapa
    `GENS_LLETRES`):
    - **I3**: vocals (buscar, aparellar maj/min), primera lletra de paraules que
      comencen amb vocal, síl·labes picant de mans (1-2). +2026-07-26: quina
      paraula comença igual, amb quina lletra acaba, toca totes les lletres.
      +2027-01-01: escolta i toca el dibuix (vocabulari).
    - **I4**: consonants en progressió Ludilletres (P M L S T N), síl·labes,
      primera lletra, rimes. +2026-07-26: comencen igual, toca la lletra i
      formar la paraula ordenant-ne les lletres.
      +2027-01-01: escolta i toca, i endevinalles.
    - **I5**: tot l'abecedari (al nivell 3, sense mostrar la lletra: cal
      reconèixer-la pel nom), majúscula/minúscula, síl·labes, rimes, primeres
      lectures de mots. +2026-07-26: formar la paraula, comptar les paraules
      d'una frase, toca els mots de tantes síl·labes i l'última lletra.
      +2027-01-01: endevinalles i quina paraula és més llarga.
    - **1r**: llegir el mot, la lletra amagada (P_MA), síl·labes, rimes,
      article el/la, singular/plural. +2026-07-26: formar la paraula, masculí o
      femení, ordenar la frase tocant paraula per paraula i comptar paraules.
      +2027-01-01: comprensió de textos d'una o dues frases, majúscula i punt.
    - **2n**: ordenar frases curtes, ordre alfabètic, l'intrús, ortografia
      ca-que-qui/ga-gue-gui. +2026-07-26: ordenar la frase tocant, quin signe de
      puntuació falta, comptar paraules, toca els mots d'un camp i el gènere.
      +2027-01-01: comprensió inicial, i majúscules també als noms propis.
    - **3r**: sinònims i contraris, dígrafs (rr, ss, ix, tg, tj...), categoria gramatical
      (nom/verb/adjectiu), ordre alfabètic, ordenar frases. +2026-07-26:
      comprensió lectora, l'apòstrof (d', m', t', s'), famílies de paraules, ordenar
      la frase tocant i la puntuació.
      +2027-01-01: connectors bàsics (perquè, però, després...).
    - **4t**: temps verbals (passat/present/futur), dígrafs,
      aguda/plana/esdrúixola, sinònims/contraris. +2026-07-26: comprensió
      lectora, definicions, conjugar un verb i famílies de paraules.
      +2027-01-01: connectors bàsics i tipus de text.
    - **5è**: b/v, g/j, x/ix, s/ss/c/ç/z i l·l, l'apòstrof (el/la/l'), accent gràfic, frases fetes, ordenar frases
      llargues. +2026-07-26: comprensió lectora amb textos llargs, definicions,
      famílies de paraules i toca els mots ben escrits.
      +2027-01-01: connectors lògics, tipus de text, pronoms el/la/els/les,
      formació de paraules i lectures d'inferència.
    - **6è**: h i dièresi, accentuació, frases fetes, temps verbals.
      +2026-07-26: comprensió lectora llarga, conjugació, toca els ben escrits i
      registre formal/informal.
      +2027-01-01: connectors lògics, pronoms en/hi/ho, formació de paraules i
      paraules amb dos significats.
    - **Bancs per curs, de 3r a 6è** (2027-01-01, demanat per l'usuari): `SINONIMS`, `ANTONIMS`,
      `CATEGORIES`, `FAMILIES`, `COMPRENSIO`, `DEFINICIONS`, `CONNECTORS`, `ACCENTS`,
      `FRASES_FETES`, `FORMACIO_MOTS`, `VERBS_TEMPS`, `VERBS_PERSONES` i `TIPUS_TEXT` són
      objectes `{p3, p4, p5, p6}` (només els cursos que els fan servir), i cap entrada no es pot
      repetir entre cursos: ho comprova el test. Les opcions dolentes de sinònims i contraris
      surten del mateix banc; si dues paraules es podrien confondre, s'apunten a `NO_JUNTS`.
      A `CATEGORIES`, de 4t a 6è són frases amb marques (`gos/N`: N nom, V verb, A adjectiu,
      D determinant, B adverbi, P pronom). Les xifres de la línia següent són d'abans.
    - **Bancs de paraules curats a mà** (`MOTS` 99 mots, `RIMES` 32 grups,
      `SINONIMS` 30, `ANTONIMS` 30, `CAMPS` 13, `FRASES` 42, `ORTOGRAFIA` ~110
      parells en 6 regles, `ACCENTS` 45, `FRASES_FETES` 25, `VERBS_TEMPS` 24,
      `CATEGORIES` 30, i els afegits el 2026-07-26: `COMPRENSIO`, `DEFINICIONS`,
      `PUNTUACIO`, `FAMILIES`, `VERBS_CONJUGATS`, `REGISTRE`;
      i el 2027-01-01: `COMPRENSIO_INICIAL`, `ENDEVINALLES`, `FRASES_NOMS`,
      `CONNECTORS`, `TIPUS_TEXT`, `PRONOMS`, `FORMACIO_MOTS` i `POLISEMIA`): si
      s'hi afegeixen entrades, revisar ortografia, síl·labes i apostrofació a mà. A `RIMES`,
      cada grup ha de tenir una terminació que no rimi amb la de cap altre grup:
      si no, un distractor podria ser una rima igualment vàlida.
    - **Nivell adaptatiu per àrea**: `p.nivells = {mates, lletres}` amb migració
      automàtica dels perfils antics; l'historial guarda `area` a cada resposta
      i la zona de pares mostra els nivells i un gràfic d'evolució per àrea.
    - **Desviació documentada del prompt original**: als cursos d'infantil (a Lletres i
      Música, i des del 2027-01-01 també a Números), la pregunta es llegeix sola en veu alta en
      aparèixer (un nen que no llegeix no hi podria jugar); a Primària la veu
      segueix sent només manual (botó 🔊).
13. **Àrea de Música** (2026-07-14): itinerari d'Educació Artística - música
    (Decret 175/2022; Decret 21/2023 a Infantil), mapa `GENS_MUSICA`:
    - **Educació de l'oïda real amb Web Audio**: les rondes porten una funció
      `reproduir` i `renderRound` hi afegeix el botó "🔁 Torna-ho a escoltar" i
      una reproducció automàtica en aparèixer (després de la veu, a infantil).
      La reproducció musical usa `getAudioCtxMusica()` i **ignora el botó 🔕**
      (que només silencia els efectes d'encert/errada): sense so, l'exercici
      d'oïda no es pot resoldre.
    - **I3**: fort/fluix, llarg/curt, ràpid/lent, comptar notes (fins a 3),
      cançons populars catalanes (reconèixer-les per un vers, llegit amb TTS).
      +2026-07-26: dos sons iguals o diferents, quin animal faria un so així
      d'agut o de greu, i quin dels tres sons era el més agut.
      +2027-01-01: la música s'atura? (silenci, també a I4, I5 i 1r).
    - **I4-I5**: + agut/greu, la melodia puja o baixa, més notes per comptar,
      instruments bàsics (emoji). +2026-07-26: iguals o diferents, l'animal,
      el més agut, ritmes amb síl·labes rítmiques i ordenar sons de greu a agut.
    - **1r-2n**: comparar sons per qualsevol qualitat, famílies d'instruments (corda, vent,
      percussió; el piano queda fora del joc de famílies expressament).
      +2026-07-26: dues melodies iguals o diferents, ritmes, ordenar sons.
      +2027-01-01: a 2n, si la música accelera o frena.
    - **3r-4t**: pentagrama en clau de sol (SVG propi; 3r: do-sol, 4t: do-si),
      corxera, compassos 2/4-3/4-4/4, suma de temps de figures, la sardana i la
      cobla. +2026-07-26: quina nota falta a la sèrie, quina nota sona després
      del do (referència d'altura), quin compàs sona pels accents i ordenar
      figures de curta a llarga.
      +2027-01-01: silencis escrits, accelera o frena (3r), creix o minva (4t),
      veus i agrupacions, i omplir el compàs (4t).
    - **5è-6è**: tempo italià (adagio/andante/allegro), dinàmiques (p, f,
      crescendo), pentagrama fluid (fins a mi5), la cobla al detall (tenora,
      tible, flabiol), compositors (Pau Casals, Mozart, Beethoven, Vivaldi).
      +2026-07-26: intervals (2a/3a/5a/8a), acord major o menor, escala afinada
      o desafinada, i forma musical (tornada, estrofa, AABA, cànon).
      +2027-01-01: omplir el compàs, melodia sola o amb acords, creix o minva i
      agrupacions (5è), i més compositores.
    - **Ritmes**: `PATRONS_RITME` fa servir les síl·labes rítmiques d'escola
      (ta = negra, ta-a = blanca, ti-ti = dues corxeres).
    - Bancs: `INSTRUMENTS` (13), `FIGURES` (SVG propi, res d'Unicode musical),
      `CANCONS` (18 cançons populars catalanes), `TEMPO_DINAMIQUES` (17),
      `CULTURA_COBLA` (12), `COMPOSITORS` (19), `VEUS_AGRUPACIONS` (15), `FORMES_MUSICALS` i
      `ANIMALS_SO`. Les notes del pentagrama es dibuixen amb `pentagramaSVG(idx)`
      (índex diatònic 0=do4; sol4 cau a la segona línia, com toca en clau de
      sol). Compte: `NOTES_NOMS` repeteix els noms a la segona octava, així que
      els distractors de nom de nota s'han de deduplicar.

14. **Formats de resposta** (2026-07-26): a més de triar un dels botons d'opció,
    una ronda pot demanar un altre gest amb la clau `format`. Contracte:
    | Clau | Ús |
    |---|---|
    | `format` | `'opcions'` (per defecte, i el que fan totes les rondes antigues) · `'multi'` · `'ordena'` · `'teclat'` · `'dibuix'` |
    | `items` | les peces amb què es juga (`multi` i `ordena`) |
    | `answerText` | com es diu la resposta a la línia de feedback quan la clau interna no és llegible (p. ex. `"12\|24\|28"` → `"12, 24, 28"`) |
    - `renderRound` despatxa amb `RENDER_FORMAT[r.format]`, i cada
      renderitzador (`renderOpcions`, `renderMulti`, `renderOrdena`,
      `renderTeclat`) acaba cridant `handleAnswer(valor, botóOCap)`: la
      puntuació, els sons, l'historial i el nivell funcionen igual que sempre.
    - `multi`: la clau de resposta és la llista de triades **ordenada** i unida
      amb `|` (`clauMulti`), perquè no depengui de l'ordre dels tocs. Hi pot haver peces
      repetides (P, P, P): es compten els botons, no el text. En acabar, la ✓ només va a les
      que s'han tocat.
    - `ordena`: la resposta són les peces en ordre unides amb un espai; per això
      **cap item pot contenir espais**.
    - `teclat`: el valor que s'envia és **text** (`'15'`), no un número: el
      generador ha de posar `answer` com a string.
    - `dibuix` (2027-01-01, només a Infantil, demanat per l'usuari): es toca el dibuix mateix, no
      una lletra A o B. `options` són claus internes, `dibuixos` els botons (amb `enFila`, un sota
      l'altre) i `tauler` la quadrícula del robot d'I5; `answerText` és obligatori. Compta per a la
      velocitat, com triar una opció. De 1r a 6è, les comparacions continuen amb A i B.
    - Els altres formats nous **no compten per a la velocitat** que fa pujar o baixar de
      nivell (`contaVelocitat` a `handleAnswer`): s'hi triga més per naturalesa i
      falsejarien l'adaptació.
15. **Tests** (2026-07-26): `test/generadors.test.js` amb vitest (`npm test`).
    Extreu el `<script>` d'`index.html`, l'executa amb un DOM simulat i comprova,
    per a totes les àrees × cursos × 3 nivells: que la resposta existeixi i sigui
    a les opcions, que no hi hagi opcions duplicades ni `NaN`, que cada `type`
    tingui etiqueta a `TYPE_LABELS`, els llindars de varietat (rondes diferents
    per cada 1.000) i —simulant els tocs— que els tres formats nous es puguin
    respondre de debò. Si es toca l'àncora `// init: carreguem perfils...`
    d'`index.html`, el test ho detecta i falla amb un missatge clar.
    Des del 2027-01-01 també **torna a calcular la resposta** a partir del que es
    veu (robot, balança, coordenades, compàs, canvi, igualtats, fraccions...) i
    comprova la concordança del català i el desglossament per als pares.
16. **Revisió amb el currículum oficial** (2027-01-01): `docs/curriculum.md` recull la
    normativa, el contrast per curs i àrea i els desajustos. La font de veritat són els
    sabers del **Decret 175/2022** (Primària) i del **Decret 21/2023** (Infantil), i les
    orientacions del Departament; s'han llegit, i els enllaços hi són. L'usuari ha demanat
    que **cap contingut no es posi a ull**: abans d'afegir un repte o de canviar un rang, cal
    trobar-lo al text del seu cicle i apuntar-ho en aquell document. El currículum va
    **per cicles** (Infantil 3-6, 1r-2n, 3r-4t, 5è-6è); el repartiment dins del cicle és
    nostre i s'ha de dir així.
    El **robot** (`genRobotF`) té quatre modes: `segueix`, `tria`, `bucle` i `condicio`.
    - **Progressió dins de cada cicle** (2027-01-01, demanada per l'usuari): al mateix nivell
      adaptatiu, 2n no pot ser més fàcil que 1r, ni 4t que 3r, ni 6è que 5è, ni en nombres ni
      en el format (tocar, ordenar i escriure són més difícils que triar). El currículum va
      per cicles: l'ordre de dins és criteri nostre. Canvis respecte al que diuen els punts 2,
      12 i 13: **2n** també ordena nombres tocant-los (5), fa abans i després, forma paraules
      (en lloc de la lletra amagada) i ordena sons (en lloc del més agut); **4t** també ordena nombres
      tocant-los, fa sèries i quanta estona passa, i escriu sumes i restes; **3r i 4t** toquen els
      mots d'un camp (en lloc de l'intrús) i comparen dues melodies (en lloc de puja o baixa);
      de **4t a 6è** les frases s'ordenen tocant; **5è** toca múltiples i **6è** divisors; 5è
      també conjuga; 6è reconeix el compàs d'oïda; l'última lletra passa d'**I3** a I4, I3 compara
      dos sons (no tres) i 1r també toca mots per síl·labes. La taula i el que és igual
      als dos cursos són a `docs/curriculum.md`; el test ho comprova: si s'afegeix un repte
      difícil al primer curs d'un cicle, cal que el segon també en tingui un d'equivalent.

17. **Error de progrés corregit** (2027-01-01): `persistProfile()` no desa res si
    encara no s'ha triat cap àrea (`state.area` és `null`), i `startGame()` carrega
    les dades del perfil amb `carregaProgres(p)`. Abans, entrar a un perfil i sortir
    sense jugar li esborrava les estrelles o hi copiava les de l'altra jugadora.
18. **Redisseny «El país en festes»** (2027-01-01): aplicat a `index.html` a partir de
    `docs/disseny/barreja.html` (la proposta és a `docs/disseny/proposta.md`).
    - **Tres mirades** segons el curs (`monActiu()` → `body[data-mon]`): `paisatge` a
      Infantil, `mapa` de 1r a 4t, `atles` a 5è i 6è. Cada àrea és un lloc (`LLOC`):
      Números = la muntanya (`cim`), Lletres = la fageda, Música = el mar (`cala`), sempre en
      aquest ordre, de dalt a baix. Cada paisatge porta detalls de la seva àrea: banderes i
      senyals amb números, fulles amb lletres, i veles i un far amb música.
    - **Moviments** petits i lents (`.bressa`, `.oneja`, `.passa`, `.cau`, `.sona`), demanats
      per l'usuari «sense marejar»: durant les preguntes gairebé tot està quiet, l'atles no
      es mou, i s'aturen amb `prefers-reduced-motion`.
    - **Lletra** (`lletraDe(p)` → `body[data-lletra]`): de pal a Infantil, lligada de 1r a
      3r i d'impremta de 4t a 6è; es pot canviar per perfil a la zona de pares (`p.lletra`).
      `esLiteral(r)` marca els reptes que s'han de veure sense passar a majúscules ni a
      lligada (reconèixer lletres, majúscules, simetria): si s'afegeix un repte on
      importi la caixa de la lletra, cal que hi entri.
    - **Castell**: el progrés del bloc. Cada pregunta contestada hi suma un casteller,
      encertada o no; **no cau mai**. La mascota fa d'enxaneta.
    - **Banderoles**: els llocs on s'ha acabat una ronda, fins diumenge (`p.festa`).
    - Tots els dibuixos són SVG dins de `DIBUIX`. Les fonts van incrustades. Els colors
      `--blau`, `--groc`... són dels **exercicis** («toca el color»): no es toquen per estil.
    - `mostra(id)` ensenya una sola pantalla alhora (`PANTALLES`). Si una resposta no hi
      cap, `encaixa()` canvia les columnes; si l'exercici és alt, la franja s'encongeix (`.curt`).
    - **Pantalla ampla** (2027-01-01, l'usuari hi treballa a 1440×1080 i ho trobava atapeït): el
      paisatge s'escala amb l'alçada de la banda, no amb l'amplada, i continua pels costats; tot
      el que es toca és dins d'una columna de 1120 px (`--vora`); les mides de la partida són més
      petites a partir de 900 px. Cap barca ha de quedar sota un rètol ni tallada per la barra.
      `cenyeix()` dona al títol l'amplada real del text perquè el dibuix hi quedi centrat.
    - **Dividir s'escriu amb «:»** (demanat per l'usuari), també on `docs/prompt-original.md` posa «÷».
      La veu diu «dividit entre».
    - **Icones de so**: l'altaveu llegeix la pregunta; la campana activa o silencia els efectes.
    - **Mascotes**: 16 (`AVATARS`). Cada emoji ha de ser a `MASCOTA_DE` i tenir el dibuix a `MASCOTES`.
    - **Perímetre i àrea**: `figuraMides()` dibuixa la figura a escala amb les mides al costat.
    - A «ordenar» ara es confirma amb «Ja està!» i una peça posada es pot treure.
    - **Dibuixos dels exercicis**: text a 4,5:1 i traços que s'han de llegir a 3:1 (les figures de
      color, amb contorn de tinta). On la resposta és A o B, el dibuix porta la mateixa marca que el
      botó (`.etiq`). Els textos per llegir van amb `.per-llegir`. Una resposta que és un sol
      dibuix surt gran (`.emo`); les curtes i les que porten «→» no es parteixen (`.curta`).
    - A Infantil, a Números i Música, la veu també diu les respostes quan són paraules
      (`perLlegir`); a Lletres no, perquè llegir-les és l'exercici. Si la ronda porta so, només
      quan es toca el botó 🔊.
19. **Quadern, «Tornem-hi» i «Tria un tema»** (2027-01-01), als tres botons de sota el mapa:
    - Un **tema** és una línia de `QUE_ES_TREBALLA` (`temesDe(curs, àrea)`), i cada tema amaga
      una **troballa** (`TROBALLES`, dibuixos a `OBJ`) que es guanya amb 10 preguntes,
      encertades o no, i no es perd mai. Si un curs té més temes que troballes, cal dibuixar-ne.
    - `p.practica[curs][àrea][tipus] = [fetes, encerts, últimes deu]`; `comVa()` en treu l'estat.
      «Ja ho domina» = 10 preguntes o més i un 80% d'encerts a les últimes. Als perfils
      d'abans, comença amb el que hi ha a l'historial.
    - `state.mode`: `normal`, `tema` (només els tipus d'un tema, adapta el nivell com sempre) o
      `repas` (`p.repas`: tipus i nivell del que s'ha fallat, mai la pregunta exacta; màxim 12).
      El repàs barreja àrees i **no toca cap nivell**; una ronda pot tenir menys de 10 preguntes
      (`state.total`), i el castell s'hi adapta.
    - `rondaDe()` tria rondes d'uns tipus concrets evitant repetir preguntes.
    - `p.setmanes` = preguntes per setmana (les sis últimes). `llegeixCopia()` valida i neteja
      el fitxer importat: si s'afegeix un camp al perfil, cal que hi passi, o es perdria.
    - **Pendent de decidir**: límit de temps de joc i jugar sense connexió.

## Restriccions pedagògiques (NO trencar)

- **Cada curs ha de respectar el seu sostre curricular**: el mapa `GENS`
  d'`index.html` és la font de veritat, i el temari exacte de 1r és a
  `docs/prompt-original.md` (el conjunt de 1r no es toca sense demanar-ho). La
  relació amb el currículum oficial és a `docs/curriculum.md`.
- No avançar contingut de cursos posteriors: res de multiplicar abans de 3r, res
  de portar-se abans de 2n, res de fraccions abans de 3r, res de decimals abans
  de 5è (a 3r i 4t, només euros i cèntims), res de nombres de més de 9.999 abans de 5è, i els nombres negatius només a 6è i en context de temperatura.
- Tots els textos, sempre en **català**. To alegre, molt visual.
- Qualsevol missatge negatiu o punitiu en fallar segueix estrictament prohibit.

## Tasques pendents / properes millores (suggeriments)

1. ~~**[IMPORTANT] Reescriure la persistència amb `localStorage`**~~ ✅ Fet
   (2026-07-12), inclòs el botó "Reiniciar el progrés" al dashboard.
2. ~~**Afegir tests** dels generadors~~ ✅ Fet (2026-07-26): `test/generadors.test.js`
   amb vitest (`npm test`), vegeu el punt 15. No ha calgut separar la lògica del
   DOM: el test extreu el `<script>` d'`index.html` i l'executa amb un DOM simulat.
3. **(Opcional) Migrar a Vite + mòduls** separant: generadors, estat/dificultat,
   dashboard, TTS i UI. Mantenint EXACTAMENT els textos, rangs numèrics, colors i
   comportament actuals.
4. ~~**(Opcional) Desplegar** com a lloc estàtic gratuït~~ ✅ Fet (2026-07-13):
   publicat a **https://estevelg.github.io/mon-magic/** (GitHub Pages, repositori
   públic `estevelg/mon-magic` — abans `mates-magiques`, reanomenat el 2026-11-17 —,
   branca `main`, arrel). Cada push a `main` redesplegua automàticament al cap
   d'un minut aproximadament.

## Com provar-ho ara mateix

No cal cap build. Obre `index.html` al navegador:

```bash
# opció A: obrir el fitxer directament
open index.html        # macOS
xdg-open index.html    # Linux

# opció B: servidor local (recomanat perquè la veu funcioni millor)
python3 -m http.server 8000
# després obre http://localhost:8000 al navegador
```

I abans de pujar res, passa els tests dels generadors (triguen ~1 minut):

```bash
npm test
```

## Convencions

- Un sol fitxer per ara (`index.html`, ~7.500 línies i uns 455 KB, 65 dels quals són les
  fonts incrustades), més `test/generadors.test.js`. Si es modularitza, documentar-ho aquí.
- Codi i comentaris en català.
- Prioritzar sempre la solució més senzilla, més visual i més adequada per a nenes de
  4-7 anys. Consultar abans de canviar contingut pedagògic, rangs, textos o colors.
