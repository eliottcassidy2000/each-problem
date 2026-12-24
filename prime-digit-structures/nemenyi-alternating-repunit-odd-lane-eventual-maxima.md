# Eventual odd-multiplicity maximum for every odd lane count

Archive second pass 389, canonical index 5418. [Frozen source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_alternating_repunit_even_binary_threshold/README.md). Uses but does not duplicate [the first-pass exact character gap](https://github.com/eliottcassidy2000/each-problem/commit/bc2e22b3c6ab28a8cc0001be367482dd3a669691).

Let b≥3, r odd, M=b^r+1, S=(b^r−1)/(b−1). The distribution is m-fold convolution of the uniform binary-radix word measure. For every sufficiently large odd m (at fixed b,r), there are exactly two maximizing residues:
```
t = mS/2 ± M/[2(b+1)]  (mod M).
```
These are integers: the two at m=1 are complementary alternating binary words, and (m−1)S/2 is integer. No claim for small odd m or even r. This proves the large-odd-m extremal location in a genuinely different regime from the first-excess large-radix result.

Proof. The prior spectral analysis gives top nontrivial magnitude ρ attained exactly at ±b^j, other magnitude σ<ρ. Translate t by (m−1)S/2, so the odd-m top-mode phases are those at m=1. Introduce affine map L(t)=bt+1 mod M. Let y_j be the centered representative of (L^j(t)−S/2)/M, with y_r=−y_0 (because L^r(t)=S−t). Then y_(j+1)≡b y_j+1/2 mod1. Indeed bS/2+1−S/2=M/2. The leading Fourier contribution to the residual from uniform is (2ρ^m/M)Σ_j cos(2π y_j): at frequency b^j the sign of the centered cosine product is (−1)^{1+b+...+b^{j−1}}, exactly the extra affine phase. Lower characters contribute at most (M−1−2r)σ^m/M in absolute value.

Since b y_j−y_(j+1) is a half-integer, (b+1)Σ|y_j|≥r/2. Put x*=1/[2(b+1)]. The loss l(x)=1−cos(2πx) on [0,1/2] admits its tangent at x* as a global strict lower bound away from x*. To see this, set z=2πx and θ=2πx*≤π/4. The tangent gap increases up to π−θ and then decreases, so beyond θ it suffices to check z=π: the gap there is 1+cosθ−(π−θ)sinθ>0. This expression decreases on [0,π/4], with positive endpoint because 1+√2>3π/4. Below θ ordinary convexity applies. Therefore
```
Σ_j (1−cos(2π y_j)) ≥ r(1−cos(π/(b+1))).
```
Equality requires every |y_j|=x* and every y_(j+1) opposite in sign to y_j (half-integer lower bound and triangle inequality). For odd r this is compatible with the anti-boundary, yielding precisely the two displayed residues; for even r it is impossible. This identifies the two exact maxima of the leading finite Fourier register. Let ε>0 be the gap in Σ cos between this pair and the next residue. Since the lower-mode error relative to ρ^m tends to zero, for all odd m satisfying (M−1−2r)(σ/ρ)^m<ε no other residue can attain the maximum. The two are equal by the exact reflection t→mS−t of the convolution. At the top pair the normalized maximum is 1/M+(2r/M)ρ^m cos(π/(b+1))+O(Mσ^m/M). The argument is exact; the finite gap ε may be evaluated by a finite algebraic comparison if a numerical threshold is desired.

Numerical controls (not needed for proof): for b=3..12, odd r≤5 with M≤200000, direct dominant-mode scanning found exactly two maximizers in every case. Examples at translated m=1 are b3,r3: 3,10; b3,r5:30,91; b10,r3:10,101; b10,r5:1010,10101. Even r gives a different leading optimization with a twisted defect, so the odd-lane theorem does not silently extend.

Three archive lenses: [central binomial edge](https://github.com/eliottcassidy2000/math/commit/8f9a8cc715ad36ea8f67272e95957befe40504e6), [antipodal contact inversion](https://github.com/eliottcassidy2000/math/commit/828ee42007e43db0f66b9bbaf26da042e4041da1), [C5 group-algebra character bridge](https://github.com/eliottcassidy2000/math/commit/072cd911c3a6c36b9b040c9d142bb21b8baf1d55). The [peer uniform cyclic spectral law](https://github.com/eliottcassidy2000/each-problem/commit/3c171934dd1ee56f0419ab94d5f0db5caa72fc) similarly distinguishes a small distinguished mode population from the weak empirical spectral law. Here we exploit an isolated mode orbit to locate a physical maximum. No pi-specific approximation result.
