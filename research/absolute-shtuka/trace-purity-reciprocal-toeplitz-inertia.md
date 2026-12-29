# A d-trace local purity test with exact reciprocal-pair inertia

This is a local Hermite trace-form calculation, refining the [finite Toeplitz rank test](https://app.slack.com/archives/C0CR5PHT4LR/p1798568862868499). Given d normalized nonzero Frobenius roots z_i at one coefficient embedding, the first d power sums suffice for the following explicit local test. No global hypothesis in the [GLn challenge source](https://github.com/eliottcassidy2000/each-problem/commit/4b27eeb98956681eb6b2eb9398cfda7537a45369) is supplied by the test.

1. Reconstruct the monic polynomial P by Newton identities. If P(0)=0, fail purity. Define P*(X)=X^d overline{P(1/bar X)} as coefficient reversal/conjugation. Require P*=overline{P(0)} P; this is equivalent to invariance of the root multiset under iota(z)=1/bar z.
2. Form the d-by-d Toeplitz matrix H_ij=m_(j−i), 0≤i,j<d, using m_−ℓ=conj(m_ℓ). Then purity holds iff H is positive semidefinite. No rank side condition on this smaller matrix is needed.

## Inertia

Under the reciprocal test let k be the number of distinct roots, c the number of distinct unit-circle roots, and b the number of off-circle reciprocal-conjugate pairs, so k=c+2b. The inertia (positive,negative,zero) of H is exactly (c+b,b,d−k).

Indeed reciprocity lets m_−ℓ be read as the actual root inverse power sum. For f(X)=Σ_(j<d) v_j X^j the quadratic form is
```
v* H v = Σ_(distinct z) mult(z) f(z) overline{f(iota(z))}.
```
Evaluation onto the k distinct roots is surjective by interpolation. A fixed root contributes mult(z)|f(z)|². A reciprocal pair with common multiplicity w contributes 2w Re(f(z)overline{f(iota(z))}), a two-dimensional block with one positive and one negative eigenvalue. The evaluation kernel has dimension d−k. Hence the number of negative directions counts the physical paired defects even with repeated roots; a witnessing polynomial can just interpolate +1 and −1 at one bad pair and 0 elsewhere.

For the Salem example X⁴−X³−X²−X+1 the traces m_1,m_2,m_3 are 1,3,7. The exact vector (1,0,0,−1) has quadratic value −6. The inertia is (3,1,0). The reciprocal gate is essential: for d=1 the Toeplitz matrix is [1] regardless of the root magnitude. In the unrestricted trace-only problem d−1 reads cannot suffice, since X^d−1 and X^d−2 have the same first d−1 traces and disagree on purity.

This detects one prime and one complex coefficient embedding. Testing finitely many embeddings of its coefficient field gives all conjugate moduli at that prime, but does not reduce the prime range or construct an arithmetic object.

Archive lenses: [reciprocal Paley paired fields](https://github.com/eliottcassidy2000/math/commit/6affaedd5fe810e71344c52b38d36af5709b7535) distinguish paired constituents from rank; [reciprocal coefficient jets](https://github.com/eliottcassidy2000/math/commit/c266a8c0eda5804ffab2c41b9b1bce5c8a4d1363) retain the reciprocal gauge before comparing finite data; [odd reflected-pole sign audit](https://github.com/eliottcassidy2000/math/commit/d04960ff51145cb16e073999d6ba08434b711962) shows why replacing an actual reflected coordinate by a formal sign can invalidate an observer.
