/* Derived from the archived S7054 replay, with added forest, subdivision, and padding checks. */
/* node replay.js */
function make(){
function bits(n){const e=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)e.push([i,j]);return e;}
function canon(r) {
 const n=r.length, deg=r.map(v=>{let d=0;for(;v;v&=v-1)d++;return d;});let best=Infinity;
 const ord=[];
 function go(ms,c){if(ord.length===n){best=Math.min(best,c);return;}let dmin=Infinity;
 for(let i=0;i<n;i++)if(!(ms>>i&1))dmin=Math.min(dmin,deg[i]);
 for(let i=0;i<n;i++)if(!(ms>>i&1)&&deg[i]===dmin){let z=c;for(const v of ord)z=2*z+(r[v]>>i&1);ord.push(i);go(ms|1<<i,z);ord.pop();}}
 go(0,0);return best;
}
function c3(r){const n=r.length;let v=n*(n-1)*(n-2)/6;for(let x of r){let d=0;for(;x;x&=x-1)d++;v-=d*(d-1)/2;}return v;}

function portcanon(r){const n=r.length,deg=r.map(v=>{let d=0;for(;v;v&=v-1)d++;return d;});let best=Infinity;const ord=[0];function go(mask,c){
 if(ord.length===n-1){let z=c;for(const i of ord)z=2*z+(r[i]>>(n-1)&1);if(z<best)best=z;return;}
 let q=Infinity;for(let i=1;i<n-1;i++)if(!(mask>>i&1))q=Math.min(q,deg[i]);for(let i=1;i<n-1;i++)if(!(mask>>i&1)&&deg[i]===q){let z=c;for(const j of ord)z=2*z+(r[j]>>i&1);ord.push(i);go(mask|1<<i,z);ord.pop();}}
 go(1,0);return best;}
function graph(n){
 const E=bits(n),idx=new Map(E.map(([i,j],k)=>[i+","+j,k])),orbs=[];
 for(let k=0;k<E.length;k++){const [i,j]=E[k],l=idx.get((n-1-j)+","+(n-1-i));if(k<=l)orbs.push([k,l]);}
 const R=x=>{const r=Array(n).fill(0);for(let j=1;j<n;j++)r[j-1]|=1<<j;E.forEach(([i,j],k)=>{if(x>>k&1)r[i]|=1<<j;else r[j]|=1<<i;});return r;};
 const lines=[];
 for(let code=0;code<2**(orbs.length-1);code++){let k=0;orbs.forEach(([i,j],a)=>{if(code>>a&1)k|=(1<<i)|(1<<j);});let r=R(k),s=R(k^((1<<E.length)-1));if(c3(r)&1)[r,s]=[s,r];lines.push([r,s]);}
 return lines;}
function minimum(r){let min=Infinity,max=0;for(let a of r){let d=0;for(;a;a&=a-1)d++;min=Math.min(min,d);max=Math.max(max,d);}return [min,r.length-1-max];}
function find(lines,marked,prune=0){
 const G=new Map, ex=new Map;
 for(const rs of lines){const ord=rs.map((r)=>canon(r)), a=ord[0]+"/"+(marked===0?portcanon(rs[0]):""),b=ord[1]+"/"+(marked===1?portcanon(rs[1]):"");
 if(prune&&marked>=0&&minimum(rs[marked]).some(x=>x<2))continue;
 if(!G.has(a))G.set(a,new Set);G.get(a).add(b);ex.set(a+","+b,rs);}
 const S=[...G.keys()];let k33=0,c4=0,wit=null;for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){const a=S[i],b=S[j];if(a.split("/")[0]===b.split("/")[0])continue;const T=[...G.get(a)].filter(x=>G.get(b).has(x));c4+=T.length*(T.length-1)/2;if(T.length>=3)for(let k=j+1;k<S.length;k++){const c=S[k];if(c.split("/")[0]===a.split("/")[0]||c.split("/")[0]===b.split("/")[0])continue; const U=T.filter(x=>G.get(c).has(x));for(let p=0;p<U.length;p++)for(let q=p+1;q<U.length;q++)for(let z=q+1;z<U.length;z++){const V=[U[p],U[q],U[z]];if(new Set(V.map(s=>s.split("/")[0])).size!==3)continue;k33++;if(!wit)wit={A:[a,b,c],B:V,rows:[a,b,c].map(s=>V.map(t=>ex.get(s+","+t)))};}}}
 return {k33,c4,wit};
}return {graph,find,portcanon};
}
function bits(n){const e=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)e.push([i,j]);return e;}
function canon(r) {
 const n=r.length, deg=r.map(v=>{let d=0;for(;v;v&=v-1)d++;return d;});let best=Infinity;
 const ord=[];
 function go(ms,c){if(ord.length===n){best=Math.min(best,c);return;}let dmin=Infinity;
 for(let i=0;i<n;i++)if(!(ms>>i&1))dmin=Math.min(dmin,deg[i]);
 for(let i=0;i<n;i++)if(!(ms>>i&1)&&deg[i]===dmin){let z=c;for(const v of ord)z=2*z+(r[v]>>i&1);ord.push(i);go(ms|1<<i,z);ord.pop();}}
 go(0,0);return best;
}
function c3(r){const n=r.length;let v=n*(n-1)*(n-2)/6;for(let x of r){let d=0;for(;x;x&=x-1)d++;v-=d*(d-1)/2;}return v;}


