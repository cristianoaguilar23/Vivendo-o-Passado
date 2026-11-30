#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
node - <<'NODE'
const fs=require('fs');
const catalog=JSON.parse(fs.readFileSync('web/catalog-seed.json','utf8'));
if(!Array.isArray(catalog.catalog_seed)) throw new Error('catalog_seed não é array');
const entries=catalog.catalog_seed;
const ids=new Set();
for(const [i,item] of entries.entries()){
  if(!item || typeof item.title!=='string' || !item.title.trim()) throw new Error(`Título inválido no registro ${i}`);
  if(item.id){if(ids.has(item.id)) throw new Error(`ID duplicado: ${item.id}`);ids.add(item.id);}
}
const android='android/app/src/main/java/com/cristianoaguilar/vivendoopassado/MainActivity.java';
const activity=fs.readFileSync(android,'utf8');
if(activity.includes('addDialog')) throw new Error('Referência obsoleta addDialog na navegação Android');
if(!activity.includes("const ids=['playerDialog','detailDialog']")) throw new Error('Lista de diálogos Android inesperada');
const js=['web/catalog.js','web/catalog-library.js','web/manchete-spotlight.js'];
for(const f of js){const {spawnSync}=require('child_process');const r=spawnSync('node',['--check',f],{encoding:'utf8'});if(r.status!==0)throw new Error(r.stderr||`Falha JS ${f}`);}
console.log(`Validação catalog: ${entries.length} registros, ${ids.size} IDs únicos; ${js.length} arquivos JS válidos.`);
NODE
