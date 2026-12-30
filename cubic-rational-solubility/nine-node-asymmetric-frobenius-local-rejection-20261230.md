# Nine-node auxiliary bank: the asymmetric Frobenius residue is a local rejection certificate

Input: [Astra v1.0.0, Appendix D](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex), [the incidence-norm quotient](https://github.com/eliottcassidy2000/each-problem/commit/7d9ec2271df1a13f498b1ef9aecb5424e939e67f), and the unramified margin classification: up to switching shores the only nonzero quotient of equal-total invariant margins by invariant integer slot margins and the diagonal occurs for (id,3-cycle). Its quotient is F₃. Here we show that its nonzero classes are automatically rejected by one local test. We neither construct a global rational witness nor use a local-to-global theorem for this rejection.

## 1. Actual support at the asymmetric prime

Let p be unramified, with three fixed factors on the row shore and a 3-cycle on the column shore. Neither ρ nor any of the six coefficients λ of the original hyperplane has nonzero valuation. Put F=Q_p and let E/F be the unramified cubic field. The grid slot coordinates then identify with (z₁,z₂,z₃)∈E³, one copy per row. The three row products are N_{E/F}(z_i), and the column product register is z₁z₂z₃∈E. For a representative s its auxiliary cubic has the form
`
∑_i u_i N_{E/F}(z_i) + Tr_{E/F}(v z₁z₂z₃) = 0,
`
where u_i∈F^× and v∈E^× (no unit condition on these new coefficients is needed).

Every projective F-point gives one with all three z_i nonzero. If two rows are zero, the single remaining norm term cannot vanish. If exactly one row is zero, differentiate in a nonzero row, holding the zero row fixed. The trace-product term stays zero and the derivative of the nonzero scalar times the norm is nonzero: dN_z(h)=N(z)Tr(h/z). Thus the implicit function theorem allows that one originally zero row to be perturbed to any sufficiently small nonzero vector, adjusting one scalar in a nonzero row. The two previously nonzero rows stay nonzero. A scalar direction with trace not zero suffices even at p=3. The affine vector stays nonzero throughout. This explicitly addresses the zero-coordinate points that Appendix D correctly allows for local tests.

## 2. Rejection by a residue of the representative itself

At a full-support point set b=sπ(z). This is a solution of the literal hyperplane equation with χ(b)=ρ. Its row valuations are a₁,a₂,a₃; all column valuations equal c. Hence a₁+a₂+a₃=3c. Subtract the common minimum from all six valuations. The normalized valuations remain equal-total and nonnegative. If c=0 they all vanish. If c>0, the minimum zero is on the row shore; it must occur at least twice, since all original λ are units and an isolated smallest-valuation term cannot cancel. The only possible nonzero row value is therefore 3c. In particular all a_i are equal modulo 3 even before subtracting the minimum.

At this Frobenius type, a row's slot orbit adds 3 to its row margin and 1 to each column margin. Therefore v_p(π(z)) has row residues all zero mod 3, and a diagonal rescaling changes all row residues alike. We conclude that the row valuations of s must all agree modulo 3. Conversely for the *margin quotient only*, if they agree, subtract their common residue as a diagonal and lift each remaining row value divided by 3 in its slot orbit. Thus a nonzero Frobenius margin obstruction guarantees Z_s(F)=∅. We do not claim that zero obstruction guarantees local solubility.

## 3. Stable everywhere-local classes under enlargement at good primes

Keep the initial S containing the ramification and coefficient supports and principalizing the factors of A off S. Enlarge at any finite set of good unramified primes. For any enlarged-S representative soluble at every local field, the invariant valuation at each added prime is in the incidence-margin lattice plus the diagonal: use the Frobenius classification at all other types and §2 at the exceptional type. Realize the signed slot valuations by principal fractional ideals off S, and the diagonal by rational prime powers. This replaces the representative by one in the original B_S^×, through the explicit global equivalence Z_{sπ(a)q}(z)=q Z_s(az). Thus the enlarged everywhere-locally soluble part has an old representative for every class, even at asymmetric primes. This does not assert that the entire enlarged quotient is unchanged or that the map on equivalence classes is injective.

## Archive parallels

* [Named skip reversal](https://github.com/eliottcassidy2000/math/blob/0cb57174a105d751f83c58ad83b4d3313c7aaa8b/01-canon/theorems/THM-284-linear-coefficient-formula.md): a local move has to preserve the physical path before the extra choices are counted, like the nonzero rows before perturbing the zero row.
* [Factored star seam](https://github.com/eliottcassidy2000/math/blob/2a22687890756aaf2e22f787c3ab66f2a405b029/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/STAR_SEAM_PRODUCT.md): the product expression is usable only with the literal contact pattern, here the three distinct norm terms and the one trace of the product.
* [Pair-aware residual closure](https://github.com/eliottcassidy2000/math/blob/f28f4e0ced576b5cda2915ae6b2205849b13c4ba/01-canon/theorems/THM-2881-rank-impossible-pair-residual-closure-of-thirty-eight-thm741-roots.md): a smallest-term obstruction needs the actual owners; the repeated column valuation carries no individual row owner until the norm equation and support are combined.
