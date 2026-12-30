# Paley11 H8 vanishes in every characteristic: explicit root-block unit elimination

2026-12-30. Extends the [penultimate signed graph basis](https://github.com/eliottcassidy2000/each-problem/commit/c18b41cb5c1cdc4162a420f91e0581e048cc97f8) and peer's [H9=0, d9 rank1650](https://github.com/eliottcassidy2000/each-problem/commit/2c59483d11495b5b6cd8ffe7f2108fd890adb5ec). Distinct-vertex convention.

At degree8 each allowed word has 9 vertices. A forbidden face leaves three omitted choices and its unique insertion gap; thus every nonzero forbidden row has 1,2,3 entries of the same sign. Unlike degree9, a simple graph twist need not apply. But for Paley11, root-fixed unit elimination gives an exact basis with no denominators. The first vertex 0 block has 14395 allowed columns, 35145 forbidden rows, initial arity counts 20925,13210,1010. Unit pivots of sizes1,2,3 number 12965,930,50: rank13945, no residual rows, no intermediate magnitude >1. Back substitution gives 450 basis columns with 1519 total raw terms and at most9 per column. Translations supply the 4950-column full Ω8 basis. Boundary into raw allowed degree7 then has 30690 rows and rank3300 (all unit pivots, every intermediate coefficient magnitude≤1), with pivot-size histogram {1:220,2:407,3:1415,4:699,5:273,6:195,7:65,8:17,9:9}. Thus kernel d8 rank1650, exactly im d9 rank1650, whose saturation was established by the peer. H8=0 integrally and over every field; H7 torsion-free. No claim that the three-entry forbidden rule implies universal saturation.

## Complete replay in JS
```js
const n=11,m=(1<<n)-1,a=Array.from({length:n},(_,i)=>[1,3,4,5,9].reduce((s,d)=>s|1<<((i+d)%n),0));
let rows=new Map(),P=[];
function walk(w,mask){
 if(w.length===n-2){
  let c=P.length;P.push(w);
  for(let j=1;j<w.length-1;j++)if(!(a[w[j-1]]>>w[j+1]&1)){
   let key=w.filter((_,k)=>k!==j).reduce((s,i)=>s*n+i,0);
   if(!rows.has(key))rows.set(key,new Map());
   rows.get(key).set(c,1);
  }return;
 }
 let avail=a[w.at(-1)]&~mask;
 while(avail){let b=avail&-avail;avail^=b;walk(w.concat(31-Math.clz32(b)),mask|b)}
}
walk([0],1);
function elim(B,N,cap){
 const C=Array.from({length:N},()=>new Set()),piv=[],Q=Array.from({length:cap+1},()=>[]),head=Q.map(()=>0),hist={};
 function en(i){let r=B[i];if(r.size&&r.size<=cap&&[...r.values()].some(z=>Math.abs(z)===1))Q[r.size].push(i)}
 for(let i=0;i<B.length;i++){for(let j of B[i].keys())C[j].add(i);en(i)}
 let max=1;
 while(true){
  let pick=-1,pj=-1;
  for(let s=1;s<=cap&&pick<0;s++)while(head[s]<Q[s].length){
   let i=Q[s][head[s]++],r=B[i];if(r.size!==s)continue;let best=Infinity;
   for(let[j,z]of r)if(Math.abs(z)===1&&C[j].size<best){pj=j;best=C[j].size}
   if(best<Infinity){pick=i;break}
  }
  if(pick<0)break;
  let row=B[pick],pv=row.get(pj);hist[row.size]=(hist[row.size]||0)+1;
  piv.push([pj,[...row].filter(([j])=>j!==pj).map(([j,z])=>[j,-z*pv])]);
  for(let k of [...C[pj]])if(k!==pick){let r=B[k],v=r.get(pj)*pv;for(let[j,z]of row){
   let x=(r.get(j)||0)-v*z;if(!Number.isSafeInteger(x))throw Error("integer");max=Math.max(max,Math.abs(x));
   if(x){r.set(j,x);C[j].add(k)}else{r.delete(j);C[j].delete(k)}
  }en(k)}
  for(let j of row.keys())C[j].delete(pick);row.clear();
 }
 if(B.some(r=>r.size)||max!==1)throw Error("unit elimination incomplete");
 return {piv,hist,max};
}
let E=elim([...rows.values()],P.length,3),piv=E.piv;
if(P.length!==14395||rows.size!==35145||piv.length!==13945)throw Error("first rank");
let pp=new Set(piv.map(x=>x[0])),coeff=P.map((_,i)=>pp.has(i)?null:new Map([[i,1]]));
for(let j=piv.length-1;j>=0;j--){let [i,terms]=piv[j],mp=new Map();for(let[k,z]of terms)for(let[f,v]of coeff[k]){
 let b=(mp.get(f)||0)+z*v;if(b)mp.set(f,b);else mp.delete(f);
}coeff[i]=mp}
let basis=new Map();
for(let i=0;i<P.length;i++)for(let[j,z]of coeff[i]){if(!basis.has(j))basis.set(j,[]);basis.get(j).push([P[i],z])}
if(basis.size!==450||[...basis.values()].reduce((s,x)=>s+x.length,0)!==1519)throw Error("basis");
let D=[];
for(let t=0;t<n;t++)for(let z of basis.values()){
 let c=new Map();
 for(let[p,s]of z){let w=p.map(i=>(i+t)%n);for(let j=0;j<w.length;j++){
  let key=w.filter((_,i)=>i!==j).reduce((r,i)=>r*n+i,0),x=(c.get(key)||0)+(j%2?-s:s);
  if(x)c.set(key,x);else c.delete(key);
 }}D.push(c)
}
let B=new Map();for(let j=0;j<D.length;j++)for(let[k,z]of D[j]){if(!B.has(k))B.set(k,new Map());B.get(k).set(j,z)}
let F=elim([...B.values()],D.length,29);
if(D.length!==4950||B.size!==30690||F.piv.length!==3300)throw Error("second rank");
console.log(E.hist,F.hist);
```

The first forbidden block is exact because forbidden faces preserve the initial vertex; root translation therefore gives all independent blocks. Signs in each forbidden row were removed globally by multiplying that row by its fixed insertion-position sign (not by arbitrary column changes), so the back-substituted basis is a genuine legal integral chain basis. The next boundary includes the full alternating deletion signs. Unit Smith pivots of d8 show H7 is torsion-free. H8=0 follows from saturated d9 image and equality of ranks. No claims about degree7 dimension or lower ranks.
