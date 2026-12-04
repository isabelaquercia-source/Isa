#!/usr/bin/env node
/* Servidor estático local. Uso: node tools/serve.mjs [--port 4173] [--csp]
   --csp aplica uma política de segurança parecida com a do visualizador de artefatos. */
import { startServer, parseArgs } from './_lib.mjs';
const a = parseArgs(process.argv.slice(2));
const { url } = await startServer({ port: Number(a.port) || 4173, csp: !!a.csp });
console.log('CinesiAtlas em ' + url + (a.csp ? '  (com CSP)' : ''));
