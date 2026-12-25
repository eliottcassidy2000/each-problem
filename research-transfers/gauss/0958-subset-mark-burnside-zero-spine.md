# Transfer 958 — subset-marked tournament Burnside polynomial has an exact zero spine
Source: https://github.com/eliottcassidy2000/math/commit/ae6e292a77c3c2d8e3b1d971f4797f1562926888 (S6 layered decomposition).
This extends the perspective generating series to *unordered* marks, in contrast to the ordered mark tariff of 957. Write U_n(z)=Σ_{t=0}^n u_{n,t} z^t, where u_{n,t} counts isomorphism classes of (T,A) with A an unlabelled subset of t sites. Burnside gives
U_n(z)=Σ_{λ odd⊢n} 2^{d(λ)}/z_λ ∏_{l∈λ}(1+z^l),
because a fixed subset is precisely a union of the actual permutation cycles. Complementing the mark gives u_{n,t}=u_{n,n−t}. Repeated cycle lengths contribute independent named choices, not just one factor per distinct length.

## Theorem
For n odd, U_n has a simple zero at z=−1 with derivative 2^((n−1)/2). For positive even n, it has a double zero, with coefficient of (z+1)^2 exactly
(1/2) Σ_{a odd,1≤a<n} 2^((n−2)/2+gcd(a,n)).
Equivalently this is 2^(n/2−2)Σ_{d|oddpart(n)} φ(n/d)2^d. More generally (-1)^n U_n(−1−w) has all nonnegative coefficients and strictly positive coefficients at every exponent from the corresponding minimum (1 or2) through n.

Proof: each odd l gives 1+(−1+w)^l=l w−C(l,2)w²+...; thus its zero is simple. Every odd partition has #cycles≡n mod2. The minimum cycle count is 1 for odd n and 2 for even n. The sign of each coefficient of degree j is (−1)^(j−#cycles)=(−1)^(j−n), so no cancellation across partitions occurs. For a single n-cycle, d=(n−1)/2, z_λ=n and derivative factor n. For even n the leading types are exactly two odd cycles a,b=n−a; d=(n−2)/2+gcd(a,b), z_λ=ab when unequal, 2a² when equal; multiply by ab and sum unordered types, equivalently half the ordered sum. Group odd a by gcd(a,n)=d and observe all reduced residues mod n/d are odd, count φ(n/d). This gives the stated formula. Every minimum-cycle partition has strictly positive absolute shifted coefficients throughout its degree range, proving positivity. At n=2 it gives U_2=(1+z)^2. At n=3 the first derivative is 2. 

This zero order is an exact parity signal from odd permutation cycles, not a zero of the full odd-cycle packing polynomial of a single tournament. It connects Littlewood's multiplicity versus distinct-support gas: changing the subset mark to choose at most one cycle of each length would replace the repeated factors and destroy literal fixed-subset enumeration. In this ensemble cycle length multiplicity has an exact, finite physical meaning.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f44ff2822e018727179ccc1b0f6d8a5da6a94bac — kps-2026-06-27-S31ag: CLOSE -- paper bridge (HYP-3087), THM-574/576 (cap side SOLVED=pairwise C(14-j,2)/C(14,2)), HYP-3089/3090/3093, crux=coverage extremality (order-3, reflection-Perron, apex-7 universal); SESSION-LOG + comprehensive state doc
- https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3 — kind-pasteur-2026-03-20-S5: P(n) sequence computed through n=8 via Burnside
- https://github.com/eliottcassidy2000/math/commit/7a698078916df0ed87ecdac6398985989e3ae00f — oracle-2026-06-01-S529b: outside/inside synthesis — triangle has no diagonals => LRC n=3 closes, n>=4 opens
