# The 3/4 shielded deletion-cover constant is sharp

The [four-color bound](https://github.com/eliottcassidy2000/each-problem/commit/ade19f76c1ac033690da198173c41b7fbd21991a) is asymptotically optimal even with unit weights and with both the owner and candidate sets 3-AP-free. For every k≥2 there is a literal integer shield with 4k−2 active owners whose blocker graph is the circular complete graph K_(4k−2)/k: two vertices are adjacent exactly when their circular label distance is at least k. Its independence number is k, so every shared deletion cover costs **3k−2 out of 4k−2**. For k≥3 the graph is 4-chromatic.

## Geometry

First use the centered candidate interval J=[−1,1]. Place m=2k−1 owners on each shore. On either shore label them 0,…,m−1 in order of increasing distance d_i=1+2a_i. Take ε=3^(−k−2) and
```
a_i     = 1 + ε 3^i       (0≤i<k)
a_(k+j) = 2 + (5/2) ε 3^j (0≤j≤k−2).
```
Every owner is strictly outside [−3,3]. For i<j on one shore the unique possible completion inside J is the nearer owner doubled minus the farther owner. It is in the interior iff 2a_i<a_j<2a_i+1. Two owners in the same cluster fail; for a low index i and high index j=k+l, the criterion holds exactly for l≥i, since the difference a_(k+l)−2a_i=ε[(5/2)3^l−2·3^i] is never zero and is less than 1. Thus the within-shore edge is exactly j−i≥k. On opposite shores the only possible completion is the midpoint, in the interior iff |a_i−a_j|<1. This is automatic within a cluster and holds for low i and high k+l exactly when i≥l+1. Thus the cross-shore edge is exactly |i−j|≤k−1. Put both shores in increasing order, one after the other around a cycle of length 2m. Across shores the circular distance is m−|i−j|, so these two rules give exactly the claimed graph.

## Make all marks AP-free

All tested inequalities and noninequalities are strict; perturb the physical owners in a nonempty open box, then take rationals and clear an even common denominator. Let S be one literal completion for each of the graph edges. The completion forms in the independent physical owner coordinates are e_i/2+e_j/2 across shores, or 2e_i−e_j within one shore, where near i precedes far j. Distinct edges have distinct forms. No three distinct completion forms can make a coefficientwise AP:

- If the middle form is within one shore its doubled near coefficient is 4. Both endpoint forms must have +2 at that coordinate. The far coordinates then force both forms equal to the middle one.
- If the middle form is across shores, its doubled coefficients are 1,1. If both endpoint forms are midpoint forms, both supports must equal the middle support. If some endpoint form has +2 at i, the other must cancel at i by −1 and therefore has +2 at a second coordinate j. That second +2 requires −1 at j in the first form. Those two within-shore forms would use opposite near/far orientations of the same pair, which is impossible.

Thus every unwanted AP equation in S is a proper hyperplane; likewise every nontrivial AP equation in the owners. Avoid these finitely many hyperplanes. The shield excludes any AP with two sites in S and one exterior owner, since the exterior site would belong to 2J−J. Nonedges cannot gain a candidate completion: their unique possible completion lies strictly outside J and remains there. The replay below gives one entirely integral perturbation: it adds signed-place-separating powers to the base coordinates, using base 32; after doubling all completion forms the coefficients in any AP comparison are of magnitude less than 32, so no carry can hide a nonzero relation.

## Exact cover price

An independent set containing label 0 lives among the labels −(k−1),…,k−1 around 0. Any two have integer separation at most 2k−2, so if their separation is at least k then they are adjacent for the circular cutoff: the other circular distance is also at least k. Therefore all members fit within k consecutive labels. Conversely every interval of k consecutive labels is independent. This gives alpha=k and tau=3k−2. For k≥3, 4k−2>3k; the lower bound of four colors meets the cited shield coloring. Rotating a maximum independent set also shows the exact worst weighted cover fraction for each such graph, with uniform weights attaining it. In the limit no universal constant below 3/4 works.

The examples are sparse after clearing the shield and separation denominators. They preclude improving the shield-only constant, **not** an improvement under actual near-extremality. Neither signed mean nor the fixed-length asymptotic is determined. The next useful bound must use arithmetic recurrence of owners, candidate-to-owner ratios, or restrictions on literal cross-shore edges from extremality.

```js
function sharp(k) {
  const m=2*k-1, n=2*m, D=2n*3n**BigInt(k+2), M=100n*32n**BigInt(n), r=2n*M*D;
  const b=Array.from({length:n},(_,j)=>{
    const i=j%m;
    const a=i<k ? D+2n*3n**BigInt(i) : 2n*D+5n*3n**BigInt(i-k);
    const d=D+2n*a;
    return (j<m?-1n:1n)*2n*M*d+2n*32n**BigInt(j);
  });
  const edge=(i,j)=>Math.min(j-i,n-j+i)>=k;
  const complete=(i,j)=>i<m&&j>=m ? (b[i]+b[j])/2n :
    2n*b[i]-b[j];
  // On both shores increasing labels mean increasing absolute distance.
  const S=new Set();
  for(let i=0;i<n;i++) for(let j=i+1;j<n;j++){
    const c=complete(i,j);
    if((-r<c&&c<r)!==edge(i,j))throw Error('geometry');
    if(edge(i,j))S.add(c);
  }
  const apfree=v=>{const seen=new Set(v);for(let i=0;i<v.length;i++)
    for(let j=i+1;j<v.length;j++)if((v[i]+v[j])%2n===0n&&seen.has((v[i]+v[j])/2n))return false;return true;};
  if(b.some(z=>z>=-3n*r&&z<=3n*r)||!apfree(b)||!apfree([...S])||S.size!==m*m)throw Error('certificate');
  return [k,n,S.size,n-k];
}
for(let k=2;k<=12;k++) console.log(sharp(k));
```

Three archive lenses: [floor-tight transversals](https://github.com/eliottcassidy2000/math/commit/86ecee3a9f8905020478ad0f402c81c1e7e077c1) motivate comparing a circular threshold with the named lifts, without implying their runner conjecture; [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) suggests reserving a genuine residual at the cluster seam (here strictly between 2 and 3 times the exponential increment); [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) is the independent warning that an aggregate deletion read is not a named obstruction.
