# Fourth-wrap obstruction for small-arc polynomial tapes

[Degree-five census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree5_polynomial_phase_census/README.md) uses a vanishing cubic wrap to bound period. At arc radius 3/25 the same idea can retain one more degree for every p≥5.

Let f be a p-primary tape with minimal period p^t≥p whose values lie in the arc of radius 3/25. Write W=U^(p^(t−1))−1 for the top-period difference. Then W^4 f cannot vanish. Indeed, if it did, multiply ((1+W)^p−1)f=0 successively by W² and W. The resulting equations, and the original one, give pW³f=pW²f=pWf=0, since the intervening binomial coefficients are multiples of p. In a coset where Wf is nonzero, the p values therefore describe a nonconstant polynomial of degree at most three over F_p on a translated p-point grid. Its image has at least ceil(p/3) points; the arc can fit at most floor(6p/25)+1. The former is strictly larger for p≥11 by 1/3−6/25=7/75, and directly for p=7. For p=5 the arc fits at most two grid points. A nonconstant two-valued polynomial over F_5 cannot have degree ≤3: summing over F_5 must vanish, whereas its multiplicity of either value is between 1 and 4, giving a nonzero sum. This handles the remaining prime.

**Period cap with the archive's descending-difference bound.** With d≥4, the cited bound kills Δ^Kf by p^(t+floor((d−K)/(p−1))). Each nonzero term of W⁴ uses four positive binomial indices of total K. Its coefficient valuation is at least 4(t−1)−floor((K−4)/(p−1)). Using floor subadditivity, W⁴ vanishes whenever 3t≥4+floor((d−4)/(p−1)). Thus every nonconstant tape in this model satisfies

    t ≤ ceil((4+floor((d−4)/(p−1)))/3)−1,  p≥5.

For example at d=16 and p=5 this gives t≤2, rather than the cubic-wrap t≤3. The bound need not be sharp. The argument is an extra finite-search restriction for small-arc additive polynomial tapes, not a decimal digit theorem for π. It connects the top-digit fibre obstruction and the named-coordinate wrap, and leaves primes 2 and 3 to their distinct torsion calculations.
