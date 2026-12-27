// 기기(localStorage)에 이름별 누적 기록 저장
const Auth=(()=>{
const g=i=>document.getElementById(i),KEYS=['ab','h','hr','rbi','k','outs','np'],KEY='kbo3d-records';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const save=(id,v)=>{try{const all=load();all[id]=v;all._last=id;localStorage.setItem(KEY,JSON.stringify(all))}catch(e){console.error('저장 실패',e)}};
let id='',last={},ended=false;
const record=t=>`통산 ${t.games||0}경기<br>타율 ${t.ab?(t.h/t.ab).toFixed(3):'.000'} · 안타 ${t.h||0} · 홈런 ${t.hr||0} · 타점 ${t.rbi||0}<br>탈삼진 ${t.k||0} · 아웃 ${t.outs||0}`;
const fill=()=>{const t=load()['@'+g('name').value.trim()];g('mine').innerHTML=t?record(t):'';if(t){g('num').value=t.num;g('team').value=t.team}};
addEventListener('DOMContentLoaded',()=>{const n=load()._last;if(n){g('name').value=n.slice(1);fill()}g('name').onchange=fill});
return{
 profile(p){id='@'+p.name;save(id,{...load()[id],num:p.num,team:p.team})},
 track(p,phase){const t={...load()[id]};let changed=false;
  for(const k of KEYS){const n=p[k]-(last[k]||0);if(n>0){t[k]=(t[k]||0)+n;changed=true}last[k]=p[k]}
  if(phase=='end'&&!ended){ended=true;t.games=(t.games||0)+1;changed=true}
  if(changed)save(id,t);return'<hr>'+record(t)}
}})();
