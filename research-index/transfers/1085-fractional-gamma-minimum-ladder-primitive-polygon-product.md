# Transfer 1085 — the Gamma minimum is approached monotonically, and primitive polygon products detect prime powers

Source [Kind-Pasteur March 22 S20bd](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), index 821, raw 822. The archive numerically minimizes K(b)=Γ(1/b)^b, explores golden-ratio and complex bases, and notices the large-b Euler correction. Its script overflows at b=1000 before the final reflection test. We supply a finite-to-limit theorem and a precise polygon product. The preceding transfers distinguish actual comparison probabilities from the correlated permutation-color model; no noninteger alphabet is assumed.

## 1. A unique minimum, with exact rational certification

Put a=1/b>0. Let g(a)=log Γ(a), h(a)=a g'(a)−g(a). Then log K(1/a)=g(a)/a and derivative h(a)/a². Since g''(a)=Σ_(j≥0)(a+j)^−2>0, h is strictly increasing. At a=1 h=−γ<0; at a=2 h=2(1−γ)>0, so there is exactly one root a_*, between 1 and 2. The corresponding b_*=1/a_* is the unique global minimum; on the actual probability domain b≥1 the minimum is instead at b=1. The source's putative optimum lies outside that probability domain.

To certify the numerical value without evaluating Gamma at huge arguments, the finite Euler product gives
h_k(a)=log a−1+Σ_(j=1)^(k−1){log(1+a/j)−a/(j+a)},
h(a)=lim_k h_k(a).
For q(x)=log(1+a/x)−a/(x+a), q(x)>0 and q'(x)<0. Its tail integral from k to infinity equals a−k log(1+a/k). Thus
h_k(a)+a−k log(1+a/k) ≤ h(a) ≤ h_k(a)+a−k log(1+a/k)+q(k).
Exact fixed-point interval replay at k=10000, scale 10^18 gives:
- a=1.3766108: h in [−176069947708,−166595970111]/10^18;
- a=1.3766111: h in [257149426578,266623408304]/10^18.
To repeat the integer certificate, for rational u≥1 use t=(u−1)/(u+1); sum 20 terms 2 t^(2j+1)/(2j+1), j=0..19, rounding each down/up at scale 10^18. Add the upper tail 2t^41/[41(1−t²)], rounded up. Use directed bounds for the rational fractions and the integral endpoints. This proves 1.3766108<a_*<1.3766111. Approximate b_*≈0.7264216682, K(b_*)≈0.9179235352. The bracket is the certificate; the quoted approximations are not additional rigorous enclosures.

## 2. The finite coefficient minima form a strict ladder

For f_a(k)=(a)_k/k! and k≥1, define the exact finite proxy
F_k(b)=k^(1−b) f_(1/b)(k)^(-b).
For fixed b>0, F_k(b)→K(b). Writing a=1/b, its logarithm is log k+g_k(a)/a, with
g_k(a)=−log a−Σ_(j=1)^(k−1) log(1+a/j).
Then a g'_k−g_k=h_k as above, and derivative h'_k=a Σ_(j=0)^(k−1)(a+j)^−2>0. At a=1 h_k(1)=log k−H_k<0, and h_k→+infinity as a→infinity for fixed k. Thus a_k>1 uniquely minimizes the finite proxy. Moreover
h_(k+1)(a)−h_k(a)=q(k)>0,
so a_k strictly decreases, b_k=1/a_k strictly increases, and their limits are a_* and b_* (local uniform convergence on compact a-intervals from the positive O(a²/j²) summands). In particular the initial minimizer is b_1=1/e, with F_1(b_1)=e^(−1/e).

The minimum values also strictly increase. Indeed log F_(k+1)(1/a)−log F_k(1/a)=log(1+1/k)−(1/a)log(1+a/k)>0 whenever a>1, by strict concavity of log. Evaluate at the next optimum a_(k+1)>1 to compare to the previous minimum. Uniform convergence gives the limit K(b_*).

