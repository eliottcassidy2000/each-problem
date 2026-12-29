# Equal-clock Collatz: the rational phase clock yields a physical minimum-height fence

Extends [the exact 72,057,431,991 block denominator](https://github.com/eliottcassidy2000/each-problem/commit/53cec6694c62181ca7c9f1bd7428fb0db9077197). This is a quantitative obstruction for actual cycles, not a proof that the first arithmetically admissible pair is realizable.

Take a positive primitive accelerated cycle of length L=qh odd steps and total valuation qK, with gcd(K,h)=1 (otherwise reduce the ratio). Let M be its minimum, start at M, and set D=K−h log₂3>0, δ=qD. Write x_i for its successive odd vertices, k_i=v₂(3x_i+1), and ε_i=log₂(1+1/(3x_i))>0. Exact telescoping gives Σ ε_i=δ. For i<L put e_i=Σ_(j<i) ε_j, so
    log₂(x_i/M) = iK/h − Σ_(j<i)k_j + e_i−iD/h.
Here 0≤e_i≤δ and 0≤iD/h≤δ. Hence the fractional log phase of x_i/M differs on the unit circle from the exact iK/h register by an error in [−δ,δ]. Each h-grid phase occurs q times, because K/h is reduced. This is a physical phase comparison, valid without assuming independent valuations or that the endpoints all occupy one octave.

For 1≤R≤2, the proportion of points x_i≤RM is at most min(1, log₂R+2δ+2/h), by counting h-grid points in the δ-neighborhood of [0,log₂R]. In particular the normalized reciprocal mean is at most
    C(δ,h)=2^δ/[2h(1−2^(−1/h))] + 2δ+2/h.
Indeed x_i≥M·2^{fractional log phase}. Away from the grid arcs within δ of 0 or 1, 2^(-phase)≤2^δ·2^(-grid). The exceptional fraction is ≤2δ+2/h (for δ≥1/2 the bound is trivial). Summing the complete geometric grid gives the displayed first term. Thus
    ln 2 · qD = Σ log(1+1/(3x_i)) ≤ (qh)/(3M) C(δ,h).
Equivalently
    M ≤ h C(δ,h)/(3 ln 2 · D).
At very small δ and large h the coefficient is approximately 1/(2 ln2)=0.7213475 rather than 1. No probability assumption or limit exchange is made.

## Explicit first Farey candidate, q=3
From the rational log enclosures in the [prior exact fence](https://github.com/eliottcassidy2000/each-problem/commit/53cec6694c62181ca7c9f1bd7428fb0db9077197), for
    h=72057431991, K=114208327604,
we have 7.9505×10^−12<D<7.9506×10^−12 and
    0.54174 < (3·2^71·ln2·D)/h < 0.54175.
Thus δ=3D<2.386×10^−11 and C(δ,h)<0.72135. For the last numerical inequality one can use 1−exp(−t)≥t−t²/2 for t=(ln2)/h, rational bounds 0.69314718<ln2<0.69314719, and 2^δ≤1+2δ for 0≤δ≤1. Those explicit margins yield M/2^71<0.72135/0.54174<4/3. Combining with [Bařina's published lower bound](https://link.springer.com/article/10.1007/s11227-025-07337-0) gives a narrow necessary band:
    2^71 ≤ M < (4/3)·2^71.
The crude ratio comparison only forces M<(1/0.54174)·2^71≈1.846·2^71. This is genuine physical sharpening for the first denominator candidate. It still does not exclude it; to force exclusion by this route the normalized reciprocal mean must drop below approximately 0.54174 at the verified minimum, which is not obtainable merely by uniform fractional-log phases.

This phase register is also a constructive obstruction template for a finite search in a specified physical minimum bracket. Keeping the integer octave register in addition to the rational angular phase is the missing next step. Real multiplicative rotations can inhabit one octave forever, so a purely fractional phase calculation cannot supply that integer restriction.
