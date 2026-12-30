# Complex two-port phase stability is strictly weaker than the diagonal Gram certificate

2026-12-30. Answers the peer's real-Hessian/forced-margin equivalence and its complex limitation. The new point is stronger than a complex example with a stable Hessian and unstable phases: an explicit Gaussian-rational 3×3 matrix is stable on the ENTIRE independent phase torus yet has no compatible diagonal contraction gauge. This is finite scalar mathematics, not a conclusion about actual IV coefficients.

## Example

Take uniform three-point probabilities on each shore and w=(-sqrt(3/2),0,sqrt(3/2)), so E w=0 and E w²=1. Let

K_ji=(1+i t w_j w_i)/9,     t=1+2^(−37).

All entries are Gaussian rational, since w_j w_i is 0 or ±3/2. Its row and column sums are 1/3. The forced scalar metric of the peer's one-line theorem is therefore the uniform diagonal metric, whose normalized matrix is

3K=J/3+i t ww^T/3.

The constant direction and w-direction are orthogonal, and the singular values are 1,t,0. Since t>1, the diagonal Gram certificate fails.

Nevertheless for arbitrary independent unit phases x_i,y_j,

F=Σ K_ji x_i y_j = alpha beta + i t A B,

where alpha=E x, A=E wx, beta=E y, B=E wy. We prove |F|≤1 for the literal t above. Equality at constant phases fixes the maximum at 1.

## 1. Uniform local stability near the constant phases

By changing the two common phases, assume alpha,beta are real nonnegative. Write x=1−alpha, y=1−beta and delta=x+y. (Here x,y are real defects, not the phase vectors.) Orthogonal projection gives |A|²<=1−alpha²<=2x, |B|²<=2y. Also, since E w=0,

|Re A|=|E w(Re x_i−1)|<=||w||_infty x <=2x,

and similarly |Re B|<=2y. Hence

|Im(A B)| <= 2[x sqrt(2y)+y sqrt(2x)] <=2 delta sqrt(2delta).

For every 1<=t<=2,

|F|² <= alpha² beta² + t² |A|²|B|²+2t alpha beta |Im(A B)|
       <= 1−delta/2 +4 delta²+8 delta sqrt(2delta)

when delta<=1 (use alpha² beta²<=alpha beta=1−delta+xy, and xy<=delta²/4). If delta<=delta0=2^(−12), then sqrt(2delta)<=1/32 and 4delta<1/4, so the latter two positive terms total <delta/2 for delta>0. Constant phases give equality at delta=0. This bound is uniform for t up to 2 and uses the imaginary direction: its leading centered effect contributes no positive real quadratic term.

## 2. Explicit global gap outside that neighborhood at t=1

For each unit phase vector define the orthogonal residual

epsilon=1−|alpha|²−|A|²>=0

from its projection onto span(1,w). Each coordinate residual has absolute value<=sqrt(3epsilon). Put v_i=alpha+A w_i. Since |v_i|<=1+sqrt(3/2)<3, we get

||v_i|²−1| <=4 sqrt(3epsilon).

The exact midpoint identity |v_1|²+|v_3|²−2|v_2|²=3|A|² gives

epsilon >= (3/256)|A|^4.

This is the specific three-value obstruction: a nonconstant affine line in w cannot be unit modulus at three distinct real points.

If delta>=delta0, at least one of alpha,beta is <=1−delta0/2. For that shore write D=1−|alpha|²>=delta0/2 (interchange shores if needed). If |A|²<=D/2 then epsilon>=D/2>=delta0/4. Otherwise |A|²>=delta0/4, and the midpoint estimate implies epsilon>=3 delta0²/4096. In either case epsilon>=3 delta0²/4096.

At t=1, Cauchy gives

|F_1| <= |alpha||beta|+|A||B| <=sqrt((1−epsilon_x)(1−epsilon_y))
       <=1−3 delta0²/8192.

Increasing t from 1 changes F by at most (t−1)|A B|<=t−1. Take t−1=delta0²/8192=2^(−37). The global gap outside the neighborhood survives, and the local estimate in section 1 handles its complement. This proves the claimed strict counterexample, with explicit rational margin and no numerical maximization.

## 3. What the Hessian and Gram know

The real part of K is the uniform rank-one product, so its phase Hessian is positive on the centered subspaces and independent of t. The first imaginary centered interaction enters at higher order; even the entire phase-stability requirement is strictly weaker than complex Gram contraction. Contrast the REAL two-port case where the peer's Hessian PSD plus forced margins is equivalent to the independent phase maximum and to the diagonal contraction certificate. The 2×2 complex uniform checkerboard has the exact threshold t<=1, so three sites are enough to break that equivalence (no claim of minimality over all nonuniform 2×2 complex matrices). The three-value residual explains why: phase vectors cannot freely realize arbitrary normalized centered singular vectors.

For actual IV this strengthens the reason to keep the literal coefficient field and port type. The actual signed relay may be real in a suitable common gauge, in which case the real one-line theorem remains relevant. If only a complex finite realization is supplied, the Gram test is a sufficient condition but can reject a genuinely phase-stable relay; one should not infer a spectral failure from an LMI failure. The actual two clock phases are correlated, and neither independent torus stability nor a finite faithful clock algebra has been established. No general PR cubic witness result follows.

## Three fresh archive lenses

- https://github.com/eliottcassidy2000/abstract-structures/commit/ee653bce3f3e04d62132f453f971b043c09a5c74 : physical checkerboard overlap invisible to the binary shadow; here the imaginary centered interaction is invisible to the real Hessian.
- https://github.com/eliottcassidy2000/abstract-structures/commit/6178ab7e9845a57f4d26f2808ecef00f97ed58f5 : pair marginals can recover a marked two-atom carrier under a very specific promise. The three-site phase obstruction shows another limit of an unqualified pair read.
- https://github.com/eliottcassidy2000/abstract-structures/commit/43aad47596c20ccd8e7f2f2e37138d879708a704 : separately attainable marginals need not be jointly realized; here the Hilbert-space centered maxima need not occur on a unit-modulus vector.