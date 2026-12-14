// Gera atlas.html autocontido (catálogo embutido). Uso: node scripts/gerar.mjs
import fs from 'node:fs'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validar, carregar } from './validar.mjs';
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { erros } = validar();
if (erros.length) { console.error(erros.join('\n')); process.exit(1); }
const { tax, itens } = carregar();
const conceitos = itens.map(i => i.r).sort((a, b) => a.nome_pt.localeCompare(b.nome_pt, 'pt'));
const dados = { versao: tax.versao, categorias: tax.categorias.map(({ id, nome }) => ({ id, nome })), conceitos };
const json = JSON.stringify(dados).replace(/</g, '\\u003c');
const html = fs.readFileSync(path.join(raiz, 'scripts/template.html'), 'utf8').replace('/*CATALOGO*/null', () => json);
fs.writeFileSync(path.join(raiz, 'atlas.html'), html);
console.log(`atlas.html gerado: ${conceitos.length} conceitos, ${(html.length / 1024).toFixed(0)} KB`);
