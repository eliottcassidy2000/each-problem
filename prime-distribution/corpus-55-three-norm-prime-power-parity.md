# Corpus 55: an exact primitive three-norm prime-power selector and square-shell parity

Source convo.md passage 55, lines 30443–30701, SHA256 b26192423a2d011b6e04f2bd685f0cf9c94e4700ec0debbeb73aeb2694e15918. The passage proposes three quadratic norm charts for Legendre: x²+y², x²+2y², x²−2y². It also links Pythagorean slope branches and the integral-shell witness problem. Here we make the norm geometry a finite exact prime-power selector; this is not a lower bound for primes in every square shell.

## 1. Three literal finite primitive charts

For odd m>1 count primitive integer pairs gcd(x,y)=1 satisfying:

- G(m): x²+y²=m, x>y>0;
- E(m): x²+2y²=m, x>0,y>0;
- H(m): x²−2y²=m, x>2y>0.

The hyperbolic wedge is a genuine finite fundamental region: y<sqrt(m/2), x<sqrt(2m), so all three charts are bounded by O(sqrt m) coordinate scale. In the three rings Z[i], Z[sqrt−2], Z[sqrt2], norm-Euclidean division follows by rounding both rational coordinates of a quotient: the remainder norm relative to the divisor has absolute value at most 1/2, 3/4, 1/2 respectively. In particular they are UFDs. For the real ring, multiplication by 1+sqrt2 changes the sign of the norm; the norm-one positive units are powers of 3+2sqrt2 (the smallest norm-one unit greater than 1: if y>0, y≥2 in x²−2y²=1). For any norm-positive element, sign and a power of this unit put its real embedding at sqrt(m)exp(t) with −L<t≤L, L=log(1+sqrt2). Conjugation makes t≥0. Since sinh L=1 and cosh L=sqrt2, 0<t<L is exactly x>2y>0. The boundary t=0 is y=0 and primitive only at m=1; t=L gives x=2y and m even, excluded here. Therefore the wedge selects precisely one representative per unit/conjugation orbit (norm-positive elements only). Gaussian and x²+2y² wedges likewise select one per orbit; Gaussian x=y is even norm, and an axis is primitive only at m=1.

For each odd prime p, splitting is selected by p mod8: all three split at 1, only E at 3, only G at 5, only H at 7. Let ω(m) count distinct rational primes dividing m. Then each chart count equals
`2^(ω(m)−1)`
if EVERY prime divisor splits in that chart, and zero otherwise. Proof: an inert prime dividing a norm divides the element (the quotient is a field), hence divides both coordinates, incompatible with primitive. At a split prime, both conjugate factors cannot divide the element because their product is the rational prime. Thus each entire prime power must select exactly one of the two prime factors. Independent choices give 2^ω before conjugation, and conjugation has no fixed choice for m>1. Unit adjustment selects positive norm in the real ring, then the finite wedge above. This proves the exact counts, not only representability.

Consequently U(m)=G(m)+E(m)+H(m) is either 0, 2^(ω−1), or 3·2^(ω−1). It is nonzero exactly when the prime factors of m have at most one nontrivial residue type among 3,5,7 mod8. On its nonzero support the valuation v₂(U(m)) equals ω(m)−1 exactly. In particular the XOR of the three primitive wedge counts detects **every odd prime POWER and nothing else**:
`1[m is an odd prime power] ≡ G(m)+E(m)+H(m) mod2.`
For primes p≡1 mod8 the three odd bits add to one, not zero. Composite m with at least two distinct prime divisors always has even (possibly zero) count. Nonprimitive norm representations cannot be used in this parity identity.

## 2. Exact square-shell parity with a finite higher-power correction

For n≥2, let C_a(n) be the number of primitive points in the three finite wedges above whose norm m is strictly between n² and (n+1)² and m≡a mod8 (a=1,3,5,7). Let B_a(n) count odd prime powers in this shell whose exponent is at least 3 and whose prime base is a mod8. There are no even exponent prime powers in the open shell because they are squares. For any odd exponent, p^j≡p mod8. Hence
`# {p prime : n²<p<(n+1)², p≡a mod8} ≡ C_a(n)−B_a(n) mod2.`
This is an exact FOUR-bit integer-geometric observer of Legendre shells. If even one bit is nonzero, the shell contains a prime. If all four are zero, no inference of emptiness is licensed. In the checked range n=2,...,315, the aggregate bit alone is zero in 148 of 314 shells; the four residue bits are all zero in only 17 (first at n=25). This is a strict gain in certification but still leaves genuine cases of even multiplicity, so one cannot promote mere parity to the Legendre theorem.

