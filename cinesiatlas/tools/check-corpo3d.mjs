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
const larg = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); ok('nada passa da largura da tela', larg[0] <= larg[1], larg.join(' de '));
ok('sem erros na página', !erros.length, erros.join(' | '));
await browser.close(); server.close(); console.log(`\n${n - falhas.length} de ${n} testes passaram.`); process.exit(falhas.length ? 1 : 0);
