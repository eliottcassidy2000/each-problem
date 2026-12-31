# Translated nonadjacent causal clock banks: fixed remainder criterion and improved tariff

This follows the peer's translated B_s,B_(s+2),B_(s+5) identity and [the earlier nonadjacent causal inverse](https://github.com/eliottcassidy2000/each-problem/commit/fabd7f8d68374777921596006b043c040c8bcb2b). The aim is uniform sup-norm amplification in horizon and starting mark, with real additional aggregate observations. Nothing here infers primes from a single count row.

Let k=s+1≥1, y=z^k, and P_b(z,y)=Σ_{j=0}^{b−1}z^{j(j−1)/2}y^j, the finite deletion polynomial between omitted-tail clocks at origins s and s+b. Their reindexed subtraction gives P_b(z,z^k)g. For b=2, P_2=1+y. Put
    R_b(z)=P_b(z,−1)=Σ_{j=0}^{b−1}(−1)^j z^{j(j−1)/2}.
Then P_b=R_b+(1+y)K_b, with ||K_b||_1≤b(b−1)/2 as a formal two-variable polynomial: divide y^j−(−1)^j by 1+y.

**Criterion.** A fixed bank of deletion lengths (2,b) has a uniformly bounded polynomial Bézout inverse for every starting k iff R_b has no zero on the unit circle. This characterizes such uniform causal polynomial constructions, not arbitrary restricted-input estimators.

Sufficiency: if R_b has no unit root, factor it into linear factors to obtain a two-sided Laurent inverse with finite ℓ1 norm C_b (finite monomial powers only shift coefficients). Fold its coefficients modulo z^k+1, with sign change every k exponents, obtaining Q_k of degree<k with ||Q_k||_1≤C_b. Absolute convergence ensures Q_k R_b−1=(1+z^k)A_k exactly. For k≥deg R_b, A_k has degree<k, so its two copies in the product are disjoint and
    ||A_k||_1=||Q_kR_b−1||_1/2 ≤(||R_b||_1 C_b+1)/2.
Consequently
    1=Q_k P_b(z,z^k)−[A_k+Q_k K_b(z,z^k)](1+z^k)
is a causal finite polynomial identity, with ℓ1 sum at most C_b+ (||R_b||_1 C_b+1)/2 + C_b b(b−1)/2 for all k≥deg R_b. The finitely many smaller positive k are coprime cases because P_2 has only unit roots and R_b has none; take maximum of their finite gains. Each deletion observation has error at most twice the individual-clock error (shifts preserve sup norm).

Necessity: if ζ on the circle is a zero of R_b, choose ζ_k with ζ_k^k=−1 and ζ_k→ζ (nearest odd k-th phase). At ζ_k the P_2 term is zero, P_b=R_b(ζ_k)→0. Evaluating the Bézout identity at ζ_k shows its coefficient norms cannot be uniformly bounded. If exact common zeros occur for some k the identity itself fails.

## Finite exact closure of 99 nonadjacent pairs

Even b fails: R_b(−1)=0 because its signed term pattern is +,−,−,+ periodically, so at odd k the two polynomials share z+1. For every odd b=5,7,...,201 the criterion passes by an exact characteristic-two certificate. After removing its initial zero power (the j=0 and j=1 terms cancel), R_b has integer constant and leading coefficients ±1. Reduce this polynomial and its reversed polynomial modulo 2. All 99 pairs have gcd=1 in F_2[z]. The same holds for b=3, but the two deleted-tail origins 2 and 3 would be adjacent, so it is not included in the nonadjacent bank. A rational common factor would be monic with odd nonzero constant coefficient after integral primitive normalization, and would retain positive degree after reduction, a contradiction. A unit complex zero is common to the polynomial and its reverse by conjugation. Thus all 99 banks are genuinely uniform in k. The unrestricted assertion for every odd b is an explicit conjecture, not a finite conclusion.

Exact bitset replay for b=3..201 odd:
```python
def gcd(a,b):
    while b:
        while a.bit_length()>=b.bit_length():
            a ^= b << (a.bit_length()-b.bit_length())
        a,b=b,a
    return a
for b in range(3,202,2):
    N=(b-1)*(b-2)//2-1
    a=sum(1<<(j*(j-1)//2-1) for j in range(2,b))
    r=sum(1<<(N-(j*(j-1)//2-1)) for j in range(2,b))
    assert gcd(a,r)==1
```

## A sharper absolute tariff for the minimal b=5 bank

Here R=z−z³+z⁶ and ||R||_1=3. Let C be the ℓ1 norm of its Laurent inverse. C≥1 since R(1)=1. The disjoint-copy bound at k≥6 gives

    2(||Q_k||_1+||A_k+Q_k K_5||_1) ≤ 25C+1.

This improves the earlier 58C+12 presentation from the same folding construction. For k=1,2,3,4,5 the exact rational polynomial inverses Q_k and resulting gain bounds were computed by solving multiplication by R modulo z^k+1:

| k | Q_k | 2(||Q_k||_1+||[Q_k P_5−1]/P_2||_1) |
|---|---|---|
| 1 | 1 | 26 |
| 2 | −(1+2z)/5 | 74/5 |
| 3 | (4−2z+z²)/7 | 122/7 |
| 4 | (z+z²−z³)/3 | 52/3 |
| 5 | z² | 18 |

All also ≤25C+1. This is a guaranteed upper bound, not asserted sharp or optimal among the 99 pairs. To further optimize compare the actual folded inverse norms and signed cancellation of K_b, rather than the triangle-inequality estimate on C alone.

Archive parallels: [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [nonlinear cyclotomic gluing](https://github.com/eliottcassidy2000/math/commit/0cb25e4bcc0cf436bca137f1ac3339d212458efa), [zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c). The exact fixed remainder criterion retains actual origins instead of using an aggregate circular Fourier norm. The physical prime support can independently lower other inverse tariffs, but the present result does not require it.
