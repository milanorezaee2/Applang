const esbuild=require('/home/user/App/node_modules/esbuild');
const fs=require('fs');
// Build a bundle that exports the SEED lessons (pre-enrich) by importing the module and reading PRE_A1_LESSON_DEFS if exported,
// else we reconstruct by reading the enriched and the seed separately. Instead: transpile russianPreA1.ts and grab RUSSIAN_PRE_A1_LESSONS (enriched).
// For SEED, we parse the source text directly.
const src=fs.readFileSync('/home/user/App/lib/languages/russianPreA1.ts','utf8');
// Extract each lesson block's sentences array text by id
const ids=[...src.matchAll(/id: '(ru-pre-[a-z0-9-]+)'/g)].map(m=>m[1]);
console.log('seed ids count:',ids.length);
// We'll instead rely on enriched dump for final content; seed sentences for word-track == enriched sentences.
