// Proves dels generadors del joc.
//
// El joc viu en un únic index.html sense build, així que aquí n'extraiem el
// <script>, l'executem amb un DOM simulat i comprovem que cap ronda pugui
// arribar trencada a les nenes: resposta sempre present i vàlida, opcions
// sense duplicats, i prou varietat perquè un bloc de 10 no es repeteixi.
//
//   npm test
//
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const arrel = dirname(dirname(fileURLToPath(import.meta.url)));

// ---------- DOM simulat ----------
// Prou de debò com per poder clicar: els elements guarden fills, textContent i
// onclick, i getElementById sempre torna el mateix element per a cada id.
function creaElement(tag = 'div') {
  return {
    tag,
    style: {},
    dataset: {},
    children: [],
    _classes: new Set(),
    textContent: '',
    _html: '',
    // com al navegador: assignar innerHTML llença els fills que hi hagués
    set innerHTML(v) { this._html = v; this.children = []; },
    get innerHTML() { return this._html; },
    value: '',
    disabled: false,
    onclick: null,
    classList: {
      add(...c) { c.forEach((x) => this._el._classes.add(x)); },
      remove(...c) { c.forEach((x) => this._el._classes.delete(x)); },
      contains(c) { return this._el._classes.has(c); },
      toggle(c) { this._el._classes.has(c) ? this._el._classes.delete(c) : this._el._classes.add(c); },
    },
    set className(v) { this._classes = new Set(String(v).split(/\s+/).filter(Boolean)); },
    get className() { return Array.from(this._classes).join(' '); },
    appendChild(fill) { this.children.push(fill); return fill; },
    removeChild(fill) { this.children = this.children.filter((c) => c !== fill); },
    remove() {},
    addEventListener() {}, removeEventListener() {},
    querySelector() { return creaElement(); },
    querySelectorAll() { return []; },
    setAttribute() {}, getAttribute() { return null; },
    insertAdjacentHTML() {},
    focus() {}, click() { if (this.onclick) this.onclick(); },
    getBoundingClientRect() { return { top: 0, left: 0, width: 100, height: 100 }; },
  };
}
function ambClassList(el) { el.classList._el = el; return el; }

