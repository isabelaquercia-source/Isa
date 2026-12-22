#!/usr/bin/env node
/* Testa a página corpo3d.html (ou nosso-corpo3d.html, com --pagina nosso-corpo3d.html) de verdade, no navegador (celular simulado): toque escolhe músculo, arrastar gira sem escolher,
   vistas, camadas, "Só ele", simetria do toque (o mesmo músculo dos dois lados) e ids conhecidos pelo registro.
   Uso: node tools/check-corpo3d.mjs [--pagina <arquivo>] [--shots <pasta>]   (sai com código 1 se algo falhar) */
import path from 'node:path';
import { startServer, loadPlaywright, parseArgs } from './_lib.mjs';
const a = parseArgs(process.argv.slice(2)), pagina = a.pagina || 'corpo3d.html', nosso = pagina !== 'corpo3d.html', { chromium, devices } = loadPlaywright();
const { server, url } = await startServer({ csp: true });
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 2 }), page = await ctx.newPage(); page.setDefaultTimeout(15000);
const erros = [], falhas = []; let n = 0;
page.on('pageerror', (e) => erros.push(e.message)); page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g/.test(m.text() + m.location().url)) erros.push(m.text().slice(0, 300)); });
const ok = (nome, v, obs = '') => { n++; if (!v) falhas.push(nome); console.log((v ? 'ok     ' : 'FALHOU ') + nome + (obs ? '  (' + obs + ')' : '')); };
const foto = async (nome) => { if (a.shots) await page.screenshot({ path: path.join(a.shots, nome + '.png') }); };
const pausa = (ms) => page.waitForTimeout(ms), nome = () => page.textContent('#nome'), est = () => page.evaluate(() => corpo3d.estado());
const cam = () => page.evaluate(() => corpo3d.camera());
/* espera a câmera parar (o navegador de teste desenha por software, bem mais lento que um celular) */
const parar = async () => { let u = '', k; for (let i = 0; i < 40; i++) { await pausa(120); k = JSON.stringify(await cam()); if (k === u) return; u = k; } };
await page.goto(url.replace(/\/$/, '') + '/' + pagina); await page.waitForFunction(() => window.corpo3d); await pausa(500);
const b = await page.locator('.c3-tela').boundingBox(), px = (x, y) => page.evaluate(([x, y]) => corpo3d.naTela(x, y), [x, y]);
await foto('1-frente');
const ids = await page.evaluate(() => { const R = CinesiAtlas.registry, s = new Set([...R.estruturas, ...R.ossos].map((e) => e.id)); return { fora: corpo3d.ids.filter((i) => i.slice(0, 2) !== 'x-' && !s.has(i)), sem: corpo3d.ids.filter((i) => i.slice(0, 2) === 'x-' && !corpo3d.nome(i)), faltam: R.estruturas.map((e) => e.id).filter((i) => !corpo3d.ids.includes(i)) }; });
ok('todo id existe no registro', !ids.fora.length && !ids.sem.length, [...ids.fora, ...ids.sem].join(' ')); console.log('       sem malha 3D: ' + ids.faltam.join(', '));
for (const [quem, x, y] of [['peitoral-maior', 0.9, 3.9], ['reto-femoral', nosso ? 0.82 : 0.98, -2.2], ['deltoide', 2.05, 4.5], ['reto-do-abdome', 0.45, 1.6]]) {
  const achou = [];
  for (const s of [-1, 1]) { const p = await px(s * x, y); await page.touchscreen.tap(p.x, p.y); await pausa(60); achou.push((await est()).sel); }
  ok('toque nos dois lados acha ' + quem, achou[0] === quem && achou[1] === quem, achou.join(' / '));
}
ok('a faixa mostra nome e função', (await nome()).length > 3 && !/sem ficha|não tem ficha/.test(await page.textContent('#sub')) && (await nome()) === 'Reto do abdome', await nome()); await foto('2-escolhido');
await page.click('#so'); await parar(); ok('"Só ele" isola', (await est()).so && (await page.textContent('#so')) === 'Ver tudo'); await foto('3-so-ele');
await page.click('#so'); await parar(); ok('"Ver tudo" volta', !(await est()).so);
await page.click('[data-vista="costas"]'); await parar(); let c = await cam(); ok('vista costas', Math.abs(Math.abs(c.az) - Math.PI) < 0.05, 'giro ' + c.az.toFixed(2)); await foto('4-costas');
const antes = await est(), c0 = await cam(); await page.mouse.move(b.x + 200, b.y + 250); await page.mouse.down(); await page.mouse.move(b.x + 90, b.y + 250, { steps: 6 }); await page.mouse.up(); await parar();
c = await cam(); ok('arrastar gira e não troca a escolha', Math.abs(c.az - c0.az) > 0.2 && (await est()).sel === antes.sel, 'giro ' + (c.az - c0.az).toFixed(2));
ok('depois de girar, nenhuma vista fica marcada', (await page.locator('[data-vista][aria-pressed="true"]').count()) === 0);
await page.click('[data-vista="lado"]'); await parar(); if (nosso) ok('sem botão de camada vazia', !(await page.locator('[data-camada="profundos"]').count())); else { await page.click('[data-camada="profundos"]'); await pausa(200); } await foto('5-lado');
await page.click('[data-camada="ossos"]'); await page.click('[data-vista="frente"]'); await parar(); const po = await px(nosso ? 1.06 : 0.93, -1.6); await page.touchscreen.tap(po.x, po.y); await pausa(60); ok('toque no osso acha o fêmur', (await est()).sel === 'femur' && /Osso da coxa/.test(await page.textContent('#sub')), (await est()).sel); await foto('6-ossos');
await page.click('#zoom button:nth-child(1)'); await parar(); const d1 = (await cam()).d; await page.click('#zoom button:nth-child(3)'); await parar(); ok('zoom aproxima e "corpo inteiro" volta', (await cam()).d > d1 * 1.2);
const palco = await page.evaluate(() => { corpo3d.select(null); return document.querySelector('.c3-palco').clientHeight; }), alturas = [];
for (const i of ['gluteo-maximo', 'trapezio-descendente', nosso ? 'x-pele' : 'x-face', 'extensores-do-antebraco']) alturas.push(await page.evaluate((i) => { corpo3d.select(i); return document.querySelector('.c3-palco').clientHeight; }, i));
ok('o corpo não pula quando o texto muda', alturas.every((h) => h === palco), palco + ' px de palco');
if (nosso) {   /* mover: abre, toca, pausa, régua, toque no corpo dobrado, um lado só, zerar */
  const v = () => page.evaluate(() => parseInt(document.getElementById('valor').textContent, 10)), regua = (x) => page.evaluate((x) => { const r = document.getElementById('regua'); r.value = x; r.dispatchEvent(new Event('input')); }, x);
  const ponta = (l, j) => page.evaluate(([l, j]) => { const R = CinesiAtlas.nossoRig, k = R.J[j], q = R.leva(R.globais(corpo3d.poseAtual(), l)[k], R.juntas[k][2]); return [l === 'E' ? -q[0] : q[0], q[1], q[2]]; }, [l, j]);
  await page.evaluate(() => corpo3d.select(null)); await page.click('[data-camada="musculos"]'); await page.click('#mover'); await page.waitForFunction(() => parseInt(document.getElementById('valor').textContent, 10) > 12, null, { timeout: 30000 }); ok('"Mover" abre e o agachamento toca sozinho', true, 'chegou a ' + (await v()) + '%');
  await page.click('#toca'); const v0 = await v(); await pausa(500); ok('pausar para onde está', (await v()) === v0, v0 + '%');
  await regua(100); await pausa(150); const ang = await page.evaluate(() => ['quadril', 'joelho', 'tornozelo', 'tronco'].map((k) => parseInt(document.getElementById('ang-' + k).textContent, 10))); ok('régua leva ao fundo e mostra os ângulos', ang[1] > 100 && ang[2] < 36, ang.join('° ') + '°'); await foto('6-agachado');
  await page.click('[data-vista="lado"]'); await parar(); for (const m of ['gluteo-maximo', 'vasto-lateral']) {
    const q = await page.evaluate((m) => { const R = CinesiAtlas.nossoRig, y = m === 'gluteo-maximo' ? [-1.14, 0.0, -0.6] : [-1.3, -1.6, 0.35], g = R.globais(corpo3d.poseAtual(), 'D')[m === 'gluteo-maximo' ? R.J.pelve : R.J.coxa], w = R.leva(g, y.map((c) => c * 100)); return corpo3d.naTela(w[0] / 100, w[1] / 100, w[2] / 100); }, m);
    await page.touchscreen.tap(q.x, q.y); await pausa(80); ok('toque no corpo agachado acha ' + m, (await est()).sel === m, String((await est()).sel)); }
  ok('o nome aparece por cima do corpo', (await page.textContent('#etiqueta')).length > 3, await page.textContent('#etiqueta')); await page.evaluate(() => corpo3d.select(null));
  await page.click('[data-junta="ombro"]'); await page.waitForTimeout(900); await page.click('#eixos button:nth-child(2)'); await regua(90); await pausa(100); let d = await ponta('D', 'mao'), e = await ponta('E', 'mao'); ok('os dois lados são espelho', Math.hypot(d[0] + e[0], d[1] - e[1], d[2] - e[2]) < 0.001, 'mão a ' + Math.round(-d[0]) + ' mm do meio');
  await page.click('#lados'); await regua(0); await pausa(100); d = await ponta('D', 'mao'); e = await ponta('E', 'mao'); ok('um lado só se move sozinho', Math.abs(d[0] + e[0]) > 200, 'direito desceu, esquerdo ficou');
  const alt = []; for (const j of ['tronco', 'joelho', 'agachamento']) { await page.click('[data-junta="' + j + '"]'); alt.push(await page.evaluate(() => document.querySelector('.c3-palco').clientHeight)); } ok('trocar de junta não muda o tamanho do corpo', new Set(alt).size === 1, alt.join(' '));
  await page.click('[data-junta="ombro"]'); await page.click('#zerar'); await pausa(1500); d = await ponta('D', 'mao'); e = await page.evaluate(() => CinesiAtlas.nossoRig.juntas[CinesiAtlas.nossoRig.J.mao][2]); ok('"Zerar" volta ao corpo parado', Math.hypot(d[0] - e[0], d[1] - e[1], d[2] - e[2]) < 0.5);
  /* osso não fura a pele: em cada pose e vista, conta os pontos de osso visíveis que não apareciam com o corpo parado */
  const furos = await page.evaluate(() => { const R = CinesiAtlas.nossoRig, z = R.neutra(), dois = (o) => { const p = { ...z }; for (const k in o) if (/tronco|pescoco/.test(k)) p[k] = o[k]; else { p[k + '.D'] = o[k]; p[k + '.E'] = o[k]; } return R.livre(p); }, fundos = ['femur', 'tibia', 'fibula', 'patela', 'umero', 'ulna', 'radio', 'osso-do-quadril', 'sacro', 'calcaneo', 'ossos-do-pe', 'ossos-da-mao', 'costelas', 'coluna-lombar', 'coluna-toracica', 'cranio'], out = [];
    const poses = { parado: R.livre(z), 'agachamento 50': R.agachar(0.5), 'agachamento 100': R.agachar(1), 'braço ao alto': dois({ 'ombro.flex': 160 }), 'braço ao lado 160': dois({ 'ombro.abd': 160 }), 'cotovelo 140': dois({ 'cotovelo.flex': 140 }), 'mão fechada': dois({ 'mao.fecha': 85, 'mao.punho': 60 }), 'joelho 135': dois({ 'joelho.flex': 135 }), 'quadril 115': dois({ 'quadril.flex': 115, 'joelho.flex': 90 }), 'tronco 55': dois({ 'tronco.flex': 55, 'pescoco.flex': 45 }), 'pé 30': dois({ 'tornozelo.flex': 30 }), 'ponta do pé': dois({ 'tornozelo.flex': -45 }) };
    const base = {}; for (const k in poses) { corpo3d.pose(poses[k]); [0, -1.571, 3.14, -0.8, -2.4].forEach((az, i) => { corpo3d.olhar(az, 1.5, [0, 0, 0.8]); const v = corpo3d.visiveis(), t = Object.values(v).reduce((a, b) => a + b, 0); for (const o of fundos) { const q = (v[o] || 0) / t; if (k === 'parado') base[o + i] = q; else if (q - base[o + i] > 0.0008) out.push(k + ': ' + o + ' ' + (q * 100).toFixed(2) + '%'); } }); } return out; });
  ok('nenhum osso fura a pele (11 poses, 5 vistas)', !furos.length, furos.slice(0, 12).join('; '));
  await page.click('#mover'); ok('fechar devolve a faixa do nome', await page.locator('#painel-nome').isVisible() && !(await page.locator('#junta').isVisible()));
}
const larg = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); ok('nada passa da largura da tela', larg[0] <= larg[1], larg.join(' de '));
ok('sem erros na página', !erros.length, erros.join(' | '));
await browser.close(); server.close(); console.log(`\n${n - falhas.length} de ${n} testes passaram.`); process.exit(falhas.length ? 1 : 0);
