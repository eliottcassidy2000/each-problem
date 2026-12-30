// Exact Sylow-3 line/Picard census for smooth cubic surfaces.
// Run: node nemenyi-we6-sylow3-census-20261230.js
const assert=(x,m)=>{if(!x)throw Error(m)};
const n=27, lines=[];
for(let i=0;i<6;i++){let a=Array(7).fill(0);a[i+1]=1;lines.push(a)}
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let a=[1,0,0,0,0,0,0];a[i+1]=a[j+1]=-1;lines.push(a)}
for(let i=0;i<6;i++){let a=[2,-1,-1,-1,-1,-1,-1];a[i+1]=0;lines.push(a)}
const key=x=>x.join(","), lmap=new Map(lines.map((l,i)=>[key(l),i])), ip=(a,b)=>a[0]*b[0]-a.slice(1).reduce((s,x,i)=>s+x*b[i+1],0);
const refl=root=>lines.map(l=>lmap.get(key(l.map((x,i)=>x+ip(l,root)*root[i])))), comp=(a,b)=>b.map(x=>a[x]), id=Array.from({length:n},(_,i)=>i), pk=p=>String.fromCharCode(...p), inv=p=>{let y=[];p.forEach((x,i)=>y[x]=i);return y};
const simple=[];for(let i=1;i<6;i++){let a=Array(7).fill(0);a[i]=1;a[i+1]=-1;simple.push(refl(a))}
const ra=refl([1,-1,-1,-1,0,0,0]),rb=refl([1,0,0,0,-1,-1,-1]);simple.push(ra);
function closure(gs){const H=[id], hs=new Set([pk(id)]);for(let i=0;i<H.length;i++)for(let g of gs){let h=comp(H[i],g),k=pk(h);if(!hs.has(k)){hs.add(k);H.push(h)}}return [H,hs]}
const [W]=closure(simple);assert(W.length===51840,"W(E6) order");
const gens=[comp(simple[0],simple[1]),comp(simple[3],simple[4]),comp(ra,rb)];
const [A,As]=closure(gens);assert(A.length===27,"A2^3 order");
let extra=null;
for(let w of W){if(As.has(pk(w)))continue; if(!As.has(pk(comp(comp(w,w),w))))continue;const wi=inv(w);if(gens.every(g=>As.has(pk(comp(comp(w,g),wi))))){extra=w;break}}
assert(extra,"normalizing extension");
const [P]=closure([...gens,extra]);assert(P.length===81,"Sylow order");
const map=new Map(P.map((p,i)=>[pk(p),i])), mul=P.map(p=>P.map(q=>map.get(pk(comp(p,q))))), N=P.length;
const bits=Array.from({length:N},(_,i)=>1n<<BigInt(i)), ids=x=>bits.map((b,i)=>x&b?i:-1).filter(i=>i>=0);
function extend(H,g){let A=ids(H),mask=H; const gs=[...A,g]; for(let k=0;k<A.length;k++)for(let h of gs){const z=mul[A[k]][h];if(!(mask&bits[z])){mask|=bits[z];A.push(z)}}return mask}
const subs=[1n],seen=new Set(subs);for(let i=0;i<subs.length;i++){let H=subs[i];for(let g=1;g<N;g++)if(!(H&bits[g])){const h=extend(H,g);if(!seen.has(h)){seen.add(h);subs.push(h)}}}
assert(subs.length===50,"subgroup count");
function orb(H){const gs=ids(H).map(i=>P[i]);let seen=new Set(),rs=[];for(let i=0;i<27;i++)if(!seen.has(i)){let r=[...new Set(gs.map(g=>g[i]))];for(let j of r)seen.add(j);rs.push(r)}return rs}
function maxSkew(orbs){const cand=orbs.filter(o=>o.every((i,k)=>o.slice(k+1).every(j=>ip(lines[i],lines[j])===0)));let best=0;function rec(i,A){best=Math.max(best,A.length);for(let k=i;k<cand.length;k++)if(cand[k].every(x=>A.every(y=>ip(lines[x],lines[y])===0)))rec(k+1,A.concat(cand[k]))}rec(0,[]);return best}
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
function rankQ(rows){let a=rows.map(r=>r.map(BigInt)),r=0;for(let c=0;c<7&&r<a.length;c++){let j=a.findIndex((row,k)=>k>=r&&row[c]!==0n);if(j<0)continue;[a[r],a[j]]=[a[j],a[r]];for(let k=r+1;k<a.length;k++)if(a[k][c]){let u=a[r][c],v=a[k][c];a[k]=a[k].map((x,i)=>u*x-v*a[r][i]);let d=a[k].reduce(gcd,0n);if(d)a[k]=a[k].map(x=>x/d)}r++}return r}
const mod3=a=>Number((a%3n+3n)%3n);
function sat3(rows){let b=[];for(const row of rows)if(rankQ([...b,row])>b.length)b.push(row.map(BigInt));let n=b.length,iter=0;for(;;){let dep=null;for(let k=1;k<3**n;k++){let z=k,v=Array(7).fill(0n),c=[];for(let i=0;i<n;i++){let a=z%3;z=Math.floor(z/3);c.push(a);for(let j=0;j<7;j++)v[j]+=BigInt(a)*b[i][j]}if(v.every(a=>mod3(a)===0)){dep={v,c};break}}if(!dep)break;const j=dep.c.findIndex(a=>a!==0);if(dep.c[j]===2){dep.v=dep.v.map(a=>2n*a);for(let i=0;i<n;i++){const a=Math.floor(2*dep.c[i]/3);if(a)dep.v=dep.v.map((x,k)=>x-3n*BigInt(a)*b[i][k])}}
b[j]=dep.v.map(a=>a/3n);if(++iter>50)throw Error("saturation bound")}return b}
let data=[];for(let h of subs){let o=orb(h),rows=o.map(t=>lines[0].map((_,i)=>t.reduce((s,j)=>s+lines[j][i],0))),b=sat3(rows);
let div=b.every(v=>mod3(v[0]*3n+v.slice(1).reduce((s,x)=>s+x,0n))===0);data.push({h,order:ids(h).length,orbits:o.map(t=>t.length).sort((a,b)=>a-b),sk:maxSkew(o),div,rank:b.length})}
const summary={}, bad=data.filter(x=>x.sk===0&&x.order===3).map(x=>x.h);
assert(bad.length===4,"four elliptic order-three groups");
for(const d of data){const key=[d.order,d.rank,d.div?"3Z":"Z",d.sk].join("/");summary[key]=(summary[key]||0)+1;const contains=bad.some(b=>(d.h&b)===b);assert((d.sk===0)===contains,"minimal cyclic criterion");assert(d.sk===0?d.rank===1&&d.div:d.sk===6,"rank dichotomy")}
console.log(JSON.stringify({summary,subgroups:subs.length,hard:data.filter(x=>x.sk===0).length,good:data.filter(x=>x.sk===6).length,ellipticC3:bad.length},null,2));
