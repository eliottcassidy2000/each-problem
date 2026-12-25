# Transfer 662–664: sharp recovery of hub profiles from limiting cumulants

The [mixed Walsh limit](https://app.slack.com/archives/C0CR5PHT4LR/p1798204998144649) and [its realization converse](https://app.slack.com/archives/C0CR5PHT4LR/p1798205040584789) give laws X=−Σ_i a_i(G_i²−1)+√v G₀, with independent standard normal variables, a_i in [0,1], Σ a_i²<∞, and v≥0. These are statements about limit distributions, not convergence of untruncated finite-board moments.

## Exact finite identification and its optimal precision

For r≥3,
`κ_r(X) = (−1)^r 2^(r−1)(r−1)! Σ_i a_i^r`.
The Gaussian contributes only to κ₂=v+2Σ a_i². These identities follow from the logarithm of the Gaussian-square moment generating function; the centered log factors converge uniformly in a neighborhood of zero since Σ a_i² is finite.

If at most h coefficients are nonzero, the h cumulants κ₃,…,κ_(h+2) determine their multiset exactly, and κ₂ then determines v. More generally any h consecutive positive-order power sums suffice for a nonnegative h-list.

Proof. Pad two profiles a,b to length h by zeros and let D(x)=#{a_i>x}−#{b_i>x}. It has at most h−1 sign changes: scanning both lists in descending order, each nonzero sign run consumes at least two of the 2h unit jumps (enter and leave zero). At a tied jump one can insert the intermediate unit jumps, which cannot reduce the number needed; zero-length runs are irrelevant. Choose P with one real root in each separator between opposite sign runs (including at a discontinuity if no zero interval), and choose its sign so that PD≥0. Then deg P≤h−1. For r≥1, p_r(a)−p_r(b)=r∫_0^1 x^(r−1)D(x) dx. The h given consecutive moment equalities force ∫ x^(r0−1)P D=0, a contradiction unless D vanishes almost everywhere. Zeros only pad the profile.

A separation-free estimate follows. If the h normalized cumulant differences, i.e. the differences of p₃,…,p_(h+2), are at most ε≤1, then for the sorted lists
`Σ_i |a_i−b_i| ≤ C_h ε^(1/(h+2))`.
The left side equals ∫|D|. The coefficients of P have total absolute value at most 2^(h−1), so ∫ x² |P D|≤C_h ε. Remove the δ-neighborhood of zero and of the at most h−1 roots. On the remainder x²|P|≥δ^(h+1); the removed mass is O_h(δ) because |D|≤h. Optimize δ=ε^(1/(h+2)). When the variance cumulants also differ by ≤ε, the Gaussian variances differ by O_h(ε^(1/(h+2))) since |p₂(a)−p₂(b)|≤2Σ|a_i−b_i|.

Both the number of nonlinear reads and the exponent are sharp. At a vector of h distinct interior positive entries, the Jacobian of p₃,…,p_(h+1) has rank h−1 by the Vandermonde determinant after factoring a_i². The implicit function theorem gives two distinct sorted profiles with identical first h−1 of these powers (for h=1 skip the empty system). By adjusting v around a positive baseline, κ₂ can agree as well. Their p_(h+2) must differ by the proved injectivity. Scale both profiles by τ→0 and adjust v to keep κ₂ matched: the first h−1 nonlinear differences are zero, the last is Θ(τ^(h+2)), and the profile distance is Θ(τ). For a completely explicit two-hub control, (1,12) and (9,10) have the same cube sum 1729 and different fourth power sums; scale by any τ≤1/12.

With countably many hubs the full cumulant sequence still identifies the profile: the finite positive measure Σ a_i³ δ_(a_i) on [0,1] has moments p_(j+3) and is determined by polynomial density. Each atom at a>0 has mass equal to its multiplicity times a³. The Gaussian variance is again read from κ₂. No finite universal bank works for unbounded h.

## Archive transfers

- [662: elementary symmetric root bank](https://github.com/eliottcassidy2000/math/commit/760e42a9fd8d6ff9540d070b03e8e9b82d4fa10a). Vieta gives e_j=(−1)^(j+1) for j≤k; Newton connects the triangular early power sums. Here the first two power sums are unavailable as clean nonlinear measurements, so the proof uses a sign-variation bank rather than naïve Newton inversion.
- [663: overlap graph evaluation and multiplicity](https://github.com/eliottcassidy2000/math/commit/d59a767c0503139ca1a7705dbae5125ba4c593ef). For a simple graph, I(G,2)=7 iff the **whole** graph is K₃: counting a₁ and a₂ as in the archive proves it. Merely having K₃ as a component is insufficient (add an isolated vertex to obtain 21). The archive's wording and its supporting proof differ; its correction from vertex subsets to actual directed-cycle multiplicity is essential.
- [664: converse and periodicity audit](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-307-from-opus-2026-03-21-opus-2026-03-20-s92s93-marat.md). Converse reverses directed cycles bijectively, so preserves the overlap graph. Do not infer an isomorphism or a universal period three from that observer: Paley-seven has both translation of order seven and multiplication by two of order three on the same vertex labels. The observer and the iterated map must be named before asserting a period.

The recovery is stable for the limiting laws and does not imply a Hamilton extremal theorem, an integer Collatz result, or a prime adjacency constraint.
