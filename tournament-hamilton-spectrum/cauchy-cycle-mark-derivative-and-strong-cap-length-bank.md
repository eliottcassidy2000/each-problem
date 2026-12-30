# A cycle-deletion derivative and the exact strong-cap response of the two-read collision

Extends [the physical order-nine two-read collision](https://github.com/eliottcassidy2000/each-problem/commit/205c3397fa70fe14a4308cd612a470faef25688f) and [ordered SCC insertion](https://github.com/eliottcassidy2000/each-problem/commit/19cfdbb257ff04527b7550e28aff17448ec20de8). The full odd-cycle formula is the only Hamilton identity assumed.

## A marked read that detects every cubic residual

Let I_A(z) count collections of pairwise vertex-disjoint odd directed cycles, and let H=I_A(2). Marking one cycle gives
```
I'_A(z)=Σ_(directed odd cycles C) I_(A−V(C))(z).
```
Indeed remove the marked cycle from its collection; each size-k collection has exactly k markings. At z=2 this is a direct cycle-deleted Hamilton sum, not a third arbitrary scalar evaluation.

For degree ≤3 put D=I'_A(2). Then
```
a3 = (4 I(3)−3 I(2)−1−6D)/12,
a2 = (2I(3)−3I(2)+1)/6−5a3,
a1 = (I(2)−1−4a2−8a3)/2.
```
Consequently the two reads plus D recover all coefficients through n=11. For a primitive difference z(z−2)(z−3), its derivative at 2 is −2 and at 3 is +3. On the actual founders, D=2021 and 2023 respectively; it detects the primitive gap. D is a sum over **named cycles**, not a sum over distinct cycle supports, which would lose multiplicity.

## Retain both count and total occupied length

Write J_A(z,u)=Σ_pack z^k u^L, where L is the number of occupied vertices. For the two supplied boards T,U we get the exact difference
```
J_T−J_U = 3zu^5 + 2zu^7 + zu^9 − 2z²u^6 − 3z²u^8 + z³u^9.
```
The named subset cycle-pack DP is straightforward: count directed odd cycles on each support by least-label DFS, and let P(S,k) sum C(B)P(S−B,k−1) over submasks B of S containing its least vertex; P(empty,0)=1. This counts each exact support once and yields the displayed bivariate bank. In particular summing all vertex-deletion polynomials gives ∂ with respect to an unused-vertex marker, i.e. multiply each term by n−L. The difference is 16z−9z², hence the sum of Hamilton counts after single deletions differs by −4, despite the two original read values coinciding. This is a specific additional witness, unlike the derivative theorem which detects every cubic discrepancy.

## Strong cap operator, not merely ordinal padding

Given a nonempty tournament A, adjoin one singleton x and a transitive r-block B (r≥1), with A→x→B→A. The enlarged board is strongly connected, whether A was strong or not. Every odd cycle outside A uses x exactly once, then a nonempty increasing path in B and a directed path on a nonempty subset S of A; it cannot reenter B without revisiting x. Its parity requires |S| and the number of chosen B sites to have the same parity. Thus all such cycles have a common site x and at most one can occur in a pack. The exact operator is
```
I_cap(z)=I_A(z)+z Σ_(nonempty S⊆A) H(A[S]) I(A−S,z)
                        · [2^(r−1)−1[|S| even]].
```
Define F_A(z,t)=Σ_(S⊆A) t^|S| H(A[S]) I_(A−S)(z), with H(empty)=1. Apply full OCF to each H(A[S]); a total disjoint cycle pack then uniquely distributes each cycle to one shore, and unused vertices choose their shore independently. This proves
```
F_A(z,t)=Σ_(packs C) (1+t)^(n−L)
                           ∏_(cycle c∈C)(z+2t^|c|).
```
Therefore F_A(z,1)=Σ_{k,L} J_A[k,L]·2^(n−L)(z+2)^k and F_A(z,−1)=Σ_k J_A[k,n](z−2)^k. The full cap is
```
I_cap = I_A + z[(2^(r−1)−1/2)F_A(z,1)
                −F_A(z,−1)/2 −(2^(r−1)−1)I_A].
```
This takes the two marked length folds, including the fully occupied part, and needs no assumption of independent arcs or modules. It reduces an all-subsets Hamilton/packing sum to a literal two-fold evaluation of the same named bank.

For the two order-nine founders, the differences are
```
ΔF(z,1)=(z+2)(z−1)(z−17),
ΔF(z,−1)=(z−2)+(z−2)^3.
```
Consequently the strong cap splits both formerly equal reads at every r≥1:
```
ΔH_cap=−60(2^r−1),
ΔI_cap(3)=207−210·2^r.
```
The ordinary H difference was independently checked by a direct subset Hamilton DP for r=1,2,3: −60,−180,−420. Thus this natural strong padding *cannot* extend their two-read collision unchanged; the bivariate occupied-length bank exposes what the old univariate polynomial forgets. It is also an exact cap-specific insertion distribution conditional on the old marked path bank, not a general random insertion kernel.

## Three independent archive lenses

- [Seven-wall positive safe-set star](https://github.com/eliottcassidy2000/math/commit/32f01b2914c58367fdd86a41d7ebf1d780c5da70): local intersections have a fixed marked center; the cap's new cycles share exactly one x and therefore contribute linearly.
- [Perpendicular source/sink fiber decomposition](https://github.com/eliottcassidy2000/math/commit/4a2f81d60a79bbd234e85e848f2dfb07f0dacf80): keeping outer wiring separate from inner Hamilton height gives this literal operator rather than assuming source/sink padding is neutral.
- [Orbit rigidity taxonomy](https://github.com/eliottcassidy2000/math/commit/0cf968fde462587c9a3a218a035e51ebc53a3380): a static observable can stay fixed while propagation changes; the strong cap is a concrete such test for the exact two-read alias.
- [Rooted-size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) and the peer insertion kernel: the named local cycles must survive as physical marks throughout the change of size.

The next open question is whether another explicit strong expansion preserves the two-read collision, or whether enough matched length-bank coefficients can enforce it.
