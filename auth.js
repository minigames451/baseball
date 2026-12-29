// 기기(localStorage)에 이름별 누적 기록 저장
const Auth=(()=>{
const g=i=>document.getElementById(i),KEYS=['ab','h','hr','rbi','k','outs','np'],KEY='kbo3d-records';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const save=(id,v)=>{try{const all=load();all[id]=v;all._last=id;localStorage.setItem(KEY,JSON.stringify(all))}catch(e){console.error('저장 실패',e)}};
let id='',last={},ended=false;
const record=t=>`통산 ${t.games||0}경기<br>타율 ${t.ab?(t.h/t.ab).toFixed(3):'.000'} · 안타 ${t.h||0} · 홈런 ${t.hr||0} · 타점 ${t.rbi||0}<br>탈삼진 ${t.k||0} · 아웃 ${t.outs||0}`;
const fill=()=>{const t=load()['@'+g('name').value.trim()];g('mine').innerHTML=t?record(t):'';if(t){g('num').value=t.num;g('team').value=t.team}};
addEventListener('DOMContentLoaded',()=>{const n=load()._last;if(n){g('name').value=n.slice(1);fill()}g('name').onchange=fill});
const UP=['타구력','컨택','주루','구속','제구','변화구','수비'];
const me=()=>load()[id]||{},up=()=>UP.map((_,i)=>(me().up||[])[i]||0);
function shop(el){const t=me(),u=up();el.innerHTML=`<b>보유 ${t.p||0}P</b>`;
 UP.forEach((n,i)=>{const c=50*(u[i]+1),b=document.createElement('button');b.textContent=`${n} Lv.${u[i]}`+(u[i]<5?` → ${c}P`:' (최대)');b.disabled=u[i]>=5||(t.p||0)<c;
  b.style.cssText='width:50%;font-size:13px;opacity:'+(b.disabled?.5:1);b.onclick=()=>{u[i]++;save(id,{...me(),p:t.p-c,up:u});shop(el)};el.append(b)})}
return{up,shop,
 award(n){save(id,{...me(),p:(me().p||0)+n})},
 profile(p){id='@'+p.name;save(id,{...load()[id],num:p.num,team:p.team})},
 track(p,phase){const t={...load()[id]};let changed=false;
  for(const k of KEYS){const n=p[k]-(last[k]||0);if(n>0){t[k]=(t[k]||0)+n;changed=true}last[k]=p[k]}
  if(phase=='end'&&!ended){ended=true;t.games=(t.games||0)+1;changed=true}
  if(changed)save(id,t);return'<hr>'+record(t)}
}})();
