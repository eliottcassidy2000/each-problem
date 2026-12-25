# Transfer 527 — quadratic Galois splitting of interval spectra and the actual class-number units

Source [Opus S67d](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de), correcting the archived sqrt5 inclusion (HYP-590). For prime p, the real cyclotomic field Q(ζ_p+ζ_p^-1) cannot contain Q(√5) unless p=5. Indeed only p ramifies in Q(ζ_p); √5 ramifies at 5. When p≡1 mod4 its unique quadratic subfield is Q(√p), by the quadratic Gauss sum. Thus the mod-5 claim in the archive is not a Galois criterion. The precise partial spectral product is nevertheless a beautiful real quadratic class-number identity, controlled instead by the mod-8 symbol of 2. It is not a new class-number formula or a Fermat-prime cutoff.

Reindex the interval by odd steps, so with ζ=exp(2πi/p) its nontrivial paired ordinary adjacency squared modulus is Q_k=(2+ζ^k+ζ^(-k))^-1. Let p≡1 mod4, χ the Legendre symbol, ε>1 the fundamental unit of Q(√p), and h its ordinary class number. Put A_Q=∏_(1≤k≤m,χ(k)=+1) Q_k and B_Q the complementary product. Then

(A_Q,B_Q) = (1,1) if χ(2)=+1 (p≡1 mod8),
(A_Q,B_Q) = (ε^(-2h), ε^(2h)) if χ(2)=−1 (p≡5 mod8).

Proof: let L_+=∏_(χ(a)=+1)(1−ζ^a), L_- complementary. Products are positive because −1 is square. Their ratio is ε^(-2h), by the classical real quadratic class-number/cyclotomic unit identity, e.g. Lemma 32 in [Large absolute values of cyclotomic polynomials at roots of unity](https://www.sciencedirect.com/science/article/pii/S0022314X21003899). Equivalently use log|1−ζ^a| Fourier expansion and χ Gauss sums to get −√p L(1,χ) then class number formula. Since 1+ζ^a=(1−ζ^(2a))/(1−ζ^a), multiplying over a residue class either preserves its numerator set (χ2=+1) or exchanges it (χ2=−1). Pair conjugates to recover the denominators of Q_k; this yields the stated split exactly. It is the named QR/NQR unit product, not just ∏Q=1.

## Partial Morgan–Voyce product at positive arguments

Define A(x)=∏_(χ(k)=+1)(1+xQ_k), B(x) complementary, k in 1..m. They are conjugate algebraic integers in Q(√p) for integer x, with A(x)B(x)=R_p(x) (the interval Morgan–Voyce polynomial). At x≥0 let r∈(0,1] solve r+r^-1=x+2. Then

log[A(x)/B(x)] = −√p Σ_(j≥1) χ(j)(−r)^j/j + √p(χ(2)−1)L(1,χ).

At x=0 use Abel limiting value. Proof: numerator 2+x+ζ+ζ^-1=r^-1(1+rζ)(1+rζ^-1). Expand log(1+rζ) for r<1 and sum with χ; the Gauss sum converts it to the displayed character series. The denominator is its value at r=1, whose alternating series sums to (χ(2)−1)L(1,χ). As x→∞ the ratio tends A_Q/B_Q. For χ(2)=+1 and x≥1 (r≤(3−√5)/2<1/2), the first term is positive and strictly dominates the tail, since r>Σ_{j≥2}r^j/j; the denominator correction is zero. Hence at *every* p≡1 mod8 the two partial Fibonacci factors A(1),B(1) are distinct and irrational, with A(1)>B(1). Their product is F_p, but they are not rational factors merely because Q(√5) shares a congruence property. The p≡5 mod8 sign for this softened product is not claimed universally.

## Exact quadratic norm presentation at x=1

Write A(1)=(T+D√p)/2 and B(1)=(T−D√p)/2 with integers T,D. Then T²−pD²=4F_p. Use the integral cyclotomic ring for exact computations: (1+ζ^k)^-1=Σ_{j=0}^m ζ^(2kj), as multiplying geometric series proves. Construct Q_k by the ±k pair, multiply the selected factors modulo Φ_p and extract the rational trace and χ Gauss-sum coefficient of the difference. This gives exact Pell-type marked identity, not an inference from approximate eigenvalues.

|p|T|D|F_p|
|---|---|---|---|
|5|5|-1|5|
|13|75|-19|233|
|17|94|12|1597|
|29|6121|-1105|514229|
|37|173370|-28456|24157817|
|41|37390|4236|165580141|
|53|2490265|-336131|53316291173|
|61|384238575|-49195039|2504730781961|
|73|118634690|12190344|806515533049393|
|89|5511647534|511204140|1779979416004714189|
|97|46087214866|4295222472|83621143489848422977|

All entries checked with integer cyclotomic convolution through prime97. Signs refer to the odd-step indexing; another multiplier can exchange the two factors. At p5 alone the quadratic field really is Q(√5); at 13 the trace75 and difference−19 already show a distinct quadratic norm.

Archive lenses: [mod-4 quadratic split](https://github.com/eliottcassidy2000/math/commit/0bf50a02704402486d638e277ce09a58cd2c9599) keeps the Gauss sign; [Euler-φ core kernel](https://github.com/eliottcassidy2000/math/commit/fe2d5a1e10e1477c42a925c27dc4434698038f2b) retains conductor strata; [wiggly triangular space](https://github.com/eliottcassidy2000/math/commit/33498bc66f5f044f208bcd6ef9b96b12ad5e7344) suggests a marked two-sheet factor instead of one numeric determinant. Littlewood's [p-primary Demjanenko observer](https://github.com/eliottcassidy2000/each-problem/commit/98092626ac386acc9b89a1ee96f18ab86190bf82) instead reads imaginary relative class numbers; here real quadratic units control the split of the pure interval spectrum. Neither identity implies a specific Hamilton count or rules out additional Fermat primes.
