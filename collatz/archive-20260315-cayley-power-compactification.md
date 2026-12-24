# The Cayley coordinate change and its induced power dynamics are different maps

Source: [S116f3](https://github.com/eliottcassidy2000/math/commit/0d2bc645def66bead933e1adf1d67ad4305cf953), an administrative close-out pointing back to [the actual chart discussion](https://github.com/eliottcassidy2000/math/commit/0df454bca845a24efb93d297eff83d3716d72016).

Conjugate the map a→a^s on positive ratios by Q(x)=(1+x)/(1−x). The induced self-map of (−1,1) is F_s(x)=tanh(s·atanh x). Therefore F_s∘F_t=F_(st). If s>1, every nonzero x tends under repeated F_s to the endpoint of its own sign (it does not oscillate). If 0<s<1, every x tends to zero. The map F_1 is the identity and F_(−1) is sign reversal; if s<−1 the two endpoint subsequences alternate. These are statements about the conjugated power operation, not about iterating Q itself, whose actual projective period is four. The bounded interval is open, not compact.

For positive s and x→1, the boundary order follows directly from ratios:
`1−F_s(x)=2/[1+((1+x)/(1−x))^s] ∼ 2^(1−s)(1−x)^s.`
In particular the hyperbolic independent constant multiplier becomes an exact exponent describing Euclidean boundary approach. If s is a positive integer, F_s is rational by expanding (1+x)^s ± (1−x)^s; for noninteger s the nonintegral boundary order rules out rationality. This fixes the distinction between a coordinate return, a dynamical limit, and a local boundary read that were grouped together in the source.
