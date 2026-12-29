# Full two-runner overlap and the exact independence locus

Source: [July 1 S28](https://github.com/eliottcassidy2000/math/commit/025d5809b2fe5af961212d74771608a02f2e51f4), Farey pair threshold and higher resonance conjecture.

For coprime positive p≤q and 0<h≤1/2, let D_p be ||pt||<h. Define a=h(p+q), b=h(q−p), F(x)={x}(1−{x}). The exact overlap is

  μ(D_p ∩ D_q)=4h²+[F(a)−F(b)]/(pq).

Proof: centers i/p,j/q have differences parametrized bijectively by residues modulo pq. On the circle the overlap is the sum over integer lifts of the line-overlap trapezoid (a−|j|)_+−(b−|j|)_+, divided by pq. This remains true if intervals cross the origin by periodic unfolding (each individual arc family is disjoint almost everywhere). The elementary sum Σ_{j∈Z}(x−|j|)_+=x²+F(x) gives the result. The formula for arbitrary p,q uses the reduced pair after dividing by gcd. For p=q=1 the result is 2h as it must be.

The central-only branch is a≤1, which yields 2h/q; in particular h=1/14 has p+q≤14. Independence is **exactly** F(a)=F(b), i.e. a≡b or a≡−b mod 1, equivalently 2hp or 2hq integral. At h=1/14 this means one reduced speed is a multiple of 7. Thus there is no general independence above the Farey threshold: (8,9) gives 11/504 rather than 1/49. More generally all pairwise independence in an integer bank is equivalent to pairwise distinct 7-adic valuations: reduced p or q divisible by 7 iff the valuations differ. The translation argument in the companion valuation theorem upgrades this particular pairwise independence to full mutual independence.

This gives an exact signed rational correction for each pair at every height, no finite threshold extrapolation. It does not establish an arbitrary-core bound, since general pairs and clusters can be positively or negatively correlated.
