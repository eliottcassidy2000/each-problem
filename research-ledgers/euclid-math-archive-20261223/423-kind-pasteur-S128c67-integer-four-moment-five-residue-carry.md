# Transfer 423 — the four-moment integer carry, exact mod-five residue bank

Frozen final-index4134, S128c67 [original S4 session](https://github.com/eliottcassidy2000/math/commit/8c588c25a946d2aeb02902ed18e93a80c4dd5e52), [author's correction accepting all-scale audit](https://github.com/eliottcassidy2000/math/commit/71b71f6a024a7884202c629c5223492ff920caf4). The latter explicitly withdraws the sampled r5 and r6 all-scale split; the one complete S4 chunk is not a global proof. Our independent exact interval classification in [418](https://github.com/eliottcassidy2000/each-problem/commit/d0de8343448291d18f4f878062eefa5a2552d289) establishes five arbitrary extras without relying on that sampled split, and [421](https://github.com/eliottcassidy2000/each-problem/commit/ea20873561911d97dd629c08262d7d52f39ce55e) has a finite-grid-cover example with strict physical witness.

## Exact integer four-moment fiber on six sites of incidence

Let n_d count sites of multiplicity d (1≤d≤6). The first four binomial moments are fixed. The nullspace of their 4×6 integer matrix is generated over the reals by the two signed Pascal vectors
v6=(6,-15,20,-15,6,-1), v5=(5,-10,10,-5,1,0).
They generate the entire integer kernel because last two coordinates determine their integer coefficients (the triangular last-coordinate minor has determinant ±1). Both have sum one. If union increases by integer h≥0, write the alternative histogram as n+a v6+(h−a)v5. Its entries are
(n1+5h+a, n2−10h−5a, n3+10h+10a, n4−5h−10a, n5+h+5a, n6−a).
Consequently h is possible iff the interval
max(−n1−5h, ceil(−(n3+10h)/10), ceil(−(n5+h)/5)) ≤ a ≤ min(floor((n2−10h)/5), floor((n4−5h)/10), n6)
contains an integer. For h≥0 all but three pairwise conditions are automatic, leaving exactly
```
h ≤ floor(n2/5)+floor(n3/10)
9h+r ≤ n2+n5
3h+2r ≤ n4+2n5
r = (n5+h) mod 5.
```
Proof of reduction: lower bounds are nonpositive; comparing the first to either upper cannot fail; the second lower vs the second upper is automatic since the former ≤−h while the latter ≥−h; n6≥0. The remaining three comparisons give the displayed formulas by integer rounding. In a fixed universe also impose h≤n0. There is no dependence on n1 or n6 in this positive ambiguity.

Thus five residue tests suffice: choose r=0..4, take the largest nonnegative h ≡r−n5 (mod5) below the minimum of the three rational floors (and optionally n0), maximize. This is a literal mod-five carry bank; no LP solve and no search in h. It is sharp as an abstract set-system ambiguity, not a claim every alternative histogram is physically realized by runner masks. Compare [previous fractional formula](https://github.com/eliottcassidy2000/each-problem/commit/2d8311ed2a576bbd884dcf096264ce04fc5c5691): F=floor min((n4+2n5)/3,(n2+n5)/9,(2n2+n3)/10). The integer answer is between max(0,F−2) and F; loss2 is attainable. To see the bound, the first inequality loses at most one unit to separate floors, and for h≤F−1 the second holds (slack at least9, residue≤4). For the third let r0=(n5+F) mod5; if r0=1 choose h=F−1 (new residue0), otherwise choose h=F−2 (new residue ≤3 when r0=0, ≤2 when r0≥2), slack at least6. If these h are negative use zero. Example n=(0,36,0,12,0,0): F=4, integer max2. The moment read cannot certify the next two potential covering sites despite the fractional compiler admitting four.

Independent exhaustive bounded replay over 531441 histograms n_d∈[0,8] found 75087 with fractional floor strictly above integer optimum; first n=(0,1,8,0,8,0), F1 actual0. Note that bounded box does not contain the displayed sharp loss-two example. Exact integer optimization extends the source's S4 relaxation, not the original geometric all-scale task.
```js
function gap(n,cap=Infinity){
 let [n1,n2,n3,n4,n5,n6]=n,best=0;
 for(let r=0;r<5;r++){
  let h=Math.min(Math.floor(n2/5)+Math.floor(n3/10),Math.floor((n2+n5-r)/9),Math.floor((n4+2*n5-2*r)/3),cap);
  h-=((n5+h-r)%5+5)%5;
  if(h>=0)best=Math.max(best,h);
 }return best;
}
let tot=0,loss=0,maxLoss=0;for(let n1=0;n1<=8;n1++)for(let n2=0;n2<=8;n2++)for(let n3=0;n3<=8;n3++)for(let n4=0;n4<=8;n4++)for(let n5=0;n5<=8;n5++)for(let n6=0;n6<=8;n6++){let n=[n1,n2,n3,n4,n5,n6],F=Math.floor(Math.min((n4+2*n5)/3,(n2+n5)/9,(2*n2+n3)/10));let k=gap(n);if(k!==F)loss++;maxLoss=Math.max(maxLoss,F-k);tot++}console.log(tot,loss,maxLoss,gap([0,36,0,12,0,0]));
```

For arbitrary r, the two-dimensional integral kernel of first r−2 moments likewise has basis the two consecutive Pascal vectors, with triangular unit minor; fixing the total-extra increase again makes a one-variable interval of integer feasibility. The special six-mask case simplifies to a five-residue test. The [peer anisotropic Ferrers erosion](https://github.com/eliottcassidy2000/each-problem/commit/125b399e59e025eea4f8b26c06123546dafcf7f0) also uses directional integer capacities, rather than rounding a continuous volume estimate. Numerical 5 and 2 echo the mod-five carry and maximum lost integer pair; not a Fermat-prime theorem. No unrestricted LRC proof.
