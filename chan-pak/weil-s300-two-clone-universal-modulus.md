# S260 transfer: exact universal congruence modulus between TWO transitive clone sizes

2026-12-30. Inherited [S260 strong test family and prime/Carmichael classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session260_quasiperfect_chanpak_20261111/bridges/RESEARCH.md) compares clone size m to 1 modulo m. Here we compare any two distinct positive sizes, modulo every modulus, including prime powers. The extra dyadic bit is a physical skeleton symmetry rather than a scalar Frobenius congruence.

Write h_v(k)=H(T[v<-TT_k]), 1<=m<n, d=n-m. Let G(m,n) be the gcd of h_v(n)-h_v(m) over all finite rooted strong tournaments. The same gcd results over ALL rooted tournaments.

**Theorem.** G(m,n) is positive and its prime valuations are exactly
```
p odd:
  v_p(G)=0                           if (p-1) does not divide d;
  v_p(G)=min(m, 1+v_p(d))            otherwise.
p=2:
  v_2(G)=min(m,2)                    if d odd;
  v_2(G)=min(m,3+v_2(d))             if d even.
```
Thus universal Hamilton clone equivalence modulo D holds iff D divides this integer. In particular odd size differences always have universal modulus at most4, and for m>=2 it is exactly4. For m=1 we recover product of all primes p with p-1|d (squarefree). For positive even d this support is the classical von Staudt–Clausen denominator of B_d; physical clone equivalence adds the p-adic valuation factors and an extra binary bit. The theorem does not require Bernoulli theory.

## Proof

Put F_r(k)=r!S(k,r), including F_r(k)=0 for r>k. A path with r clone runs has a skeleton coefficient a_r. The r-1 intervening distinct named excursions v -> ... -> v can be freely permuted, hence (r-1)! divides a_r (including the case r=1). Since F_1(k)=1, all h differences are multiples of the gcd of
```
w_r=(r-1)! (F_r(n)-F_r(m)), 2<=r<=n.
```
Conversely the actual strong interleaved alternating test objects T_r of S260 have a_r=(r-1)! and a_s=0 for s>r. The h differences on these objects are unit lower triangular integer combinations of the w_r (divisibility just established), so their gcd is exactly the gcd of w_r. This already gives an all-size finite test of order 2n-1. For the sharp prime-specific bound use the following.

For j>=0 set f(j)=j^n-j^m. The differences F_r(n)-F_r(m)=Delta^r f(0). Newton inversion recovers f(j) from these differences. For p odd, the least valuation of f(j) is zero if p-1 does not divide d (a primitive unit residue witnesses it). Otherwise for units j, Fermat plus lifting the exponent gives at least 1+v_p(d); for j divisible by p, v_p(f(j))>=m, equality at j=p. Among units j=p-1 attains 1+v_p(d) since d is even and v_p((p-1)^2-1)=1. Thus the minimum is as claimed for p odd. All w_r meet it; conversely if all w_r through r=p vanish modulo a higher power, the leading factors (r-1)! are p-units there. Newton inversion forces the same for f(j), j<=p, contradicting the witness just given. Terms r>n, if any, are zero. The strong carrier needs at most order 2 min(p,n)-1 for a prime-specific failure.

For p=2, F_2(n)-F_2(m)=2^n-2^m has exact valuation m. For odd j the minimum valuation of f(j) is e=1 if d odd, e=2+v_2(d) if d even, attained at j=3 by LTE. Every even j has valuation >=m (f(0)=0). Thus every w_r r>=3 has valuation >=1+min(m,e). Together with r=2 this gives lower bound min(m,e+1). If m<=e+1, r=2 attains it. If m>e+1 then w_3=2(3^n-3^m-3(2^n-2^m)), so its valuation is e+1 because the 2-power difference has larger valuation. This proves equality. Just C3 and the 5-vertex T_3 suffice at 2. Without physical excursion permutation factor the gcd of f(j) would instead have dyadic valuation min(m,e). This is exactly an extra bit when m>e.

## Controls

An integer-only dense bank of 4,950 distinct size pairs 1<=m<n<=100 confirmed the formula. Compute F_r(0)=[1] and F_r(k)=r(F_r(k-1)+F_{r-1}(k-1)), with missing entries zero; iterate gcd of w_r. Examples G(1,13)=2730, G(3,6)=4, G(8,10)=48, G(9,21)=131040. The last example uses the full 5,7,13 support with odd valuations and the extra dyadic factor.

The prior [weighted context-jet theorem](https://github.com/eliottcassidy2000/each-problem/commit/2098f7275deafd28670a7ad2763d834055963abd) supplies the same physical triangular basis; the new step is the all-prime evaluation of the gcd and the exceptional 2-adic bit. The peer [all-type marked socle quotient law](https://github.com/eliottcassidy2000/each-problem/commit/efa44592a9712825bbe91450e06a7ab48e22e049) is a useful contrast: arbitrary group type need not be split, while the present universal congruence uses only literal path skeletons. Scope: universal one-mark, transitive module Hamilton count only. This is not universal profile equivalence, exact integer realization, or Chan–Pak.
