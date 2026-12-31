# Transfer 608 — S37: exact suffix-budget region instead of saturation boxes

Source: [THM-607 and its executable source](https://github.com/eliottcassidy2000/math/commit/9824672df93b913436a1dc05bc86ccaaa69c728f); [THM-606](https://github.com/eliottcassidy2000/math/commit/89c439390753e2f8010222ae8a70342ff21a6e66). The fixed schedule product is correct with strict lower endpoints. Part C's advertised sharpness is false: saturating every drift allowance can waste room at an earlier stage.

## Theorem (fixed phases and full-period waits)
Let length D>0, positive speeds V_1,...,V_d, nonnegative intrinsic slacks m_l, and m_l>0 for l<d. The source protocol requires δ_0=D, δ_d=0, δ_{l-1}-δ_l>1/V_l and V_l δ_l≤m_l. Put S_l=Σ_{j>l}1/V_j. There exists such a schedule iff

    S_0 < D and V_l S_l < m_l for 1≤l<d.

The final slack m_d only needs to be nonnegative. Necessity follows by summing the strict inequalities backwards. For sufficiency choose rational ε>0 less than every positive slack ratio D/S_0−1, m_l/(V_l S_l)−1, and put δ_l=(1+ε)S_l for l≥1; use δ_0=D. This meets all strict inequalities. With closed ruler waits ≥ in place of >, use δ_l=S_l and weak inequalities; a closed interval of one period contains a ruler point. This is exact for this protocol, not all possible witnesses.

Equivalently, in reciprocal coordinates x_l=1/V_l the complete region is the intersection of the linear halfspaces Σx_l<D and Σ_{j>l}x_j<m_l x_l. No mesh or existential schedule is needed: O(d) exact rational operations construct a rational schedule. At fixed V range the old box machinery is optional. For a common ratio R>1, the exact uniform sufficient and necessary slack threshold across all V_{j+1}≥R V_j is Σ_{k=1}^{d-l}R^{-k}<m_l, plus Σ_{k=0}^{d-1}R^{-k}/V_1<D. Equality can be allowed in the closed version. Both worst cases are attained by a literal geometric sequence; for integer speeds this is the real relaxation. In particular the depth-two final comparison only requires V_d/V_{d-1}>1/m_{d-1}, NOT (1+m_d)/m_{d-1}. For arbitrary depth the suffix, not just the next ratio, is the binding constraint.

## Exact counterexample to the old sharp per-tuple claim
Source D=1/40, h=1/14, offsets (0,1,2), (0,1,3), (0,1,2,4,7), phases 399/4000,221/1000,143/2000, slacks 793/28000,43/1750,1/14000. V=(41,2000,90000) is outside source C because V1≤28793/700, yet the new strict suffix inequalities hold. Set ε=1/1000; choose the first ruler at or after the left endpoint at each level. Final tick 66350143/180000000. The exact minimum over all thirteen physical speeds is 143/2000>1/14.

Exact replay: 521,752 triples a=38..65, b=1000..3000 step13, c=40000..160000 step997. New region admits 128,656; the displayed archived region admits 119,735; 8,921 new, zero lost. Cross-multiplication:

```js
let N=0,yes=0,old=0,miss=0,bad=0;
for(let a=38;a<=65;a++)for(let b=1000;b<=3000;b+=13)for(let c=40000;c<=160000;c+=997){
 const A=BigInt(a),B=BigInt(b),C=BigInt(c);
 const ok=40n*(B*C+A*C+A*B)<A*B*C &&
 28000n*A*(B+C)<793n*B*C && 1750n*B<43n*C;
 const arch=700n*A>28793n && 793n*B>28688n*A && 344n*C>14001n*B;
 N++; yes+=+ok; old+=+arch; miss+=+(ok&&!arch); bad+=+(!ok&&arch);
}
if(N!==521752||yes!==128656||old!==119735||miss!==8921||bad!==0)throw Error("count");
const D=180000000n,t=66350143n;
for(const v of [1,2,41,40,39,2000,1999,1997,90000,89999,89998,89996,89993]){
 let r=BigInt(v)*t%D; if(14n*r<D||14n*(D-r)<D)throw Error("witness");
}
```

Scope: mathematical source correction and exact arithmetic replay, not a Lean rebuild or general LRC. The preceding [phase-erosion ladder](https://github.com/eliottcassidy2000/each-problem/commit/7c948d29025163070c343ad9bb62619c93564381) removes the one-target full-period wait assumption; this transfer instead eliminates the scheduling variables completely even under the older restriction.

Fresh archive links: [figurate reciprocal telescoping](https://github.com/eliottcassidy2000/math/commit/03002749c556a00063137c8e81439723694b96f6), [optimal signed nested intervals](https://github.com/eliottcassidy2000/math/commit/8302aacfb20cedb0f01ef9eb0f494da8261e3801), [geometric mesh versus exact rank](https://github.com/eliottcassidy2000/math/commit/c781f36a7a4105d423d08b8654f8b0e34091f489). The reciprocal coordinates retain the full suffix budget; the source mesh is a certificate representation rather than a geometric necessity. Compare [KPS two-band contact law](https://github.com/eliottcassidy2000/each-problem/commit/2733a7f64d8ab4c047d3b09184cf33ed669fee11): both eliminate a search by retaining the exact binding contacts.
