// Valida o catálogo sem dependências. Uso: node scripts/validar.mjs
import fs from 'node:fs'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export function carregar() {
  const tax = JSON.parse(fs.readFileSync(path.join(raiz, 'schemas/taxonomia.json'), 'utf8'));
  const sch = JSON.parse(fs.readFileSync(path.join(raiz, 'schemas/registro.schema.json'), 'utf8'));
  const itens = [];
  const base = path.join(raiz, 'conceitos');
  for (const cat of fs.readdirSync(base)) for (const f of fs.readdirSync(path.join(base, cat)).filter(x => x.endsWith('.json')))
    itens.push({ arq: `${cat}/${f}`, cat, f, r: JSON.parse(fs.readFileSync(path.join(base, cat, f), 'utf8')) });
  return { tax, sch, itens };
}
export function validar() {
  const { tax, sch, itens } = carregar(); const erros = [];
  const cats = new Set(tax.categorias.map(c => c.id)); const ids = new Map();
  const chaveOk = new Set(Object.keys(sch.properties));
  const tipoOk = (v, s) => !s.enum || s.enum.includes(v);
  for (const { arq, cat, f, r } of itens) {
    const e = m => erros.push(`${arq}: ${m}`);
    for (const k of sch.required) if (r[k] === undefined) e(`falta "${k}"`);
    for (const k of Object.keys(r)) if (!chaveOk.has(k)) e(`campo desconhecido "${k}"`);
    if (r.schemaVersion !== 'atlas.registro/1') e('schemaVersion inválido');
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.id || '')) e('id inválido');
    if (r.id && f !== r.id + '.json') e('nome do arquivo difere do id');
    if (!cats.has(r.categoria)) e(`categoria inexistente "${r.categoria}"`);
    if (r.categoria !== cat) e('pasta difere da categoria');
    for (const k of ['tipo', 'origem', 'status_editorial', 'camada']) if (r[k] !== undefined && !tipoOk(r[k], sch.properties[k])) e(`valor inválido em ${k}: ${r[k]}`);
    if (ids.has(r.id)) e(`id duplicado (também em ${ids.get(r.id)})`); else ids.set(r.id, arq);
    if (!Array.isArray(r.quando_usar) || !r.quando_usar.length) e('quando_usar vazio');
    if (r.camada === 'A') for (const k of ['propriedades', 'prompt_completo', 'variantes', 'acessibilidade']) if (!r[k]) e(`camada A exige "${k}"`);
    for (const c of r.propriedades?.campos || []) {
      if (c.tipo === 'numero') { if (c.min > c.padrao || c.max < c.padrao) e(`padrão fora dos limites em ${c.chave}`); }
      if (c.tipo === 'opcao' && !c.opcoes?.includes(c.padrao)) e(`padrão fora das opções em ${c.chave}`);
    }
  }
  for (const { arq, r } of itens) {
    const e = m => erros.push(`${arq}: ${m}`);
    for (const p of r.parecidos || []) { if (!ids.has(p.id)) e(`parecido inexistente "${p.id}"`); if (p.id === r.id) e('parecido consigo mesmo'); }
    for (const p of r.combina_com || []) if (!ids.has(p)) e(`combina_com inexistente "${p}"`);
    if (r.especializacaoDe && !ids.has(r.especializacaoDe)) e(`especializacaoDe inexistente "${r.especializacaoDe}"`);
  }
  return { erros, total: itens.length, itens };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { erros, total, itens } = validar();
  const porCat = {}; itens.forEach(i => porCat[i.cat] = (porCat[i.cat] || 0) + 1);
  console.log(`${total} conceitos`, porCat);
  if (erros.length) { console.error(erros.join('\n')); process.exit(1); }
  console.log('OK: catálogo válido');
}
