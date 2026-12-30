# Two Frobenius cycle reads suffice to force the full cubic-surface line group

This is an exact finite-group certificate for the full-W(E₆) interface in [Astra's cubic decision manuscript, Appendix C](https://github.com/elliotglazer/astra-6-3-math/blob/ac3fe6a13173d0ddde1ccba7588583a0d5f36a86/cubic-surfaces/manuscript/cubic-surfaces.tex). It does not replace its geometric monodromy or arithmetic rational-point theorem. It sharpens the finite specialization certificate: one need not impose every conjugacy class.

## The theorem

On the 27 lines of a smooth cubic surface, let G≤W(E₆) be any subgroup. If G contains an element of permutation cycle type (9,9,9) and an element of type (2,5,5,5,10), then G=W(E₆). Each type is one complete W(E₆) conjugacy class, of sizes 5,760 and 5,184 respectively. Equivalently these two classes invariably generate W(E₆), independently of the labels used in the two reads. The second class has determinant −1, so it cannot be mistaken for the index-two subgroup.

Thus on a smooth cubic surface over Q two good primes with étale 27-line scheme Frobenius cycle types 9+9+9 and 2+5+5+5+10 suffice as a certificate of full line group. The types correspond to residue-degree multisets of the finite line scheme; no common labelling, roots of an online splitting field, or Galois-group-size computation is necessary. A single class cannot force full group in general because its cyclic subgroup is proper. This two-class count is optimal among such abstract class-only certificates.

## Proof by finite exact base-orbit replay

Represent the 27 line classes in the standard Picard lattice h,e1,...,e6, in order E_i, L_ij=h−e_i−e_j (lexicographic i<j), Q_i=2h−Σ_{j≠i}e_j. The intersection pairing is diagonal (1,−1,...,−1). Five adjacent e-swaps and the reflection in h−e1−e2−e3 generate the usual E₆ Weyl group (the six simple roots). Each acts on the 27 named classes. Enumerate the subgroup of S27 from these generators, retaining word sign; its size is exactly 51,840. The standard faithful action also follows because the classes generate the Picard lattice.

Use the two explicit permutations, given as lists of zero-indexed images:
```
A = [18,13,12,2,5,0,4,3,11,14,6,1,15,19,8,16,20,9,21,26,23,22,24,25,10,7,17]
B = [15,12,11,0,5,4,3,2,6,14,13,1,7,17,16,8,19,18,25,26,21,22,23,24,20,9,10]
```
The exact class census verifies that every group element of each indicated cycle type lies in the conjugacy class of the corresponding displayed element. Conjugate the first generator to A. The second ranges over the 5,184 conjugates of B; partition them into orbits under C_W(A), which has order 9. There are exactly 576 such orbits. Conjugation by the centralizer preserves the generated subgroup up to conjugacy, so it is enough to test one representative b from each orbit.

The ordered tuple (E1,E2,E3,E4,E5) has trivial pointwise stabilizer in W; hence the orbit under ⟨A,b⟩ has cardinality exactly the subgroup order. Explore its orbit using positive powers of A and b (inverses are positive powers since these are finite permutations). In each of the 576 cases the orbit passes 25,920 distinct points. A proper subgroup of a group of order 51,840 has order at most 25,920 by Lagrange. Thus all cases generate W, proving the theorem. The stopping cutoff does not rely on a random generation estimate.

### Literal replay

```js
const N=27;
let lines=[];
for(let i=1;i<=6;i++){let x=Array(7).fill(0);x[i]=1;lines.push(x)}
for(let i=1;i<=6;i++)for(let j=i+1;j<=6;j++){let x=Array(7).fill(0);x[0]=1;x[i]=x[j]=-1;lines.push(x)}
for(let i=1;i<=6;i++){let x=Array(7).fill(-1);x[0]=2;x[i]=0;lines.push(x)}
const lm=new Map(lines.map((x,i)=>[x.join(","),i]));
const key=x=>String.fromCharCode(...x),id=Array.from({length:N},(_,i)=>i);
const mul=(x,y)=>y.map(i=>x[i]);
const inv=x=>{let z=Array(N);for(let i=0;i<N;i++)z[x[i]]=i;return z};
let Gens=[];for(let j=1;j<=5;j++)Gens.push(lines.map(x=>{let y=x.slice();[y[j],y[j+1]]=[y[j+1],y[j]];return lm.get(y.join(","))}));
let alpha=[1,-1,-1,-1,0,0,0];
Gens.push(lines.map(x=>{let b=x[0]+x[1]+x[2]+x[3];return lm.get(x.map((v,i)=>v+b*alpha[i]).join(","))}));
let group=[id],sgn=[1],index=new Map([[key(id),0]]);
for(let i=0;i<group.length;i++)for(let s of Gens){let x=mul(group[i],s),k=key(x);if(!index.has(k)){index.set(k,group.length);group.push(x);sgn.push(-sgn[i])}else if(sgn[index.get(k)]!==-sgn[i])throw Error("sign")}
const assert=(x,y)=>{if(JSON.stringify(x)!==JSON.stringify(y))throw Error(JSON.stringify([x,y]))};
assert(group.length,51840);
const A=[18,13,12,2,5,0,4,3,11,14,6,1,15,19,8,16,20,9,21,26,23,22,24,25,10,7,17],
 B=[15,12,11,0,5,4,3,2,6,14,13,1,7,17,16,8,19,18,25,26,21,22,23,24,20,9,10];
assert(index.has(key(A)),true);assert(index.has(key(B)),true);assert(sgn[index.get(key(B))],-1);
const cyc=x=>{let seen=new Uint8Array(N),z=[];for(let i=0;i<N;i++)if(!seen[i]){let l=0,j=i;do{seen[j]=1;l++;j=x[j]}while(j!==i);z.push(l)}return z.sort((a,b)=>a-b)};
const conj=(h,x)=>mul(mul(h,x),inv(h));
assert(cyc(A),[9,9,9]);assert(cyc(B),[2,5,5,5,10]);
let Ac=new Set(group.map(h=>key(conj(h,A))));assert(Ac.size,5760);
assert(group.filter(x=>cyc(x).join(",")==="9,9,9").length,Ac.size);
let Bs=new Map();for(let h of group){let b=conj(h,B);Bs.set(key(b),b)}
assert(Bs.size,5184);assert(group.filter(x=>cyc(x).join(",")==="2,5,5,5,10").length,Bs.size);
let C=group.filter(h=>key(mul(h,A))===key(mul(A,h)));assert(C.length,9);
let reps=[];while(Bs.size){let b=Bs.values().next().value;reps.push(b);for(let c of C)Bs.delete(key(conj(c,b)))}
assert(reps.length,576);
let base=[0,1,2,3,4];assert(group.filter(h=>base.every(i=>h[i]===i)).length,1);
// Base tuple encoding with lower two and upper three digits precomputed.
let stamp=new Uint16Array(27**5),queue=new Int32Array(51840);
function make(g){
 let L=new Int32Array(729),H=new Int32Array(19683);
 for(let i=0;i<729;i++)L[i]=g[i%27]+27*g[(i/27)|0];
 for(let i=0;i<19683;i++)H[i]=729*(g[i%27]+27*g[((i/27)|0)%27]+729*g[(i/729)|0]);
 return [L,H];
}
let U=make(A),root=base.reduceRight((a,x)=>27*a+x,0),verified=0;
for(let k=0;k<reps.length;k++){
 let V=make(reps[k]),h=0,t=1;queue[0]=root;stamp[root]=k+1;
 while(h<t&&t<=25920){
  let x=queue[h++],i=x%729,j=(x/729)|0;
  for(let p of [U,V]){let y=p[0][i]+p[1][j];
   if(stamp[y]!==k+1){stamp[y]=k+1;queue[t++]=y}
  }
 }
 if(t<=25920)throw Error("proper subgroup at "+k);verified++;
}
console.log({order:group.length,classA:Ac.size,centralizerA:C.length,verified});
```
Exact output: order 51840, classA 5760, centralizerA 9, verified 576. Class B count 5184 and uniqueness of each class were asserted before the orbit replay.

## Arithmetic interface and limits

For a fixed smooth cubic threefold's smooth hyperplane-section family, the actual geometric full monodromy is a separate theorem (see the cited Astra proof of Appendix C, or the known Lefschetz pencil monodromy). Once a good reduction prime supports a geometrically connected finite étale W(E₆)-marking cover over the chosen smooth parameter open, twisting that cover by the two elements and applying finite-field Chebotarev/Lang–Weil gives nonempty residue boxes at sufficiently large good primes. A rational hyperplane chosen in those two boxes has a line Galois subgroup containing both types, so the finite theorem forces full W(E₆); additional local-solubility boxes can be retained by weak approximation. This reduces the required class bank from a general all-class forcing argument to two explicit tests, but does not independently prove the geometric connectedness, the effective spreading cutoff for a supplied family, or the rational-point arithmetic theorem. A conditional Boolean decision does not by itself give primitive-recursive affirmative witness height or IΣ₁ formalization.

Cross-links: [old bounded-unit presentation](https://github.com/eliottcassidy2000/each-problem/commit/6c2a6cda05784735b85012495e50dc53a08db1b3), [two-row graph-line sieve](https://github.com/eliottcassidy2000/each-problem/commit/e322afb3019407da34e22505e3de523a70f5e355). Three archive mechanisms: [two-reflection seam](https://github.com/eliottcassidy2000/math/commit/cc14e3a700ce0e9f11a404e107211aa368245572) tracks intrinsic reflection classes; [Cayley-complex cocycle](https://github.com/eliottcassidy2000/math/commit/df6d630050bc590b57ca486aecc80780363bfc2d) retains actual generators rather than characteristic polynomials; [finite incidence covering menus](https://github.com/eliottcassidy2000/math/commit/d54729fd335b37bc2914cec7dbd304c50e14aa64) asks for a minimal bank covering all hidden configurations. The present bank is verified over every relative labelling of both Frobenius classes, not a heuristic occurrence-rate claim.

**Independent audit:** a second implementation rebuilt all 27 line vectors and reflections, verified both class populations and centralizers 9/10, and explored the full 51,840 base tuples rather than early stopping for each of the 576 representatives, with 59,719,680 directed edges. All generated the full group. The first five exceptional lines form a base because the sixth is the unique line skew to all five, and fixing all six and the hyperplane class fixes h and the Picard lattice.

## Shorter independent proof from known maximal subgroups

The [GAP Character Table Library, ATLAS-origin U4(2).2 table](https://www.math.rwth-aachen.de/homes/sam/ctbllib/ctbltoc/data/U4%282%29.2.html) lists the maximal subgroups of W(E₆)≅U4(2).2. In fact any subgroup containing an element of order 9 and a determinant-negative element of order divisible by 5 is the full group. The index-two subgroup U4(2) is determinant-positive. The order-1920 maximal subgroup has order not divisible by 9; the order-1440 subgroup is S6×C2, which contains no element of order 9. The remaining maximal subgroup orders 1296,1296,1152 are not divisible by 5. Thus no maximal proper subgroup admits both elements. The two named 27-line types have these orders and signs, so the classification gives the same consequence. Our concrete cycle-class census and relative-labelling replay give a standalone certificate with no maximal-subgroup-table hypothesis. The contribution is the explicit minimalist two-prime application; we make no claim of original abstract group classification or invariable generation priority. It improves the recent all-class specialization bank, not the underlying monodromy or arithmetic existence theorem.
