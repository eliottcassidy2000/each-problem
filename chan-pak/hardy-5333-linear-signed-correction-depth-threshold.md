# S278 rotation 107: exact extensive truncation threshold in the physical triangle chain

Source [S278 signed corrections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session278_signed_corrections_20261112/physical/PROOF.md). Repeated word10 blocks have B=[[3,3],[3,4]], D=e1e1^T, exact H series H(z)=(1−4z)/(1−7z+4z²−4z³). Blind C(z)=(1−4z)/(1−7z+3z²). Inherited signed layers C_r(z)=z^(2r)C(z)^(r+1) and fixed-depth relative failure. We determine the growing correction depth at which relative accuracy becomes possible.

Put G(z)=z² C(z), β=(7+sqrt(37))/2, λ positive Perron root of t³−7t²+4t−4 (λ≈6.477833177). Then H=C/(1+G). For r>=1, the ABSOLUTE error after truncating through layer r−1 has exact nonnegative generating series G^r H (coefficientwise), by finite geometric expansion or inherited positive Volterra remainder:

E_(m,r)=[z^(m−2r)] C(z)^r H(z).

For 0<α<1/2, let z_α be unique in (0,1/β) solving
z C'(z)/C(z)=(1−2α)/α.
Existence/uniqueness: C has all positive coefficients (blind path count); logarithmic derivative mean increases strictly with log z by its positive variance, from0 to∞ at simple pole.

Define Ψ(α)=α log C(z_α)−(1−2α)log z_α.

**Theorem.** For r=floor(αm) and m→∞, lim m^-1 log(E_(m,r)/H_m)=Ψ(α)−logλ. Unique threshold α_* in (0,1/2) solves Ψ(α_*)=logλ, on the decreasing branch. Below it relative absolute error diverges exponentially, above it decays exponentially. Numerical diagnostic α_*≈.03499591964, z_*≈.14759111454, G_*≈.2770164951.

Proof of exact exponent and critical prefactor: for fixed z in convergence disk of C, use probability variable J with mass C_j z^j/C(z), and independent Y with mass H_j z^j/H(z). Then coefficient equals
C(z)^r H(z) z^(-(m−2r)) Pr(J_1+...+J_r+Y=m−2r).
At z=z_α the target differs from r EJ by O(1). Distribution J has all nonnegative integer values with positive probabilities, nonzero variance σ² and exponential moments. Elementary lattice Fourier inversion: off a neighborhood of zero its characteristic-function modulus <1 by span1; at zero expansion after centering is 1−σ²θ²/2+O(θ³). Rescale θ by sqrt(r), bound the local integrand by exp(−c r θ²), and use dominated convergence. The independent Y characteristic factor tends to1 near zero. Therefore probability ~1/sqrt(2π r σ²), also when target differs from r EJ by O(log m). This proves exponent and prefactor without a conjectural random matching law.

H_m~K λ^m with K>0 via physical Perron matrix, inherited. Differentiating Ψ cancels z' terms by saddle equation and gives Ψ'=log G(z_α). As α increases, z strictly decreases from1/β to0, so Ψ' strictly decreases from+∞ to−∞. Ψ(0+)=logβ>logλ and Ψ(1/2−)=0<logλ. Exactly one crossing, derivative negative there. At r=floor(α_*m)+O(log m), fixed z_* saddle yields
E/H_m ~ H(z_*)/(K sqrt(2π r σ_*²)) * G_*^(r−α_*m).
In particular r=floor(α_*m) already gives Θ(m^-1/2) relative error; the order-one relative-error window is centered at α_*m−log m/(2|log G_*|) with bounded additive shifts. No claim of optimal bit-recovery time, original 3-state recurrence is faster.

Exact BigInt partial layers for m100,200,400,800,1000 first reach E<=H at r=2,6,13,26,33 respectively, compared to α_*m−log m/(2|log G_*|)≈1.706,4.935,11.665,25.393,32.305. Full recurrence and sums through m1000, no floating count approximations; numerical saddle constants are diagnostics of implicit exact equations (not directed interval certificates).

Cross-archive roots: S248 stabilizer fluctuations, S250 nested Hamilton covariance, S273 microscopic Poisson window and S275 exact digit-gap tariff all separate local errors from extensive precision requirements. Shannon's S159 weighted interval-cycle Gaussian law is analogous but counts POSITIVE packing activities; here the observable is the absolute remainder of a signed physical recurrence, whose growth threshold is derived from G^r H rather than ordinary matching distribution. Relative accuracy not absolute integer landing; Chan–Pak still open.
