# S655: exact primitive cotangent-square shell, ramification and digit loss

The [actual archive code](https://github.com/eliottcassidy2000/math/blob/853b7b59f580d9c3ae8e825bfb1e8e9976d6716d/04-computation/lrc_sin_cos_parity_carrier_s655.py) tests the full odd-clock product of cotangent squares numerically, observing that the scalar 1/C forgets gcd shell labels. The complete primitive shell has a particularly simple integral polynomial and finite-prime reduction law.

## Exact primitive polynomial

For odd C>1 put d=φ(C)/2, ζ=e^(2πi/C). Let Ψ_C(Y) be the monic integral minimal polynomial of ζ+ζ^(-1), degree d. Its roots are y_k=2cos(2πk/C) on unit labels k mod C up to sign; Φ_C(Z)=Z^d Ψ_C(Z+Z^(-1)). Define

P_C(X)=(X+1)^d Ψ_C(2(X-1)/(X+1)).

Its roots x_k=(2+y_k)/(2-y_k)=cot²(πk/C) have the same rational field degree d, since the map between x and y is rational invertible. Thus P_C is irreducible over Q of degree d. It is integer and primitive: leading coefficient Ψ_C(2)=Φ_C(1), constant Ψ_C(-2)=(-1)^d Φ_C(-1)=(-1)^d (for odd C>1, Φ_C(-1)=1). By the classical cyclotomic value at 1 (also obtained by induction from C=∏_{m|C,m>1}Φ_m(1)), the leading coefficient is p if C=p^a, otherwise 1.

Hence the exact primitive shell product is 1/p at any odd prime-power conductor, and 1 at all other odd conductors. Every root at a non-prime-power conductor is an algebraic unit (monic integral polynomial, unit constant). Grouping the full half-product by exact order gives ∏_{m|C,m>1} 1/Φ_m(1)=1/C, explaining the archived scalar collapse. At C=27, the three shell products of orders 3,9,27 are each 1/3; C=125 has orders 5,25,125 each 1/5.

## Primewise reduction law

For odd prime p write C=p^a m, p∤m. If a>=1 and m>1,
Φ_C(Z) ≡ Φ_m(Z)^{φ(p^a)} mod p,
from Φ_C(Z)=Φ_m(Z^(p^a))/Φ_m(Z^(p^(a-1))) and Frobenius. Substitute the Laurent trace formula: d_C=φ(p^a)d_m, so Ψ_C≡Ψ_m^{φ(p^a)} (substitution into Z+Z^(-1) is injective on polynomials). Applying the same fractional-linear substitution yields the exact integer-coefficient congruence
P_C(X) ≡ P_m(X)^{φ(p^a)} mod p.
Thus the reduced primitive shell loses its p-power conductor as a repetition multiplicity, but retains the coprime conductor polynomial.

If m=1, Φ_C(Z) ≡ (Z-1)^φ(C) mod p, hence Ψ_C(Y)≡(Y-2)^d from (Z-1)^2/Z=Z+Z^(-1)-2. It follows that P_C≡(-4)^d mod p, a nonzero constant. The normalized reciprocal polynomial (-1)^d X^d P_C(1/X) is monic Eisenstein at p: every nonleading coefficient is divisible by p, and constant term is ±p. All roots x_k have normalized p-adic valuation -1/d. This separates the 3-power and 5-power shells without numerical comparison: at 27, d=9 and v_3=-1/9; at 125, d=50 and v_5=-1/50.

At p=2, C odd, P_C≡(X+1)^d mod2, because Ψ_C(0)≡Ψ_C(2)≡1 mod2. For odd p not dividing C, the primitive C-th roots are distinct mod p, their trace pairs coincide only for inverse roots ((z-w)(1-1/(zw))=0), and the fractional-linear transform is invertible away from y=2 (absent since ζ≠1). Thus the mod-p primitive polynomial is separable.

There is also an exact discriminant transport. Since x_i-x_j=4(y_i-y_j)/((2-y_i)(2-y_j)) and leading coefficient equals ∏(2-y_i), all denominators cancel in the polynomial discriminant:
disc(P_C)=4^{d(d-1)} disc(Ψ_C).
This is an exact conductor read with the degrees and denominator defect kept, not simply a scalar identity or a trigonometric proof of LRC.

## Integer replay without cyclotomic library

For odd C, the imaginary part of (cot θ+i)^C gives the full half-clock polynomial
F_C(X)=sum_{j=0}^{(C-1)/2} (-1)^j binom(C,2j+1) X^{(C-1)/2-j}.
It vanishes when θ=πk/C; leading C and degree (C−1)/2 fix the normalization. Therefore F_C=∏_{m|C,m>1} P_m. Divide exact integer polynomials for proper divisors in increasing conductor order, establishing a direct compiler. At C=27 this gives
3X^9−297X^8+6156X^7−37044X^6+87642X^5−87390X^4+37212X^3−6084X²+315X−1.
At C=15 the primitive polynomial is X^4−28X³+134X²−92X+1; it is monic and all roots are units.

Exact BigInt replay through odd C<=201 checked 250 reductions (odd primes dividing C and the p=2 condition), using the following pseudocode:
```
P = empty map
for odd C in [3,201]:
    f = binomial full half-clock polynomial
    for proper divisor m>1 of C:
        f = exact integer polynomial quotient f/P[m]
    P[C] = f
    test reduction mod 2 against (X+1)^degree
    for prime p|C:
        write C=p^a m
        if m=1:
            test leading coefficient p and all nonconstant
            coefficients zero modulo p
        else:
            test f modulo p and P[m]^(p^(a-1)(p-1)) modulo p
```

Three archive lenses: [prime determinant tariff](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [signed Frobenius clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md), [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10). [Shannon's rank conductor product](https://github.com/eliottcassidy2000/each-problem/commit/5c448acc69d5e3426a9a6eb6aceca46b054793f6) separates two Smith summaries in a local integral; here a conductor factor collapses to multiplicity but the coprime shell remains. The 27/125 comparison is exact local-field arithmetic, not a geometry or LRC14 proof.