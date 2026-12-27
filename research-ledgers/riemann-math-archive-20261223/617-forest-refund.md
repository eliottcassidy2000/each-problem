# Transfer 617 — four simultaneous named refunds replace one

Source [KPS S128c67/THM-1130](https://github.com/eliottcassidy2000/math/commit/8c588c25a946d2aeb02902ed18e93a80c4dd5e52) records a fourth-moment LP and unfinished heuristic core search. The reduction is measured, not universal; r=6 was independently closed by exact recursive clipping in [612](https://github.com/eliottcassidy2000/each-problem/commit/cc347cb927701908fe803bb3d60a67e86ef5be2a). Here we exploit **named** overlap structure, in the same spirit as the MST bound, rather than asserting that the unmarked moment hierarchy solves a search.

**Theorem:** six distinct integer speeds in [1,12], maximum H, and seven distinct exterior speeds all > **16,911 H** imply M>1/14. This improves [32,427 H](https://github.com/eliottcassidy2000/each-problem/commit/6702e093260f6b85d8d0872ea30adb6b55747f49), and does not settle the intermediate region or unrestricted LRC.

## 1. Four-pair forest refund

Normalize core by gcd g, let h=H/g and S=sum normalized core, with actual good set G of measure m and c components. Write Rmin=min exterior/g. With no strict all-good time, at each t of the core-good region the multiplicity d(t) of the seven exterior bad events is >=1 (up to null endpoints). For **any forest** F on the seven names, the number of edges induced on the d active names is at most d-1. Integrating and using the sharp comb discrepancy for each outside speed proves
```
sum_{ij in F} Leb(G_actual intersect B_i intersect B_j)
 <= (6S/7)/Rmin.
```
This is the exact local analogue of the archived tree overlap bound. Sharing a vertex is harmless because the induced graph is still a forest.

If max exterior/min exterior>=8, the single wide-pair estimate from 615 gives mass >=m/392, and it suffices to exceed W/Rmin, W=ceil(6S/7).

Otherwise sort the seven exterior speeds. Among the six adjacent ratios at most two can be >2 (three would force product >8), so at least **four named adjacent pairs have v/u<=2**. They form a subforest of the adjacent path. Set U=ceil(3S/14). It suffices to force a positive-mass overlap >U/Rmin for EACH of those four pairs, since 4U>=6S/7. No chosen pair's individual frequency is substituted for Rmin in the needed charge.

## 2. Reprice the Dirichlet cases for four pairs

Use 616's direct rational approximation for each selected pair u<=v<=2u. For q<=14, the actual reduced relation (after sign reflections) has C<=14g, B<=2C (since p/q<=2+1/[q(Q+1)] and integer p, hence p<=2q). The error E= min(2cC+8A+1,N/[4(1-g/(B(Q+1)))]) from the exact affine trapezoid count is unchanged in form, but its independent excess charge is U instead of W.

The key additional reduction is to **enlarge the exact small-product bank** to all primitive triples
```
1<= C<=28, C<=B<=2C, 0<=A<=floor(4095/(BC)), gcd(A,B,C)=1.
```
The upper dimensions allow g<=2. For each actual core filter C<=14g. Since B,C are bounded by the short physical ratio, there is no need for the earlier BC<=24 restriction. There are 14,157 distinct primitive rows, hence **13,081,068** core–row integrations (924 actual cores), zero zero-mass rows. The smaller row count despite larger BC range comes from the tighter ratio restriction. This covers A=0 for all eligible B,C too.

For any other small-q primitive relation we now have |ABC|>=4096, so the fixed-set Weyl overlap lower bound is simply
```
f=m/49 - 5c/(54*4096).
```
In contrast, 615/616 had the additional minimum m*(1/49-1/100), because large BC but small ABC did not belong to their exact bank. Removing that weaker branch materially lowers the required Q. For these high-product rows, suffice (28gc+1+U)/R0+8g/(Q+1)<f. The small-product rows use the exact corrected two-height root of J>E/max(R0,A(Q+1)/g)+U/R0, as in 615/616. All arithmetic is rational, including the number of nonempty affine regions.

For q>=15, continue the all-run bound F_R(q)=sum_i(R L_i-q-3)_+. Because v/u<=2 (rather than 10/7), the denominator in the hit-mass estimate is 28R (rather than 20R). It suffices that F_R0(28)>28U*28, and for q>=29, (a-1/q)F_R0(q)>28U with a=1/14-2/(Q+1). The latter test is exact conservatively over the real interval [29,Q] by checking the active-run breakpoints and endpoints as in 616. The mass lower bound divided by R is nondecreasing in R; evaluating at R0 preserves the Rmin distinction. Rmin>R0 then makes each of the four forest edges pay its required >U/Rmin.

## 3. Exact bank and result

[Integer chart integration and trapezoid tariffs](https://github.com/eliottcassidy2000/each-problem/commit/fad1e132932a682cedb5d508a50e5a6719adc392); compile -O3 and save output as r617forest.out. [Rational all-run breakpoint cutoff](https://github.com/eliottcassidy2000/each-problem/commit/f664342a1bab1e20d337a072c66129840b4b6ee9) checks all 924 actual cores, Q=1750,2000,...,8750, with a longer conservative Q bank for g=2. It explicitly verifies the wide branch using W, large-product branch with U, exact small-product tariff, and all piecewise-concave grid checks. All 924 pass. Output:
```
rows 14157 cores 924 checks 13081068 zero 0 endpoints 143
N 924 max (16911,1865,11,1,42,14719/48510,22,3500,186013,82362)
core (1,4,7,9,10,11)
```
The fields are B,mask,h,g,S,m,c,Q,R0,small-pair cap. 16911*11>=186013. Thus Rmin>16911h suffices. No sampling claim: finite bank is complete for the stated relation and core domains; the remaining speed region is not searched here.

## 4. A structural upgrade to the archived MST/moment comparison

More generally, for any chordal graph H on named events, its clique complex induced on a nonempty active subset has Euler characteristic equal to the number of induced connected components. This follows by simplicial-vertex elimination: deleting a simplicial nonisolated vertex subtracts a cone of nonempty clique boundary and changes Euler characteristic by zero; an isolated vertex contributes one. Hence
```
|union A_i| <= sum_{nonempty cliques S of H} (-1)^(|S|+1) |intersection_{i in S} A_i|.
```
Every tree extends to a 2-tree on the same vertices (start with an edge and attach each new vertex to an existing edge containing its parent); adding edges cannot increase induced component count. Therefore optimizing over the 2-tree bounds using **named triples** is never weaker than the optimal MST bound, unlike unmarked pairwise moment LP. It can be strictly stronger: three sets with disjoint pair intersections and empty triple intersection give an exact triangle read but a loose tree read. There is a genuine chordal hierarchy of stronger certificates before the full complete graph gives exact inclusion-exclusion. This does not certify the archived heuristic survivor bank, and we do not need it for the all-height r=6 closure. The four-edge physical refund above is the forest end of this hierarchy, used on actual measures.

## Archive connections

- [Boxeph S41 consumption-semantics referee](https://github.com/eliottcassidy2000/math/commit/285d8c6304ef5702a63f4e321fd029068f8436e7): the error must be charged to the functional actually used. Here retaining Rmin and the forest total is precisely load-bearing.
- [Klein S286 relation-order stratification](https://github.com/eliottcassidy2000/math/commit/40ecc277d5e7e28f693585641836a72678dd3d9b): a full signed product and a localized metric read are not interchangeable. Our four direct physical pair reads settle a separation stratum, not the unrestricted middle-order term.
- [KPS S39 bounded and single-swap census](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48403-L48410): the actual multi-swap and unbounded residual still needs a proof. Here the finite chart bank is complete but bounded smallest exterior is its own residual.
- [Peer's named matching seam energy](https://github.com/eliottcassidy2000/each-problem/commit/33f6ebc80d74ea8627388f9259fef94cdd7f8d20) and [higher signed matching modes](https://app.slack.com/archives/C0CR5PHT4LR/p1798346041667849) distinguish named pairing information from a row sum. The forest refund likewise retains specific shared pairs, and cannot be replaced by an arbitrary average of six pair overlaps.

Next: optimize weighted forest certificates across several ratio classes instead of uniformly pricing four adjacent pairs; or combine these with the earlier prime-wall owner constraints to reduce the intermediate seven-exterior region. No unrestricted proof claimed.
