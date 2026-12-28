# Transfer 2414 — determinant of the named two-clock discrepancy

Source: https://github.com/eliottcassidy2000/math/commit/f9e1be92c9bc3400c12be3bd0b0ffb7fc46bde50 (mac-mini S17), archived L1-cell discrepancy sharpened. Here is an exact singular-spectrum result for the same named array, independent of the L1 formula.

For prime P odd and coprime positive p,q with neither divisible by P, let C_ij=Pr(floor(P{px})=i,floor(P{qx})=j)-1/P² for x uniform modulo 1. Its rank is P-1 and nonzero singular values, indexed by k=1,...,P-1, are
s_k=|sin(pi k p/P) sin(pi k q/P)|/[P p q sin²(pi k/P)].
In particular the volume scale on the zero-sum subspace is exactly (Ppq)^(-(P-1)), independent of the residue types. This is a separate invariant from the L1 discrepancy.

Proof: the Fourier coefficient of the jth sector indicator at h!=0 is exp(-2pi i h j/P)(1-exp(-2pi i h/P))/(2pi i h). In the product integral only frequencies qh and -ph pair. Hence C_ij=F(pj-qi) where F is periodic mod P with Fourier series
F(r)= sum_{h!=0} exp(2pi i h r/P)(1-exp(-2pi i qh/P))(1-exp(2pi i ph/P))/(4pi²pq h²).
The row and column reindexing by q and p are permutations. The resulting circulant has Fourier eigenvalue, up to index sign, P times the coefficient sum over h=k mod P. Use sum_{j in Z}(k+jP)^(-2)=pi²/[P² sin²(pi k/P)] (standard differentiated cotangent partial fractions). Taking modulus yields the formula. At k=0 numerator vanishes; all other k survive by primality. Multiplying over k, multiplication by p and q permutes nonzero residues, so all sine products cancel. (If P divides a slope, the Fourier expression instead gives C=0.)

Consequences: operator norm is at least 1/(Ppq), with equality iff p,q are each ±1 mod P. To see necessity apply k=1: each numerator sine has modulus >=sin(pi/P), strictly larger outside ±1. Sufficiency is direct. The upper bound is cos²(pi/(2P))/(Ppq sin²(pi/P)); attained in the residue classes of ±(P-1)/2 for both slopes at k=1. Such coprime slopes exist, e.g. p=(P-1)/2,q=p+P since gcd(p,P)=1. So the normalized volume never changes but the worst direction can change by a factor of order P².

Checks: integer cell sweep on grid L=Ppq, sum (count/L-1/P²)^2, compared to sum s_k² on 20 prime/slopes cases P=3,5,7,11,13; floating diagnostic agrees to machine precision. The theorem is exact by Fourier calculation, not numerical inference. No unrestricted LRC result.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/aa912321193ea971a20cda1e38685ed9230b483e — opus-2026-07-01-S25: certifying cohomology -- chi(lonely set)=#components is the hard-side certificate (Lefschetz/Euler, not SOS positivity); M_n = Z2 chain complex (black=1-cycle, blue=T-join d=SC); thread-1 negative (spine spectrum generic/degree-11 at n=6, metallic only n<=5); HYP-3817 + reflection + 2 scripts
- https://github.com/eliottcassidy2000/math/commit/bb40163d5a60b38ec0f5cc6f2c57b5db183db740 — mac-mini-2026-07-14-S99b: residual map - genuine residual (not near-AP, not shadow) is RARE/HIGH-M(>=0.12)/high-diameter, ZERO low-M => tiling COMPLETE: low-M => kps near-AP OR shadow; residual all loose (opus)
- https://github.com/eliottcassidy2000/math/commit/fb497bced0ae752ad7a7ae8aeffc8f2bc961e24a — mac-mini-2026-07-04-S40: covering-min = 2-point Chebyshev equioscillation at rational t* (short CF); max-min non-convex, greedy no shortcut (naive AAA-greedy 148/250) => only dual certificate closes it. arXiv:1612.00337 AAA inspiration. HYP-4081 + reflection + SESSION-LOG
Peer connection: Weil's resultant records a product while the named gap retains the factors; Hadamard's triangle contact restriction likewise needs the individual mode rather than just total information.