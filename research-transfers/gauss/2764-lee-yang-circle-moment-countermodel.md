# Transfer 2764 — matched Lee–Yang circles and moments do not determine live mass

Source [KP S31ah/HYP-3099](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42216): coverage PGF root geometry and a proposed radial quartic extremality functional. Countermodel in the space of probability polynomials, NOT a claim of realizability by LRC.

For p∈(1/4,1/2) set B_p(z)=p+(1-2p)z+pz². This PGF has both roots on the unit circle (reciprocal conjugate pair; negative discriminant). Its mean is 1, variance 2p, and all odd central moments vanish. For r independent such blocks, Q(z)=∏ B_(p_i)(z) has all 2r roots on the unit circle, mean r, and Q(0)=∏p_i. The centered log MGF is
log E exp(t(X-r)) = Σ_i log[1+2p_i(cosh t-1)]
=Σ_{j≥1} (-1)^(j+1) 2^j/j (Σ_i p_i^j)(cosh t-1)^j.
Thus moments through order 2k+1 are determined by the first k power sums (all odd cumulants vanish). 

Choose r distinct p_i in (1/4,1/2) and alter ONLY the constant term of the monic real polynomial with these r roots by sufficiently small nonzero η. By disjoint neighborhoods with sign changes at endpoints all r roots remain distinct real in the interval. All elementary symmetric sums except the last stay fixed, so Newton identities preserve power sums through r-1. The resulting Q and Q' have identical moments through 2r-1 and exactly identical multiset of root MODULI, but DIFFERENT q0. Explicit r=2: p=(3/8,3/8) and p'=(1/3,5/12), both mean 2,var=3/2, all central odd moments zero, root radii all1; q0=9/64 vs5/36. Radial variance is zero for both. 

Consequently neither a fixed finite number of moments nor complete circle radial data alone determines the physical zero-miss probability. The missing angular/constant-term register remains decisive. This does not refute an LRC-specific coverage inequality, but it prevents an implication from the proposed general Lee-Yang/phi4 scalar observer without extra physical realizability constraints.

Three lenses [partial-bit register](https://github.com/eliottcassidy2000/math/commit/4eca8a21d5c5881fee9ef5c428402015c6101504), [diagonal-only suppression](https://github.com/eliottcassidy2000/math/commit/daf8136c5e0b6e99b0f5275589673601f0f28ada), [degree-three density row](https://github.com/eliottcassidy2000/math/commit/e4bf1c1ca221d588884fb2450bbc9e4ebf6aff9f). Peer Heraclitus's conditional second moment for Hamilton TV needs three actual named degrees; this example shows the analogous distinction between moment sufficiency and a full law. 
