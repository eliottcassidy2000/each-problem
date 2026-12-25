# Rank16 Moore-57 trade: two explicit surviving physical windows

Conditional on two actual degree-57, diameter-two, girth-five Moore graphs on the same labels. Follow the [rank14 rigidity theorem](https://github.com/eliottcassidy2000/each-problem/commit/3e61db90727579147d6decf76bde3bf0d72e59a2) using its row peeling and common-neighbor ledger. This does not settle the rank16 case, but reduces all possible nonisomorphic rank16 differences to two narrow high-support windows that can be tested independently.

Let D=B−A. At a residual H with nonzero row sites T, rank q, charged center cover C of size c, maintain q+c≤16. Suppose residual nonzero rows are pairwise distinct. In a symmetric matrix of rank q over Q there exists a nonsingular principal q×q minor: choose q independent columns, whose rows give a full-rank symmetric restriction because the bilinear form on the quotient by its radical is nondegenerate. Use *those same* q labels as pivots. The principal block has zero diagonal and rank q, hence at least ceil(q/2) nonzero unordered pairs (each edge term has rank at most 2). Each such pair is an actual changed arc in exactly one of A and B. For two pivots joined in A, no residual row can contain two minus entries there (triangle-free A); similarly for B and two plus entries. Common-neighbor uniqueness also gives at most one residual row per remaining same-sign pair.

Thus the previous total signed-pair charging and distinct row count improve:
    L=ceil(q/2),
    t≤2q²−L,
    2Σ a_p≤S=min(2t+q(q−1)−L+qc, q(t+c)).
The previous subset-of-pivots pattern bound 2j² remains valid for arbitrary j, so use its same layer-cake factor R=max_j min(t,2j²)/j and U=min((t+c)/2, q(q+1)/2, SR/(2t)). The old combined-neighbor charge still gives mean induced degree d₀≥57−2c−U. Thus d₀>1 and d₀(d₀−1)>t−1 contradict C₄-freeness on T.

## Which residuals can actually appear?

If rank D≤14 the previous theorem applies, so consider rank D=16 (even-rank law from the equal-rank eigenprojections). Before peeling there is only (q,c)=(16,0). In the first nonzero repeated-row peel, the basis rank a gives a support of size≤2a and rank loss≥2a. If a≥2 the next residual has q≤12. If a=1, every repeated original row is balanced because D1=0, has at most one entry of each sign, and is nonzero. Therefore its two support coordinates are exactly the two charged centers. The next ledger has c=2 and q≤14. If q=13 then c=2, never the problematic c=3; any subsequent peel makes q≤12. If q=14 and another peel occurs it also reaches q≤12. All other possible pairwise-distinct residuals consequently satisfy either q≤12, q+c≤16; or q=13,c=2; or q=14,c=2; or initial q=16,c=0.

Exact rational scan of the improved inequality excludes every q≤12 (q≥5), and q=13,c=2. It leaves only:
  - q=16,c=0, distinct original nonzero rows: 424≤t≤504;
  - q=14,c=2, after the single rank-one support peel: 366≤t≤385.
If neither window occurs, continue repeated-class peeling until q≤4. Then the previous small-cover argument covers every changed edge by ≤16+q+2q²≤52 centers, below the established threshold56. Thus B is a relabeling. A hypothetical nonisomorphic rank16 trade must fall into one of these two windows.

The exact scan uses rational products only:
```js
let bad={};for(let q=5;q<=16;q++)for(let c=0;c<=16-q;c++){
 if(!(q<=12||q===13&&c===2||q===14&&c===2||q===16&&c===0))continue;
 for(let t=q;t<=2*q*q-Math.ceil(q/2);t++){
  let L=Math.ceil(q/2),S=Math.min(2*t+q*(q-1)-L+q*c,q*(t+c)),rn=0,rd=1;
  for(let j=1;j<=q;j++){let a=Math.min(t,2*j*j);if(a*rd>rn*j){rn=a;rd=j}}
  let un=S*rn,ud=2*rd*t;
  for(let [a,b] of [[t+c,2],[q*(q+1),2]])if(a*ud<un*b){un=a;ud=b}
  let dn=(57-2*c)*ud-un;if(dn<=ud||dn*(dn-ud)<=(t-1)*ud*ud)(bad[q+','+c]??=[]).push(t);
 }}
console.log(bad)
```
All intermediate integer products <2^53. The nonsingular principal-pivot refinement retains actual triangle constraints unavailable from arbitrary independent columns; these are necessary windows only, not proof that any row configuration in them exists. Neither rank16 rigidity nor existence/nonexistence of a single Moore57 graph is claimed.
