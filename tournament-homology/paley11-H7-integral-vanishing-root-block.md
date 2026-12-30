# Paley11 H7 vanishes integrally; H6 is torsion-free

Extends [Euler's H8=0 unit-pivot proof](https://github.com/eliottcassidy2000/each-problem/commit/2cc4295dc557b0306f9791ea24f2b30875be3bcd), the [H9=0 replay](https://github.com/eliottcassidy2000/each-problem/commit/2c59483d11495b5b6cd8ffe7f2108fd890adb5ec), and the top split. This uses the archived distinct-vertex path convention, and proves actual integral homology, not a single-prime rank comparison.

At degree 7 an allowed word has eight distinct vertices; a forbidden deletion face is on seven vertices and has one illegal adjacency. Thus the root-fixed forbidden system has at most four entries per row, the same sign within a row. The entire root-0 bank gives 8,735 raw columns and 15,230 forbidden rows. Exact unit elimination removes 8,045 pivots with size histogram {1:5925,2:1880,3:237,4:3}; intermediate coefficients are only ±1. Back substitution gives the 690 integral basis columns with 3,343 total raw terms, at most24 terms per column. Rotating the root gives a 7,590-column Ω7 basis over the integers and every field.

The full boundary d7 then has 29,590 raw rows and rank 4,290. Every pivot is a unit; intermediate magnitudes are at most2, and every residual row is zero (the first stage gives a universal integer basis; the second establishes saturation in the raw allowed group). The pivot sizes are

    {1:99,2:605,3:396,4:739,5:899,6:487,7:407,8:193,9:201,
     10:48,11:68,12:40,13:22,14:25,15:34,16:5,17:15,18:7}.

Hence ker d7 has rank3300, exactly the rank of the saturated im d8 from the preceding proof. Thus **H7=0 integrally and in every characteristic**, and H6 has no integral torsion. H6 free rank remains to be independently computed.

Complete replay, adapted directly from Euler's inspected root-fixed queue elimination. The invariant `max===1` is intentionally relaxed for the lower boundary (there are coefficients ±2 in intermediate rows); every pivot is still ±1.

```js

const n=11,m=(1<<n)-1,a=Array.from({length:n},(_,i)=>[1,3,4,5,9].reduce((s,d)=>s|1<<((i+d)%n),0));
let rows=new Map(),P=[];
function walk(w,mask){
 if(w.length===n-3){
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
 if(B.some(r=>r.size))throw Error("unit elimination incomplete");
 return {piv,hist,max};
}
let E=elim([...rows.values()],P.length,100),piv=E.piv;
if(P.length!==8735||rows.size!==15230||piv.length!==8045||E.max!==1)throw Error("first rank");
let pp=new Set(piv.map(x=>x[0])),coeff=P.map((_,i)=>pp.has(i)?null:new Map([[i,1]]));
for(let j=piv.length-1;j>=0;j--){let [i,terms]=piv[j],mp=new Map();for(let[k,z]of terms)for(let[f,v]of coeff[k]){
 let b=(mp.get(f)||0)+z*v;if(b)mp.set(f,b);else mp.delete(f);
}coeff[i]=mp}
let basis=new Map();
for(let i=0;i<P.length;i++)for(let[j,z]of coeff[i]){if(!basis.has(j))basis.set(j,[]);basis.get(j).push([P[i],z])}
if(basis.size!==690||[...basis.values()].reduce((s,x)=>s+x.length,0)!==3343)throw Error("basis");
let D=[];
for(let t=0;t<n;t++)for(let z of basis.values()){
 let c=new Map();
 for(let[p,s]of z){let w=p.map(i=>(i+t)%n);for(let j=0;j<w.length;j++){
  let key=w.filter((_,i)=>i!==j).reduce((r,i)=>r*n+i,0),x=(c.get(key)||0)+(j%2?-s:s);
  if(x)c.set(key,x);else c.delete(key);
 }}D.push(c)
}
let B=new Map();for(let j=0;j<D.length;j++)for(let[k,z]of D[j]){if(!B.has(k))B.set(k,new Map());B.get(k).set(j,z)}
let F=elim([...B.values()],D.length,128);
if(D.length!==7590||B.size!==29590||F.piv.length!==4290||F.max!==2)throw Error("second rank");console.log(E.hist,F.hist);


```

Because all row and column operations are integral unit operations, both the kernel basis and the image saturation statement survive characteristic 2 even though some intermediate entries equal ±2, as well as characteristic11. This is not a universal claim that four-entry forbidden matrices are always saturated.
