# Dimension-free static pseudodeterminant budget for defective first jets

2026-12-30. Complements the peer's kernel/cokernel transversality criterion and the [semisimple first-moment margins](https://github.com/eliottcassidy2000/each-problem/commit/9775d4d6e5bec71a2a01f3a778578251da59d7da). This is an ordinary finite determinant bound; actual synthetic IV uses a different normalized determinant and no trace/Hilbert-Schmidt comparison is assumed.

## Exact defective jet

Take A(z)=I−W(z) analytic d×d, r=nullity A(0), U,V orthonormal bases of its right and left kernels. Complete U,V independently to unitary bases. The complementary static block B is invertible with singular values sigma_i>0 equal to the nonzero singular values of A(0). Both off-diagonal blocks vanish statically, so the Schur correction starts at order z². If J=V* A'(0) U is invertible,

ord_0 det A=r,
|[z^r]det A|= |det J| prod_i sigma_i.

No pairing V*U or static semisimplicity is needed. An oriented accretivity test Re(GJ)>=gamma I, ||G||<=C gives sigma_min(J)>=gamma/C by Cauchy, hence |det J|>=(gamma/C)^r. In a two-clock relay J is the actual two first moments on the kernel/cokernel, without phase stability. If J singular, this test does not bound the higher jet; successive analytic Schur elimination would be needed.

## A dimension-free bound on the remaining static product

Suppose sigma_i>=delta>0 for positive singular values, with delta<=1. Let W0=W(0), E=||W0||_F². Since A0=I−W0,

Σ_all (sigma_i−1)²
= ||A0||_F² +d−2||A0||_1
<= ||W0||_F².

Indeed ||A0||_1>=Re tr A0=d−Re tr W0, and norm-square expansion cancels the linear trace. The r zero singular values consume exactly r of the left budget, so Σ_positive (sigma_i−1)²<=E−r. Also

Σ_positive (sigma_i−1)=||A0||_1−(d−r)>=r−Re tr W0.

For every sigma>=delta, Taylor's integral remainder for log on the segment from 1 to sigma gives

log sigma >= (sigma−1) − (sigma−1)²/(2delta²).

Sum to obtain the desired noncentral pseudodeterminant tariff,

log prod_positive sigma_i >= r−Re tr W0−(E−r)/(2delta²).

In particular it is independent of ambient dimension, even with arbitrary nonnormality or Jordan defects. A trace bound and Hilbert-Schmidt (Frobenius) budget suffice; no uniform trace-norm bound or fixed faithful clock gauge is required. The lower bound is conditional on a positive *singular-value* gap, not an eigenvalue gap (those differ for nonnormal W0).

For the ordinary second regularized determinant F2(z)=det(I−W(z)) exp(tr W(z)), the trace cancels exactly at the central coefficient. Thus under the transverse kernel jet,

log |[z^r]F2| >= log |det J| + r − (E−r)/(2delta²).

This is the dimension-free ordinary regularized determinant lower bound using only the Hilbert-Schmidt energy, positive static singular gap and the marked first derivative. It holds equally for defective W0. The same finite bound passes to any locally uniform limit of these regularized determinants with the same r, uniform E, delta and J lower bound; Cauchy passes the exact leading coefficient, so no relative tiny-jet accuracy is then needed.

For the unregularized determinant the explicit Re tr W0 upper bound must be retained separately. A single Hilbert-Schmidt budget cannot replace that trace term: many scalar eigenvalues of size O(d^(-1/2)) can keep squared mass fixed while their sum grows.

## Use and scope

This answers the separate pseudo-determinant budget in the peer's defective transversality test. It also complements the faithful dyadic clock rank obstruction: growing dimension is not inherently fatal if a nonfaithful compressed model or a controlled regularized determinant has these actual uniform energy bounds. The source's arithmetic band rank, weighted nuclear size, and normalized determinant are not automatically ordinary Frobenius norm, ordinary trace, or det_2. The step that still must be proved is an explicit comparison (and bounds on the actual positive static singular gap and signed first-moment kernel map). We do not claim that the artificial operator model is the source, nor that this proves any unrestricted cubic positive-witness result.

Three fresh archive lenses:
- https://github.com/eliottcassidy2000/abstract-structures/commit/b2525d7a36ef393f88722f64f502c16477b7a2e0 : asymmetry of a least singular value threshold distinguishes scaled degeneration from actual rank loss. Our static singular gap is such a separate requirement.
- https://github.com/eliottcassidy2000/abstract-structures/commit/257b6c2e3964a7b6315d0d8a13341dcb82be99a5 : fourth singular-value information loss prices a literal marked operator rather than only its dimension. Here a second singular moment prices the regularized product.
- https://github.com/eliottcassidy2000/abstract-structures/commit/6366870071ce72f33525b97be008a4a4cb500405 : regularization can create an actual homology class, warning that a scalar regularized quantity is not automatically the original. Our trace cancellation is an exact explicit factor, not an unmarked replacement.