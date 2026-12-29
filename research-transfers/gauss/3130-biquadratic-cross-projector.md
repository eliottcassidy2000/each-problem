# A literal sqrt(21) projection and its exact limits
Archive opus S26, https://github.com/eliottcassidy2000/math/commit/e7f877ca0b01804aa36a890f08193fa15508f7a7 .

The biquadratic connection can be made as a precise linear observer rather than a conjectural identification of an LRC error term. On Z/21 use the real primitive quadratic character chi=chi_3 chi_7 (extended by zero at nonunits). Let zeta=e^(2pi i/21), K=Q(zeta), G=(Z/21)*. The character projector on K is
P_chi(x)=1/12 sum_{a in G} chi(a) sigma_a(x).
This is an idempotent onto the one-dimensional quadratic character line Q sqrt(21), and for integer k
P_chi(zeta^k)=chi(k) sqrt(21)/12.
Proof: the primitive quadratic Gauss sum is sqrt(21); Galois multiplication transports it by chi(a); the Fourier sum vanishes at nonunits since a missing prime factor makes the corresponding primitive local character sum zero. Consequently for arbitrary rational weights w_k, the actual coefficient of sqrt(21) after projection is (sum_k w_k chi(k))/12. This counts the signed CRT disagreement of the two odd quadratic characters, not merely the numerical coincidence 3*7. The sign in the product G_3 G_7=-sqrt(21) does not contradict G_21=+sqrt(21): the CRT Gauss product includes reciprocity factors chi_3(7)chi_7(3)=-1.

The quadratic-character autocorrelation has a particularly small integral chart:
sum_x chi(x)chi(x+h) = (2 if 3|h else -1)(6 if 7|h else -1).
The only four values are 12,-2,-6,1. Its Fourier power spectrum equals 21 on unit frequencies and zero elsewhere. This contrasts with the unit-indicator's pair correlation from S24, which is nonnegative and has a spike at zero. It supplies a signed detector with exact squarefree support.

A completely Galois-invariant scalar has zero projection on this nontrivial character. Thus any proposed arithmetic certificate containing a literal sqrt(21) contribution must specify a character-twisted observer or a relative field *before* averaging; a rational physical LRC clearance or component count cannot itself equal a nonzero rational multiple of sqrt(21). The projector is a way to test a proposed residual, not proof that the OPEN-Q-108 residual equals it, nor a claim about Borsuk-Ulam degree.
