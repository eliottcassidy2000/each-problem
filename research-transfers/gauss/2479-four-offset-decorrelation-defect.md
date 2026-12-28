# Transfer 2479 — exact arithmetic decorrelation defect at all dilations

Source https://github.com/eliottcassidy2000/math/commit/a659d8b2e75c9be66ef26538e00acdd0d6333039 (mac-mini S31). Exact independence under genuinely disjoint nonzero Fourier support is valid, but mere scale separation does not guarantee disjoint support. In a literal four-offset phase carrier we can read every resonant class and see a nonzero covariance arbitrarily far up the ladder.

Let E={0,1,2,3}, H(x)=1[maxgap({ex})>2/7], P={1}, G_P=[1/14,13/14]. Then H has mean 19/21 and is reflection invariant. Its complement consists, up to endpoints, of the intervals [5/21,2/7] and [5/7,16/21]. Indeed on [0,1/3] the gaps are x,x,x,1−3x; on (1/3,1/2] one gap is x>2/7 (apart from tie endpoints); reflect.

For positive integer D define R_D=∫_{G_P}H(Dt)dt /[(6/7)(19/21)]. Let k be the centered representative of D modulo 7 in {−3,−2,−1,0,1,2,3}. Then exactly
  R_D = 1−k/(57D).
Thus R=1 iff 7|D; otherwise a primitive residue can give both signs of covariance, at every height. In particular D=101 gives 1918/1919, not exact independence; D=103 gives 1+2/(57·103). These are literal max-gap carriers (the zero offset is the stationary phase mark within the cluster), not a claim about the full admissible runner decomposition or a counterexample to its positive floor.

Proof: let F(x)=∫_0^x(H(u)−19/21)du, periodic. Reflection gives F(1−x)=−F(x). Then joint mass equals 38/49−2F({D/14})/D. At points r/14, r=0,...,13, direct interval overlap gives F in units 1/147 as (0,1,2,3,−3,−2,−1,0,1,2,3,−3,−2,−1). Divide by 38/49 to get the formula. Exact disjointness is not what happens for D coprime to 7: the nonzero harmonic overlap never vanishes just because D is large. More generally for any reflection-symmetric indicator H and rational symmetric safe interval [a,1−a], the exact deviation equals −2F({Da})/D, with finitely many residue classes if a rational. For a union of fixed intervals add their signed endpoint primitives. This gives a rigorously bounded, finite residue computation, not an assertion that the Fourier correction has finite spectral support.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/1dbdb7822e647fc5a1249c15b970cf5aae86b5e3 — cross-N band law: a residue restriction is not an all-height independence law
- https://github.com/eliottcassidy2000/math/commit/769a4a33728def6509696f25cc85f8ca06bea4e7 — token-walk blocking: keep the genuine phase mask across a cut
- https://github.com/eliottcassidy2000/math/commit/4bfd298fe37a6b355b576c1d2d61f80153caddce — signed wobble: a correction can change sign across neighboring residue classes
