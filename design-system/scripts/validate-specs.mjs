import fs from 'node:fs';
import path from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
const root=process.cwd(),read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const registry=read('design-system/specs/registry.json'),schema=read('design-system/schemas/spec-registry.schema.json');
const ajv=new Ajv2020({allErrors:true});addFormats(ajv);const validate=ajv.compile(schema);if(!validate(registry)){console.error(validate.errors);process.exit(1)}
const errors=[],warnings=[],m=new Map();
for(const s of registry.specs){if(m.has(s.spec_id))errors.push('duplicate '+s.spec_id);m.set(s.spec_id,s);for(const f of [s.path,...s.test_cases,...s.mockups]){const resolved=path.resolve(root,f);if(!resolved.startsWith(root+path.sep)||!fs.existsSync(resolved)||!fs.statSync(resolved).isFile())errors.push('missing/invalid path '+f)}if(s.status==='approved'&&!s.approval)errors.push('missing approval '+s.spec_id);if(s.release_status==='released'&&(s.verification_status!=='verified'||!s.approval))errors.push('release gate '+s.spec_id);if(s.issue===null)warnings.push('issue pending '+s.spec_id);if(s.verification_status!=='verified')warnings.push('verification pending '+s.spec_id);if(s.created_at>s.updated_at)errors.push('date order '+s.spec_id);if(fs.existsSync(s.path)){const text=fs.readFileSync(s.path,'utf8');if(!text.includes(s.source_version))errors.push('source version missing '+s.spec_id)}}
const active=new Set(),done=new Set();function visit(id){if(active.has(id)){errors.push('cycle '+id);return}if(done.has(id))return;const s=m.get(id);if(!s){errors.push('missing dependency '+id);return}active.add(id);for(const dep of [s.parent_spec,...s.dependencies].filter(Boolean)){if(['deprecated','archived'].includes(m.get(dep)?.status)&&!['deprecated','archived'].includes(s.status))errors.push('obsolete dependency '+dep);visit(dep)}active.delete(id);done.add(id)}for(const id of m.keys())visit(id);
console.log(JSON.stringify({specs:m.size,errors,warnings},null,2));if(errors.length)process.exit(1);
