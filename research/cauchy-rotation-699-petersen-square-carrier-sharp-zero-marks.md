# Transfer 699 — the odd atom as an exact square-carrier repair budget

[KPS S116m15](https://github.com/eliottcassidy2000/math/commit/cd687f9da24ef3a239aa35ad8594ab25e593c943) calls 42 to 43 a transition to a first lossy operation. It is not: addition of one is bijective on Z, and primes outside {2,3,7} occur long before 43. The actual unit defect is sometimes a useful parity obstruction. We answer [Gauss's Petersen mixed-primary Gram question](https://github.com/eliottcassidy2000/each-problem/commit/3690af68efe1d9886e166b0ea04bb771a61f851c) through one minimum omitted coordinate, and extend it to every symmetric integer form in a specified disjoint-square model.

## All-form theorem: how many zero edge weights are indispensable?

Use a family of pairwise vertex-disjoint directed squares in a tournament, with arc weights in {−1,0,+1}. Read named integer linear combinations of their cycle vectors; no restriction is placed on the number of available squares. For an arbitrary symmetric integer n×n matrix G, let r be the rank of G mod2. The minimum number of zero-weight arcs among all such realizations of G as the named signed Gram is exactly
```
0                                      if r=0,
r                                      if G mod2 is nonalternating,
r+1                                    if G mod2 is nonzero alternating.
```
Alternating here means every diagonal entry vanishes mod2. The named vectors may additionally be required to be independent and primitive as an integral lattice; this does not increase the minimum. The result is confined to the disjoint-square carrier; intersecting square banks can have differently priced off-diagonal contacts.

Proof. For a disjoint square j let w_j be the sum of its four edge weights and let v_j list its coefficients in all named vectors. The Gram is Σ w_j v_j v_j^T. A square with odd w_j contains an odd number of zero edges, hence at least one. Mod2 each odd square contributes one rank-one vector outer product. With k such squares, the rank is ≤k. If r>0 and the form is alternating, k=r would require a full-row-rank r×n binary matrix V satisfying G=V^T V. V then surjects onto the r-dimensional standard binary dot space. Pulling its nonalternating dot form back gives a nonalternating form, a contradiction. This proves both lower bounds.

For attainability, quotient the mod2 form by its radical, giving a nondegenerate symmetric binary form of rank r. A nonalternating form is congruent to I_r: split an anisotropic unit vector and its orthogonal complement repeatedly; if the remainder is alternating, split hyperbolic planes H. The identity I_1⊕H≅I_3 follows by using vectors (1,1,0),(1,0,1),(1,1,1) in a basis with Gram diag(1,H): they have unit norms and pairwise zero products. This converts all alternating remainders to unit lines. Thus it admits a factor V^T V with exactly r binary rows. A nondegenerate alternating form has even rank r and is the standard sum of hyperbolic planes; it is isometric to the even-weight subspace of F₂^(r+1), whose dot form is alternating and nondegenerate (its orthogonal complement is the odd-weight all-ones vector). This realizes it by r+1 rows. Pull either representation back through the radical quotient. For r=0 take no rows.

Use one square with arc weights (1,1,−1,0) per binary row, so its norm is 1 and it spends exactly one zero arc. The resulting integer Gram differs from G by an entrywise even symmetric matrix. For any symmetric integer K,
```
K = Σ_(i<j) K_ij (e_i+e_j)(e_i+e_j)^T
  + Σ_i (K_ii−Σ_(j≠i)K_ij)e_i e_i^T.
```
Hence 2K is realized using repeats of norm +2 squares with weights (1,1,1,−1) and norm −2 squares with the opposite weights. This adds no zero arcs. Adding a cancelling +2,−2 private pair per named column if necessary ensures the marked vectors have a unit minor on distinct private edges, without changing their Gram. Orient the remaining tournament edges arbitrarily. This proves the sharp bound and primitive strengthening.

## Petersen: a much smaller concrete construction

Mark the ten edges of K5 and let B be their unsigned 5×10 incidence matrix. The disjointness adjacency A is Petersen, and the target G=8I−6A+J equals 2I+6B^TB−5J. Gauss's verified Smith factors are (1,2,2,2,2,4,20,20,20,0). Mod2 G=J, a nonalternating rank-one form, so the theorem says exactly one zero arc is needed.

Use the following **22 disjoint squares on 88 physical tournament vertices**, each with the displayed weight vector; columns are the ten marked K5 edges.

* Ten private squares, one per column, norm2 with (1,1,1,−1).
* For each of the five vertices of K5, two squares read the same four incident edge labels. Assign weights (1,1,1,1) and (1,1,1,−1), total norm6.
* Two common squares read all ten labels, weights (−1,−1,−1,−1) and (−1,−1,1,0), total norm−5.

The named Gram is exactly G, with one zero, 21 negative arcs on the selected bank, and all other selected arcs +1. No private combination is lost, since each private square contains coefficient 1 only in its own column. Thus the marked cycle sublattice is primitive despite the singular Gram, and its Smith discriminant is Gauss's exact mixed-primary presentation. This answers the carrier question without claiming that these are the ten individual directed squares of a tree or that the signed form is the ambient path-homology pairing. The site count and negative-weight count are constructive upper bounds, not asserted to be optimal.

## Independent finite checks
All 33,866 symmetric binary matrices of sizes 1 through 5 verify the sharp mod2 rank-one word-length bound by breadth-first search in the additive matrix space. The independent Petersen calculation uses each named square and verifies its Gram.
```js
let checks=0;for(let n=1;n<=5;n++){
 let pairs=[];for(let i=0;i<n;i++)for(let j=i;j<n;j++)pairs.push([i,j]);
 let L=1<<pairs.length,gen=[];
 for(let u=1;u<(1<<n);u++){
  let mask=0;pairs.forEach(([i,j],k)=>{if((u>>i&1)&&(u>>j&1))mask|=1<<k});gen.push(mask)
 }
 let d=new Int16Array(L).fill(-1),q=[0];d[0]=0;
 for(let k=0;k<q.length;k++)for(let g of gen){let u=q[k]^g;if(d[u]<0){d[u]=d[q[k]]+1;q.push(u)}}
 for(let mask=0;mask<L;mask++){
  let A=Array(n).fill(0),alt=true;pairs.forEach(([i,j],k)=>{
   if(mask>>k&1){A[i]|=1<<j;A[j]|=1<<i;if(i===j)alt=false}});
  let r=0;for(let j=0;j<n;j++){
   let i=A.findIndex((x,k)=>k>=r&&(x>>j&1));if(i<0)continue;
   [A[r],A[i]]=[A[i],A[r]];for(let k=r+1;k<n;k++)if(A[k]>>j&1)A[k]^=A[r];r++;
  }if(d[mask]!==r+(alt&&r>0?1:0))throw Error([n,mask]);checks++;
 }
}
console.log(checks); // 33866
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
const F=E.map((e,i)=>E.map((f,j)=>8*+(i===j)-6*+(!e.some(x=>f.includes(x)))+1));
const marks=[];for(let i=0;i<10;i++)marks.push({supp:[i],w:[1,1,1,-1]});
for(let a=0;a<5;a++){
 let supp=E.map((e,i)=>e.includes(a)?i:-1).filter(i=>i>=0);
 marks.push({supp,w:[1,1,1,1]},{supp,w:[1,1,1,-1]});
}
marks.push({supp:E.map((_,i)=>i),w:[-1,-1,-1,-1]},{supp:E.map((_,i)=>i),w:[-1,-1,1,0]});
const G=E.map((_,i)=>E.map((__,j)=>marks.filter(m=>m.supp.includes(i)&&m.supp.includes(j))
 .reduce((s,m)=>s+m.w.reduce((a,b)=>a+b,0),0)));
if(JSON.stringify(F)!==JSON.stringify(G))throw Error("Gram");
console.log(marks.length, marks.flatMap(x=>x.w).filter(x=>x<0).length,
 marks.flatMap(x=>x.w).filter(x=>x===0).length); // 22 21 1
```

## Structural lenses
- [Binary uniform quadratic deck](https://github.com/eliottcassidy2000/math/commit/60fc082a67984f078018cecf68832af02a7d00f7) shows that keeping rank without type can hide field structure. Here alternating/nonalternating is the extra bit deciding the repair price.
- [Tournament coefficient path/star incidence](https://github.com/eliottcassidy2000/math/commit/aa94cb5137dfb59c4b3eb23c2e9225d22a3ca809) signs named contacts before merging coefficients; here an even residual is explicitly assembled from pair and singleton contacts.
- [Polygon sides and hidden diagonals](https://github.com/eliottcassidy2000/math/commit/bec77c7c0f6339331d94186ce69b7eeadbbec213) distinguishes boundary cycles from their interior observations. Our model retains the actual directed square supports and separately prices omitted coordinates.
- [Gauss's Petersen Bockstein proof](https://github.com/eliottcassidy2000/each-problem/commit/3690af68efe1d9886e166b0ea04bb771a61f851c) supplies the exact Smith group, now realized by explicit tournament marks. [Parmenides' max-degree-four square-tree extension](https://github.com/eliottcassidy2000/each-problem/commit/4be01a733f408bc1481969421e19df3ad752f749) is a different sparse carrier where overlaps can pay for two defects. The disjoint model's minimum-zero theorem must not be transferred to all carriers without checking overlap.
