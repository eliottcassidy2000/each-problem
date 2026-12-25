# Ordered visits of a tournament module: fixed divisor and Paley obstructions

The [exact five-orbit threshold](https://github.com/eliottcassidy2000/each-problem/commit/dd14e2500d55bd1b8a1055b740c18e0c5a62af82) suggests comparing the ordered-visit gcd of both 7 and all four 11 cyclic blocks.

For a module B of n sites define F_k as the number of ordered collections of k nonempty directed paths partitioning B (every path internally ordered). Partition each Hamilton path of the larger tournament into its k successive nonempty runs visiting B, separated by outside sites. The inter-run entry and exit arcs depend only on the module, not on the specific site within B. For every fixed outside order and fixed marked pattern of k runs, there are exactly F_k fillings. Thus H(T)=Σ_k c_k F_k with nonnegative integer coefficients, and gcd(F_1,...,F_n) divides H(T) in **any** tournament containing B as a module, independent of the quotient.

Let Q_B(j)=Σ_{S_1⊔...⊔S_j=B} ∏ H(B[S_i]), allowing empty labeled blocks. Then Q_B(j)=Σ_k binom(j,k)F_k and F_k=Δ^k Q_B(0), by binomial inversion. It follows that the module gcd is exactly the integer fixed divisor gcd_{j≥0} Q_B(j), and finitely many j=0,...,n suffice. Independently the odd-cycle expansion gives Q_B(j)=Σ_P 2^{#cycles(P)} j^{n−defect(P)}, since each named cycle or uncovered vertex chooses one block. This is a precise link between the scalar module divisor and the full packing polynomial; no hypothesis of real-rootedness is needed.

## Exact cyclic-block bank

Use subset DP H(S), then F_k(S)=Σ_{∅≠U⊆S} H(U)F_(k−1)(S\U), F_0(∅)=1. The exact whole vectors and gcds are:

|block|ordered visits F_1 through F_n|gcd|
|---|---|---:|
|cyclic 5|15,90,210,240,120|15|
|interval 7|175,1638,6678,15120,20160,15120,5040|7|
|Paley 7|189,1638,6678,15120,20160,15120,5040|63|
|11 steps 6,7,8,9,10|93027,1574958,12208878,57026640,177785520,386694000,594594000,638668800,459043200,199584000,39916800|33|
|11 steps 1,6,7,8,9|92411,1571526,12200166,57016080,177780240,386694000,594594000,638668800,459043200,199584000,39916800|11|
|11 steps 2,6,7,8,10 (Paley multiplier orbit)|95095,1586310,12238710,57063600,177804000,386694000,594594000,638668800,459043200,199584000,39916800|55|
|11 steps 3,6,7,9,10|93467,1577598,12214158,57031920,177788160,386694000,594594000,638668800,459043200,199584000,39916800|11|

Thus **Paley7 can never be the seven-orbit module of a 7p prime-count tournament**, at any host order, because 63∤7p for prime p. The cyclic interval 7 is the only viable single-module type. Similarly the two cyclic 11 types with gcd 33 or 55 cannot be modules of an 11p target except formally the small p=3 or5, whose H values are far below the block counts. The viable eleven-block types are precisely the two gcd-11 types as far as this necessary fixed-divisor test goes. This independently explains why the [sharp 11p threshold](https://github.com/eliottcassidy2000/each-problem/commit/2342e382a3f81bc004533e3c487d974af14e605f) uses steps {1,6,7,8,9}. It does not exclude nonmodule multi-orbit configurations, nor establish prime coverage.

Reproducibility: all vectors were calculated by the recurrence above using integer-valued Float64 entries (including H and F values <2^53); gcd checked by Euclidean division. Archive lenses: [walk generating function](https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3), [paired slots](https://github.com/eliottcassidy2000/math/commit/10f8bd797e6d0563567f4b952144a842c557c861), [strong condensation](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d).
