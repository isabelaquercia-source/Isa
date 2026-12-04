#!/usr/bin/env node
/* Captura de tela de uma página do app (sobe um servidor próprio; não precisa do serve.mjs).
   Uso:
     node tools/shot.mjs --route anatomia --out /caminho/x.png
   Opções:
     --route <hash>        rota sem o "#": inicio | anatomia | anatomia-reto-femoral | cadeias-lsp | comparacao | pratica ...
     --page <arquivo>      abre outro HTML da pasta em vez de index.html (ex.: tools/lab-rig.html)
     --w 1440 --h 900      tamanho da janela (padrão 1440x900)
     --mobile              iPhone (390x844, toque, escala 3 -> imagem reduzida a escala 2)
     --tablet              iPad retrato (820x1180, toque)
     --theme dark|light    força o tema (data-theme na raiz)
     --wait 600            espera extra em ms depois das ações (padrão 500)
     --click "<css>"       clica no seletor (pode repetir; executa em ordem com --eval e --press)
     --eval "<js>"         executa JS na página (pode repetir). Dica: window.CinesiAtlas é o app.
     --press "<tecla>"     pressiona uma tecla (ex.: Escape)
     --selector "<css>"    captura só esse elemento
     --full                página inteira (rolagem)
     --scale 1|2           fator de escala (padrão 1; use 2 para ver detalhes)
     --csp                 serve com a política de segurança do visualizador de artefatos
     --strict              sai com código 1 se houver erro de página ou de console
   Imprime erros de console, erros de página e requisições que falharam. */
import path from 'node:path';
import { startServer, loadPlaywright, parseArgs, list } from './_lib.mjs';

const a = parseArgs(process.argv.slice(2));
const argv = process.argv.slice(2);
const out = a.out || '/tmp/claude-0/s/587985932357/scratchpad/shot.png';
const { chromium, devices } = loadPlaywright();
const { server, url } = await startServer({ csp: !!a.csp });
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let ctxOpts = { viewport: { width: Number(a.w) || 1440, height: Number(a.h) || 900 }, deviceScaleFactor: Number(a.scale) || 1 };
if (a.mobile) ctxOpts = { ...devices['iPhone 13'], deviceScaleFactor: Number(a.scale) || 2 };
if (a.tablet) ctxOpts = { viewport: { width: 820, height: 1180 }, deviceScaleFactor: Number(a.scale) || 1, hasTouch: true, isMobile: true };
if (a.theme) ctxOpts.colorScheme = a.theme === 'dark' ? 'dark' : 'light';
const context = await browser.newContext(ctxOpts);
const page = await context.newPage();
const problems = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') problems.push(`[console.${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => problems.push(`[pageerror] ${e.message}`));
page.on('requestfailed', (r) => problems.push(`[requestfailed] ${r.url()} ${r.failure() ? r.failure().errorText : ''}`));
page.on('response', (r) => { if (r.status() >= 400) problems.push(`[http ${r.status()}] ${r.url()}`); });

const target = url + (a.page && a.page !== true ? a.page : 'index.html') + (a.route && a.route !== true ? '#' + a.route : '');
await page.goto(target, { waitUntil: 'load' });
if (a.theme) await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), a.theme);
try { await page.evaluate(() => document.fonts && document.fonts.ready); } catch (e) { /* segue */ }
await page.waitForTimeout(350);

/* ações na ordem em que aparecem na linha de comando */
for (let i = 0; i < argv.length; i++) {
  const k = argv[i], v = argv[i + 1];
  try {
    if (k === '--click') { await page.click(v, { timeout: 4000 }); await page.waitForTimeout(250); }
    else if (k === '--eval') { const r = await page.evaluate(v); if (r !== undefined) console.log('[eval]', typeof r === 'string' ? r : JSON.stringify(r)); await page.waitForTimeout(150); }
    else if (k === '--press') { await page.keyboard.press(v); await page.waitForTimeout(150); }
  } catch (e) { problems.push(`[acao ${k} ${v}] ${e.message.split('\n')[0]}`); }
}
await page.waitForTimeout(a.wait ? Number(a.wait) : 500);

if (a.selector && a.selector !== true) {
  const el = await page.$(a.selector);
  if (el) await el.screenshot({ path: out }); else { problems.push(`[selector] não encontrei ${a.selector}`); await page.screenshot({ path: out }); }
} else await page.screenshot({ path: out, fullPage: !!a.full });

console.log('Captura: ' + path.resolve(out));
console.log(problems.length ? 'Problemas (' + problems.length + '):\n' + problems.map((p) => '  ' + p).join('\n') : 'Sem erros de console nem de página.');
await browser.close(); server.close();
process.exit(a.strict && problems.some((p) => /pageerror|console\.error|http 4|http 5/.test(p)) ? 1 : 0);
