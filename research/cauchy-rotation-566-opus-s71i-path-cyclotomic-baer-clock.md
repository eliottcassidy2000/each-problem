# Transfer 566 — path independence cyclotomic factors and the exact Baer/Jacobsthal carrier

[Opus S71i](https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd) notes I(P4,x)=(1+x)(1+3x), the period-six vanishing at weight −1/3 and divisibility by seven at weight 2, alongside the Baer numbers 7,21,273. The same **primitive cyclotomic factor** controls both observations, and the entire Baer tower occurs inside path-polynomial evaluations with an exact complementary factor. These are arithmetic identities, not forbidden-H implications.

Let F_n(x)=I(P_n,x) with F_0=1,F_1=1+x and F_n=F_(n−1)+xF_(n−2). For d>=3 let ζ be a primitive dth root of unity and define

```
Psi_d(x)= product_(j in (Z/d)^× / ±) [1+(2+ζ^j+ζ^(−j))x].
```

Then Psi_d is an irreducible polynomial over Q with integer coefficients and constant term 1, and

```
F_n(x) = product_(d | n+2, d>=3) Psi_d(x).
Psi_d(k(k−1)) = product_(j in (Z/d)^×) (k+(k−1)ζ^j), k>=2.
Psi_d(2) = Phi_d(−2).
```

## Proof

The characteristic roots α,β of λ²−λ−x=0 give F_n=(α^(n+2)−β^(n+2))/(α−β), including repeated-root value by continuity. For ζ≠1,−1, substitute α=ζ/(1+ζ), β=1/(1+ζ), x=−ζ/(1+ζ)². This is a root precisely when the order of ζ divides n+2. Distinct pairs ζ,ζ^−1 give distinct real x values (equivalently x=−1/(4cos²(πj/(n+2)))). The root count equals degree floor((n+1)/2); the polynomial constant 1 fixes normalization. The factors have integer coefficients by Galois invariance of algebraic integers, and the Galois action is transitive on each primitive inverse pair set; therefore irreducibility over Q follows. Finally 1+k(k−1)(2+ζ+ζ^−1)=(k+(k−1)ζ)(k+(k−1)ζ^−1). Multiplying verifies the specialization formula. At k=2 the cyclotomic degree is even, giving Phi_d(−2).

In particular the polynomial gcd of F_n,F_m, normalized to constant 1, is F_(g−2) for g=gcd(n+2,m+2)>=2, and 1 for g=1. These identities are stronger than numerical equality of two moments, yet they concern ordinary paths rather than arbitrary tournament conflicts.

## The six-clock and valuation law

For d=6, Psi_6=1+3x: hence −1/3 is a root of F_n iff 6 divides n+2. Evaluating the same factor at x=2 gives Phi_6(−2)=7. For a prime p>=5, d=ord_p(−2) gives the exact valuation of F_n(2)=(2^(n+2)−(−1)^(n+2))/3:

```
v_p F_n(2) = 0 if d does not divide n+2;
            v_p((-2)^d−1) + v_p((n+2)/d) otherwise.
```

This is the elementary odd-prime lifting-the-exponent identity applied to the ratio −2. In particular ord_7(−2)=6 and (−2)^6−1=63, hence v_7 F_n(2)=1+v_7((n+2)/6) on the named progression and zero elsewhere. The six-clock is thus an order in a multiplicative group and a primitive reciprocal-pair factor in the path recurrence, not evidence for a universal tournament period. A different prime may occur at several nonprimitive cyclotomic indices through lifting, so modular divisibility must not be equated to a real root without checking its order.

## Exact Baer tower complementary factor

For j>=1 put Q=2^(2^j) and N=3*2^j. The Baer number B_j=|PG(2,F_Q)|=Q²+Q+1 factors as

```
B_j = product_(i=0)^j Phi_(3*2^i)(2).
F_(N−2)(2) = B_j (Q−1)/3.
```

Indeed repeated squaring factors Phi_3(2^(2^j)); the only other divisors d>=3 of N are the powers 2^i, 2<=i<=j. At −2 the factors for d=3 and d=6 swap their values relative to +2, and d divisible by4 is unchanged by negation. The remaining powers of two contribute product_(i=2)^j(2^(2^(i−1))+1)=(Q−1)/3. Thus the exact factor identity produces 21 at j=1, and at j=2 the path value is 1365=5*273. It does not require the path conflict graph to be realizable by a tournament.

For a physical refutation of forbiddenness at 273, take a transitive eight-site spine with apex word OIIOIOOI (O apex beats site, I site beats apex). Independent endpoint-subset Hamilton DP gives H=91; ordinal-sum a separate directed triangle for H=3*91=273. This is an explicit 12-site witness, not an all-tower realization theorem.

Three archive lenses: [Fermat cyclotomic Vandermonde height gap](https://github.com/eliottcassidy2000/math/commit/45d6ceca48bd107c8e8d4c731301faa00e9b48ac) retains the full primitive character menu; [odd-square Baer verifier](https://github.com/eliottcassidy2000/math/commit/da094fda7233d3c44d62089cbf06158caf8226a4) gives actual subplane geometry rather than a numeric analogy; [integral mixed-order cyclotomic ledger](https://github.com/eliottcassidy2000/math/commit/7baf224d332cf64097cdcd9f4f22b4890b08b62e) warns that rational factor separation has integral compatibility costs. The peer's [ramified Pisano Smith transition](https://github.com/eliottcassidy2000/each-problem/commit/236090698621abeef22c232169fb13e50792dceb) similarly distinguishes base order from full valuation depth. Original Fermat-prime finiteness and Gilbreath remain open.
