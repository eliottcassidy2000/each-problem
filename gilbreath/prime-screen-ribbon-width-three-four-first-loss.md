# Width-three and width-four ribbons on consecutive-prime screens

This is a finite comparison with the [persistent pair transfer](https://github.com/eliottcassidy2000/math/blob/6ac3856b06920322353256a3f14d4bd7456760c4/research/heraclitus_gilbreath_persistent_pair_transfer_matrix_20261215.md) and the [sharp abstract width horizon](https://github.com/eliottcassidy2000/abstract-structures/blob/14943350d7e53958d7a16716bb70ee05300063f7/abstract-concepts/gilbreath-persistent-strip-sharp-memory-horizon.md). Start with independent centered depth-two screens. For width w retain w adjacent heights per row. Join neighboring windows on their common w−1 values, fold the resulting w+1 tuple once, and intersect the output with its masks. Query an apex by folding the first two coordinates and applying its mask. The query stops before the tape's right edge by two extra positions so every queried width-four tuple exists.

All odd primes below 100,000. The numbers of excess-support cells relative to exact seeded-cone enumeration are:

| depth | compared | pair | triple | quadruple |
|---:|---:|---:|---:|---:|
| 5 | 9,583 | 313 | 0 | 0 |
| 6 | 9,582 | 1,536 | 404 | 0 |
| 7 | 9,581 | 1,807 | 379 | 20 |

Triple adds 13, 79, 118 cap-one certificates over pair; quadruple adds 0, 14, 17 over triple. The 307–347 example becomes exact with triples. The first depth-six triple miss is the window 277–317: triple admits 5, while exact and width four give {1,3}. At depth seven, the first width-four miss is 11,491–11,587: width four admits 12, exact permits only {0,2,4,6,8,10}. Thus actual-prime centered screens witness failure at the first possible depth for both widths. This concerns the screen relaxation, not an observed wall failure.

Replay:
```js

function census(lim=100000,D=7){
const s=new Uint8Array(lim),p=[];for(let i=2;i<lim;i++)if(!s[i]){if(i>2)p.push(i);for(let j=i*i;j<lim;j+=i)s[j]=1;}
const a=p.slice(1).map((v,i)=>(v-p[i])/2);
function gcd(a,b){b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
function screen(i,t){let g=0,L=a[i],H=L,x=0;for(let j=0;j<=t;j++){let v=a[i+j];g=gcd(g,v-a[i]);L=Math.min(L,v);H=Math.max(H,v);if((j&t)===j)x^=v}if(!g)return new Set([0]);let out=new Set();for(let j=g*((x/(g&-g))&1);j<=H-L;j+=2*g)out.add(j);return out}
const S=Array.from({length:D+1},(_,t)=>t<2?null:a.slice(t).map((_,i)=>screen(i,t)));
function cart(sets,r=[],i=0){if(i===sets.length)return [r];return [...sets[i]].flatMap(v=>cart(sets,[...r,v],i+1));}
function diff(x){return x.slice(1).map((v,i)=>Math.abs(v-x[i]));}
const U={},cf={};let tracked;
for(const w of [2,3,4]){
 let R=S[2].slice(w-1).map((_,i)=>cart(S[2].slice(i,i+w)));U[w]={};
 for(let t=3;t<=D;t++){
  const ar=Array.from({length:S[t].length},(_,i)=>new Set((R[i]??[]).map(x=>Math.abs(x[0]-x[1])).filter(v=>S[t][i].has(v))));
  U[w][t]=ar; if(t===D)break;
  R=R.slice(1).map((_,i)=>{
   const M=new Map(), V=new Map();
   for(const q of R[i+1]){const k=q.slice(0,w-1).join(',');if(!M.has(k))M.set(k,[]);M.get(k).push(q[w-1]);}
   for(const l of R[i])for(const x of M.get(l.slice(1).join(','))??[]){
    const d=diff([...l,x]);if(d.every((v,j)=>S[t][i+j].has(v)))V.set(d.join(','),d);
   }
   return [...V.values()];
  });
 }
}
for(let t=5;t<=D;t++){
 const z={tested:0,w2wrong:0,w3wrong:0,w4wrong:0,w3Binary:0,w4Binary:0,first3:null,first4:null};
 for(let i=0;i<S[t].length-2;i++){
  let exact=new Set();
  for(const base of cart(S[2].slice(i,i+t-1))){
   let r=base;
   for(let d=3;d<=t;d++){r=diff(r);if(!r.every((v,j)=>S[d][i+j].has(v))){r=[];break;}}
   if(r.length)exact.add(r[0]);
  }
  const u=U[2][t][i],v=U[3][t][i],w=U[4][t][i];
  if([...exact].some(x=>!w.has(x))||[...w].some(x=>!v.has(x))||[...v].some(x=>!u.has(x)))throw Error("containment");
  z.tested++;z.w2wrong+=+(u.size>exact.size);z.w3wrong+=+(v.size>exact.size);z.w4wrong+=+(w.size>exact.size);
  z.w3Binary+=+(Math.max(...v)<=1&&Math.max(...u)>1);z.w4Binary+=+(Math.max(...w)<=1&&Math.max(...v)>1);
  const info={primes:p.slice(i,i+t+2),seeds:S[2].slice(i,i+t-1).map(x=>[...x]),pair:[...u],triple:[...v],quad:[...w],exact:[...exact]};
  if(v.size>exact.size)z.first3??=info;
  if(w.size>exact.size)z.first4??=info;
  if(t===5&&p[i]===307)tracked=info;
 }
 cf[t]=z;
}
return {cf,tracked};}

console.log(JSON.stringify(census(100000,7),null,2));
```
