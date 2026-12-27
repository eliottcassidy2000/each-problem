# Transfer 1015 — exact odd-modulus period of every weighted anti-succession count

Archive index 751 (raw 752), [Opus S116](https://github.com/eliottcassidy2000/math/commit/c6814dea8abefeb3f3703d664b4d48a88343a9aa). Write D_n(q) for the sum of q^(forward unit successions) over permutations with no reverse unit succession. The W of this session is D_n(2). Counting compatible pairs of spanning paths in a uniform tournament yields W/n! = E H²/(E H)² exactly: fix the first order, relabel the second relative to it, discard opposite arcs, then every common arc doubles the completion probability compared to independent path events. In particular W−n! = 4^(n−1) Var(H)/n!, not the reciprocal normalization printed in the archive. The displayed OCR expression is correct with the average conditional variance as its numerator. The previous passes 1012–1013 addressed q=2, including surprise prime 131. This pass establishes the full weight-dependent period, including colliding poles.

## Theorem

For every integer q, odd prime p and a≥1, let c=q−1, and define

```text
L = 2                         if p divides c,
L = lcm(2, ord_Fp*(c))        otherwise.
```

The sequence D_n(q) modulo p^a has **least eventual period exactly p^a L**. The same holds for D_n(q)−n!, because n! vanishes eventually modulo p^a. In particular q=0,1,2 all have period 2p^a, but for other q the multiplicative order can enlarge the clock. For an odd composite integer modulus, the least eventual period is the lcm of these prime-power periods by CRT. Nothing here asserts a particular residue is zero.

### Proof: finite rational chart

Use the exact [run contraction and primitive recurrence](https://github.com/eliottcassidy2000/math/blob/9f9c8769bdcc0b204ec05f739241d2561eda4581/research/ramanujan-anti-succession-factorial-transform-primitive-recurrence-exceptions.md):
```text
sum D_n(q) z^n = sum_(j≥0) j! T(z)^j
T(z) = z/(1-cz)+z/(1+z)−z = z(1+c z²)/[(1-cz)(1+z)].
```
All identities are formal. Mod p^a only finitely many j matter, up to the first J with v_p(J!)≥a.

A rational generating function over Z/p^aZ with denominator constant coefficient 1 gives an eventual period M precisely when multiplying by 1−z^M makes its power series a polynomial. We use this both for proving an upper period and excluding its proper divisors.

### Upper period, separate and colliding poles

If q is a p-adic unit, the linear denominators 1+z and 1−cz are comaximal because (1−cz)+c(1+z)=q. If c is a unit, expand T^j into a polynomial and partial fractions with integral p-adic coefficients, each denominator power at most j (no p denominator is needed, since q,c are units). If c is not a unit, (1−cz)^(-j) is polynomial modulo p^a and only the 1+z partial fractions remain, again of order at most j. In either case the tail is a sum of coefficients of j! (1−uz)^(-s) with s≤j and unit u=-1 or c, i.e. j! u^n binom(n+s−1,s−1), with constant multipliers.

Take M=p^a L. Unit u satisfies u^M≡1 mod p^a (lift u^L≡1 mod p). For k≥1, v_p(binom(M,k))≥a−v_p(k) whenever the binomial is nonzero, by binom(M,k)=M/k·binom(M−1,k−1). Vandermonde therefore makes the difference of the binomial polynomial after shifting by M divisible by p^(a−floor(log_p(s−1))) when the exponent is positive. Multiplying by j! pays the missing valuation, since v_p(j!)≥floor(log_p(s−1)). A term with s=1 has a constant binomial polynomial and is immediate. Thus M is an eventual period.

If p divides q, the two poles coincide modulo p. Do not divide by q. Instead put w=1+z and expand
```text
T(z)=T0(z)+sum_(r≥1) q^r z^(r+1)/w^(r+1),
T0=z(1-z)/w.
```
A contribution of total q-degree r to j!T^j has integral numerator and pole order at most j+r at w=0, with valuation at least v_p(j!)+r. Here v_p(j!)+r≥floor((j+r)/p)≥floor(log_p(j+r−1)) whenever j+r≥2; for j+r=1 there is again no binomial difference. The same Vandermonde argument with u=-1 applies term by term after dropping r≥a. This gives period 2p^a, exactly the claimed M as c≡−1 mod p.

### Lower period modulo p

The j=p−1 term has a pole of exact order p−1 at z=-1: the residue of T in parameter w is -1 when q is a unit and -2 when q≡0 mod p, both nonzero. Its coefficient (p−1)! is nonzero, and no smaller j cancels it. If c is a unit and q is a unit, there is also a distinct exact order p−1 pole at z=c^(-1), for the same reason. If c≡0 mod p there is no second pole, and when q≡0 the poles coalesce but the surviving residue is -2. For odd p, a zero of 1−z^M at a nonzero field element has multiplicity p^(v_p(M)) when it exists. Therefore a period modulo p must contain p, must be even, and must be divisible by ord(c) when c is a nonzero residue. The established upper period pL is exact.

### Lower period at every higher precision

For a≥2, any smaller period must divide M and be a multiple of pL, so it suffices to rule out P=M/p=p^(a−1)L.

In the local Laurent expansion at w=1+z=0, consider the coefficient of w^(-(p−1)) in
```text
(1−z^P) sum_(j<J) j!T(z)^j.
```
Since P is even, 1−z^P=1−(1−w)^P. Its coefficient of w^k is (-1)^(k+1)binom(P,k), for k≥1. In particular v_p(binom(P,p))=a−2, because P/p has valuation a−2 and binom(P−1,p−1)≡1 mod p (the latter follows by reducing each factor in its factorial product).

In the separated-pole chart all Laurent coefficients of T have integral p-adic coefficients, and the pole order of T^j is j. In the colliding-pole chart a q-degree r term has pole order ≤j+r, valuation ≥v_p(j!)+r. The following argument includes the separated chart as r=0. A contribution to w^(-(p−1)) needs j+r≥k+p−1; to survive modulo p^a it also needs v_p(j!)+r≤v_p(k), by the binomial valuation bound with P.

- If p does not divide k, then j+r≥p, so v_p(j!)+r≥1 and it cannot survive.
- If k is divisible by p but k>p, then floor((j+r)/p)≥floor((k+p−1)/p)>v_p(k). Indeed for v_p(k)=1 the lower bound is ≥2, and for v_p(k)≥2 it is at least p^(v_p(k)−1)>v_p(k), for p odd. Again impossible.
- For k=p, survival requires j+r≥2p−1 and v_p(j!)+r≤1. The unique choice is r=0, j=2p−1. (If r≥1, r=1 would need j≥2p−2, whose factorial already contributes a p; if r=0 then j≥2p has at least two p factors.)

Thus exactly one highest-pole term survives: binom(P,p)(2p−1)! times the residue of T (or T0) to power 2p−1. Its valuation is (a−2)+1=a−1. It is nonzero modulo p^a. The local expansion in the colliding case is taken after the finite q-expansion, so this argument does not invert a nonunit q. No polynomial can have this negative Laurent coefficient. Hence P fails, and the least eventual period is M.

The divisibility of a least eventual period into any other eventual period follows from the gcd period law on a sufficiently late tail; applying it to M and to the hypothetical smaller period justifies the reduction to P.

## Exact replay

Computed the coefficients of the truncated finite rational chart using the recurrence for each power T^j:
```js
// old = coefficients of T^(j-1), next = of T^j; c=q-1.
for (let n=1;n<=N;n++) {
  next[n]=mod(old[n-1]+(n>=3?c*old[n-3]:0)
             +(c-1)*next[n-1]+(n>=2?c*next[n-2]:0),p**a);
}
```
Sum j!·next[n] modulo p^a, starting at T^0=1; stop when j! vanishes. 109 unit-q cases across p=3,5,7,11,13, a=1,2,3 and q=-2,...,6 (period cap 20000) passed exact periodicity and all prime-divisor reductions of M. Another 48 cases q=0,p,-p,2p at p=3,5,7,11, a=1,2,3 passed, including nontrivially colliding poles. Tested two full periods beyond 6J with an extra tail, max tested period 13310. Examples: q=4,p=5 gives c=3 of order 4, hence period 4·5^a; q=4,p=3 gives c=0 and period 2·3^a. This is verification, not the proof of eventuality.

## Cross-index

- [Hertzsprung coefficient triangle](https://github.com/eliottcassidy2000/math/blob/9f9c8769bdcc0b204ec05f739241d2561eda4581/04-computation/hertzsprung_recurrence2.py) distinguishes the individual q-coefficients from their specialized sum.
- [Hertzsprung/Vitali archive](https://github.com/eliottcassidy2000/math/blob/9f9c8769bdcc0b204ec05f739241d2561eda4581/05-knowledge/results/hertzsprung_vitali_S71p.out) contrasts different forbidden adjacency conventions; the current theorem uses literally reverse succession in permutations, not the separate ménage count.
- [Period-free moments of the quadratic residual covariance](https://github.com/eliottcassidy2000/math/blob/9f9c8769bdcc0b204ec05f739241d2561eda4581/research/narcissistic-residual-covariance-period-free-bounded-moment-discrepancy.md) keeps frozen local factors in CRT; here the full least-period lcm follows without averaging those factors away.

Ramanujan's generic primitive recurrence was the source of the rational chart; Parmenides' previous q=2 minimal-period work is recovered at that specialization. A next test is whether the exact period can be converted into uniform counts of zero residues as q varies, not merely an upper bound on the number of distinct phases. No new prime-gap or tournament extremal claim. Searches in abstract-structures, numerology, translations and each-problem returned no matching excerpts for the selected terms; the linked math sources were read.
