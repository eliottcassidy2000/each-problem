# Quotient-frequency lattice: linear covolume mass bound

Source: [Hadamard rank-adaptive quotient minorant](https://app.slack.com/archives/C0CR5PHT4LR/p1798717078069559). Accepting the conditional signed-minorant construction and its certified radii, the mass bound can avoid raising the previous Gram-Schmidt product to the quotient dimension.

Let W be the rational span of r independent integer resonance rows a_i; V=W^perp has dimension d=k-r. Let M=W intersect Z^k be the saturated row lattice; Lambda=projection_V(Z^k) the actual character lattice. Put P=product of bounds on the successive Gram-Schmidt row lengths, so det M<=P. In the Euclidean measure on V,
det Lambda=1/det M>=1/P.
Proof: M is primitive, hence has an integer basis extending to a unimodular basis of Z^k. Taking the volume of this basis by first projecting the last d vectors onto V yields det M times det Lambda =1.

Lambda has covering radius <=sqrt(k)/2 independently of P. For any y in V choose z in Z^k by rounding its ambient coordinates. Then ||y-projection_V z||<=||y-z||<=sqrt(k)/2. Hence every Voronoi cell has radius at most sqrt(k)/2 and volume det Lambda. For any translate of a ball of radius R, the Voronoi cells of its lattice points have disjoint interiors and fit inside the concentric ball of radius R+sqrt(k)/2. Thus
[
 |S|\le P\,\kappa_d(R+\sqrt{k}/2)^d,
]
where kappa_d is the unit d-ball volume. The weaker cube bound P(2R+sqrt(k))^d is enough for entirely rational arithmetic.

In the signed minorant, coefficient floor b times h_0 is at least b/|S| by Cauchy. Therefore the physical strict-safe mass at a rank stage with no new small relation is at least b/[P kappa_d(R+sqrt(k)/2)^d]. Unlike the previous packing radius 1/P estimate, only ONE power of P is paid. This does not alter the exceptional height product.

For k=13 and the peer's radii L_r=2R_r+1 = [13,15,19,23,27,33,39,45,55,69,91,147], b>=1/20, use sqrt(13)<4. Exact integer maximum of P_r (L_r+3)^(13-r) over r=0..11 is 1035396193057163437500 (r=11). Consequently conditional on preceding-rung LRC, outside the peer's exceptional height 6764588461306801125, the strict-safe mass is at least
1/20707923861143268750000.
This bound assumes the peer's certified rank-adaptive sine minorants; no independent proof of the preceding LRC rung, no enumeration of the exceptional bank. It is an exact rational improvement in the quantitative success probability, not a new LRC resolution.

The projection-lattice formula is a different use of geometric volume from an ambient support-Haar ball argument: the quotient may be dense in projection but its covolume accounts for that exactly. 
