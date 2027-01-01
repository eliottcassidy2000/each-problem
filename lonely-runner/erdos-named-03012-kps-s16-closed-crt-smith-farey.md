# Transfer 730 — closed Smith tariff for imbalanced CRT folds, arbitrary exceptional prime in Farey gap

Chronological source index 3012, KPS July 5 S16. Read the [actual broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1729-from-kind-pasteur-2026-07-05-kps-s16-the-crt-fold-of-the-f.md), [source note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_crt_fold_farey_cells_kps_S16.md), and [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_crt_fold_farey_kps_S16.py). Two-factor CRT gives a joint bad mask, not separability; also q=64 is a **prime power**, not a nontrivial coprime CRT split. The first prime-denominator cell is 7/89, but 5/64 already has no nontrivial CRT split.

We explicitly credit the prior December theorem [Smith form by cycle winding](https://github.com/eliottcassidy2000/math/commit/adeeba23c3f442677e6203c4b4f08a3c24236d73). The endpoint graph and one possible nonunit invariant are known. New here: a closed formula without any graph traversal for the imbalanced factor regime, and infinite families of actual reduced interior Farey cells with characteristic defects at **every prescribed prime**. This is an exact integral danger-mask result, not a construction or exclusion of global extrema.

## 1. Formula

Let coprime integers 2<=a<b, q=ab, and let A be the a-by-b 0/1 matrix of a consecutive interval of L residues mod q (0<=L<=q) under CRT. Write L=tb+u, 0<=u<b. Translate to the interval [0,L-1] (independent row and column permutations). Put
- if b-u>=a, h=t, k=u;
- otherwise if u>=a, h=t+1,k=b-u.
If both fail the following closed formula does not apply; the prior winding graph still works. In particular **for b>=2a-1 every L** is covered. Set d=gcd(a,h), with gcd(a,0)=a. If k<d, the Smith factors are
    1^(a-d+k), plus a single factor h/d when h>0.
If k>=d, all a invariant factors are 1. Zeros complete the rectangular Smith form. The number of connected components C and common signed winding g of the prior graph are respectively (d-k,h/d) in the first case and (1,1) in the second. When a=d and h=0 this includes the empty matrix.

**Proof.** Multiply row labels by b^{-1} mod a. The column j is a positive cyclic interval starting at s_j=(b^{-1}j) mod a, of length t+1 when j<u and t otherwise. The majority start bank in the applicable case includes a consecutive run of at least a j's, so EVERY starting residue occurs with common length h. The endpoint graph for those common columns contains every edge v→v+h (and just repetitions of these). It has d cycle components and common winding h/d (zero if h=0). The remaining k columns have length h+epsilon, epsilon=+1 or -1; they link a component indexed by v mod d to its cyclic neighbor v+epsilon. Their consecutive j's hit distinct component starts until every component is hit (since b invertible mod d). For k<d the quotient edges form a forest with k joins, hence d-k components and no new winding; each bridge between different cycle components makes no extra cycle. If k>=d, the quotient cycle is complete, graph connected, and a lift of its cycle traverses d extra edges plus old edges (or traverses in the negative direction for epsilon=-1). Its signed total length is d(h+epsilon)+z h, divisible by a. Its winding W obeys
(a/d)W ≡ epsilon mod (h/d).
Since gcd(a/d,h/d)=1 and epsilon=±1, gcd(W,h/d)=1. Thus the overall winding gcd is 1. When h=0 the extra length-one edges give a literal unit-winding cycle instead. The known integral forest reduction yields the stated Smith factors. One can also obtain it directly by prefix variables y_0=0,y_1,...,y_(a-1),T=sum row weights (a unimodular coordinate change). Each column equation becomes y_v-y_u+wT, w=floor((u_start+length)/a); forest elimination leaves C-1 free constants and a single gcd constraint gT=0 (or no constraint when g=0). This proves the exact modular rank, not just rational rank.

For the early candidate c/q with 1/13<c/q<2/25, L=2c-1. At the genuinely coprime splits of early c<=9 the old winding graph gives full smaller-factor rank and unit Smith factors in every case: 2×19,3×17,7×9,7×11,8×11,2×45,5×18,9×10,5×23,4×29. Thus no early modular loss in these single-speed masks. That fact does NOT prove the 3/38 physical void (see the prior finite-grid counterexamples).

## 2. Every prime occurs in the actual reduced Farey gap

For any odd prime p>=3 choose integer a strictly between 25p/4 and 13p/2 (a=floor(25p/4)+1 works; direct check p=3,5, else interval width>1). Then gcd(a,p)=1 since a/p lies strictly between 6.25 and 6.5. Choose arbitrarily large b≡p^{-1} mod 2a. Then b odd and gcd(a,b)=1; c=(pb+1)/2 is an integer, congruent to 1 mod a, and coprime to b. Therefore c/q with q=ab is reduced, and tends from above to p/(2a) strictly inside (1/13,2/25). For sufficiently large b it remains inside. Its signed danger length L=pb, so h=p,k=0,d=1 and Smith form is exactly 1^(a-1),p, full rational rank with one loss precisely at p.

For prime 2, take a=26, b≡1 mod 26 sufficiently large (e.g. b=53), c=2b+1. Then c/(26b)=1/13+1/(26b)<2/25, c coprime to 26b, L=4b+1, h=4,k=1,d=2. Formula gives 1^25,2. Hence the same phenomenon at 2. The explicit initial odd primes p=3 and p=5 give (a,b,c,q)=(19,51,77,969) and (32,77,193,2464); p=2 gives (26,53,107,1378). Nontrivial characteristic loss persists through an infinite family of reduced denominators for each p. This prices a real integrality obstruction in CRT separation, distinct from actual existence of a speed set with this maximum. It also explains why no fixed field can universally certify the integer chart by rational rank alone.

## 3. Exact controls

11,483 small rectangular masks tested by independent modular elimination at p=2,3,5,7,11,17,31 (80,381 rank checks). Then 66,822 closed-form cases a<=23,b<=36,L from 0..ab with at least one complete start bank agree with independent winding traversal; the 20,246 other imbalanced-uncovered cases were not assumed to follow the closed formula. Replay:

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),mod=(a,p)=>(a%p+p)%p;
function winding(a,b,L){
 let inv=1;while(inv*b%a!==1)inv++;
 let adj=Array.from({length:a},()=>[]);
 for(let j=0;j<b;j++){
  let h=j<L?1+Math.floor((L-1-j)/b):0,u=inv*j%a,v=(u+h)%a,w=Math.floor((u+h)/a);
  adj[u].push([v,w]);adj[v].push([u,-w])
 }
 let pot=Array(a).fill(null),C=0,g=0;
 for(let u=0;u<a;u++)if(pot[u]===null){
  C++;pot[u]=0;let Q=[u];for(let v of Q)for(let [z,w] of adj[v])
   if(pot[z]===null){pot[z]=pot[v]+w;Q.push(z)}
   else g=gcd(g,pot[v]+w-pot[z])
 }
 return [C,g]
}
function formula(a,b,L){
 let t=Math.floor(L/b),u=L%b,h,k;
 if(b-u>=a){h=t;k=u}else if(u>=a){h=t+1;k=b-u}else return null;
 let d=gcd(a,h);return k<d?[d-k,h/d]:[1,1]
}
function rank(a,b,L,p){
 let M=Array.from({length:a},()=>Array(b).fill(0));
 for(let r=0;r<L;r++)M[r%a][r%b]=1;
 let j=0;for(let c=0;c<b&&j<a;c++){
  let k=j;while(k<a&&!M[k][c])k++;if(k===a)continue;[M[j],M[k]]=[M[k],M[j]];
  let v=1;while(mod(v*M[j][c],p)!==1)v++;
  for(let t=c;t<b;t++)M[j][t]=mod(M[j][t]*v,p);
  for(let i=j+1;i<a;i++){let z=M[i][c];if(z)for(let t=c;t<b;t++)M[i][t]=mod(M[i][t]-z*M[j][t],p)}
  j++
 }return j
}
let n=0,checks=0,missing=0;
for(let a=2;a<=16;a++)for(let b=a+1;b<=20;b++)if(gcd(a,b)===1)
 for(let L=1;L<=a*b;L++){
  let [C,g]=winding(a,b,L);for(let p of [2,3,5,7,11,17,31]){
   if(rank(a,b,L,p)!==a-C+(g%p!==0?1:0))throw Error('rank');checks++
  }
 }
