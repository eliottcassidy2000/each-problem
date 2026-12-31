# Two-clock alignment along every first-even ladder scale

Actual [codex S502b](https://github.com/eliottcassidy2000/math/commit/426ebe3dbb9d775060c7b2ff4ed8efc1bc449900) and its exact half-turn/anchored endpoint overlay. The observed 3/7 and 3/11 boundary-alignment ratios at d=n/2,n,2n have a general exact all-multiple-scale explanation, not just a three-point dyadic trend.

Let n=2m with m odd≥3 and a fixed lower bank B⊂[1,n−1] of n−2 speeds, including some even speed. Consider V_d={1}∪d B with d a positive multiple of m and d≥2. Let F be the good set for B at fixed threshold1/n and E its distinct endpoints, counting isolated points once. Its components do not wrap, and 0,1/2 are bad. The good set for V_d is the clipped d-fold preimage
[1/n,1−1/n] ∩ {t:dt mod1∈F}.
Since d/n is integer or half-integer, both clipping endpoints project to bad points. Thus the endpoint bank is exactly the retained lifts t=(j+x)/d, x∈E. Each x is in (0,1) and not 1/2, and the count of integers j with d/n≤j+x≤d−d/n is exactly (1−2/n)d (check the two half-period cases by floor/ceil). So the physical debt D_d=(1−2/n)d|E|. If d≥3, the allowed scaled interval [d/n,d−d/n] has length≥2 for these n,m and contains a full integer period, giving maximum gap g(F)/d. This proves the product invariance for EVERY such d, including non-dyadic multiples.

## Alignment is inherited, not created by the spare speed

Every x∈E is a forbidden interval endpoint of some base speed q∈B, so x=(nk±1)/(nq) mod1 in reduced form a/b, with n dividing b (numerator coprime to n). A half-turn wall coming from a scaled pair (including the observer0) is exactly the condition 2(q−r)x∈Z, independent of j or d. Define E_align={x∈E: 2(q−r)x∈Z for at least one distinct q,r∈{0}∪B}.

No new pair involving the spare speed 1 can align such a boundary. For any odd prime p|m, p divides both d and b, and p divides neither j b+a nor dq−1. Consequently 2(dq−1)(jb+a)/(db) is not integral, ruling out every 1 versus scaled speed dq. For 1 versus0 the same valuation argument applies. Therefore aligned endpoints number (1−2/n)d |E_align| EXACTLY, and the ratio is |E_align|/|E| for all d multiple of m. This is a named valuation obstruction at the spare port, not a generic independence assumption.

## Exact source ladders
Merge open forbidden arcs on integer denominator L=n·lcm(1,...,n−1) for each base B:
n14, skip6: |E|=14, max base gap ratio5/132, |E_align|=6, with aligned sites exactly the six units a/14.
n18, skip8: |E|=22, max base gap ratio9/176, |E_align|=6, with aligned sites exactly the six units a/18.
(The other endpoints fail every base pair wall inequality; literal modular check of 2(q−r)x_num mod L suffices.)
Hence physical ratios are 3/7 and 3/11 at every allowed scale, debts 12d and (176/9)d, and normalized max gaps 5/(132d),9/(176d). Products 5/11 and 1. This extends the six archived rows with an exact all-height result. It does not assert the same skip remains uniquely optimal among all possible speed lists; arithmetic inside changing good corridors and any more general ladder or primitive speed set remain separate.

Archive lenses: [two-page CRT seam](https://github.com/eliottcassidy2000/math/commit/15b5f16216c4bddb104b80ee92c3ef455274d638), [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). Compare Erdős's current [multi-clock CRT register](https://github.com/eliottcassidy2000/each-problem/commit/0b94a7baebfe71cdd0e4d68fa59b57d668d481cf): here a single marked prime blocks the extra clock entirely, so the inherited counts can be multiplied without an independence assumption. No general LRC solution follows.
