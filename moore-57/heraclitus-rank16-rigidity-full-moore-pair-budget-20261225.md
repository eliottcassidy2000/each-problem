# Rank sixteen rigidity via the full Moore common-neighbor pair budget

**Theorem.** Conditional on two actual degree-57 diameter-two girth-five Moore adjacency matrices A,B on the same 3250 named vertices, if rank_Q(B−A)≤16, then B is a relabeling of A by a permutation moving at most rank_Q(B−A) vertices. Hence a nonisomorphic pair must have difference rank at least 18. This closes the preceding rank16 window, but does not establish that even one Moore-57 graph exists or does not exist.

Inputs are the established [rank14 rigidity and small-cover lemma](https://github.com/eliottcassidy2000/each-problem/commit/3e61db90727579147d6decf76bde3bf0d72e59a2), and [inverse quadratic pivot deficit](https://github.com/eliottcassidy2000/each-problem/commit/8e0e6cb91c9047c2cc739a2e5f52a0151208df39). The new step is to retain the outside common neighbors in the physical pair budget rather than applying an induced subgraph girth inequality alone.

## Exact pair identity for every named subset

For any T of t vertices in an actual Moore graph, write d_T(v)=#neighbors of v in T for every vertex v, and d=(sum_(v∈T)d_T(v))/t. Every ordered pair of distinct vertices of T is either adjacent (one step), or has exactly one common neighbor (two steps), never both. Thus
             sum_(v∈T)d_T(v)^2 + sum_(w∉T)d_T(w)(d_T(w)−1) = t(t−1).
All 57t neighbor incidences from T are accounted, so sum_(w∉T)d_T(w)=t(57−d). Jensen in the two blocks gives the stronger necessary inequality
       F_t(d):=d² + t(57−d)²/(3250−t) − (57−d) ≤ t−1.
This charges the external pairs that the prior d²≤t−1 fence forgot. F_t is convex. A lower bound d≥d0 suffices to contradict feasibility when F'_t(d0)≥0 and F_t(d0)>t−1.

## Full residual computation

The prior cover-peeling ledger has residual rank q and charged center count c with q+c≤16. In a distinct-row residual, q≤t. Choose a nonsingular principal pivot block P, Q=P^−1. The inverse-form argument also works when q is odd: for each j-subset of pivot labels, both principal restrictions have rank≥max(0,2j−q). Set l=max(0,j−floor(q/2)). The rank of the opposite-pair-defect matrix diag(Q)1^T+1diag(Q)^T−2Q, with the lost singleton slots when the diagonal is nonzero, excludes at least 2l of the low-support patterns (round half-rank upward). The principal graph excludes at least l same-sign pair slots. Thus
   C(j,q)=2j²−3max(0,j−floor(q/2)),      t≤C(q,q).
The exact incidence upper bound is
   S=min(2t+q(q−1)−ceil(q/2)+qc, q(t+c)).
The earlier layer-cake and outside charge give
   U=min((t+c)/2,q(q+1)/2,S/(2t) · max_j min(t,C(j,q))/j),
   d≥d0=57−2c−U.
No extra independence is assumed.

Exact integer certificate for all q=5..16, 0≤c≤16−q, q≤t≤C(q,q) (11,377 triples). For each triple d0>0, derivative nonnegative, and F_t(d0)>t−1. The smallest gap is at q16,c0,t488,d0=19.25, exceeding 97.59. In particular this is not a knife-edge rounding result.

```js
let failures=[],checks=0;
for(let q=5;q<=16;q++)for(let c=0;c<=16-q;c++){
 const cap=j=>2*j*j-3*Math.max(0,j-Math.floor(q/2));
 for(let t=q;t<=cap(q);t++){
  checks++;
  let S=Math.min(2*t+q*(q-1)-Math.ceil(q/2)+q*c,q*(t+c)),rn=0,rd=1;
  for(let j=1;j<=q;j++){let a=Math.min(t,cap(j));if(a*rd>rn*j){rn=a;rd=j}}
  let un=S*rn,ud=2*rd*t;for(let [a,b] of [[t+c,2],[q*(q+1),2]])if(a*ud<un*b){un=a;ud=b}
  let dn=BigInt((57-2*c)*ud-un),D=BigInt(ud),T=BigInt(t),W=3250n-T,E=57n*D-dn;
  let slope=(2n*dn+D)*W-2n*T*E;
  let gap=(dn*dn-E*D-(T-1n)*D*D)*W+T*E*E;
  if(dn<=0n||slope<0n||gap<=0n)failures.push([q,c,t]);
 }}
if(checks!==11377||failures.length)throw Error('certificate');console.log(checks)
```

Therefore a residual of rank q≥5 cannot have all its nonzero rows distinct. Peel repeated nonzero rows as before: rank a of their row block loses at least 2a residual rank and adds at most 2a charged center sites. The ledger is preserved, and the process eventually reaches q≤4. The combined cover has size at most c+2q+2q²≤16+q+2q²≤52, hence the established ≤56 small-cover theorem gives a permutation reproducing B. Its moved support is at most rank D by the previous outside-port rank proof. Rank D even follows from the equal-rank orthogonal projection identity on 1⊥. This proves the theorem.

## Next conditional frontier

Applying the same exact rational screen at rank budget18 yields only (q,c)=(16,2), t=485..488; (17,1), t=536..551; (18,0), t=589..621. The middle pair cannot be an actual residual: before peeling the rank is18, the first nonzero peel loses ≥2 rank; a rank-one repeated original row is balanced and charges exactly two centers. If the first rank loss is ≥4, or if any further peel occurs, the other triples are already excluded. Thus a hypothetical nonisomorphic rank18 pair has only the two windows q18,c0 or q16,c2, with the same original first-peel constraint. The rank18 question is not solved here.

This advances the restriction on differences of actual graphs. The unrestricted degree-57 Moore existence problem remains open.
