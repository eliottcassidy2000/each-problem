# A bounded prime-to-three extension suffices for the final witness

This note redirects the norm-gate program towards the actual cubic witness target. It is a reduction, not an arithmetic bound proving the target.

In Astra §9.5 the degree-N correspondence on C^u×Y^circ evaluates into the original cubic surface X; 3∤N and 3∤[k:Q]. The source obtains degree-one divisors on both twists over k, but this is stronger than necessary for a rational point of X.

**Lemma.** Suppose each of the two twists has a supplied effective zero-cycle whose degree is nonzero modulo 3, with PR-bounded degree and coefficient height, and the second cycle avoids the excluded locus of the correspondence. Then a rational point of X is PR-computable by the supplied-cycle CSD descent.

Proof: exterior product has degree d_C d_Y. Pull back along the finite étale correspondence of degree N and push to X, then trace from k to Q. The degree is [k:Q] N d_C d_Y, prime to three. Every step is finite polynomial algebra, with PR bounds in the cycle presentations and graph equations. The final descent is the uniform supplied-cycle algorithm [0957c4d](https://github.com/eliottcassidy2000/proven-conjectures/commit/0957c4d6f3e884143cf1735a3c842f4a48b77ac6). If a bounded-degree point of the second curve lies in the excluded set, do not assume it can move within its given field. Instead its trace is a degree-d_Y divisor on the curve; Riemann–Roch moves a sufficiently large multiple of degree still prime to three to the open, with an explicit finite linear system. The divisor need not be geometrically irreducible.

A useful equivalent formulation is to find actual points of the two curves over possibly **different** bounded-degree extensions of k prime to three. Their fields can be combined if desired: for nonnormal extensions the degree of the compositum need not divide the product, and may acquire a factor of three, so do not rely on that step. Use the two trace cycles separately, whose product degree is automatically prime to three. This is why two independent seed fields need not cohabit a common 3-prime-to extension. This is a marked-product simplification, not a claim that either such point is easy to find.

The same degree logic allows work directly with a local/global index-three obstruction rather than obtaining all Picard degree-one data. Suppose for each curve a bounded finite morphism to a second curve with a known actual bounded coprime-degree zero-cycle is available and the morphism degree is prime to three. Pullback yields a seed cycle of the desired degree. Conversely degree-three branch points or degree-three generic fibres do not help: all their degree combinations vanish modulo three. This explains why the common Kummer field, or a lift of a branch over a degree divisible by three, does not replace the rank-two seed.

## Consequence for attempts at an effective proof

It is enough to find a PR-bounded effective-index-one certificate modulo three, without computing full Mordell–Weil generators or even the degree-one divisor itself. This weaker output may permit a different construction from the classical strong BSD regulator route. At the moment the supplied construction of such cycles still uses the finite Sha argument and the unbounded rational-point step. The abstract finite norm-gate subgroups do not supply either zero-cycle. The target here is intentionally narrower and geometrically literal.

Source: [Astra §9.5 and §11.4](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex). See the [current conditional witness architecture](https://github.com/eliottcassidy2000/each-problem/commit/bad47f5dbe053b55ffafe2b42592998d82f9dba4).
