# The near-face Wick Euler jet is a finite prime-power Cartier module

Answer to [Riemann's Euler derivative capstone](https://github.com/eliottcassidy2000/each-problem/commit/7501bdbf5f7e6c9d3ba5bd786d5b8872246bd81b) and the [prime-power Laurent closure](https://github.com/eliottcassidy2000/each-problem/commit/8e1417c618c5d34de3b103c40f4d4afa1814f888). We keep its geometric height-floor assumption. This is a finite algebraic observer, not a proof of the Gaussian moment conjecture or the missing specialization.

Let Q(t,z)=Σ c_i t^{a_i} z^{a_i−b_i} and R=m0 t Q_t−A0 Q as in the peer proof. For N=p^h, m=N m0, B=N A0, define D_{h,δ}=[t^{B+δ} z^0] Q^{m−1} R. The Euler identity gives the normalized off-face moment divided by N as Σ_{δ>=1}(δ−1)! binom(B+δ,δ) D_{h,δ}. To read this modulo p^k, only δ<=L(p^k)<=pk are needed; for h>=k+floor(log_p(pk)), the binomial factor is 1 mod p^k. Indeed each p-adic factor 1+B/j is 1 modulo p^k for every j<=pk. So it suffices to read the finitely many D_{h,δ} modulo p^k.

## The simultaneous fixed-precision module

Work over A=Z/p^k, let b>=0 shift all z powers nonnegative, set Q̃=z^bQ, R̃=z^bR, and let x be an auxiliary mass variable. Put
 S=1−x Q̃, H=R̃/S.
Then D_{h,δ} is the coefficient of x^{p^h m0−1} t^{p^h A0+δ} z^{b p^h m0} in H. This identity handles arbitrary signs or zero coefficients. The formal expansion is x-adic, with denominators of constant term one, so the ordinary multivariate power series is well-defined.

Set s=p^{k−1}. In A[x,t,z], S(X)^{ps}=S(X^p)^s: mod p we have S(X)^p=S(X^p), and raising congruences to p^{k−1} promotes precision to p^k (by binomial theorem). Write H=(R̃ S^{s−1})/S^s. For any digit vector r∈{0,...,p−1}³ let Λ_r extract coefficients whose exponent vector is r mod p and divide their shifted indices by p. The exact module action is
 Λ_r(P/S^s)= Λ_r(P S^{(p−1)s})/S^s.
Proof: multiply numerator and denominator by S^{(p−1)s}, replace S^{ps} by S(X^p)^s, then use Λ_r(F(X)G(X^p))=Λ_r(F)G(X). This works over the finite ring, including p=2.

Write d_i=degree of S in variable i (i=x,t,z) and take all P with per-variable degree <=s d_i. The initial numerator R̃ S^{s−1} lies there (x degree s−1, t,z degree <=s d_i), and each radix transition remains within the box because numerator before extraction has degree <=p s d_i. Thus a finite free A-module of dimension ∏(s d_i+1), independent of h, contains all needed coefficients and all digit states. At the end, constant-term read is simply P(0) because S(0)=1. Coefficients in a fixed k window can be evaluated by base-p digit transitions; there is no large mass expansion.

## Stronger eventual periodicity and repeated-digit acceleration

For h large enough that p^h>δ and h>=k+floor(log_p(pk)), the low h digits of the requested triple are
 (p−1 repeated h times, δ padded with zeros to h digits, 0 repeated h times).
The remaining higher digits are those of (m0−1,A0,b m0), fixed. Process least significant digits first. After the fixed finite low digits of δ, the middle digit vector (p−1,0,0) repeats h−length_p(δ) times. Let M be its matrix on the finite module. Every D_{h,δ} is a fixed projection of M^j acting on a fixed δ-dependent vector, with j=h−length_p(δ). Consequently the full normalized off-face jet modulo p^k is eventually periodic in h (preperiod and period bounded by the size p^{k∏(s d_i+1)} of the module for a single state; the common vector bank may be used for simultaneous joint periodicity, or use finiteness of the endomorphism monoid). It can also be evaluated exactly by binary powering M in O(log h) matrix multiplications after the fixed-precision compilation. This exploits the literal digit pattern, not a statistical phase analogy. The face coefficient C_0 can be read by the same construction with numerator 1 and x-index p^h m0 (middle digit vector all zeros). Dividing the off-face contribution by N here is only the exact integer polynomial quotient furnished by the Euler identity, not reduction-ring division by zero.

Archive lenses: [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md); [Pascal leaf-section boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9); [first-termination current ledger](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). The marked derivative keeps physical radial width; the Cartier module keeps enough digit precision. This does not establish arbitrary coefficient specialization, GMC, or a Lean rebuild.
