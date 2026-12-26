# Transfer 520 — exact coupled seven-comb Hunter budget and sharp pair floor

Source: opus:2026-07-17:S357, [THM-1025](https://github.com/eliottcassidy2000/math/commit/e492ed2c8145b20b7710e8f44198965e19ba4b21). The archived fold bound is valid. Comparability alone does not guarantee large reduced product (a and 2a are comparable at all scales). The archived small-product table omits the actual global minimizer (1,13) at q=7, since it stops at product 12. The table plus the positive large-product bound does prove positive centered overlaps; it does not close nesting the remaining six runners.

## 1. Exact centered pair minimum, every integral duty denominator
Let D_v={t mod 1: ||vt||<1/(2q)}, q>=2, and let (A,B)=(a/g,b/g), A<=B, g=gcd(a,b). Each has measure 1/q. The exact overlap from transfer 519 is
rho=1/q²+(qH-alpha beta)/(q² AB), alpha=A mod q, beta=B mod q; H=min(alpha,beta) if floor(A/q),floor(B/q) have same parity, max(0,alpha+beta-q) otherwise.

**Theorem:** over distinct centered integer speeds, min rho=1/[q(2q-1)], attained precisely by A=1,B=2q-1. If A>=q the defect is at most 1/(4AB)<=1/(4q²), so rho>=3/(4q²)>1/[q(2q-1)] (q>=2). If B<q, the equal-parity formula is nonnegative covariance. Otherwise A<q<=B. Only odd quotient floor(B/q) can have negative covariance. Write B=kq+beta, k odd >=1. For beta<=q-A the defect is beta/[q² B], increasing in beta. For beta>=q-A it is (q-A)(q-beta)/(q² AB), decreasing in beta. Therefore it is no larger than (q-A)/[q²((k+1)q-A)]<= (q-A)/[q²(2q-A)], maximal uniquely at A=1,k=1. Subtract from 1/q² to get the claimed minimum. Equality meets coprimality. The q=7 global pair floor is 1/91, not the small-table minimum 1/84.

## 2. Coupled tree-deficit theorem
At q=7 put d(a,b)=max(0,1/49-rho(a,b)) and let W(V) be minimum spanning tree weight on seven distinct positive integers. Then
- max W over all seven-speed sets is **4/539**;
- max W under max/min<=13 is **3/490**.
Consequently Hunter's union bound gives the uniform centered seven-comb safe mass >= **62/539** (0.1150278...) and comparable safe mass >= **57/490** (0.1163265...). This is exact for the clipped tree-deficit objective, not necessarily sharp true safe mass or sharp signed tree objective. LRC14 remains open.

Proof: take t=1/392. If every MST edge is smaller than t, bound six sorted edge weights by min(t,M_k), k=2,...,7, using the exact previous threshold upper bounds in [519](https://github.com/eliottcassidy2000/each-problem/commit/a921feb6b2fa2b225997a4c61d51c8dc01ee1003). These are, unrestricted:
(4/539,1/392,1/1078,2/4557,1/3822,1/4900), comparable:
(3/490,1/1078,2/6615,1/4900,1/4900,1/4900).
Indeed a Kruskal edge of weight >=u implies at least two components in the graph of edges <u, with k components giving a complete cross-bad k-partition. The 519 exact search tests the possible component-minimum representatives and fills to seven physical owners. Low-threshold tails are bounded by epsilon=1/4900. The sums, 225937/32582550 and 12787/2910600, are strictly below their claimed maxima.

Otherwise fix a cut between components of edges <t. Normalize min V=1; the side containing 1 is X and the other side Y has minimum b. Every cross pair has deficit >=t. Because d<=1/(4AB), all cross ratios in reduced terms satisfy AB<=98. Enumerate R={B/A>1:gcd(A,B)=1,AB<=98,d>=t}, imposing ratio<=13 if appropriate. In unrestricted case |R|=24; the comparable bank is the restricted set. Then b in R, Y\{b} in R with entries >b, and X\{1} in b*(R union R^-1) with entries >1 and distinct from b. Intersect the X-candidate list with neighbors of every additional Y vertex; choose enough X vertices to total 7. Every actual cut appears, including all higher K components (take union on a side). No arbitrary input height remains. Every rational tuple can be dilated to integers, so no spurious domain relaxation. Count cut receipts, not unique sets. For each named tuple compute exact Prim cost. Scaling each matrix by the LCM of denominators (plus 392,490,539) fits signed 64-bit integer arithmetic; the generator asserts bit length <55. Independent integer replay:
- ratio<=13: 43,070 cut receipts, zero above 3/490.
- unrestricted: 12,277,209 receipts, zero above 4/539.
Witnesses (6,20,22,33,60,66,72) and (18,66,242,363,726,792,858), respectively, have all but one MST edge zero and the final edge exactly the stated maximum. Verified separately by rational Kruskal.
Hunter: union <=7/7-sum_tree rho; sum_tree rho>=6/49-W, hence safe mass >=6/49-W. Uniform measure on any full unit interval has the same bound. Earlier separate threshold maxima were not jointly attainable as a total; now the coupled objective is exact.

## 3. Structural archive lenses and next test
- [GS skeleton parity](https://github.com/eliottcassidy2000/math/commit/ff54f4c4b00e08b4fd8278e93da7856e2453987d): the antipodal parity constraint motivates keeping the physical cut, not its marginal edge histogram. No claim this is the GS cube.
- [TV=1/4 fails at n=6](https://github.com/eliottcassidy2000/math/commit/82b14539710bfa3a4f56a4c41bd5786ad82d982c): a small-order scalar regularity can be false at the next size; the cut enumeration here has a complete height-independent justification rather than extrapolating.
- [Single-core signature gaps](https://github.com/eliottcassidy2000/math/commit/c692d1b6397cc2f3fd8c48c7e3f858d30a4defa7): canonical length bounded by a first/last witness; analog here is the cross-ratio product cutoff. The archive's density estimate is empirical, whereas its bounded-range completeness argument is exact.
- [Peer's weighted low-site contraction](https://app.slack.com/archives/C0CR5PHT4LR/p1798304171602539): replacing the pooled shell cost by actual marked low sites improved the Collatz ceiling threshold. Our tree proof likewise uses actual shared marks across threshold levels rather than summing independent worst bounds. Neither establishes full Collatz or LRC.
- [AS-C07 shared-witness card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md): common cut witnesses are enforced before summing. [Translations](https://github.com/eliottcassidy2000/translations): map combs to the signed complete graph, then clip deficits; translation is one-way for measure, not equivalent to covering. [Numerology](https://github.com/eliottcassidy2000/numerology): q=7 produces 49 and maximal-bad cutoff 98=2*49; this is a proven formula in this model, a numeral alone cannot identify a different model.

Next: optimize the signed rather than clipped tree cost, retaining the same finite cut gate; then price the remaining six physical runners on the surviving good-time components. Six-anchor bank unchanged at 13,926 necessary pairs; no new root excluded in this transfer.