Quantitatively, uniformly on a compact neighborhood of a_*, q(j)=a²/(2j²)+O(j^−3); hence h(a)−h_k(a)=a²/(2k)+O(k^−2). The mean-value theorem and h'(a_*)=a_*ψ'(a_*) give
a_k=a_*+a_*/[2k ψ'(a_*)]+O(k^−2),
b_k=b_*−1/[2k a_* ψ'(a_*)]+O(k^−2).
The log-Gamma ratio expansion, equivalently the uniform finite Euler product tail, gives
log F_k(b_k)=log K(b_*)−(a_*−1)/(2k)+O(k^−2).
Rounded replay (k,b_k,min): 1,.36787944,.69220063; 2,.54565869,.81420903; 3,.60690597,.85203731; 10,.69133802,.89982637; 100,.72295428,.91618668; 1000,.72607537,.91775060; 10000,.72638704,.91790625. These are approximate displays of the rigorously monotone sequence. Unlike the archive's direct power evaluation, no overflow is needed.

## 3. The large-base Euler tariff is monotone

R(b)=K(b)/b^b=exp[b log Γ(1+1/b)]. The function x↦log Γ(1+x) is strictly convex and vanishes at zero. Its secant slope is strictly increasing in x>0, so R strictly decreases as b increases, to e^−γ from above. At b≥1 its exact alternating log expansion yields
ζ(2)/(2b)−ζ(3)/(3b²) ≤ log R(b)+γ ≤ ζ(2)/(2b).
(The series is the log of Euler's Gamma product; alternating bounds apply since the absolute terms decrease for b≥1.) This sharpens both the archive's initial incorrect equivalence K∼b^b and its later corrected K∼e^−γ b^b. Convexity also proves the direction of approach without truncation.

## 4. What a polygon actually determines

For b>1 let b'=b/(b−1), so 1/b+1/b'=1. Euler's reflection identity gives
K(b)^(1/b) K(b')^(1/b')=π/sin(π/b).
The unique positive self-dual b is 2. The golden ratio φ is paired not with itself but with φ², since 1/φ+1/φ²=1. Thus the arc/chord gives a paired Gamma product, not K(b) individually.

The primitive polygon product has an exact cyclotomic correction. For integer q≥2 define P(q)=product_(1≤r<q, gcd(r,q)=1) Γ(r/q). Pair r with q−r (the formula works also at q=2) and square the product:
P(q)^2=(2π)^φ(q) / product_primitive |1−exp(2π i r/q)| = (2π)^φ(q)/Φ_q(1).
Consequently
P(q)=(2π)^(φ(q)/2)/sqrt(p) if q=p^e is a prime power,
and P(q)=(2π)^(φ(q)/2) otherwise.
Here Φ_q(1) is p on prime powers and 1 otherwise; induct from ∏_(d|q,d>1)Φ_d(1)=q. This is precisely the denominator of [Hardy/Fermat's primitive cotangent norm](https://github.com/eliottcassidy2000/each-problem/commit/fd91b9cce013f5ff62d0d0a1d3607ca266074f31), and complements its additional doubled-odd-prime-power distinction. The full residue product (grouping primitive divisors) is (2π)^((q−1)/2)/√q, so discarding the primitive label loses the distinction. Equivalently the weighted product of generalized constants K(q/r)^(r/q) equals P(q). For instance q=3 gives 2π/√3, q=4 gives 2π/√2, q=6 gives 2π, q=12 gives (2π)^2. This is a literal polygon/Gamma dictionary but does not prove a tournament counting law or constrain Fermat-prime existence.

The complex expression K(b)=exp(b log Γ(1/b)) requires a logarithm branch. In a small positively oriented loop around b=−1/m for positive integer m, Γ(1/b) has a simple pole, so log changes by −2πi and the continued germ is multiplied by exp(−2πi b). Thus it is not a globally single-valued meromorphic interpolation on the punctured complex base plane. The source's real positive definition is unaffected.

## Three archival lenses

- [Thorin two-probe atomless edge](https://github.com/eliottcassidy2000/math/blob/77201255067c0c01c93e956d2e57c62fa490b8ab/research/thorin-two-probes-log-singular-atomless-edge.md): the strict convex Gamma secants survive cancellation of a linear log cutoff; here the same strictness pins the only stationary point.
- [Fractional information bases](https://github.com/eliottcassidy2000/math/blob/77201255067c0c01c93e956d2e57c62fa490b8ab/research/parity-gaussian-local-rate-fractional-information-bases.md): actual fractional parameters require an explicit distribution with marginals verified. The permutation-color model of transfer 1083 supplies such an interpretation only for b≥1; an averaged alphabet size alone does not.
- [Gamma-shape Stieltjes flow and moving lower Hankel boundary](https://github.com/eliottcassidy2000/math/blob/77201255067c0c01c93e956d2e57c62fa490b8ab/01-canon/theorems/THM-3051-stieltjes-multiplier-gamma-flow-and-moving-lower-hankel-boundary.md): formal adjacent parameter identities cannot certify every physical transition. The finite proxy above tracks the precise root and its translation rather than extrapolating parameter names.

Supporting index searches for the exact gamma fractional minimum returned no duplicate; the cotangent norm is a separately checked peer result. Next question: can a primitive *marked* coefficient analogue retain whole residue-class information rather than only the reflection-product norm? No open number-theoretic conjecture is resolved by this identity.
