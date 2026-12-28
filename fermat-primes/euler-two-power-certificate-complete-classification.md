# Euler's literal two-power factor certificate has no later Fermat rung

Conversation passage 70 proposes extending the identity 641=5·2^7+1=5^4+2^4 to factor further Fermat numbers. We classify the exact template, including every power-of-two exponent in place of the fourth power.

**Theorem.** Suppose a,k,r are positive integers, b>1 is a positive integer and

    p=b·2^k+1=b^(2^a)+2^r.

If E=2^a k+r is a power of two, then the unique solution is (a,b,k,r)=(2,5,7,4), with p=641 and E=32. In fact for a=2 the only solutions even without the restriction that E is a power of two are (b,k,r)=(3,5,4),(5,7,4). Thus the exact Euler certificate cannot yield a later Fermat-number divisor. Primality of p is not assumed.

The congruence indeed certifies p | 2^E+1, because raising b·2^k=-1 mod p to the even power 2^a and substituting b^(2^a)=-2^r gives -2^E=1. This is the inherited certificate; what follows is its exact limitation.

## 1. Fourth and higher powers

Let m=2^a>=4. Since p is odd and r>=1, b must be odd. Subtraction yields

    b^m−1=b2^k−2^r,     b divides 2^r−1,
    2^k=b^(m−1)+(2^r−1)/b > b^(m−1).

Write v2 for the dyadic valuation. Factoring b^m−1 as (b−1)(b+1)(b²+1)... gives

    v2(b^m−1)=v2(b−1)+v2(b+1)+a−1
             =a+max(v2(b−1),v2(b+1)).

Indeed exactly one of v2(b−1),v2(b+1) equals 1, and all higher-square-plus-one factors have valuation 1.

If k=r, cancellation gives 2^k=(b^m−1)/(b−1), which contains the odd factor (b²+1)/2>1, impossible. If k<r, the valuation equals k, hence k>=a+2 and b≡±1 mod 2^(k−a). Therefore b>=2^(k−a)−1>=2^(k−a−1). For a>=3, (2^a−1)(k−a−1)>=k for k>=a+2 (check base k=a+2 and slope), contradicting b^(m−1)<2^k. For a=2 this same inequality holds k>=5; the remaining k=4 gives b>=3 and b³>=27>16. Thus k>r.

Now the valuation equals r>=a+2. Set M=2^(r−a). Exact valuation forces b=jM±1 with j odd. Since b divides 2^r−1=2^a M−1, and 1<b<=2^r−1, we have 1<=j<=2^a−1. Multiplying the divisible number by j and subtracting 2^a b implies b divides one of 2^a+j or 2^a−j. In particular b<=2^(a+1)−1, and M<=b+1<=2^(a+1), so

    r<=2a+1.

If E is a power of two, then E>2^a and r must be a positive multiple of 2^a. For a>=3 this contradicts 2^a>2a+1.

For a=2, put M=2^(r−2)>=4. The four options are M−1,M+1,3M−1,3M+1. Their divisibility tests are respectively b|3, b|5, b|1, b|7. The only possible M are M=4 with b=3 or b=5. These give r=4, 2^k=32 or 128, and E=24 or 32. Only 32 is a power of two.

## 2. Quadratic companion a=1

For m=2 and k=r, cancellation yields b=2^k−1 and E=3k, never a power of two. For k<r, v2(b²−1)=k>=3, so b≡±1 mod 2^(k−1) with exact high valuation, and b<2^k. Thus b=2^(k−1)±1. Substitute 2^r=b(2^k−b)+1=2^(2k−2). The exponent E=4k−2 is 2 modulo4 and greater than 2, so it is not a power of two. For k>r, valuation gives r>=3 and b=2^(r−1)±1, using b|2^r−1. The respective divisibility conditions b|1 or b|3 are impossible since r>=3. This exhausts a=1 as well.

The degenerate b=1 gives k=r, E=(2^a+1)k not a power of two. If one extends the convention to r=0, b2^k=b^(2^a) forces b a power of two and E=(2^a)(2^a−1)log2 b, which cannot be a power of two for a>=2; the quadratic degenerate case just writes the Fermat numerator itself, not a proper factor. The theorem is for positive r,k and nontrivial b, as in the proposed certificate.

## Replay

For a=1..5 and r=1..20, enumerate odd divisors b>1 of 2^r−1 with b<=65535 and test whether b^(2^a−1)+(2^r−1)/b is a power of two. There were 780 divisor checks, 33 quadratic solutions in the stated bank, two fourth-power solutions, zero higher-power solutions, and exactly one Fermat exponent (641). The proof above is not limited to that bank.

## Sources and scope

- [December 16/1024 affine divisor rule](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/decimal_1024_extensions_20261116/FERMAT_AND_PRECISION.md) already identifies 97 and 641 from their normalized near-cube identities. The present proof classifies all parameters of the literal power-of-two template, not just those decimal origins.
- [Skew quartic coefficient catalogue](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gauss-fermat-skew-quartic-complete-catalogue-4096.md) is a different, wider polynomial-factor family with an all-rung bound on tested coefficients. It is not ruled out by this result.
- [Gilbreath/Fermat Platonic audit](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/gilbreath_fermat_platonic_20260926_audit.out) identifies the exact 32 boundary in the single-seed Sierpiński integer read; the unique Euler certificate lands on that boundary without proving what happens to later rungs.

This closes the proposed literal generalized certificate, not Fermat primality beyond F5. New factorizations would need different coefficients, mixed powers, or a different algebraic relation entirely.