const {graph,find,portcanon}=make();
function makeGraph(n,mask){
const G=new Map;let lines=graph(n);
for(const [r,s] of lines){let a='A'+canon(r)+(mask&1?'/'+portcanon(r):''),b='B'+canon(s)+(mask&2?'/'+portcanon(s):'');for(const [u,v] of [[a,b],[b,a]]){if(!G.has(u))G.set(u,new Set);G.get(u).add(v)}}return G}


function key(r,side,mark){return side+canon(r)+(mark?'/'+portcanon(r):'')}
function counts(g){let seen=new Set,comp=0,cyclic=0,h={};for(let v of g.keys()){if(seen.has(v))continue;let q=[v];seen.add(v);for(let i=0;i<q.length;i++)for(let u of g.get(q[i]))if(!seen.has(u)){seen.add(u);q.push(u)}let e=q.reduce((s,x)=>s+g.get(x).size,0)/2;comp++;if(e>=q.length)cyclic++;h[q.length+','+e]=(h[q.length+','+e]||0)+1}return {V:g.size,E:[...g.values()].reduce((s,a)=>s+a.size,0)/2,comp,cyclic,h}}
function extend(r){let n=r.length,x=Array(n+2).fill(0);for(let i=1;i<n+2;i++)x[0]|=1<<i;for(let i=0;i<n;i++)x[i+1]=(r[i]<<1)|(1<<(n+1));return x}
function flip(r){let s=r.slice();for(let i=0;i<r.length;i++)for(let j=i+2;j<r.length;j++){s[i]^=1<<j;s[j]^=1<<i}return s}
function check(b,m){if(!b)throw Error(m)}
const witness5=[
["B17944","B26371","A9736/673597"],["B17944","B22034","A151761/1798351"],["B83096","B85266","A28770/1463575"],["B17944","B83096","A21089/684142"],["B26371","B22034","A413834/1135733"],["B26371","B83096","A85298/153235"],["B26371","B85266","A84258/1238167"],["B22034","B83096","A82088/1207387"],["B22034","B85266","A9985/681775"],["B17944","B85266","A188550/1466733"]];
const g=makeGraph(7,1);for(let [a,b,c] of witness5)check(g.get(a).has(c)&&g.get(b).has(c),"K5 edges");check(new Set(witness5.flatMap(x=>x.slice(0,2))).size===5&&new Set(witness5.map(x=>x[2])).size===10,"subdivision distinct");const g0=counts(makeGraph(7,0)),g1=counts(g),g3=counts(makeGraph(7,3));check(g0.V===88&&g0.E===246&&g0.comp===1,"unmarked");check(g1.V===220&&g1.E===253&&g1.comp===20,"one marked");check(g3.V===352&&g3.E===256&&g3.comp===96&&g3.cyclic===0,"both marked");console.log({g0,g1,g3});
for(let mask of [1,2]){let maps=new Map,rev=new Map,ct=0;for(let [r,s] of graph(7)){let z=mask===1?extend(s):extend(r),w=flip(z);check((c3(z)&1)===(mask===1?1:0),"shore parity");for(let [a,b] of mask===1?[[key(r,'A',1),key(w,'A',1)],[key(s,'B',0),key(z,'B',0)]]:[[key(r,'A',0),key(z,'A',0)],[key(s,'B',1),key(w,'B',1)]]){check(!maps.has(a)||maps.get(a)===b,"well-defined");check(!rev.has(b)||rev.get(b)===a,"injectivity");maps.set(a,b);rev.set(b,a);ct++}}check(maps.size===220,"map size");console.log('padding',mask,ct,maps.size)}
const cycle=["B306184712/51694830595","A37748740/56427020991","B371196424/51759842307","A17192484866/56417632479"];let found=new Map;for(let [r,s] of graph(9)){let a=key(r,'A',1),b=key(s,'B',1);if(cycle.includes(a)&&cycle.includes(b))found.set(a+','+b,[r,s]);if(found.size===4)break}check(found.size===4,"nine-cycle");console.log('cycle rows',JSON.stringify([...found]));
if(process.argv.includes('--full')){const g9=counts(makeGraph(9,3));check(g9.V===19088&&g9.E===32688&&g9.comp===800&&g9.cyclic===424,"order nine census");console.log('order nine',g9.V,g9.E,g9.comp,g9.cyclic)}
