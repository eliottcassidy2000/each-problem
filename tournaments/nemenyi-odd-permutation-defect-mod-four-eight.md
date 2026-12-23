# Beyond the mod-2 collapse: exact mod-4 and mod-8 odd permutation defect spectra

Chronological replay kind-pasteur:2026-10-27:S6, [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/mod2_collapse_collatz_strategy_audit_20261027.md). It recovers S65's orientation-defect polynomial and the owner's mod-2 collapse for every odd-order permutation. The exact next two precision levels reveal when the orbit multiset first starts to reappear.

Let L_i be the unordered-pair orbit lengths of an odd-order vertex permutation, so all L_i odd and all endpoint-return signs +1. Divide the original enumerator by 2^(number of pair orbits), as an EXACT integer polynomial before reducing. With x=z² write

    f_a(x)=sum_j binom(2a+1,2j)x^j,   a_i=(L_i-1)/2,
    F(x)=product_i f_(a_i)(x),   A=sum_i a_i.

## Theorem

For all choices of nonnegative a_i,

    F(x) = (1+x)^A                         mod 2,
    F(x) = (1+3x)^A                        mod 4,

and when A>=2,

    F(x) = f_A(x)+4 B (x²-x)(1+x)^(A-2)    mod 8,
    B=sum_(i<j) a_i a_j mod 2.

Thus the collapse to a single total exponent survives through precision four. Modulo eight a new bit appears, exactly the parity of binom(t,2) where t counts pair orbits of length 3 mod4. When A<2, F=f_A exactly and no extra bit is needed. The bit is genuinely observable modulo eight because (x²-x)(1+x)^(A-2) is a nonzero polynomial over F2.

### Proof

Put x=z² and expand

    f_a(z²)= [(1+z)(1+x+2z)^a+(1-z)(1+x-2z)^a]/2.

Even powers of 2z from the two terms survive with factor one; odd powers survive with an extra z. Modulo eight only j=0,1,2 matter:

    f_a(x)=(1+x)^a + 2 a x (1+x)^(a-1)
                    + 4 binom(a,2)x(1+x)^(a-2)  mod 8,

where terms with zero coefficient are omitted before interpreting exponents. Modulo four this is also the binomial expansion of (1+3x)^a. Multiplying the mod-eight expansions gives the second-order contribution

    4 [sum_i binom(a_i,2)x + sum_(i<j)a_i a_j x²](1+x)^(A-2).

Compare with the expansion at a=A and use binom(A,2)=sum binom(a_i,2)+sum_(i<j)a_i a_j. This proves all claims.

## A literal equal-order permutation separation

At n=8 take vertex cycle types (7,1) and (5,3). The pair-orbit multisets have respectively

    (7,7,7,7) and (3,5,5,15).

Indeed pairs inside a vertex cycle of odd length l have (l-1)/2 orbits of length l, and cross-cycle pairs have gcd lengths worth of orbits of length lcm. Both types have FOUR pair orbits and A=12, so the integer-normalized polynomials have identical mod2 and mod4 profiles. But their t-counts are 4 and 2, with binom(t,2) even and odd respectively. They are distinguished by 4(x²-x)(1+x)^10 modulo eight. The example retains the same n and the same normalization, so the difference is not a side effect of comparing different dimensions or denominators.

This exact three-bit progression connects the old mod-two orientation defect with S64's absolute-residue precision (divide before reduction, never after truncation), and the S58 component Euler product with the two-orbit mixed mark. It also parallels the received A000568 four-bit Mersenne selector: a lower modulus may genuinely erase a contribution that the next bit detects. There is no asserted equivalence between these two modular invariants, nor do the modulo-two toggles become legal native tournament operations.
