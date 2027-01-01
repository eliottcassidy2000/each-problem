# Transfer 1057 / 5047 — all-prime hypergeometric weight dichotomy via Wronskian and Clausen log partner

Actual [kind-pasteur S2 close-out](https://github.com/eliottcassidy2000/math/commit/1793ad1974adf754c0300c3df95755dc9260d495), stable ID kind-pasteur:2026-10-18:S2, [results note](https://github.com/eliottcassidy2000/math/blob/1793ad1974adf754c0300c3df95755dc9260d495/05-knowledge/results/lucas_block_cm_detector_sporadic_ad_hauptmoduln_20261018.md), and [HYP-9330](https://github.com/eliottcassidy2000/math/blob/1793ad1974adf754c0300c3df95755dc9260d495/05-knowledge/hypotheses/HYP-9330-weight-dichotomy-of-the-lucas-block-cm-detector.md) read. The source's parts B/C were finite-prime evidence for several sporadic families, with a proposed Wronskian / symmetric-square log-partner proof. We prove those two parts unconditionally at ALL p>=7 for the eight indicated hypergeometric families. We do NOT prove them for the other sporadic families, the split-prime slope law, or completeness of the CM/attractor detector. The source's references attribute the square structure itself to CFVZ and the derivative defect to Straub; we give a direct elementary hypergeometric proof of these specific defect assertions, without asserting priority.

## 1. The literal carry defect is a shifted hypergeometric derivative

Let d=2,3,4,6, a=1/d, b=1−a. Define the integer sequences

    U_n = binom(2n,n)^2, (3n)!/n!³, (4n)!/((2n)! n!²), (6n)!/((3n)!(2n)!n!)

respectively, with C=16,27,64,432. By successive ratio of the factorials,
U_n=C^n(a)_n(b)_n/(n!)². Their weight-two companions are W_n=binom(2n,n) U_n, so W_n=(4C)^n(a)_n(1/2)_n(b)_n/(n!)³. In the source's list these are the four factorial-ratio weight-one and four hypergeometric weight-two companions.

Write generally u_n=C_0^n prod_(i=1)^r (a_i)_n/(n!)^r, r=2 or3 with the indicated a_i, and set

    h_j(e) = prod_i (a_i+e)_j / (1+e)_j^r,
    F(z)=Σ_(j<p) h_j(0) z^j,
    G(z)=Σ_(j<p) h'_j(0) z^j.

These coefficients are p-integral for p>=7 (all denominator factors j! are units). The source's carry polynomial V_p(x)=Σ_(j<p)(u_(p+j)−u_1 u_j)/p x^j reduces exactly to u_1 G(C_0 x) mod p, not merely at x with F≠0.

Proof: for k<=6, (kp)!=(p^k k!) prod_(s=0)^(k−1)prod_(t=1)^(p−1)(sp+t). Each unit block is congruent to (p−1)! mod p², since Σ_(t=1)^(p−1)t^(-1)=0 mod p by pairing t with p−t. Every indicated factorial ratio cancels these block factors (total numerator factorial indices equal total denominator indices), giving u_p≡u_1 mod p². For j<p the literal ratio u_(p+j)/u_p=C_0^j h_j(p) is computed with p-unit denominators **even if numerators vanish mod p**. Expand h_j(p)≡h_j(0)+p h'_j(0) mod p². This proves both Lucas at the one-carry block and the derivative identity at every coefficient, including the supersingular part. Since p>=7, u_1 and C_0 are units.

## 2. Weight one: exact finite-field Wronskian

Use z=Cx, a+b=1. Work in F_p[z]. Put θ=z d/dz and L=θ²−z(θ+a)(θ+b). If m,n are the least nonnegative integers with a+m=b+n=0 mod p, interchange them to have m≤n. Then m+n=p−1; F has degree m and G has degree≤n. The latter follows from the product derivative: after both numerator factors have hit a p-zero, the first derivative also vanishes.

The successive coefficient recurrence in h_j(e) is the recurrence for L(θ+e) with constant term residual e². Differentiate it at e=0. At the polynomial truncation boundary the two p-zeros occur before coefficient p−1 (the four listed a,b are neither 0 nor1 for p>=7), so no lost boundary coefficient remains. Thus exactly

    L F=0,
    L G=−2(1−z)θ F+z F.

Define the logarithmic Wronskian polynomial

    W=F²+F θG−G θF.

Substituting both equations into θW gives (1−z)θW=zW. Hence θ((1−z)W)=0. But deg W≤m+n=p−1, and (1−z)W has constant term1. In characteristic p it must be 1+c z^p. Substitution z=1 forces c=−1, and therefore the entire polynomial identity is

    F²+F θG−G θF=(1−z)^(p−1).

No analytic continuation, modular form machinery, or omitted degree-p tail is needed. Also F(0)=1 and F(1)=Σ binom(m,j)binom(n,j)=binom(p−1,m)=(−1)^m≠0 mod p. At every zero r of F over an algebraic closure, the identity reduces to −G(r)rF'(r)=(1−r)^(p−1)≠0. Thus F is squarefree and gcd(F,G)=1, proving HYP-9330 B for these four sequences all p>=7. The actual carry detector therefore fails at every nonordinary rational residue for each of these families.

## 3. Weight two: exact truncated log-partner product

Set α=a/2, β=b/2, α+β=1/2. Over Q[[z]], let f be the 2F1(α,β;1;z) series and g its shifted-parameter first derivative as above (untruncated). Then f and f log z+g solve the second-order equation

    (1−z)θ²f−(z/2)θ f−αβ z f=0.

The logarithm is a formal differential symbol with θ log z=1. The symmetric-square equation is exactly L_3=θ³−z(θ+2α)(θ+1/2)(θ+2β). Indeed writing θ²f=A θf+Bf with A=z/[2(1−z)], B=αβ z/(1−z), the product of any two solutions satisfies
θ³w=3Aθ²w+(θA+4B−2A²)θw+(2θB−4AB)w; expansion gives the stated L_3. Since formal holomorphic solutions at 0 have their coefficients uniquely specified by the θ³ recurrence and constant term, this yields F_full=f². The first log solution is f(f log z+g); its log-free part has constant term zero and satisfies the same inhomogeneous recurrence as the coefficient derivative of the 3F2 shifted series. Uniqueness of that formal recurrence yields G_full=f g. **The marked log-partner factor is part of the identity**, not a consequence of merely knowing a square modulo p.

We now remove the truncation gap, all p>=7. Let m,n in [0,p−1] solve α+m=β+n=0 mod p. As α+β=1/2, their sum is either (p−1)/2 or (3p−1)/2. If the first, truncate f,g at j<p and reduce; by the same two-zero argument their degrees are at most min(m,n), max(m,n) respectively. The product f² and fg have degree≤(p−1)/2<p. The full formal identities through degrees <p therefore give F_p=f² and G_p=fg **as actual polynomial equalities**, not just truncated products.

In the second case use Euler's transform on the second-order equation. Substituting f=(1−z)^(1/2) h gives the hypergeometric equation for parameters 1−α,1−β. The same substitution on the normalized log solution gives g=(1−z)^(1/2) k, where h,k are the new holomorphic and shifted-derivative series with h(0)=1,k(0)=0. This follows directly from the second-order recurrence (or the ordinary Euler transform and its same-equation log companion). The new zero indices are p−1−m,p−1−n and sum to (p−3)/2. Thus after reduction and truncation, h²,hk have degree≤(p−3)/2 and the shared factor 1−z still leaves degree<p. Precisely,

    F_p=(1−z)h², G_p=(1−z)h k.

All coefficients used below p are p-integral; the half-power introduced by Euler also has p-integral coefficients below p, so the characteristic-zero identities reduce coefficientwise. This degree argument includes zero upper-parameter residues resulting from the transform.

In either case the radical of F_p divides G_p, including the simple singular factor 1−z when present. Returning to x and using section1 proves HYP-9330 C (first bullet) for the four weight-two companions at every p>=7. In particular the detector's nonordinary condition V_p(x)=0 holds automatically on every zero, without any CM assumption. This proof does not give the ordinary-prime slope law or identify the complete rational CM survivor sets.

## 4. Exact replay and connections

At each of the 43 primes 7..199, compute the eight integer factorial-ratio sequences directly through 2p−1 using exact factorials. Divide the literal carry differences by p and reduce. For weight one, form F,G after rescaling z=Cx, and compare every coefficient of (1−z)(F²+FθG−GθF) to 1−z^p. 172 family/prime cases, 16,868 carry coefficient checks, 33,736 polynomial coefficient checks, no mismatch. For weight two another 172 family/prime cases, 16,868 carry coefficients, and 172 exact polynomial radical divisibility checks; all agree. These finite checks were independent of the formal equation proof and are not its basis.

Three archive lenses: [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) suggests keeping the exact stopping boundary before comparison; [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) keeps the first carry rather than only scalar mod-p support; [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) indicates the residual term in the finite-field Wronskian. Recent peer [actual tree Laurent unit compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798793317591729) also retains the first correction before passing across prime-power precision. The novel route here is the complementary degree-sum guard under Euler's transform; it makes a formal log-partner comparison legitimate as an entire F_p polynomial calculation.

Remaining: find an equally explicit shifted-parameter or modular-coordinate log-partner comparison for Zagier A–F and the other sporadic symmetric-square families. The proof here closes the hypergeometric B/C subfamilies only. The full HYP-9330, CM detector completeness at arbitrary height, and attractor search are not resolved.