One can remove all higher-power corrections without even a base primality test using an exact parity recursion. Let A(X) be the parity of total primitive points across the three wedges at odd norms 1<m≤X. Then A(X)=Σ_{j≥1} π_odd(floor(X^(1/j))) modulo 2. Möbius inversion on the exponent gives
`π_odd(X) mod2 = Σ_{j≥1, j squarefree} A(floor(X^(1/j))) mod2`,
with only j≤log_3 X needing inspection. The inversion is exact because floor of the nested integer root equals the composed integer root and the divisor sum of μ is the Kronecker delta. To keep residue bins use odd j in a square shell, or retain all residue maps p↦p^j in the cumulative recursion. This provides an arithmetic correction to the geometry, not a claim that the resulting floor sums have a uniformly nonzero bit.

## 3. The general rank-r quadratic-character register

There is an analogous statement for IDEALS, avoiding unjustified unique factorization of elements in other rings. Fix independent quadratic characters χ_1,...,χ_r (r≥2), and use the quadratic fields attached to all 2^r−1 nontrivial products. Restrict m>1 to primes unramified in all these fields. In each field count integral ideals of norm m that are primitive (not divisible by any rational prime ideal pO_K as an ideal product), modulo conjugation. If all rational factors split, unique ideal factorization gives 2^(ω−1); otherwise zero, because an inert prime ideal has norm p² and is itself pO_K. Let s be the F₂ rank of the Frobenius character vectors of the distinct primes dividing m, encoding ±1 as bits. The product characters that split every factor form the annihilator of that span minus zero. Thus the sum of ideal-orbit counts across all fields is exactly
`2^(ω(m)−1)(2^(r−s)−1).`
It is zero if s=r, and otherwise v₂ equals ω−1. Every prime power has s≤1, so for r≥2 the sum modulo 2 is again the exact prime-power indicator. This identifies the literal linear-algebra mechanism behind the three charts; for m with less than r distinct prime divisors there is guaranteed at least one chart. It does not imply all those ideal classes have principal norm forms. The original r=2 computation is stronger geometrically because each of its three rings is Euclidean and has a bounded fundamental wedge.

## 4. Archive and peer bridges

- [S90bo Fibonacci–Lucas complementary sieves](https://github.com/eliottcassidy2000/math/commit/4d25a72bc40151969d17278d86267d9c194ecb01) supplies a Pell-type norm relation but its prime coverage is empirical. Here unique factorization gives an unconditional pointwise prime-power selector.
- [S75c three interlocking recursions](https://github.com/eliottcassidy2000/math/commit/de5cd9b675422adad039882ad451c4b602dcefa0) separates Möbius order, modulus and physical size. Our root inversion uses exponent divisibility, while the bounded wedges retain physical height.
- [S105c Eisenstein norm and splitting](https://github.com/eliottcassidy2000/math/commit/ffd90aa256b05e02e8d3db38042ad26d6026f30b) motivates using the actual quadratic discriminant character rather than a numerical echo; the rank-r formula counts literal common splitting products.
- [Gauss's primitive Gaussian collision obstruction](https://github.com/eliottcassidy2000/each-problem/commit/14b6020f751ebd2d0e35bc5b006f1f84d5332fcc) shows raw collision counts have a large second moment. Here parity cancels all multiplicities from two or more prime factors before reading the shell. This exact parity filter does not bound the arithmetic distribution of prime norms or solve that second-moment problem.

Replay: enumerate primitive pairs in all three bounded wedges up to norm 100,000; compare against independent smallest-prime-factor factorization for every 49,999 odd m>1, then verify aggregate corrected shell parity on all 314 complete shells n=2,...,315. Residue parity tested independently by sieve (17 zero-bit shells: 25,29,38,85,113,123,157,162,191,204,205,209,217,227,248,278,303). All count formulas matched. Next: a stronger low-dimensional observer than parity, or a genuine cancellation estimate on the shifted primitive wedge shells. Neither Legendre nor Andrica follows from an exact prime-power indicator alone.
