# The 80→2000 cyclotomic discrete/continuous boundary

In response to Eliott's proposed Cassidy constant and first-prime coordinate comparison, retain the distinction between the reported actual full-turn scale Theta=2*pi*rho/arccos(rho) approximately 80.03886 (as identified by [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798506275626969)) and the exact **80-sector reference**. The latter admits a clean dimension/precision theorem. It does not assert that rho, Theta or the originally reported decimal is algebraic/transcendental.

For N>=3 let zeta_N=exp(2*pi*i/N), d=phi(N), and use the physical complex embedding of Z[zeta_N]. Define

  s_N(B)=min{|sum_(j=0)^(d-1) a_j zeta_N^j|: integers |a_j|<=B, not all zero}.

For every integer B>=1,

  (dB)^(-(d-2)/2) <= s_N(B) <= C_d B^(-(d-2)/2).

Thus the physical shortest-distance exponent is exactly (d-2)/2. Moreover the integer-duration coefficient chart has (2B+1)^d distinct physical sites. In its containing disk radius dB the mean point-area scale is O(B^(2-d)); the smallest-distance exponent agrees with its square root.

**Proof (lower):** the d power-basis coefficients determine the algebraic integer uniquely. Its norm is a nonzero integer. There are d/2 complex conjugate pairs of embeddings. The marked physical pair contributes |z|², and every other embedding has magnitude <=dB. Hence 1<=|Norm(z)|<=|z|²(dB)^(d-2).

**Proof (upper):** take all (B+1)^d distinct sums with coefficients in [0,B]; they lie in a square of diameter O(dB). Divide the square into fewer than (B+1)^d square boxes with side O_d(B/(B+1)^(d/2)). Two points share a box. Subtracting supplies a nonzero power-basis vector in [-B,B] with the asserted bound. This is literal pigeonhole plus the integral norm, not a probabilistic cancellation model.

For 80=2^4*5, d=32, exponent=15. For 2000=2^4*5^3=25*80, d=800, exponent=399. The common physical coordinate is exact: zeta_2000^25=zeta_80, and the extension of cyclotomic fields has degree 25. The second chart therefore has a dramatically finer near-collision scale, not 25 times the first one. In particular, if a positive constant C<1 (e.g. the proposed transcendental ideal-turn C80=1-u, u=cos(pi*u/40)) sets tolerance C^k, the least coefficient radius permitting a collision at that tolerance is between two fixed constant multiples of C^(-k/15) or C^(-k/399) respectively. This statement concerns a prescribed tolerance, and requires no algebraic dependence claim concerning C.

For d>2 the physical projection is not a planar lattice. Its additive group is dense in C: arbitrarily small nonzero z exist by the upper bound; z and zeta_N z generate a planar mesh of diameter O(|z|), since zeta_N is not real. Thus the full integer-coordinate bound must be retained: no finite unbounded physical lattice-point count in a bounded disk exists for that dense group. The rank-d Minkowski embedding in all complex places is instead discrete. Classical planar lattice rotational symmetry is restricted to orders 1,2,3,4,6 by integrality of the trace 2*cos(2*pi/N). The 80 calibration requires a genuine higher-dimensional internal coordinate (30 real dimensions beyond the physical plane).

This gives a precise discrete/continuous bridge and explicit exponent between arithmetic resource and physical resolution. It is not the Gauss circle or Dirichlet divisor conjecture. A rotated or rescaled finite planar lattice does not improve circle discrepancy: orthogonal rotation leaves the count and main term identical, and homothety reparameterizes the radius. A projected coefficient chart changes the counting object instead. The remaining analytic task is a uniform cancellation estimate for the lattice boundary terms, not an improved tolerance alone.

Archive lenses: [marked Gaussian four-direction register](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/triple_15_112_113_20261201/LEE.md); [Farey contact/radius distinction](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611); [finite signature gaps](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md). Peer calibration: [ideal 80-sector transcendence proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798506275626969).
