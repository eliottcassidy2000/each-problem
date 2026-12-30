# Complete triple-cover census: only Singer r=4 survives, with a global cyclic cubic field

2026-12-30. Complements [Ramanujan/Shannon's symplectic r=4 exclusion](https://github.com/eliottcassidy2000/each-problem/commit/e1c5ac0f960054b4b2d0b28216e162143f01f09a) and the three excluded five-cone spread branches. This is exhaustive over GL4(2), without assuming the cone bank has an invariant alternating polarity.

In the actual fifteen-node smooth contact geometry, r=4 means a set of fifteen binary cone lines, every point covered by exactly three. All 5,320 such sets split into exactly FIVE GL4(2) orbits:

| orbit size | full stabilizer order | orbit of marked point 1 | cone-line orbits |
|---:|---:|---:|---|
|28|720|15|15|
|420|48|1|3+12|
|840|24|3|1+6+8|
|3360|6|2|3+3+3+6|
|672|30|15|15|

The three middle types cannot be point-transitive. The order720 type is the full set of fifteen isotropic lines for one of the 28 nondegenerate alternating forms (each has exactly fifteen isotropic lines, and the replay gives precisely the orbit of a representative; the 28 count also follows by dividing |GL4(2)| by |Sp4(2)|). Its transitive Galois subgroups are the already reviewed A5/S5/A6/S6 cases, and their marked cone spreads are excluded by [the concurrent cubic-root obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1468e7fd70e36f2cda44dcedc5bc1238eb4a13c8), [the elementary collinear characteristic obstruction](https://github.com/eliottcassidy2000/each-problem/commit/03f0fb0ec7cc8a3fbee3fd926e25803c771f056b), and [the frame exclusion](https://github.com/eliottcassidy2000/each-problem/commit/48c6fb9d6100f94d0ace9d4f8bec52b80cec58b1). Use the original splitting field for the cubic-root test, as in [the sextic marking audit](https://github.com/eliottcassidy2000/each-problem/commit/b4e46516d8f6ff13f9ea4e09ae7d0d67f554f6e3).

## The remaining order30 bank

Its stabilizer has element-order distribution 1:1,2:5,3:2,5:4,6:10,15:8. Thus unique Sylow 3 and 5 subgroups commute and form the normal cyclic group C15. The transitive Galois subgroup has order15 or30, and is respectively C15 or C3×D10: the involution commutes with C3 (the element-order-six count witnesses one such involution) and inverts C5 (no order10). In particular the global splitting field L has a canonical cyclic cubic subfield K cut out by the projection to C3.

The cone bank contains NO spread. The twenty rank-six lines split into a 5-orbit and a 15-orbit. The five-orbit itself is a spread. There are exactly six rank-six spreads, one fixed by the full stabilizer and five in a second orbit. Since the normal C15 acts transitively on points, it acts transitively on the five individual lines of the fixed spread. They are therefore genuine rank-six chart fields E of degree five for either possible actual Galois group.

Each such chart's group stabilizer has order3 or6, and its C3 acts transitively on the three nonzero points of its binary line; the same C3 acts fixed-freely on the contragredient binary four-space and hence cyclically on the three outside nodes (its annihilator line). For the order30 case the remaining centralizing involution in the chart stabilizer has trivial action on a 3-element set on which C3 is regular, since a centralizer of a 3-cycle in S3 has no involution. This applies equally to the outside node triple. Thus both literal cubic fields over E coincide and are exactly EK, where K is the single global cyclic cubic subfield, not an unrelated cubic over E. Across all five rank-six charts the cubic extension is the same base change of K. The determinant-minus-norm setup therefore has a global cyclic three-label register for the entire surviving r=4 case.

This improves the field budget without claiming that a point or line over EK or E descends automatically. It does not prove solubility of the regular trace pencil. The remaining r=5,7 cases require their own arithmetic analysis.

## Complete finite replay (Node/V8)

The recursion lists triple covers without repetition: choose a point with minimum remaining combination count, and fill exactly its outstanding slots. Every cover has exactly one choice at that deterministic pivot. GL4(2) matrices are listed by independent columns. Orbit representatives and stabilizers are literal, with no random sampling.

```js
let L=[];for(let a=1;a<16;a++)for(let b=a+1;b<16;b++){let c=a^b;if(c>b)L.push([a,b,c])}
const key=l=>l.slice().sort((a,b)=>a-b).join(","),idx=new Map(L.map((l,i)=>[key(l),i]));
let at=Array.from({length:16},(_,v)=>L.map((l,i)=>l.includes(v)?i:-1).filter(i=>i>=0));
let d=new Uint8Array(16),sel=new Uint8Array(35),banks=[];
function visit(k){
 if(k===15){banks.push(Array.from(sel).reduce((s,x,i)=>s|(BigInt(x)<<BigInt(i)),0n));return;}
 let candidates,r,best=Infinity;
 for(let v=1;v<16;v++)if(d[v]<3){
  let c=at[v].filter(j=>!sel[j]&&L[j].every(x=>d[x]<3)),z=3-d[v],a=c.length,n=z===1?a:z===2?a*(a-1)/2:a*(a-1)*(a-2)/6;
  if(!n)return;if(n<best){best=n;candidates=c;r=z;}
 }
 function go(t,start){if(t===r){visit(k+r);return;}
  for(let s=start;s<candidates.length-(r-t)+1;s++){let j=candidates[s];if(!L[j].every(x=>d[x]<3))continue;sel[j]=1;L[j].forEach(x=>d[x]++);go(t+1,s+1);sel[j]=0;L[j].forEach(x=>d[x]--);}
 }
 go(0,0);
}
visit(0);
let G=[];function gl(cols,S){if(cols.length===4){let A=Array.from({length:16},(_,v)=>cols.reduce((s,c,i)=>s^((v>>i&1)?c:0),0));G.push({A,LA:L.map(l=>idx.get(key(l.map(x=>A[x]))))});return;}
 for(let x=1;x<16;x++)if(!S.includes(x))gl([...cols,x],[...S,...S.map(y=>y^x)]);
}gl([],[0]);
if(banks.length!==5320||G.length!==20160)throw Error("counts");
let SP=[];function sp(i,mask,s){if(s.length===5){SP.push(s);return;}for(let j=i;j<35;j++){let m=L[j].reduce((v,x)=>v|(1<<x),0);if(!(m&mask))sp(j+1,mask|m,[...s,j]);}}sp(0,0,[]);
let si=new Map(SP.map((s,i)=>[key(s),i])),seen=new Set(),all=new Set(banks.map(x=>x.toString())),out=[];
for(let bank of banks){
 if(seen.has(bank.toString()))continue;
 let B=L.map((_,i)=>i).filter(i=>bank>>BigInt(i)&1n),bs=new Set(B),stab=[],orbit=new Set();
 for(let h of G){let b=B.reduce((s,j)=>s|(1n<<BigInt(h.LA[j])),0n);orbit.add(b.toString());if(b===bank)stab.push(h);}
 for(let b of orbit){if(!all.has(b))throw Error("orbit");seen.add(b);}
 let pt=new Set(stab.map(({A})=>A[1])).size;
 let lseen=new Set(),lineOrbits=[];for(let i=0;i<35;i++)if(!lseen.has(i)){let O=[...new Set(stab.map(({LA})=>LA[i]))];O.forEach(j=>lseen.add(j));lineOrbits.push({cone:bs.has(i),size:O.length});}
 let row={size:orbit.size,stab:stab.length,markedOrbit:pt,lineOrbits};
 if(pt===15){
  const cover=SP.map((s,i)=>s.every(j=>bs.has(j))?i:-1).filter(i=>i>=0),full=SP.map((s,i)=>s.every(j=>!bs.has(j))?i:-1).filter(i=>i>=0);
  function spo(arr){let seen=new Set(),o=[];for(let i of arr)if(!seen.has(i)){let O=[...new Set(stab.map(({LA})=>si.get(key(SP[i].map(j=>LA[j])))))];O.forEach(j=>seen.add(j));o.push({size:O.length,stabilizer:stab.length/O.length,rep:SP[i]});}return o;}
  let orders={};for(let {A} of stab){let seen=new Set(),cyc=[];for(let i=1;i<16;i++)if(!seen.has(i)){let t=i,l=0;do{seen.add(t);t=A[t];l++;}while(t!==i);cyc.push(l);}let gcd=(a,b)=>b?gcd(b,a%b):a;let o=cyc.reduce((a,b)=>a*b/gcd(a,b),1);orders[o]=(orders[o]||0)+1;}
  row.coneSpreads=spo(cover);row.fullSpreads=spo(full);row.orders=orders;
 }
 out.push(row);
}
console.log(out);
if(out.length!==5||seen.size!==5320)throw Error("orbit census");
```

Three new archive crosswalks:
- [Singer doubling all extension degrees](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-singer-doubling-all-extension-degrees.md): retain the literal subfield clock, not just the orbit size; here K is shared across all the rank-six chart fields.
- [Sevenfold Fano cofinite transport](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/septenary-fano-singer-cofinite-scales.md): a marked odd subgroup action changes the available integral lifts; here the marked C3 action is an exact field generator rather than a numerical divisibility heuristic.
- [Crypto-035 orthogonal Latin shores and Singer detection](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-crypto-035-latin-sheet-shore-detection-singer.md): literal distinct coordinate shores may share one field register without equal histograms; here physical contact covectors and outside-node labels share EK even though their actions are contragredient.
