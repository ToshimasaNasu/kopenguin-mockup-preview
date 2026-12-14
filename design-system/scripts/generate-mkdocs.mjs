import fs from 'node:fs';
const r=JSON.parse(fs.readFileSync('design-system/specs/registry.json','utf8'));
const dir='design-system/docs';fs.mkdirSync(dir+'/specs',{recursive:true});
const repo='https://github.com/ToshimasaNasu/kopenguin-mockup-preview/blob/main/';
for(const s of r.specs){let content=fs.readFileSync(s.path,'utf8');content=content.replace(/\]\(([^)]+)\)/g,(all,target)=>{if(/^(https?:|#|mailto:)/.test(target))return all;const u=new URL(target,repo+s.path);return ']('+u.href+')'});fs.writeFileSync(dir+'/specs/'+s.spec_id+'.md',content+'\n\n[GitHub正式原本]('+repo+s.path+')\n')}
fs.writeFileSync(dir+'/index.md','# 統合仕様書ポータル\n\nGitHub原本から自動生成。登録は承認・実装完了を意味しない。\n\n| ID | 版 | 状態 | 原本 |\n|---|---|---|---|\n'+r.specs.map(s=>'| ['+s.spec_id+'](specs/'+s.spec_id+'.md) | '+s.version+' | '+s.status+' | [原本]('+repo+s.path+') |').join('\n')+'\n');
fs.writeFileSync(dir+'/dependencies.md','# 依存関係\n\n| ID | 上位 | 依存 |\n|---|---|---|\n'+r.specs.map(s=>'| '+s.spec_id+' | '+(s.parent_spec||'—')+' | '+(s.dependencies.join(', ')||'—')+' |').join('\n')+'\n');
let q='# 品質検証\n\n検証結果がなければ未確認。\n';if(fs.existsSync('design-system/reports/spv-report.json')){let a=JSON.parse(fs.readFileSync('design-system/reports/spv-report.json'));q+='\n対象コミット: '+(a.commit||'不明')+'\n\n| ID | 状態 |\n|---|---|\n'+a.results.map(x=>'| '+x.id+' | '+x.status+' |').join('\n')}fs.writeFileSync(dir+'/quality.md',q);