function carregaJoc() {
  const html = readFileSync(join(arrel, 'index.html'), 'utf8');
  const script = html.match(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/)[1];
  const ancora = '  // init: carreguem perfils desats i mostrem la pantalla de selecció';
  if (!script.includes(ancora)) throw new Error('index.html ha canviat: no trobo l\'àncora de l\'init');
  const codi = script.replace(
    ancora,
    '  globalThis.__JOC = {GENS, GENS_LLETRES, GENS_MUSICA, TYPE_LABELS, state, renderRound, MOTS, RIMES, FRASES, soInicial, primeraLletra,\n    genRobotF, genIgualtatF, genBalancaBlocsF, genCoordenadesF, genCompletaCompasF, genValorXifraF, genCanviF, genSectorsF, genAtzarF, genFraccioF, genArrodonirF, genRestaVisualF, genDivF, genMitjanaF, genCalendariF, genSoInicialF, genComptaMotsF, genModaF, genOrdinalF, genOpTeclatF, QUE_ES_TREBALLA, queEsTreballaHTML,\n    startGame, triaArea, showProfileScreen, resetProgress, lletraDe, esLiteral, AVATARS, MASCOTA_DE, openBlockEnd, handleAnswer, newRound, comencaRepas, temesDe, comVa, practicaDe, repasDe, rondaDe, clauSetmana, llegeixCopia, TROBALLES,\n    BANCS:{SINONIMS, ANTONIMS, CATEGORIES, FAMILIES, COMPRENSIO, DEFINICIONS, CONNECTORS, ACCENTS, FRASES_FETES, FORMACIO_MOTS, VERBS_TEMPS, VERBS_PERSONES, TIPUS_TEXT}, NO_JUNTS};\n' + ancora
  );

  const elements = new Map();
  const magatzem = {};
  const sandbox = {
    console,
    document: {
      getElementById(id) {
        if (!elements.has(id)) elements.set(id, ambClassList(creaElement()));
        return elements.get(id);
      },
      createElement(tag) { return ambClassList(creaElement(tag)); },
      querySelector() { return ambClassList(creaElement()); },
      querySelectorAll() { return []; },
      addEventListener() {},
      body: ambClassList(creaElement('body')),
      documentElement: ambClassList(creaElement('html')),
    },
    localStorage: {
      getItem(k) { return k in magatzem ? magatzem[k] : null; },
      setItem(k, v) { magatzem[k] = String(v); },
      removeItem(k) { delete magatzem[k]; },
    },
    navigator: { userAgent: 'node' },
    confirm: () => true,
    setTimeout, clearTimeout, setInterval, clearInterval,
    requestAnimationFrame: (f) => setTimeout(f, 0),
    Math, Date, JSON,
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(codi, sandbox);
  return { ...sandbox.__JOC, elements };
}

const joc = carregaJoc();
const AREES = { mates: joc.GENS, lletres: joc.GENS_LLETRES, musica: joc.GENS_MUSICA };
const CURSOS = ['i3', 'i4', 'i5', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6'];
const REPETICIONS = 200;

function rondes(gens, nivell, quantes = REPETICIONS) {
  joc.state.level = nivell;
  return Array.from({ length: quantes }, () => gens());
}

// ---------- Validesa de cada ronda ----------
describe('cada generador dona rondes jugables', () => {
  for (const [area, mapa] of Object.entries(AREES)) {
    for (const curs of CURSOS) {
      it(`${area} · ${curs}`, () => {
        expect(mapa[curs], `${area}/${curs} no té generadors`).toBeTruthy();
        mapa[curs].forEach((gen, idx) => {
          for (let nivell = 1; nivell <= 3; nivell++) {
            for (const r of rondes(gen, nivell)) {
              const on = `${area}/${curs} gen#${idx} nivell ${nivell}`;
              expect(r, on).toBeTruthy();

              // la resposta ha d'existir i no pot ser un accident de càlcul
              expect(r.answer, `${on}: answer buit`).not.toBeUndefined();
              expect(r.answer, `${on}: answer nul`).not.toBeNull();
              expect(String(r.answer), `${on}: answer buit`).not.toBe('');
              expect(String(r.answer), `${on}: answer amb NaN/undefined`).not.toMatch(/NaN|undefined/);
              if (typeof r.answer === 'number') expect(Number.isFinite(r.answer), `${on}: answer no finit`).toBe(true);

              expect(String(r.question), `${on}: question invàlida`).not.toMatch(/NaN|undefined/);
              expect(r.question, `${on}: sense question`).toBeTruthy();
              expect(r.label, `${on}: sense label`).toBeTruthy();

              // tot tipus ha de tenir etiqueta, o la zona de pares el mostraria buit
              expect(r.type, `${on}: sense type`).toBeTruthy();
              expect(joc.TYPE_LABELS[r.type], `${on}: type «${r.type}» sense etiqueta a TYPE_LABELS`).toBeTruthy();

              if (r.format === 'multi') {
                expect(Array.isArray(r.items) && r.items.length >= 2, `${on}: items invàlids`).toBe(true);
                expect(r.answerText, `${on}: multi sense answerText`).toBeTruthy();
                const parts = String(r.answer).split('|');
                const disponibles = r.items.map(String);
                for (const x of parts) {
                  const i = disponibles.indexOf(x);
                  expect(i >= 0, `${on}: la resposta demana «${x}», que no és a items`).toBe(true);
                  disponibles.splice(i, 1);
                }
                expect(parts.length, `${on}: cal tocar-ho tot, no discrimina`).toBeLessThan(r.items.length);
                expect(String(r.answer), `${on}: la clau no està ordenada com la de clauMulti`)
                  .toBe(parts.slice().sort().join('|'));
              } else if (r.format === 'ordena') {
                expect(Array.isArray(r.items) && r.items.length >= 2, `${on}: items invàlids`).toBe(true);
                const parts = String(r.answer).split(' ');
                expect(parts.length, `${on}: la resposta no té tantes peces com items`).toBe(r.items.length);
                expect(parts.slice().sort().join('|'), `${on}: la resposta no és una ordenació dels items`)
                  .toBe(r.items.map(String).slice().sort().join('|'));
                r.items.forEach((x) =>
                  expect(String(x).includes(' '), `${on}: item amb espais, trencaria la comparació`).toBe(false));
              } else if (r.format === 'teclat') {
                expect(typeof r.answer, `${on}: amb teclat la resposta ha de ser text`).toBe('string');
                expect(r.answer, `${on}: amb teclat la resposta ha de ser un número escrit`).toMatch(/^\d+$/);
              } else if (r.format === 'dibuix') {
                expect(r.options, on).toContain(r.answer);
                expect(r.answerText, `${on}: no es pot dir «la resposta és A»`).toMatch(/^(el|la) /);
                expect(new Set((r.dibuixos || r.tauler.caselles).map(String)).size, on).toBe(r.options.length);
              } else {
                expect(r.format, `${on}: format desconegut «${r.format}»`).toBeUndefined();
                expect(Array.isArray(r.options) && r.options.length >= 2, `${on}: options invàlides`).toBe(true);
                const opcions = r.options.map(String);
                expect(opcions, `${on}: la resposta no és a les opcions (${r.question})`).toContain(String(r.answer));
                expect(new Set(opcions).size, `${on}: opcions duplicades ${JSON.stringify(r.options)}`).toBe(opcions.length);
                opcions.forEach((o) =>
                  expect(o === '' || /NaN|undefined/.test(o), `${on}: opció trencada ${JSON.stringify(r.options)}`).toBe(false));
              }
            }
          }
        });
      });
    }
  }
});

// ---------- Varietat ----------
// La queixa que va originar tot això era "sempre surt el mateix". Aquí es mesura
// quantes rondes diferents veu una nena en 1.000 tirades. A Música el llindar és
// més baix a propòsit: allà el que canvia a cada ronda és el SO, i el so no es
// pot comptar mirant el text de la pregunta i les opcions.
const LLINDARS = {
  mates:   { infantil: 700, primaria: 800 },
  lletres: { infantil: 650, primaria: 750 },
  musica:  { infantil: 200, primaria: 280 },
};
describe('hi ha prou varietat de rondes', () => {
  for (const [area, mapa] of Object.entries(AREES)) {
    for (const curs of CURSOS) {
      it(`${area} · ${curs}`, () => {
        const vistes = new Set();
        for (let i = 0; i < 1000; i++) {
          joc.state.level = (i % 3) + 1;
          const gen = mapa[curs][i % mapa[curs].length];
          const r = gen();
          vistes.add(`${r.question}|${(r.options || r.items || []).join(',')}|${r.visualHTML || ''}|${r.dibuixos || ''}|${r.tauler ? r.tauler.caselles.join(';') : ''}`);
        }
        const minim = LLINDARS[area][curs[0] === 'i' ? 'infantil' : 'primaria'];
        expect(vistes.size, `${area}/${curs}: només ${vistes.size} rondes diferents de 1.000`).toBeGreaterThanOrEqual(minim);
      });
    }
  }
  it('cada curs i àrea té prou reptes diferents per omplir un bloc de 10', () => {
    for (const [area, mapa] of Object.entries(AREES)) {
      for (const curs of CURSOS) {
        expect(mapa[curs].length, `${area}/${curs} té menys de 8 generadors`).toBeGreaterThanOrEqual(8);
      }
    }
  });
});

// ---------- Formats de resposta ----------
// Es simula el que faria un dit: tocar fitxes, ordenar-les o teclejar, i es
// comprova que el valor que arriba a handleAnswer és exactament el que el
// generador considera correcte.
describe('els formats de resposta nous es poden respondre', () => {
  function pinta(ronda) {
    joc.state.current = ronda;
    joc.renderRound();
    return joc.elements.get('optionsGrid');
  }
  const buscaGen = (mapa, curs, format) =>
    mapa[curs].find((g) => { joc.state.level = 2; return g().format === format; });

  it('tria múltiple: tocar les fitxes bones i confirmar', () => {
    const gen = buscaGen(joc.GENS, 'p4', 'multi');
    expect(gen, 'cap generador de 4t fa servir el format multi').toBeTruthy();
    joc.state.level = 2;
    const ronda = gen();
    const grid = pinta(ronda);
    const fitxes = grid.children[0].children;
    const confirma = grid.children[1];
    expect(confirma.disabled, 'el botó de confirmar hauria de començar desactivat').toBe(true);

    const pendents = String(ronda.answer).split('|');
    for (const fitxa of fitxes) {
      const i = pendents.indexOf(String(fitxa.textContent));
      if (i >= 0) { pendents.splice(i, 1); fitxa.click(); }
    }
    expect(pendents, 'no he trobat totes les fitxes bones').toHaveLength(0);
    expect(confirma.disabled).toBe(false);
    confirma.click();
    expect(joc.elements.get('feedback').className, `feedback: ${joc.elements.get('feedback').textContent}`).toContain('good');
  });

  // Amb peces repetides (P, P, P), cada toc ha de comptar encara que les peces diguin el mateix
  it('tria múltiple: a tots els cursos i àrees, tocar totes les bones és un encert', () => {
    const feedback = joc.elements.get('feedback');
    let repetides = 0;
    for (const [area, mapa] of Object.entries(AREES)) for (const curs of CURSOS) for (const nivell of [1, 2, 3]) for (const gen of mapa[curs]) {
      for (let k = 0; k < 10; k++) {
        joc.state.level = nivell;
        const r = gen();
        if (r.format !== 'multi') break;
        const on = `${area} ${curs}: ${r.question} [${r.items}]`;
        const bones = r.answer.split('|');
        if (new Set(bones).size < bones.length) repetides++;
        const toca = (quines) => {
          const [fitxes, confirma] = pinta(r).children;
          const triades = fitxes.children.filter((f) => bones.includes(f.textContent)).slice(0, quines);
          triades.forEach((f) => f.click());
          triades.forEach((f) => expect(f.classList.contains('triada'), on).toBe(true));
          expect(confirma.disabled, on).toBe(false);
          confirma.click();
        };
        toca(bones.length);
        expect(feedback.className, on).toContain('good');
        toca(bones.length - 1);
        expect(feedback.className, on).toContain('bad');
        expect(feedback.textContent, on).toContain(`N'has trobat ${bones.length - 1} de ${bones.length}.`);
      }
    }
    expect(repetides, 'cap ronda amb peces repetides').toBeGreaterThan(0);
  });

  it('tria múltiple: tornar a tocar una peça repetida treu aquella i prou', () => {
    const [fitxes, confirma] = pinta({ type: 'lletres', label: '', question: '', format: 'multi', items: ['P', 'S', 'P', 'P'], answer: 'P|P|P', answerText: 'les 3 lletres P' }).children;
    const [p1, s, p2, p3] = fitxes.children;
    [p1, s, p2, p3, p2, s].forEach((f) => f.click());
    expect([p1, s, p2, p3].map((f) => f.classList.contains('triada'))).toEqual([true, false, false, true]);
    p2.click();
    confirma.click();
    expect(joc.elements.get('feedback').className).toContain('good');
  });

  it('tocar el dibuix: a infantil no surt cap lletra A o B a les comparacions, i el dibuix bo és el que toca', () => {
    const mides = { '🚂': /🚃/gu };
    for (const curs of ['i3', 'i4', 'i5']) {
      const vistos = new Set();
      for (const nivell of [1, 2, 3]) for (const gen of joc.GENS[curs]) for (let k = 0; k < 40; k++) {
        joc.state.level = nivell;
        const r = gen();
        if (r.format !== 'dibuix') { expect((r.options || []).includes('A'), `${curs}: ${r.question}`).toBe(false); continue; }
        vistos.add(r.type);
        expect(r.visualHTML).not.toContain('etiq');
        if (r.tauler) {
          const PAS = { '➡️': [1, 0], '⬅️': [-1, 0], '⬆️': [0, 1], '⬇️': [0, -1] };
          const on = r.tauler.html.match(/data-robot="(\d),(\d)"/).slice(1).map(Number);
          for (const f of r.visualHTML.match(/➡️|⬅️|⬆️|⬇️/g)) { on[0] += PAS[f][0]; on[1] += PAS[f][1]; }
          expect(r.tauler.caselles.map(String).indexOf(on.join(','))).toBe(r.options.indexOf(r.answer));
        } else {
          const quant = r.dibuixos.map((d) => (r.type === 'mida' ? parseFloat(d.match(/font-size:([\d.]+)/)[1]) : (d.match(mides[[...d][0]] || /\p{Extended_Pictographic}/gu) || []).length));
          expect(quant[0]).not.toBe(quant[1]);
          const gros = /MÉS (?!PETIT|CURT)/i.test(r.question);
          expect(r.options[quant.indexOf(gros ? Math.max(...quant) : Math.min(...quant))], r.question + quant).toBe(r.answer);
        }
        const grid = pinta(r);
        const botons = r.tauler ? grid.children[0].children : grid.children;
        expect(botons).toHaveLength(r.options.length);
        if (k === 0) {
          botons[r.options.indexOf(r.answer)].click();
          expect(joc.elements.get('feedback').className).toContain('good');
        }
      }
      expect([...vistos].sort(), curs).toEqual({ i3: ['compara', 'llargada', 'mida'], i4: ['compara', 'llargada', 'mida'], i5: ['compara', 'llargada', 'robot'] }[curs]);
    }
  });

  it('les figures de perímetre i àrea porten les mides de l\'enunciat, i dividir s\'escriu amb dos punts', () => {
    for (const curs of CURSOS) for (const nivell of [1, 2, 3]) for (const gen of joc.GENS[curs]) for (let k = 0; k < 15; k++) {
      joc.state.level = nivell;
      const r = gen();
      expect(`${r.question}${r.visualHTML}${r.options}`).not.toContain('÷');
      if (r.type !== 'perimetre' || !/ cm /.test(r.question)) continue;
      const dites = r.question.match(/\d+(?= cm)/g).map(Number).sort();
      expect([...r.visualHTML.matchAll(/>(\d+) cm</g)].map((m) => +m[1]).sort()).toEqual(dites);
    }
  });

  it('ordenar: tocar les peces en ordre', () => {
    const gen = buscaGen(joc.GENS, 'i5', 'ordena');
    expect(gen, 'cap generador d\'I5 fa servir el format ordena').toBeTruthy();
    joc.state.level = 2;
    const ronda = gen();
    const grid = pinta(ronda);
    const fitxes = grid.children[1].children;
    for (const peça of String(ronda.answer).split(' ')) {
      const btn = fitxes.find((b) => String(b.textContent) === peça && !b.disabled);
      expect(btn, `no trobo la peça «${peça}»`).toBeTruthy();
      btn.click();
    }
    grid.children[2].click(); // confirma amb «Ja està!»
    expect(joc.elements.get('feedback').className).toContain('good');
  });

  it('ordenar: una peça posada es pot treure i tornar a posar', () => {
    joc.state.level = 2;
    const ronda = buscaGen(joc.GENS, 'i5', 'ordena')();
    const grid = pinta(ronda);
    const [safata, { children: fitxes }, confirma] = grid.children;
    const ordre = String(ronda.answer).split(' ');
    const posa = (t) => fitxes.find((b) => String(b.textContent) === t && !b.disabled).click();
    posa(ordre.at(-1)); // comencem malament
    expect(confirma.disabled).toBe(true);
    safata.children[0].click(); // i la traiem
    ordre.forEach(posa);
    expect(confirma.disabled).toBe(false);
    confirma.click();
    expect(joc.elements.get('feedback').className).toContain('good');
  });

  it('teclat: escriure el número i validar', () => {
    const gen = buscaGen(joc.GENS, 'p1', 'teclat');
    expect(gen, 'cap generador de 1r fa servir el format teclat').toBeTruthy();
    joc.state.level = 2;
    const ronda = gen();
    const grid = pinta(ronda);
    const visor = grid.children[0];
    const tecles = grid.children[1].children;
    const tecla = (t) => tecles.find((b) => b.textContent === t);

    for (const xifra of String(ronda.answer)) tecla(xifra).click();
    expect(visor.textContent).toBe(String(ronda.answer));
    tecla('⌫').click();
    // amb el visor buit hi tornem a posar l'interrogant, que és el que hi ha al principi
    const restant = String(ronda.answer).slice(0, -1);
    expect(visor.textContent).toBe(restant === '' ? '?' : restant);
    tecla(String(ronda.answer).slice(-1)).click();
    tecla('✅').click();
    expect(joc.elements.get('feedback').className).toContain('good');
  });

  it('una resposta equivocada no dona per bona la ronda', () => {
    const gen = buscaGen(joc.GENS, 'p1', 'teclat');
    joc.state.level = 2;
    const ronda = gen();
    const grid = pinta(ronda);
    const tecles = grid.children[1].children;
    const dolenta = String(Number(ronda.answer) + 1);
    for (const xifra of dolenta) tecles.find((b) => b.textContent === xifra).click();
    tecles.find((b) => b.textContent === '✅').click();
    const feedback = joc.elements.get('feedback');
    expect(feedback.className).toContain('bad');
    expect(feedback.textContent).toContain(String(ronda.answer));
  });
});

// ---------- Correcció del contingut ----------
// No n'hi ha prou que la resposta sigui a les opcions: aquí es torna a calcular
// a partir del que veu la nena (enunciat i dibuix) i es comprova que sigui l'única bona.
describe('la resposta és correcta i única', () => {
  function cadaNivell(gen, fes, quantes = 300) {
    for (let nivell = 1; nivell <= 3; nivell++) for (const r of rondes(gen, nivell, quantes)) fes(r, nivell);
  }
  const nombres = (t) => (String(t).match(/\d+/g) || []).map(Number);
  const senseEtiquetes = (html) => html.replace(/<[^>]*>/g, ' ');

  it('la resposta és a les opcions amb el mateix tipus (es compara amb ===)', () => {
    for (const mapa of Object.values(AREES)) for (const curs of CURSOS) for (const gen of mapa[curs]) {
      cadaNivell(gen, (r) => {
        if (!r.format) expect(r.options.includes(r.answer), `${r.label}: ${r.question} → ${r.answer}`).toBe(true);
      }, 40);
    }
  });

  it('robot: seguint el programa s\'arriba a la resposta i a cap altra', () => {
    const PAS = { '➡️': [1, 0], '⬅️': [-1, 0], '⬆️': [0, 1], '⬇️': [0, -1] };
    const fletxes = (t) => t.match(/➡️|⬅️|⬆️|⬇️/g);
    const camina = (inici, fl) => fl.map((f) => (inici = [inici[0] + PAS[f][0], inici[1] + PAS[f][1]]).join(','));
    const llegeix = (r) => ({
      inici: r.visualHTML.match(/data-robot="(\d),(\d)"/).slice(1).map(Number),
      marques: Object.fromEntries([...r.visualHTML.matchAll(/data-marca="([\d,]+)">([^<]+)</g)].map((m) => [m[2], m[1]])),
    });
    cadaNivell(joc.genRobotF(['tria', 'tria', 'tria'], [3, 4, 5], 4), (r) => {
      const { inici, marques } = llegeix(r);
      const arriben = r.options.filter((o) => camina(inici, fletxes(o)).includes(marques['⭐']));
      expect(arriben, r.visualHTML).toEqual([r.answer]);
    });
    for (const mode of ['segueix', 'bucle', 'condicio']) {
      cadaNivell(joc.genRobotF([mode, mode, mode], mode === 'bucle' ? [2, 3, 4] : [3, 4, 5], 4), (r) => {
        const { inici, marques } = llegeix(r);
        const programa = senseEtiquetes(r.visualHTML.split('num-card')[1]);
        const voltes = mode === 'segueix' ? 1 : Number(programa.match(/Repeteix (\d)/)[1]);
        let on = inici.slice();
        const grogues = [...r.visualHTML.matchAll(/data-groga="([\d,]+)"/g)].map((m) => m[1]);
        for (let i = 0; i < voltes; i++) {
          if (mode === 'condicio') { on[0]++; if (grogues.includes(on.join(','))) on[1]++; }
          else for (const f of fletxes(programa)) { on[0] += PAS[f][0]; on[1] += PAS[f][1]; }
        }
        expect(marques[r.answer], r.visualHTML).toBe(on.join(','));
        expect(new Set(Object.values(marques)).size).toBe(r.options.length);
      });
    }
  });

  it('igualtats, balança, coordenades, compàs i valor de les xifres', () => {
    cadaNivell(joc.genIgualtatF('certa', [10, 15, 18]), (r) => {
      const [a, b, c, d] = nombres(senseEtiquetes(r.visualHTML));
      expect(Math.max(a + b, c + d), 'passa del sostre de 1r').toBeLessThanOrEqual(20);
      expect(r.answer.startsWith('Sí')).toBe(a + b === c + d);
    });
    cadaNivell(joc.genIgualtatF('falta', [20, 50, 100]), (r) => {
      const [a, b, c] = nombres(senseEtiquetes(r.visualHTML));
      expect(c + r.answer).toBe(a + b);
    });
    cadaNivell(joc.genBalancaBlocsF([8, 12, 16]), (r) => {
      const blocs = (r.visualHTML.match(/🟦/gu) || []).length; // els de l'objecte i els de l'altre plat
      const costat = nombres(r.question)[0] || 0;
      expect(r.answer).toBe(blocs - 2 * costat);
    });
    cadaNivell(joc.genCoordenadesF(), (r) => {
      const punts = [...r.visualHTML.matchAll(/data-punt="(\d),(\d)">([^<]+)</g)];
      if (/Què hi ha/.test(r.question)) {
        const [x, y] = nombres(r.question);
        expect(punts.find((p) => +p[1] === x && +p[2] === y)[3]).toBe(r.answer);
      } else if (/arriba/.test(r.question)) {
        const [x, y, dx, dy] = nombres(r.question);
        expect(r.answer).toBe(`(${x + dx}, ${y + dy})`);
      } else expect(r.answer).toBe(`(${punts[0][1]}, ${punts[0][2]})`);
    });
    cadaNivell(joc.genCompletaCompasF(), (r) => {
      const valor = { 'la rodona': 4, 'la blanca': 2, 'la negra': 1, 'la corxera': 0.5 };
      const figures = r.visualHTML.match(/<svg[\s\S]*?<\/svg>/g).map((f) =>
        !f.includes('<line') ? 4 : f.includes('fill="white" stroke') ? 2 : f.includes('<path') ? 0.5 : 1);
      expect(figures.reduce((s, v) => s + v, 0) + valor[r.answer]).toBe(nombres(r.question)[0]);
    });
    cadaNivell(joc.genValorXifraF([2, 3, 5]), (r) => {
      if (/quant val/.test(r.question)) {
        const [n, x] = nombres(r.question);
        expect(r.answer).toBe(x * 10 ** (String(n).length - 1 - String(n).indexOf(String(x))));
      } else expect(nombres(senseEtiquetes(r.visualHTML)).reduce((s, v) => s + v, 0)).toBe(r.answer);
    });
  });

  it('canvi, sectors, moda i atzar', () => {
    const cent = (t) => { const [e, c = 0] = nombres(t); return e * 100 + c; };
    for (const gen of [joc.genCanviF([[10], [20], [20, 50]], false), joc.genCanviF([[5], [10, 20], [20, 50]], true)]) {
      cadaNivell(gen, (r) => {
        const [, preu, bitllet] = r.question.match(/coste?n?t?a? (.*) i paguem amb un bitllet de (\d+) €/);
        expect(cent(preu) + cent(r.answer), r.question).toBe(bitllet * 100);
      });
    }
    cadaNivell(joc.genSectorsF(), (r) => {
      const suma = [...r.visualHTML.matchAll(/data-pct="(\d+)"/g)].reduce((s, m) => s + +m[1], 0);
      expect(suma).toBe(100);
    });
    cadaNivell(joc.genModaF(), (r) => {
      const vots = senseEtiquetes(r.visualHTML).replace(/^[^a-zà-ú]*/, '').trim().split(', ');
      const quants = (v) => vots.filter((x) => x === v).length;
      r.options.filter((o) => o !== r.answer).forEach((o) => expect(quants(o)).toBeLessThan(quants(r.answer)));
    });
    cadaNivell(joc.genAtzarF(), (r) => {
      if (!/Serà vermella/.test(r.question)) return;
      const v = r.visualHTML.includes('🔴'), b = r.visualHTML.includes('🔵');
      expect(r.answer).toBe(!v ? 'És impossible' : b ? 'Potser sí, potser no' : 'Segur que sí');
    });
  });

  it('cap opció de fracció no val el mateix que la bona', () => {
    const valor = (t) => { const [a, b] = nombres(t); return a / b; };
    for (const mode of ['identificar', 'equivalent', 'suma', 'sumaDif']) {
      cadaNivell(joc.genFraccioF([mode, mode, mode]), (r) => {
        expect(r.options.filter((o) => Math.abs(valor(o) - valor(r.answer)) < 1e-9), r.question).toHaveLength(1);
      });
    }
  });

  it('arrodonir no pregunta mai pel punt mig, i les notes no passen de 10', () => {
    for (const mode of ['desena', 'centena', 'decimal']) {
      cadaNivell(joc.genArrodonirF([mode, mode, mode]), (r) => {
        expect(r.question).not.toMatch(mode === 'centena' ? /\b\d50\b/ : mode === 'desena' ? /\b\d5\b/ : /,5/);
      });
    }
    cadaNivell(joc.genMitjanaF([3, 4, 4]), (r) => expect(Math.max(...nombres(r.question))).toBeLessThanOrEqual(10));
  });
});

describe('el català de les preguntes', () => {
  it('concorda i apostrofa', () => {
    for (let nivell = 1; nivell <= 3; nivell++) {
      for (const r of rondes(joc.genRestaVisualF([5, 8, 10], 3), nivell)) {
        expect(r.question).not.toMatch(/En marxen 1\b|En marxa ([2-9]|10)\b/);
        expect(r.question).not.toMatch(/(pomes|flors|galetes|abelles|pilotes).*Quants/);
      }
      for (const r of rondes(joc.genDivF([true, true, true]), nivell)) expect(r.question).not.toMatch(/(pomes|flors|galetes|abelles|pilotes).*Quants/);
      for (const r of rondes(joc.genCalendariF(), nivell)) expect(r.question).not.toMatch(/ de [aeiou]/);
    }
  });

  it('les parelles que comencen igual comparteixen lletra i so', () => {
    for (const r of rondes(joc.genSoInicialF(3), 1, 400)) {
      if (!/comença igual/.test(r.question)) continue;
      const model = r.question.match(/que (.*)\?/)[1].toLowerCase();
      const igual = r.options.filter((o) => joc.soInicial(o) === joc.soInicial(model) || joc.primeraLletra(o) === joc.primeraLletra(model));
      expect(igual, `${model}: ${r.options}`).toEqual([r.answer]);
    }
  });

  it('comptar paraules no fa servir frases amb apòstrof', () => {
    for (let nivell = 1; nivell <= 3; nivell++) {
      for (const r of rondes(joc.genComptaMotsF(['curtes', 'mitjanes', 'llargues']), nivell)) expect(r.visualHTML).not.toContain("'");
    }
  });
});

// ---------- Zona de pares: què es treballa a cada curs ----------
describe('el desglossament per als pares', () => {
  const MAPES = { mates: joc.GENS, lletres: joc.GENS_LLETRES, musica: joc.GENS_MUSICA };
  for (const curs of CURSOS) {
    it(`${curs}: descriu tots els tipus de repte que surten, i cap que no surti`, () => {
      for (const [area, mapa] of Object.entries(MAPES)) {
        const linies = joc.QUE_ES_TREBALLA[curs]?.[area];
        expect(linies, `${curs}/${area} no té desglossament`).toBeTruthy();
        const surten = new Set();
        for (const gen of mapa[curs]) for (let nivell = 1; nivell <= 3; nivell++) for (const r of rondes(gen, nivell, 60)) surten.add(r.type);
        const descrits = linies.flatMap((l) => l[0]);
        expect([...new Set(descrits)].sort(), `${curs}/${area}`).toEqual([...surten].sort());
        expect(linies.length, `${curs}/${area}: falten troballes per a tants temes`).toBeLessThanOrEqual(joc.TROBALLES[area].length);
        expect(new Set(linies.map((l) => l[3])).size, `${curs}/${area}: noms de tema repetits`).toBe(linies.length);
        for (const [, que, com, nom] of linies) {
          expect(nom.length, que).toBeGreaterThan(3);
          expect(nom.length, `nom de tema massa llarg: ${nom}`).toBeLessThanOrEqual(26);
          expect(que.length, que).toBeGreaterThan(5);
          expect(que.length, `massa llarg per llegir-ho d'un cop d'ull: ${que}`).toBeLessThanOrEqual(115);
          expect(com.length, que).toBeGreaterThan(5);
          expect(joc.queEsTreballaHTML(curs)).toContain(que);
        }
      }
    });
  }

  it('2n: al nivell 1 les sumes amb teclat no en porten', () => {
    for (const r of rondes(joc.genOpTeclatF(['suma', 'resta', 'suma'], [50, 99, 200], [false, true, true]), 1)) {
      const [a, b] = r.question.match(/\d+/g).map(Number);
      expect((a % 10) + (b % 10)).toBeLessThan(10);
    }
  });
});

// ---------- Sostres de cada curs ----------
describe('els sostres decidits amb el currículum', () => {
  const nombres = (x) => (String(x).match(/\d+/g) || []).map(Number);
  const textDe = (h) => h.replace(/<[^>]*>/g, ' ');
  const totes = (curs) => [1, 2, 3].flatMap((n) => joc.GENS[curs].flatMap((g) => rondes(g, n, 80)));

  it('1r: compara i ordena fins a 199, i en fa servir de més de 99', () => {
    const r = [1, 2, 3].flatMap((n) => joc.GENS.p1.flatMap((g) => rondes(g, n, 300))).filter((x) => x.type === 'ordenar');
    const grans = r.map((x) => Math.max(...x.answer.match(/\d+/g).map(Number)));
    expect(Math.max(...grans)).toBeLessThanOrEqual(199);
    expect(Math.max(...grans)).toBeGreaterThan(99);
  });

  it('1r: «Quantes en queden?» amb els femenins', () => {
    for (const r of joc.GENS.p1.flatMap((g) => rondes(g, 2, 300)).filter((x) => x.type === 'resta' && /queden/.test(x.question))) {
      expect(r.question).not.toMatch(/(pomes|flors|galetes|abelles|pilotes).*Quants/);
    }
  });

  it('2n: ni taules ni múltiples', () => {
    for (const r of totes('p2')) expect(['multiplicacio', 'multiples', 'divisio']).not.toContain(r.type);
  });

  // Decret 175/2022, sabers de matemàtiques i llengua per cicles, i orientacions del Departament
  it('2n: nombres fins a 199 i diners sense cèntims', () => {
    for (const r of totes('p2')) {
      if (['suma', 'resta', 'ordenar', 'sequencia', 'dobles', 'igualtat'].includes(r.type)) {
        for (const n of nombres(`${r.question} ${r.answer}`)) expect(n, r.question).toBeLessThanOrEqual(199);
      }
      if (r.type === 'descomposicio') expect(nombres(String(r.question + ' ' + (/Quin nombre/.test(r.question) ? r.answer : '')))[0], r.question).toBeLessThanOrEqual(199);
      if (r.type === 'compara') {
        const files = [...r.visualHTML.matchAll(/digit-row">(.*?)<\/div><\/div>/g)].map((m) => +m[1].replace(/<[^>]*>/g, ''));
        expect(files).toHaveLength(2);
        files.forEach((n) => expect(n).toBeLessThanOrEqual(199));
      }
      if (r.type === 'monedes') expect(r.visualHTML + r.options.join()).not.toMatch(/ c<|cèntims/);
    }
  });

  it('2n: les monedes i els bitllets sumen la resposta', () => {
    for (const r of totes('p2').filter((x) => x.type === 'monedes')) {
      expect(nombres(textDe(r.visualHTML)).reduce((s, v) => s + v, 0)).toBe(nombres(r.answer)[0]);
    }
  });

  it('4t: la superfície es compta amb quadrats, no es calcula amb la fórmula', () => {
    for (const r of totes('p4').filter((x) => x.type === 'perimetre')) {
      expect(r.question).not.toMatch(/àrea/);
      if (/quadrats/.test(r.question)) expect((r.visualHTML.match(/<rect /g) || []).length).toBe(r.answer);
    }
  });

  it('els múltiples i divisors són de 5è i 6è, i no hi ha arrels quadrades', () => {
    for (const c of ['p1', 'p2', 'p3', 'p4']) for (const r of totes(c)) expect(r.type).not.toBe('multiples');
    for (const r of totes('p6')) expect(r.question).not.toMatch(/arrel/);
  });

  it('les figures i els silencis escrits no surten abans de 3r', () => {
    for (const c of ['i3', 'i4', 'i5', 'p1', 'p2']) {
      for (const r of [1, 2, 3].flatMap((n) => joc.GENS_MUSICA[c].flatMap((g) => rondes(g, n, 20)))) {
        expect(`${r.question} ${(r.options || r.items).join(' ')}`).not.toMatch(/negra|blanca|rodona|corxer/);
      }
    }
  });

  it("l'apòstrof l' i la ç arriben a 5è", () => {
    for (const c of ['p3', 'p4']) {
      for (const r of [1, 2, 3].flatMap((n) => joc.GENS_LLETRES[c].flatMap((g) => rondes(g, n, 60)))) {
        if (r.type === 'gramatica') expect(r.options).not.toContain("l'");
        if (r.type === 'ortografia') expect(r.options.join(' ')).not.toMatch(/ç/);
      }
    }
  });

  it('4t: ni decimals ni nombres de més de 9.999 per comparar o descompondre', () => {
    for (const r of totes('p4')) {
      expect(r.type).not.toBe('decimals');
      if (r.type === 'compara') {
        const xifres = [...r.visualHTML.matchAll(/digit-row">(.*?)<\/div><\/div>/g)].map((m) => m[1].replace(/<[^>]*>/g, '').length);
        expect(Math.max(...xifres)).toBeLessThanOrEqual(4);
      }
      if (r.type === 'descomposicio' && /nombre/.test(r.question)) expect(Number(String(r.question.match(/\d+/) || 0))).toBeLessThanOrEqual(9999);
    }
  });
});

// ---------- Progressió dins de cada cicle ----------
// El currículum va per cicles; que el segon curs no sigui mai més fàcil que el primer, al
// mateix nivell adaptatiu, és criteri nostre (docs/curriculum.md).
describe('dins de cada cicle, el segon curs no és més fàcil que el primer', () => {
  const MAPES = { mates: joc.GENS, lletres: joc.GENS_LLETRES, musica: joc.GENS_MUSICA };
  const CICLES = [['p1', 'p2'], ['p3', 'p4'], ['p5', 'p6']];
  const mostra = (area, curs, nivell, n) => MAPES[area][curs].flatMap((g) => rondes(g, nivell, n));
  const visibles = (r) => `${r.question} ${r.visualHTML.replace(/<svg.*?<\/svg>/gs, ' ').replace(/style="[^"]*"/g, '').replace(/<\/span>/g, '').replace(/<[^>]*>/g, ' ')} ${r.answer}`;

  // Només els tipus on «més gran» vol dir «més difícil»: fora problemes (un pas o dos),
  // monedes (euros sencers o cèntims), mesures, perímetre i àrea, i gràfics.
  const PER_MIDA = ['suma', 'resta', 'dobles', 'compara', 'ordenar', 'sequencia', 'descomposicio', 'igualtat', 'multiplicacio', 'divisio', 'operacions', 'percentatge', 'multiples'];
  it('els nombres més grans de cada tipus i nivell no baixen', () => {
    for (const [baix, alt] of CICLES) for (const nivell of [1, 2, 3]) {
      const maxims = (curs) => {
        const m = {};
        for (const r of mostra('mates', curs, nivell, 600)) if (PER_MIDA.includes(r.type)) m[r.type] = Math.max(m[r.type] || 0, ...(visibles(r).match(/\d+/g) || []).map(Number));
        return m;
      };
      const a = maxims(baix), b = maxims(alt);
      // un 10% de marge: són mostres a l'atzar, no els paràmetres
      for (const t of Object.keys(a)) if (t in b) expect(b[t], `${t}, nivell ${nivell}: ${baix} arriba a ${a[t]} i ${alt} a ${b[t]}`).toBeGreaterThanOrEqual(a[t] * 0.9);
    }
  });

  it('si un tipus es respon tocant, ordenant o escrivint al primer curs, al segon també', () => {
    for (const area of Object.keys(MAPES)) for (const [baix, alt] of CICLES) {
      const tipus = (curs, f) => new Set([1, 2, 3].flatMap((n) => mostra(area, curs, n, 30)).filter(f).map((r) => r.type));
      const alAlt = tipus(alt, () => true), ambGestAlt = tipus(alt, (r) => r.format);
      for (const t of tipus(baix, (r) => r.format)) if (alAlt.has(t)) expect([...ambGestAlt], `${area} ${t}: ${alt} només tria`).toContain(t);
    }
  });

  it('el més difícil que surt al primer curs també és al segon', () => {
    const CAL = [
      ['mates', 'p2', /^Ordena els nombres|^Abans i després/, 2], ['lletres', 'p2', /^Forma la paraula/, 1], ['musica', 'p2', /^De greu a agut/, 1],
      ['mates', 'p4', /^Ordena els nombres|^Quanta estona|^Seqüències/, 3], ['lletres', 'p4', /^Ordena la frase 📝|^Toca els del grup/, 2],
      ['mates', 'p6', /^Toca els divisors/, 1], ['lletres', 'p6', /^Ordena la frase 📝|^Conjuguem/, 2], ['lletres', 'p5', /^Conjuguem/, 1], ['musica', 'p6', /^Quin compàs sona/, 1],
    ];
    for (const [area, curs, re, quants] of CAL) for (const n of [1, 2, 3]) {
      expect(new Set(mostra(area, curs, n, 20).map((r) => r.label).filter((l) => re.test(l))).size, `${area} ${curs} nivell ${n} ${re}`).toBe(quants);
    }
  });

  it('5è i 6è: fraccions i robot pugen de nivell en nivell i de curs en curs', () => {
    const voltes = (curs, n) => Math.max(...mostra('mates', curs, n, 20).filter((r) => r.type === 'robot' && /groga/.test(r.visualHTML)).map((r) => +r.visualHTML.match(/Repeteix (\d)/)[1]));
    for (const n of [2, 3]) expect(voltes('p6', n)).toBeGreaterThan(voltes('p5', n));
    const fr = (curs, n) => mostra('mates', curs, n, 20).filter((r) => r.type === 'fraccions').map((r) => r.question).join(' ');
    expect(fr('p5', 1)).toMatch(/més gran/); expect(fr('p5', 2)).toMatch(/ \+ /); expect(fr('p5', 3)).toMatch(/ de \d/);
  });
});

// ---------- Aspecte que afecta el contingut ----------
describe('el tipus de lletra i la festa', () => {
  it('pal a infantil, lligada de 1r a 3r, impremta després, i es pot canviar', () => {
    const esperat = { i3: 'pal', i4: 'pal', i5: 'pal', p1: 'lligada', p2: 'lligada', p3: 'lligada', p4: 'impremta', p5: 'impremta', p6: 'impremta' };
    for (const curs of CURSOS) expect(joc.lletraDe({ curs }), curs).toBe(esperat[curs]);
    expect(joc.lletraDe({ curs: 'p1', lletra: 'pal' })).toBe('pal');
  });

  it('els reptes on importa si la lletra és majúscula es veuen tal com són', () => {
    for (const curs of CURSOS) for (const gen of joc.GENS_LLETRES[curs]) for (const r of rondes(gen, 2, 30)) {
      const opcions = (r.options || r.items).map(String);
      const nomesCanviaLaCaixa = new Set(opcions.map((o) => o.toLowerCase())).size < new Set(opcions).size;
      if (nomesCanviaLaCaixa) expect(joc.esLiteral(r), `${curs}: ${r.label}`).toBe(true);
    }
  });

  it('en acabar una ronda, el lloc queda de festa i les estrelles no canvien', () => {
    const p = { name: 'Prova', avatar: '🦊', curs: 'p1', stars: 7, level: 1, bestLevel: 1, history: [] };
    joc.startGame(p); joc.triaArea('lletres'); joc.openBlockEnd();
    expect(p.festa.llocs).toEqual(['lletres']);
    joc.triaArea('lletres'); joc.openBlockEnd();
    expect(p.festa.llocs).toEqual(['lletres']);
    expect(p.stars).toBe(7);
  });
});

// ---------- El progrés de cada perfil ----------
// Sortir del perfil sense triar cap àrea desava l'estat de l'última partida:
// posava les estrelles a zero o hi copiava les de l'altra jugadora.
describe('el progrés no es perd ni es barreja entre perfils', () => {
  const perfil = (name, stars) => ({ name, avatar: '🦊', curs: 'p2', stars, level: 2, bestLevel: 3,
    nivells: { mates: { level: 2, bestLevel: 3 }, lletres: { level: 1, bestLevel: 1 }, musica: { level: 1, bestLevel: 1 } },
    history: [{ level: 2, correct: true, elapsedMs: 3000, type: 'suma', area: 'mates' }] });
  const foto = (p) => JSON.parse(JSON.stringify([p.stars, p.nivells, p.history]));

  it('entrar i sortir sense jugar no canvia res', () => {
    const j = carregaJoc();
    const a = perfil('A', 73), abans = foto(a);
    j.startGame(a);
    expect(j.state.stars).toBe(73);
    j.showProfileScreen();
    expect(foto(a)).toEqual(abans);
  });

  it('una jugadora no es queda amb les dades de l\'anterior', () => {
    const j = carregaJoc();
    const a = perfil('A', 73), b = perfil('B', 48), abans = foto(b);
    j.startGame(a); j.triaArea('mates'); j.state.stars = 90; j.showProfileScreen();
    expect(a.stars).toBe(90);
    j.startGame(b); j.showProfileScreen();
    expect(foto(b)).toEqual(abans);
  });

  it('reiniciar el progrés es manté en sortir', () => {
    const j = carregaJoc();
    const a = perfil('A', 73);
    j.startGame(a); j.triaArea('mates'); j.showProfileScreen();
    j.resetProgress(a);
    j.startGame(a); j.showProfileScreen();
    expect([a.stars, a.history.length, a.nivells.mates.bestLevel]).toEqual([0, 0, 1]);
  });
});

// ---------- El quadern, el repàs i la tria de tema ----------
describe('el quadern, «Tornem-hi» i «Tria un tema»', () => {
  const nou = (curs = 'p2') => ({ name: 'Prova', avatar: '🦊', curs, stars: 0, level: 1, bestLevel: 1, history: [] });
  const respon = (j, be) => { const r = j.state.current; j.handleAnswer(be ? r.answer : '(una altra)', null); return r; };

  it('cada tema de cada curs dona rondes del seu tipus a tots els nivells', () => {
    for (const curs of CURSOS) for (const area of Object.keys(AREES)) for (const t of joc.temesDe(curs, area)) for (const nivell of [1, 2, 3]) {
      joc.state.level = nivell;
      const usos = new Map(), vistes = new Set();
      for (let i = 0; i < 10; i++) {
        const r = joc.rondaDe(area, curs, t.tipus, usos, vistes);
        expect(r, `${curs}/${area} «${t.nom}» nivell ${nivell}`).toBeTruthy();
        expect(t.tipus).toContain(r.type);
      }
      // cap tema pot ser sempre la mateixa pregunta
      expect(vistes.size, `${curs}/${area} «${t.nom}» nivell ${nivell}`).toBeGreaterThanOrEqual(3);
    }
  });

  it('també cada tipus sol, que és el que demana el repàs', () => {
    for (const curs of CURSOS) for (const area of Object.keys(AREES)) for (const tipus of joc.temesDe(curs, area).flatMap((t) => t.tipus)) for (const nivell of [1, 2, 3]) {
      joc.state.level = nivell;
      expect(joc.rondaDe(area, curs, [tipus], new Map(), new Set())?.type, `${curs}/${area}/${tipus} nivell ${nivell}`).toBe(tipus);
    }
  });

  it('la troballa es guanya amb deu preguntes, encertades o no, i no es perd', () => {
    const j = carregaJoc(), p = nou();
    j.startGame(p); j.triaArea('mates', 0);
    const tema = j.temesDe('p2', 'mates')[0];
    for (let i = 0; i < 10; i++) {
      expect(j.comVa(p, 'p2', 'mates', tema).trobada).toBe(false);
      expect(tema.tipus).toContain(respon(j, i % 2 === 0).type);
      if (i < 9) j.newRound();
    }
    expect(j.comVa(p, 'p2', 'mates', tema)).toMatchObject({ fetes: 10, encerts: 5, trobada: true, estat: 'p' });
    expect(j.state.trobades.map((t) => t.nom)).toEqual([tema.nom]);
    expect(p.setmanes[j.clauSetmana(0)]).toBe(10);
    // en canviar de curs, les d'abans hi continuen sent
    p.curs = 'p3';
    expect(j.comVa(p, 'p2', 'mates', tema).trobada).toBe(true);
  });

  it('«ja ho domina» vol deu preguntes i un 80% d\'encerts', () => {
    const tema = joc.temesDe('p2', 'mates')[3], com = (d) => joc.comVa({ curs: 'p2', practica: { p2: { mates: { rellotge: d } } } }, 'p2', 'mates', tema).estat;
    expect(com([9, 9, '111111111'])).toBe('p');
    expect(com([10, 8, '1111111100'])).toBe('d');
    expect(com([10, 7, '1111111000'])).toBe('p');
    expect(com([40, 18, '1111111111'])).toBe('d'); // compten les últimes, no els errors del principi
  });

  it('el que es falla va al repàs, i en surt quan s\'encerta allà', () => {
    const j = carregaJoc(), p = nou();
    j.startGame(p); j.triaArea('mates');
    p.nivells.mates.level = 3; j.triaArea('mates');
    const fallada = respon(j, false);
    expect(j.repasDe(p)).toMatchObject([{ curs: 'p2', area: 'mates', tipus: fallada.type, nivell: 3 }]);
    j.showProfileScreen(); j.startGame(p);
    const abans = JSON.stringify(p.nivells);
    j.comencaRepas();
    expect([j.state.total, j.state.level, j.state.current.type]).toEqual([1, 3, fallada.type]);
    respon(j, false);
    expect(j.repasDe(p)[0].nivell, 'si torna a fallar, baixa una mica').toBe(2);
    j.comencaRepas(); respon(j, true);
    expect(j.repasDe(p)).toEqual([]);
    j.showProfileScreen();
    expect(JSON.stringify(p.nivells), 'el repàs no toca els nivells').toBe(abans);
    expect(p.stars).toBe(1);
  });

  it('un perfil d\'abans comença el quadern amb el que té a l\'historial', () => {
    const p = { ...nou(), history: Array.from({ length: 12 }, () => ({ level: 1, correct: true, type: 'rellotge', area: 'mates' })).concat({ level: 1, correct: true, type: 'volum', area: 'mates' }) };
    expect(joc.practicaDe(p)).toEqual({ p2: { mates: { rellotge: [12, 12, '1111111111'] } } });
  });

  it('la còpia es recupera igual, i un fitxer estrany no fa mal', () => {
    const j = carregaJoc(), p = nou();
    j.startGame(p); j.triaArea('lletres');
    for (let i = 0; i < 10; i++) { respon(j, i % 3 > 0); if (i < 9) j.newRound(); }
    j.openBlockEnd(); j.showProfileScreen();
    const copia = (perfils) => JSON.stringify({ joc: 'mon-magic', versio: 1, perfils });
    const net = (x) => JSON.parse(JSON.stringify(x));
    expect(net(j.llegeixCopia(copia([p])))).toEqual([net(p)]);
    for (const dolent of ['hola', '[]', '{}', copia([]), copia([null]), copia([{ name: 'X', curs: 'p9' }]), copia([{ name: 7, curs: 'p1' }])]) expect(j.llegeixCopia(dolent), dolent).toBe(null);
    const rar = net(j.llegeixCopia(copia([{ name: 'Un nom llarguíssim de debò', curs: 'p1', avatar: '<img>', stars: -3, level: 99, lletra: 'x', history: [{ type: '<b>', area: 'mates' }, { type: 'suma', area: 'x' }, 3], practica: { p1: { mates: { suma: [5, 9, 'a1b0'], constructor: [1, 1, '1'] } } }, repas: [{ curs: 'p1', area: 'mates', tipus: 'no' }], setmanes: { '<i>': 3 } }])))[0];
    expect(rar).toEqual({ name: 'Un nom llarguís', avatar: '🦊', curs: 'p1', stars: 0, level: 3, bestLevel: 1, nivells: {}, history: [], practica: { p1: { mates: { suma: [5, 5, '10'] } } }, setmanes: {}, repas: [] });
  });
});

// ---------- Bancs de llengua per curs (3r a 6è) ----------
describe('els bancs de llengua són diferents a cada curs', () => {
  const B = joc.BANCS;
  // què identifica cada entrada: la parella, la pregunta, la frase...
  const clau = {
    SINONIMS: (p) => p.slice().sort().join('='), ANTONIMS: (p) => p.slice().sort().join('='), COMPRENSIO: (c) => c.text,
    DEFINICIONS: (d) => d[1], FORMACIO_MOTS: (f) => f[1],
  };
  const entrades = (nom, curs) => {
    const b = B[nom][curs];
    const llista = Array.isArray(b) ? b : Object.values(b).flat();
    return llista.map((e) => (nom === 'FAMILIES' ? e[1] : [(clau[nom] || ((x) => (Array.isArray(x) ? x[0] : x)))(e)])).flat();
  };

  it('cap entrada no es repeteix, ni dins d\'un curs ni entre cursos, i n\'hi ha prou', () => {
    for (const nom of Object.keys(B)) {
      const tot = Object.keys(B[nom]).flatMap((c) => entrades(nom, c));
      expect(tot.filter((x, i) => tot.indexOf(x) !== i), nom).toEqual([]);
      for (const c of Object.keys(B[nom])) expect(entrades(nom, c).length, `${nom} ${c}`).toBeGreaterThanOrEqual(10);
    }
  });

  it('cada curs fa servir només el seu banc', () => {
    for (const c of ['p3', 'p4', 'p5', 'p6']) {
      const seves = new Set(Object.values(B.SINONIMS[c]).flat(2).concat(Object.values(B.ANTONIMS[c]).flat(2)));
      for (const r of [1, 2, 3].flatMap((n) => joc.GENS_LLETRES[c].flatMap((g) => rondes(g, n, 120)))) {
        if (/^(Sinònims|Contraris)/.test(r.label)) for (const o of r.options) expect(seves.has(o), `${c}: ${o}`).toBe(true);
        if (r.type === 'sinonims' || r.type === 'antonims') expect(new Set(r.options).size).toBe(4);
      }
    }
  });

  it('a sinònims i contraris, cap opció dolenta no és també bona', () => {
    for (const [nom, label] of [['SINONIMS', /^Sinònims/], ['ANTONIMS', /^Contraris/]]) for (const c of ['p3', 'p4', 'p5', 'p6']) {
      const parelles = Object.values(B[nom][c]).flat();
      for (const r of joc.GENS_LLETRES[c].flatMap((g) => rondes(g, 2, 300)).filter((x) => label.test(x.label))) {
        const q = r.question.match(/ (?:que|de) ([^?]+)\?$/)[1].toLowerCase();
        const bones = r.options.filter((o) => parelles.some((p) => p.includes(q) && p.includes(o) && o !== q));
        expect(bones, r.question).toEqual([r.answer]);
        for (const [a, no] of joc.NO_JUNTS) if (a === q) expect(r.options, r.question).not.toContain(no);
      }
    }
  });

  it('les classes de paraules van per cicles: adverbi i pronom, només a 5è i 6è', () => {
    const classes = (c) => new Set(joc.GENS_LLETRES[c].flatMap((g) => rondes(g, 1, 200)).filter((r) => /^Quina mena de paraula/.test(r.label)).flatMap((r) => r.options));
    expect([...classes('p3')].sort()).toEqual(['Un adjectiu', 'Un nom', 'Un verb']);
    expect([...classes('p4')].sort()).toEqual(['Un adjectiu', 'Un determinant', 'Un nom', 'Un verb']);
    expect(classes('p5')).toContain('Un adverbi'); expect(classes('p5')).not.toContain('Un pronom'); expect(classes('p6')).toContain('Un pronom');
    for (const c of ['p4', 'p5', 'p6']) for (const r of joc.GENS_LLETRES[c].flatMap((g) => rondes(g, 1, 100)).filter((x) => /subratllada/.test(x.question))) {
      expect((r.visualHTML.match(/<u /g) || []).length).toBe(1); expect(r.visualHTML.replace(/<[^>]*>/g, '')).not.toMatch(/\//);
    }
  });
});

describe('les mascotes', () => {
  it('cada emoji d\'avatar té el seu dibuix i el seu nom, sense repetir-ne cap', () => {
    const noms = joc.AVATARS.map((a) => joc.MASCOTA_DE[a]);
    expect(noms.every(Boolean)).toBe(true);
    expect(new Set(noms).size).toBe(joc.AVATARS.length);
    const html = readFileSync(join(arrel, 'index.html'), 'utf8');
    for (const n of noms) expect(html, n).toContain(`      ${n}:{nom:'`);
  });
});
