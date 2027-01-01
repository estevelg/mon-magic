# Currículum oficial i reptes del joc

Recerca feta l'1 de gener de 2027 per contrastar els reptes d'`index.html` amb el
currículum d'Infantil 3 a 6è de Primària.

## Com llegir aquest document

**Cap text oficial s'ha pogut llegir directament.** L'entorn on es va fer la recerca
no tenia accés a `boe.es`, `portaljuridic.gencat.cat` ni a la resta de webs oficials.
Tot el que es diu de la normativa ve dels resums d'un cercador sobre aquestes
pàgines. Abans de citar-ho enlloc, cal obrir els enllaços i comprovar-ho.

| Marca | Vol dir |
|---|---|
| **(a)** | Llegit directament a la font oficial. *Aquí no n'hi ha cap.* |
| **(b)** | Vist només al resum d'un cercador, sobre una pàgina oficial |
| **(c)** | Coneixement propi, sense verificar |
| **(r)** | Repartiment nostre: la norma no ho diu per curs |

La norma fixa els aprenentatges **per cicle** (Infantil segon cicle, 1r-2n, 3r-4t,
5è-6è), no per curs (b). Tot el que aquí s'assigna a un curs concret és (r).

## Normativa vigent

| Norma | Què regula | Estat |
|---|---|---|
| [Decret 175/2022](https://portaljuridic.gencat.cat/ca/document-del-pjur/?documentId=938401) (DOGC 8762, 29-9-2022) | Educació bàsica a Catalunya (Primària i ESO) | Vigent a Primària (b) |
| Decret 480/2024, de 17 de desembre (DOGC 9314, 19-12-2024) | Modifica el 175/2022; sobretot ESO i horaris | Vigent; no s'hi ha trobat cap canvi dels sabers de Primària (b) |
| [Decret 21/2023](https://portaljuridic.gencat.cat/ca/document-del-pjur/?documentId=951431), de 7 de febrer (DOGC 8851) | Educació Infantil a Catalunya | Vigent; no s'hi ha trobat cap modificació (b) |
| [RD 157/2022](https://www.boe.es/buscar/act.php?id=BOE-A-2022-3296) | Ensenyaments mínims de Primària | Vigent; sense modificacions trobades (b) |
| [RD 95/2022](https://www.boe.es/buscar/act.php?id=BOE-A-2022-1654) | Ensenyaments mínims d'Infantil | Vigent (b). El RD 1052/2026 tracta de ràtios i requisits dels centres, no del currículum (b) |

Dues coses que poden confondre:

- La sentència del TSJC de juliol de 2025 sobre el Decret 175/2022 afecta l'ESO (b).
- Hi ha en tràmit una segona modificació del Decret 175/2022. Parla de les
  matemàtiques de **4t d'ESO**, no de 4t de Primària, i no consta aprovada (b).

Documents **orientatius** del Departament (no són norma), setembre de 2025 (b):

- [Matemàtiques, per cursos](https://xtec.gencat.cat/web/.content/curriculum/primaria/concrecions-curriculars/Orientacions-curriculars_MAT_PRI_per-cursos.pdf)
- [Llengües, per cursos](https://xtec.gencat.cat/web/.content/curriculum/primaria/concrecions-curriculars/Orientacions-curriculars_primaria_llenguees_per-cursos.pdf)
- [Educació artística, per cursos](https://xtec.gencat.cat/web/.content/curriculum/primaria/concrecions-curriculars/Orientacions-curriculars_primaria_artistic_per_cursos.pdf)
- [Educació infantil](https://xtec.gencat.cat/web/.content/curriculum/infantil/orientacions-curriculars/Orientacions-curriculars-educacio-infantil_def.pdf)

Tot i el nom «per cursos», a la pràctica agrupen 1r-2n, 3r-4t i 5è-6è (b).

## Contrast per curs i àrea

«Nou» vol dir afegit l'1-1-2027. Els sabers porten la marca (b) si no s'indica
res més; que siguin en un curs i no en l'altre del mateix cicle és sempre (r).

### Infantil (segon cicle)

| Curs | Àrea | Què demana el currículum | Ja hi era | Nou |
|---|---|---|---|---|
| I3 | Números | Quantitat, comptar, classificar, comparar, nocions d'espai i de temps | Comptar, grups, formes, patrons, posicions | `genTempsInfantilF` (dia i nit, què va primer) |
| I3 | Lletres | Comprensió oral, sons de la llengua, aproximació a la lletra escrita | Vocals, síl·labes, primera i última lletra | `genEscoltaTocaF` (vocabulari) |
| I3 | Música | Possibilitats sonores, escolta, so i silenci (c per al silenci) | Qualitats del so, comptar notes, cançons | `genSilenciOidaF` |
| I4 | Números | Ordre, mesura, seqüència temporal | Sumes i restes visuals, daus, abans i després | `genOrdinalF`, `genBalancaF`, `genOrdenaHistoriaF` |
| I4 | Lletres | Comprensió oral, rimes, síl·labes | Consonants, rimes, formar paraules | `genEscoltaTocaF`, `genEndevinallaF` |
| I4 | Música | Escolta, instruments | Agut i greu, melodia, ritmes, instruments | `genSilenciOidaF` |
| I5 | Números | Usos dels nombres (ordre), mesurar, instruccions | Comptar fins a 20, sumes, restes, seqüències | `genOrdinalF`, `genMesuraBlocsF`, `genOrdenaHistoriaF`, `genRobotF` |
| I5 | Lletres | Comparar paraules per les lletres i la llargada | Abecedari, lectura de mots, frases | `genEndevinallaF`, `genMotLlargF` |
| I5 | Música | Escolta, interpretació | Com a I4, i ordenar sons | `genSilenciOidaF` |

### Cicle inicial

| Curs | Àrea | Què demana el currículum | Ja hi era | Nou |
|---|---|---|---|---|
| 1r | Números | Igualtat com a equivalència, mesura, instruccions i algorismes senzills | Conjunt original (intacte), desenes i unitats | `genIgualtatF('certa')`, `genBalancaBlocsF`, `genRobotF` |
| 1r | Lletres | Comprensió de textos breus, convencions bàsiques d'escriptura | Lectura de mots, gènere, nombre, frases | `genComprensioInicialF`, `genMajusculesF` |
| 1r | Música | Qualitats del so, representar-lo | Figures, ritmes, instruments | `genSilenciOidaF` |
| 2n | Números | Composició de nombres, figures i cossos, probable i impossible, igualtats | Sumes i restes, taules, rellotge, diners, gràfics | `genValorXifraF`, `genPoligonF`, `genCosGeometricF` (ja existia a 4t), `genAtzarF`, `genIgualtatF('falta')`, `genRobotF` |
| 2n | Lletres | Comprensió de textos breus, majúscules i punt | Ordenar frases, ortografia, puntuació | `genComprensioInicialF`, `genMajusculesF` (amb noms propis) |
| 2n | Música | Representar el so, velocitat | Figures, famílies, melodies | `genSilenciEscritF`, `genCanviMusicaF('tempo')` |

### Cicle mitjà

| Curs | Àrea | Què demana el currículum | Ja hi era | Nou |
|---|---|---|---|---|
| 3r | Números | Nombres fins a 9.999, compres i canvi, bucles | Taules, divisió exacta, fraccions, mesures, simetria | `genValorXifraF`, `genCanviF`, `genRobotF` (bucle) |
| 3r | Lletres | Connectors d'ordre i de temps | Comprensió, ortografia, categories, sinònims | `genConnectorF('basics')` |
| 3r | Música | Silenci, compàs, tempo, veu, agrupacions | Pentagrama, compassos, cobla | `genSilenciEscritF`, `genCanviMusicaF('tempo')`, preguntes `VEUS_AGRUPACIONS` |
| 4t | Números | Moda, rectes paral·leles i perpendiculars, atzar, euros i cèntims | Divisió amb residu, decimals, angles, àrea | `genValorXifraF`, `genCanviF`, `genModaF`, `genRectesF`, `genAtzarF`, `genRobotF` |
| 4t | Lletres | Textos narratius, notícies, instruccions, expositius; connectors | Verbs, accents, definicions, comprensió | `genConnectorF('basics')`, `genTipusTextF` |
| 4t | Música | Silenci, compàs, agrupacions | Pentagrama, suma de temps, compàs escoltat | `genSilenciEscritF`, `genCanviMusicaF('volum')`, `VEUS_AGRUPACIONS`, `genCompletaCompasF` |

### Cicle superior

| Curs | Àrea | Què demana el currículum | Ja hi era | Nou |
|---|---|---|---|---|
| 5è | Números | Coordenades (primer quadrant), sectors, relació fracció-decimal-percentatge, condicionals | Decimals, percentatges, operacions combinades, atzar | `genCoordenadesF`, `genSectorsF`, `genEquivalenciesF`, `genRobotF` (condició) |
| 5è | Lletres | Substitució pronominal, connectors explicatius, formació de paraules (c) | Accents, frases fetes, comprensió llarga | `genConnectorF('logics')`, `genTipusTextF`, `genPronomF`, `genFormacioMotsF`, 6 lectures d'inferència |
| 5è | Música | Textura, harmonia, obres de creadores i creadors | Intervals, escales, formes, compositors | `genCanviMusicaF('volum')`, `VEUS_AGRUPACIONS`, `genCompletaCompasF`, `genTexturaF`, 4 preguntes de compositores |
| 6è | Números | Rang, coordenades, cercle (c), condicionals | Potències, volum, proporcions, mitjana, moda | `genCoordenadesF`, `genEquivalenciesF`, `genRangF`, `genCercleF`, `genRobotF` |
| 6è | Lletres | Polisèmia, pronoms, connectors | Conjugació, registre, comprensió llarga | `genConnectorF('logics')`, `genPronomF`, `genFormacioMotsF`, `genPolisemiaF` |
| 6è | Música | Textura, harmonia, notació | Acords, intervals, pentagrama | `genCompletaCompasF`, `genTexturaF` |

## Desajustos coneguts (pendents de decisió)

No s'han canviat: toquen el conjunt original de 1r o els sostres de `CLAUDE.md`.

- **1r, nombres fins a 99.** Les orientacions del Departament parlen de fins a 199
  per a 1r-2n, i el RD, de fins a 999 per al cicle (b).
- **1r, cossos geomètrics i polígons.** Són al cicle inicial (b), però el prompt
  original els exclou de 1r. S'han posat a 2n.
- **2n, taula del 3.** Surt al nivell 3, tot i que `CLAUDE.md` només parlava del 2,
  el 5 i el 10.
- **3r, fraccions, i 4t, decimals.** Sostres nostres (r). Les orientacions ja parlen
  de meitats i quarts en context a 1r-2n (b).
- **6è, nombres negatius, mediana i arrels quadrades.** No s'han trobat als resums
  del currículum de Primària (b). Poden ser contingut d'ampliació: cal confirmar-ho
  amb el text del decret.

## Què queda fora

- **Parlar, escriure textos, debatre, cantar, tocar i improvisar.** Són una part
  gran del currículum i un joc de respostes tancades no les pot valorar.
- **La part socioemocional de les matemàtiques** (confiança, perseverança, treball en
  equip). No té resposta correcta; el joc només hi ajuda amb el to sempre positiu.
- El joc **practica** continguts. No és cap avaluació oficial de competències.

## Per verificar-ho

Cal permetre a l'entorn l'accés a `www.boe.es`, `portaljuridic.gencat.cat`,
`xtec.gencat.cat`, `projectes.xtec.cat` i `documents.espai.educacio.gencat.cat`, i
canviar cada (b) per (a) un cop llegit el text, o corregir-la.