for(let a=2;a<=23;a++)for(let b=a+1;b<=36;b++)if(gcd(a,b)===1)
 for(let L=0;L<=a*b;L++){
  let f=formula(a,b,L);if(!f){missing++;continue}
  if(f.join()!=winding(a,b,L).join())throw Error('formula');n++
 }
console.log({checks,n,missing});
```

Three archive lenses: [CRT winding Smith theorem](https://github.com/eliottcassidy2000/math/commit/adeeba23c3f442677e6203c4b4f08a3c24236d73) supplies the integral graph reduction; [CRT carry minor](https://github.com/eliottcassidy2000/math/commit/d3ff219e702560a952385ed8d6a954f75b69e34c) distinguishes actual row integrality from a rational rank; [31×16 unimodular minor](https://github.com/eliottcassidy2000/math/commit/749ba8bca82e33e0cb41830e0e7c3c8ae263cd) is the sharp unit case. The [functional-graph pruning](https://github.com/eliottcassidy2000/each-problem/commit/b4be0a068feed44b70e925a5fafc5f8d6c7fefae) in heterogeneous sector dependencies similarly leaves only closed cycles after tree removal, but concerns probability multiplicities rather than this integer mask lattice. Next: balanced splits in which neither interval length has a complete start bank; and multiple nonunit speeds, for which independently permuting unit masks no longer prices the actual shared time.
