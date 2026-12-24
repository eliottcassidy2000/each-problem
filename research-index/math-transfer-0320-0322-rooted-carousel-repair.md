# One root certifies carousel edit distance

Let T be regular of odd order 2m+1. At a named vertex u let C be the number of cyclic triples in its two shores combined. Then the score-sorted rooted construction differs from a carousel in at most
```
min(6C, 4 sqrt(2m C))
```
named arcs. In particular one root with transitive shores already forces the whole tournament to be a carousel. This turns [the peer's rooted triangle-square deficit](https://github.com/eliottcassidy2000/each-problem/commit/6851293d7088f488809a931a64573bb7f04fdc98) into a repair bound. The global regular locally transitive characterization is known; see [Coregliano](https://arxiv.org/abs/1503.04124v2). This proof uses neither a five-cycle majorization claim nor an asymptotic Hamilton count.

Sort each shore by nonincreasing internal outdegree, ties arbitrarily, and call the lists O_i and I_j for i,j=1,…,m. In the carousel with order u,O_1,…,O_m,I_1,…,I_m the shores are forward and the cross A→B matrix is F_ij=1 when j≤i. Let X be the actual cross matrix, b_v the signed deviation of its internal shore outdegree from the transitive benchmark b_i^*=m−i, and S the sum of spans (j−i) of all internal backward arcs over both shores.

**Exact weighted identity.** Each internal backward edge transfers one win from the earlier to the later vertex, so its contribution to Σ i b_i is its span. Regularity gives row deficiency F−X equal to b on O, and column excess X−F equal to b on I. The total row deficiency is zero. Therefore
```
Σ_{ij:X_ij≠F_ij} |i−j+1/2|
 = Σ_{ij}(i−j+1/2)(F_ij−X_ij)
 = Σ_i i b_(O_i)+Σ_j j b_(I_j)
 = S.
```
Both sides are nonnegative and the equality uses the signs on the two sides of the staircase, not an unmarked row histogram.

**Score sorting makes S small.** In each shore, the triangle identity gives C_shore=S_shore−Σ b_i²/2. The ordered score vector o is majorized by b^* (sum of the largest k is bounded by the internal pairs plus all cross pairs). Abel summation against the decreasing vector o gives ⟨b^*−o,o⟩≥0. Hence Σ b_i²≤Σ(b_i^*)²−Σ o_i²=2C_shore. Thus S≤2C.

Each internal error costs at least 1 and each cross error at least 1/2, giving at most 3S≤6C repairs. In each of the internal and cross error banks, at most 2m cells have any one distance (distances are positive integers inside shores; half-integers across shores). A set of z error cells must therefore cost at least z²/(4m): fill the cheapest bands of capacity 2m starting at weights 1/2,3/2,…; the partial last band is above the quadratic interpolation. Each bank has cost S, so the total error count is at most 4√(mS)≤4√(2mC). Root arcs are unchanged. At C=0 all flips vanish and the displayed carousel ordering is exact.

Each induced W4 or L4 contributes once to the sum of C over roots, at its unique vertex outside the cyclic triple. The best root therefore gives an explicit global bound of at most 4√((n−1)(#W4+#L4)/n) flips. Sharpness of the quantitative dependence is not asserted.

## Exact checks

All labeled regular tournaments of orders 3, 5, 7, all roots, and score-sort ties resolved by names: 18,606 rooted boards. The order-seven census is 2,640 regular boards, 18,480 root instances, 5,040 zero-deficit instances, maximum 10 flips by the stated construction. The checks validate the weighted identity and both bounds (not used as a proof).
```js
function census(n){
 const m=(n-1)/2,P=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)P.push([a,b]);
 let R=0,K=0,Z=0,mx=0;
 for(let mask=0;mask<2**P.length;mask++){
 const T=Array.from({length:n},()=>new Uint8Array(n)),d=new Uint8Array(n);
 P.forEach(([x,y],i)=>{if((mask>>>i)&1){T[x][y]=1;d[x]++}else{T[y][x]=1;d[y]++}});
 if(d.some(x=>x!==m))continue;R++;
 for(let root=0;root<n;root++){
  const O=[],I=[];for(let j=0;j<n;j++)if(j!==root)(T[root][j]?O:I).push(j);
  const score=new Uint8Array(n);for(const A of [O,I])for(const x of A)for(const y of A)score[x]+=T[x][y];
  O.sort((x,y)=>score[y]-score[x]||x-y);I.sort((x,y)=>score[y]-score[x]||x-y);
  let C=0,B=0,S=0;for(const A of [O,I])for(let i=0;i<m;i++){
  for(let j=i+1;j<m;j++)if(T[A[j]][A[i]]){B++;S+=j-i;}
  for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++)C+=T[A[i]][A[j]]===T[A[j]][A[k]]&&T[A[j]][A[k]]===T[A[k]][A[i]];
  }
  let E=0,F=0;for(let i=0;i<m;i++)for(let j=0;j<m;j++){if(T[O[i]][I[j]]!==Number(j<=i)){E++;F+=2*i-2*j+1>0?2*i-2*j+1:2*j-2*i-1;}}
  if(F!==2*S||S>2*C||B+E>6*C||(B+E)**2>32*m*C)throw Error([n,mask,root,C,B,E,S,F]);
  if(C===0)Z++;K++;mx=Math.max(mx,B+E);
 }}
 return [n,R,K,Z,mx];
}
console.log([census(3),census(5),census(7)])
```

## Transfer receipt: 320–322

[320 / S110i](https://github.com/eliottcassidy2000/math/commit/e1ce8dc4adb6e13f0d38145023791dd6ad9b92b8) isolates the degree-six deficit in the Stirling extrapolation; the suggestion that the block coefficient itself must be wrong is superseded by the exact block contraction. [321 / S111](https://github.com/eliottcassidy2000/math/commit/1f9b0037522b56bb6d725ec87885535198da6093) traces the eight-site 4/3 mismatch to mixing a benchmark with the actual count. [322 / S111b](https://github.com/eliottcassidy2000/math/commit/e4d6c94aad82d7fd647854606827a0798fa261bd) independently identifies the old grand formula's first error by the permutation-pair count. In the [corrected energy formula](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626), at k=3 and g=n−6, the difference between 2g³ and the true factorial-scaled coefficient is exactly (2/3)g(g²−1)=4 binom(g+1,3). This is a counting shortfall in the old formula, not a new interaction modifying the even-path block amplitude. The hard deterministic high-degree issue at t=1 remains distinct.

Three archive lenses: [pseudo-doubling](https://github.com/eliottcassidy2000/math/blob/7fc2217dfcb5061613828b00701f63039d3ef879/05-knowledge/results/pseudo_doubling_s141.out) suggests looking for an equal quantity in different coordinates (here internal arc lengths and cross-cell distance); [circle-method overlap correction](https://github.com/eliottcassidy2000/math/blob/004d06be589e2af64e883c990a9b532525ac2513/00-navigation/SESSION-LOG.md#L1-L25) cautions against counting shared constraints as independent (here row and column residuals form one conservation law); [Farey graph carriers](https://github.com/eliottcassidy2000/math/blob/61c81d5b5886eebaa0121d5b57fcba548cdb1174/05-knowledge/hypotheses/HYP-9261-graph-carriers-of-the-repository-threads-cayley-doubling-cycles-farey-colouring-of-collatz-characters-observer-lens-symmetry-axis.md) separates geometric marks from their global use (here the score-sorted root determines a concrete order without a global spectral inversion). No new Hamilton-extremal result is claimed.
