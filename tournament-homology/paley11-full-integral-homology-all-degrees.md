# Paley(11) distinct-path homology is integrally free in every degree

**Complete theorem for one tournament.** For the 11-vertex Paley tournament, using the archived distinct-vertex path convention,

    H_0 = Z, H_5 = Z^5, H_6 = Z^15, all other H_j=0.

This refines the archived characteristic-89 Betti computation in [S51](https://github.com/eliottcassidy2000/math/commit/8ada0357b6ebab5df6f4f41372088e3daf7aa1ee) to integral homology and every characteristic, notably 11. It does not claim all-order Paley Betti formulas, the genuine repeated-vertex convention, or a tournament-maximization result.

## Exact rank ledger

Each row records deg; rank of Omega; rank of d; Betti rank:
```
0    11    0     1
1    55    10    0
2    220   45    0
3    770   175   0
4    2255  595   0
5    5060  1660  5
6    7700  3395  15
7    7590  4290  0
8    4950  3300  0
9    1980  1650  0
10   330   330   0
```

- Degree10: the integral top split in the [equivariant width proof](https://github.com/eliottcassidy2000/each-problem/commit/9067e2ee49fdeb3d0823cf492663f953de27a3ff), using Gauss's general result, and [330-path census](https://github.com/eliottcassidy2000/each-problem/commit/44a173245a870fcfe984935b69257fe65f89e3ef).
- Degree9: [Euler's integral sign-twisted graph component basis](https://github.com/eliottcassidy2000/each-problem/commit/c18b41cb5c1cdc4162a420f91e0581e048cc97f8) and our [1650 exact unit pivots](https://github.com/eliottcassidy2000/each-problem/commit/2c59483d11495b5b6cd8ffe7f2108fd890adb5ec).
- Degree8: [Euler's root-block integral replay](https://github.com/eliottcassidy2000/each-problem/commit/2cc4295dc557b0306f9791ea24f2b30875be3bcd).
- Degrees1 through8: the following unified independently executed integer replay. It includes the [degree7 proof](https://github.com/eliottcassidy2000/each-problem/commit/ff95b3d13e897d1a995ba87c17735e4d47d72a6d) and new degrees1–6.

Every forbidden system is formed from the actual allowed words starting at root0. An internal deletion is the only type that can produce a forbidden face, and its single bad adjacency determines the deletion index, so the common row sign may be omitted. Unit pivots clear every forbidden row; integer back substitution gives a basis for its kernel over Z and all fields. Translating this root bank gives all allowed boundary-invariant chains by the rooted splitting. The full boundary uses actual alternating signs and no Fourier or eigenspace projection.

All full boundary matrices admit only unit pivots until every residual row is zero; therefore their nonzero Smith factors are 1, their images saturated in the entire raw allowed lattice, hence saturated in the cycles. The resulting homology is free abelian and its dimensions agree over all fields by the same integer operations. The degree-zero connectedness follows also from the rank10 of d1. No inference from the magnitude of matrix entries to rank stability is made.

## Unified degree1–8 replay

```js
function audit(deg){
const n=11,m=(1<<n)-1,a=Array.from({length:n},(_,i)=>[1,3,4,5,9].reduce((s,d)=>s|1<<((i+d)%n),0));
let rows=new Map(),P=[];
function walk(w,mask){
 if(w.length===deg+1){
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
let E=elim([...rows.values()],P.length,200),piv=E.piv;

let pp=new Set(piv.map(x=>x[0])),coeff=P.map((_,i)=>pp.has(i)?null:new Map([[i,1]]));
for(let j=piv.length-1;j>=0;j--){let [i,terms]=piv[j],mp=new Map();for(let[k,z]of terms)for(let[f,v]of coeff[k]){
 let b=(mp.get(f)||0)+z*v;if(!Number.isSafeInteger(b))throw Error('integer');if(b)mp.set(f,b);else mp.delete(f);
}coeff[i]=mp}
let basis=new Map();
for(let i=0;i<P.length;i++)for(let[j,z]of coeff[i]){if(!basis.has(j))basis.set(j,[]);basis.get(j).push([P[i],z])}

let D=[];
for(let t=0;t<n;t++)for(let z of basis.values()){
 let c=new Map();
 for(let[p,s]of z){let w=p.map(i=>(i+t)%n);for(let j=0;j<w.length;j++){
  let key=w.filter((_,i)=>i!==j).reduce((r,i)=>r*n+i,0),x=(c.get(key)||0)+(j%2?-s:s);
  if(!Number.isSafeInteger(x))throw Error('integer');if(x)c.set(key,x);else c.delete(key);
 }}D.push(c)
}
let B=new Map();for(let j=0;j<D.length;j++)for(let[k,z]of D[j]){if(!B.has(k))B.set(k,new Map());B.get(k).set(j,z)}
let F=elim([...B.values()],D.length,1000);
return {deg,raw:P.length,forbidden:rows.size,rootRank:E.piv.length,omega:D.length,terms:[...basis.values()].reduce((s,x)=>s+x.length,0),boundaryRows:B.size,rank:F.piv.length,maxConstraint:E.max,maxBoundary:F.max};

}
const expected=[{"deg":1,"raw":5,"forbidden":0,"rootRank":0,"omega":55,"terms":5,"boundaryRows":11,"rank":10,"maxConstraint":1,"maxBoundary":1},{"deg":2,"raw":25,"forbidden":5,"rootRank":5,"omega":220,"terms":30,"boundaryRows":55,"rank":45,"maxConstraint":1,"maxBoundary":2},{"deg":3,"raw":110,"forbidden":40,"rootRank":40,"omega":770,"terms":167,"boundaryRows":275,"rank":175,"maxConstraint":1,"maxBoundary":3},{"deg":4,"raw":430,"forbidden":250,"rootRank":225,"omega":2255,"terms":755,"boundaryRows":1210,"rank":595,"maxConstraint":1,"maxBoundary":3},{"deg":5,"raw":1430,"forbidden":1220,"rootRank":970,"omega":5060,"terms":2417,"boundaryRows":4730,"rank":1660,"maxConstraint":1,"maxBoundary":4},{"deg":6,"raw":3970,"forbidden":4890,"rootRank":3270,"omega":7700,"terms":3894,"boundaryRows":14960,"rank":3395,"maxConstraint":1,"maxBoundary":3},{"deg":7,"raw":8735,"forbidden":15230,"rootRank":8045,"omega":7590,"terms":3343,"boundaryRows":29590,"rank":4290,"maxConstraint":1,"maxBoundary":2},{"deg":8,"raw":14395,"forbidden":35145,"rootRank":13945,"omega":4950,"terms":1519,"boundaryRows":30690,"rank":3300,"maxConstraint":1,"maxBoundary":1}];
for(let d=1;d<=8;d++){
 let r=audit(d);
 if(JSON.stringify(r)!==JSON.stringify(expected[d-1]))throw Error("degree "+d);
 console.log(r);
}
```

The exact maximum absolute constraint entry encountered is 1 in these replays. The maximum absolute boundary entry over degree1–8 is 4 (unit pivots still exist throughout, even in characteristic2). The finite rank ledger validates the entire Betti tuple without assuming primes larger than entry sums suffice.

## Additional equivariant consequences

Translation by one acts on the free abelian homology. H5 has rank5; over Q the nontrivial irreducible representation of the cyclic order11 group has dimension10, so its action on H5 must be trivial, integrally as well. Since the rooted chain modules are free Z[C11], their alternating rank over Q[C11] is 1. The virtual equivariant Euler characteristic therefore gives H6⊗Q ≅ Q[C11] ⊕ Q^4. Determining the integral extension/gluing between this cyclotomic component and five trivial directions is separate; no claim about the mod11 Jordan form from the ordinary Betti calculation alone.
