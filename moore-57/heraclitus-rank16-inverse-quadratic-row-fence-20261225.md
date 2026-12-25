# Rank16 Moore-57 trade: inverse quadratic form eliminates the repeated-row window

Conditional on two actual named degree-57 diameter-two Moore graphs A,B. Extends [two-window rank16 screen](https://github.com/eliottcassidy2000/each-problem/commit/6dff3481d306108f0490ec57f329186cd1a12911) and the [rank14 rigidity theorem](https://github.com/eliottcassidy2000/each-problem/commit/3e61db90727579147d6decf76bde3bf0d72e59a2). No existence or nonexistence claim.

## New inverse-form row deficit

Take a pairwise-distinct nonzero residual row bank H on T, rank q even (the only remaining cases are q=16, c=0 and q=14,c=2). Let P be the nonsingular principal q-pivot block and Q=P^{-1}. Write X for all row restrictions to these pivots. By the zero Schur complement identity H=X Q X^T. In particular each restriction x satisfies xQx^T=0 because H has zero diagonal.

For a subset J of j pivots, count only rows whose pivot support is contained in J. Each Q[J,J] and P[J,J] has rank at least max(0,2j−q): removing q−j rows and columns reduces rank by at most 2(q−j). Put s=max(0,2j−q), even. Distinct nonzero patterns with at most one positive and at most one negative originally have capacity j²+j, counting the ±singletons and ±(e_i−e_k). Let d be the diagonal vector of Q[J,J], and h the number of nonzero diagonal entries. The 2h singleton patterns corresponding to those entries are impossible. Form V=d1^T+1d^T−2Q[J,J]. Its diagonal vanishes. A nonzero off-diagonal pair V_ik forbids both ±(e_i−e_k).

- If h=0, rank V=rank Q[J,J]≥s, so at least s/2 unordered off-diagonal pairs are nonzero (each edge summand has rank two). At least s low patterns are forbidden.
- If h>0, rank V≥s−2 by the rank-two correction. At least max(0,(s−2)/2) pairs are nonzero, forbidding at least max(0,s−2) opposite pairs of patterns in addition to the 2h singleton losses. Again at least s low patterns are forbidden.

Every other row has an equal-sign pivot pair. The physical same-sign charging bound is 2 binom(j,2); at least s/2 of those slots are forbidden by changed edges in P[J,J], because that zero-diagonal rank≥s block has at least s/2 edges, each excluding one same-sign slot by triangle-freeness. Thus the full row-pattern bound for every pivot subset is
               C(j,q)=2j²−3 max(0,j−q/2).
This is independent of how the pivots are ordered. In particular t≤488 at q=16, and t≤371 at q=14. The layer-cake factor is now max_j min(t,C(j,q))/j. The prior total pivot incidence bound 2 sum a_p≤min(2t+q(q−1)−q/2+qc,q(t+c)) remains valid; its use does not require equality in the new cardinality bound.

## Exact girth-five degree fence

For a triangle-free C4-free graph on t sites, ordered edges and ordered 2-path endpoint pairs are disjoint, and each ordered distinct endpoint pair occurs at most once in their union. Therefore sum_v (deg(v)+deg(v)(deg(v)−1))=sum deg(v)²≤t(t−1), and average degree d obeys d²≤t−1. This strengthens the prior C4-only d(d−1) bound. Use the unchanged conditional Moore outside-neighbor charge d≥57−2c−U with the sharpened layer cake.

Exact integer replay:
```js
let bad={};
for(const [q,c] of [[16,0],[14,2]]){
 let cap=j=>2*j*j-3*Math.max(0,j-q/2);
 for(let t=q;t<=cap(q);t++){
  let S=Math.min(2*t+q*(q-1)-q/2+q*c,q*(t+c)),rn=0,rd=1;
  for(let j=1;j<=q;j++){let a=Math.min(t,cap(j));if(a*rd>rn*j){rn=a;rd=j}}
  let un=S*rn,ud=2*rd*t;
  for(let [a,b] of [[t+c,2],[q*(q+1),2]])if(a*ud<un*b){un=a;ud=b}
  let dn=(57-2*c)*ud-un;
  if(dn<=0||dn*dn<=(t-1)*ud*ud)(bad[q+','+c]??=[]).push(t)
 }
}
if(bad['14,2']!==undefined || bad['16,0'].length!==60 ||
   bad['16,0'][0]!==429 || bad['16,0'][59]!==488)throw Error('certificate');
console.log(bad)
```
The scan excludes the entire q=14,c=2 window. All remaining rank16 pair configurations with repeated original nonzero rows must reduce to the already excluded residual cases or reach the earlier small-cover relabeling conclusion (rank≤4). Hence a nonisomorphic rank16 trade must have **all original nonzero rows distinct**, with precisely the surviving necessary support window **429≤t≤488**. These are necessary conditions; the window is not asserted realizable.

The inverse quadratic-form argument sees an isotropy restriction even though every row itself has ternary entries; it is the paired named support analogue of the prior arithmetic-tensor and finite determinant reconstruction work. The new bound is about adjacency differences between actual Moore graphs, not a hypothetical local completion of one Moore graph.
