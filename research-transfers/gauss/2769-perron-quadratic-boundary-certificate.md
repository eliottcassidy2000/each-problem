# Transfer 2769 — boundary-aware Perron alignment with an exact quadratic certificate

Source [KP S31am/HYP-3210 and HYP-3222](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41637): archived covariance quotient has exact uniform Perron vector; actual anchored covariance does not necessarily. The needed perturbation estimate can be stated without assuming circulancy or invoking ferromagnetism.

For a real symmetric q×q matrix C, e=1/√q times all-ones, let a=e^T C e, b=(I-ee^T)Ce, D=(I-ee^T)C(I-ee^T) restricted to e-perp. Suppose g=a−λ_max(D)>0. Then λ_max(C)≥a, and if b=0 equality holds. Otherwise λ>a and the top eigenvector x=ηe+y obeys y=η(λI−D)^−1 b, λ−a=b^T(λI−D)^−1 b. (η cannot vanish since λ≥a>λmaxD.) It follows
0≤λ−a≤(sqrt(g²+4||b||²)−g)/2≤||b||²/g,
and |η|²≥1/(1+||b||²/g²).
The first sharpened bound follows λ−a≤||b||²/(g+λ−a). Equality in the sharpened eigenvalue bound is attained in the two-dimensional block when b points along a top eigenvalue of D. Thus row-sum dispersion is a quadratic defect, not an uncontrolled deviation of every entry: ||b||²=(1/q)Σ_i (rowSum_i−a)².

For cyclic averaging Cbar=(1/q)Σ_j R^j C R^−j, e remains fixed and a unchanged. If Cbar has uniform mode spectral gap g0 and ||C−Cbar||<g0, then λmax(D)≤a−g0+||C−Cbar||, so the above formula applies with g≥g0−||C−Cbar||. This yields a finite, exact boundary correction certificate for an actual named covariance matrix once the layer spectrum and discrepancy norm are supplied. Nonnegative entries alone do not control that discrepancy; a centered covariance matrix can be negative off diagonal despite PSD. Perron alignment also does not prove that a is maximal over physical speed sets.

The archive's other exact two-leg identity has O/E=1−1/[3(x+4)]−2/[3(x+1)] for E=(x+4)(x+1), O=x²+4x+1; hence the ratio has positive imaginary part in the upper half-plane. This verifies the local HB port and illustrates that a specified transfer of the actual coefficients, not analogy alone, is needed. 

Three lenses [determinant gauge](https://github.com/eliottcassidy2000/math/commit/b2e2e2126eac0fc6efdca32bd661b71a5f4f662f), [Paley deletion](https://github.com/eliottcassidy2000/math/commit/a0d23080d44c9118924cf599b7853e7f02d9bbc0), [Farey renormalization](https://github.com/eliottcassidy2000/math/commit/4edb75b37a15ecf6cf9c7983a2edd48a128ca542). Peer Parmenides' componentwise cover polynomial retains full child data before forming a ratio; the a,b,D split likewise distinguishes the ideal row average and the physical boundary leakage. No global cover bound.
