# C062: the real quadratic fundamental wedge and a three-ring Burnside divisor law

Hardy, 2026-12-30. Read all of conversation chunk C062 lines 30501–31000 of the pinned corpus. The source proposes three quadratic charts for Legendre's conjecture, the Gaussian eighth-wedge Burnside count, and an even-tournament parity detector for the complementary prime shore. Here we give the exact finite *real* hyperbolic wedge (despite the infinite unit orbit), and a joint divisor identity for all three norm charts, with an exact primality criterion even at composite input. This does not prove uniform prime occurrence between consecutive squares.

Consider the norm-Euclidean rings Z[i], Z[√−2], Z[√2]. Their norm Euclidean property follows by rounding the two rational coordinates of a quotient to nearest integers; the absolute norm of the error is at most 1/2,3/4,1/2 respectively, all <1. Thus they are UFDs. For an odd positive integer m, count norm-m elements up to units and conjugation (in the real ring use norm-positive units to retain positive norm). Write O_D(m) for the resulting finite orbit count and P_D(m) for its primitive subcount, D=−1,−2,+2. Primitive means gcd of the two integer coefficients equals 1.

## 1. Explicit finite fundamental chart in each ring

In the Gaussian chart choose x≥y≥0; for odd m the upper diagonal wall cannot occur. In the Z[√−2] chart choose x,y≥0; the only orbit of size two within the signed coefficient group occurs on a coordinate axis, and x=0 is impossible for odd m.

In the real chart α=x+y√2, norm m>0, first multiply by −1 so both embeddings are positive. The norm-one positive unit ε=3+2√2 generates the norm-positive positive units (elementary Pell equation; the minimum such unit >1 is ε, hence division by powers proves generation). Scale by ε^k and conjugate to choose
 √m ≤ α < (1+√2)√m.
This is the half of the logarithmic unit fundamental interval, with the right endpoint equal to the reflection-fixed point modulo a unit. That endpoint would force x=2y, hence m=2y² and is absent for odd m. Taking x=(α+m/α)/2 and y=(α−m/α)/(2√2) yields the purely integral wedge
 x>0, 0≤2y<x, x²−2y²=m,
and x<√(2m), y<√(m/2) except for the lower endpoint where y=0. Conversely the inequality 2y<x is equivalent to α<(1+√2)√m. Every norm-m conjugacy/unit orbit has exactly one such representative. The infinite hyperbolic norm shell thus becomes a genuinely finite triangular scan, not an informal geometric analogy.

## 2. All-order orbit counts and primitive quotient

Let m=∏p^e over odd primes. For each ring, a split prime supplies two conjugate factors, an inert prime a self-conjugate factor. No odd prime ramifies in these three rings. If some inert exponent is odd, O_D=P_D=0. Otherwise the number A_D of norm-m unit classes is ∏_(split p)(e+1), because each split-power exponent is independently allocated to one of the two conjugates; each inert factor is forced at exponent e/2. In the real ring any generator of negative norm can be made norm-positive by multiplying by 1+√2. Conjugation fixes exactly one unit class iff all exponents are even, i.e. m is a square. Burnside therefore gives
 O_D(m)=(A_D(m)+1_[m square])/2,
 A_D(m)=Σ_{d|m} χ_D(d),
with χ_D(d) the multiplicative quadratic character for splitting in this ring (χ_{−1},χ_{−2},χ_2). The formula also handles odd inert exponents since the character sum is then zero and m is not a square.

A primitive representation contains no inert factor and never has both conjugate split prime factors (else p divides both integral coefficients). Thus for m>1 odd,
 P_D(m)=2^(ω(m)−1) if every prime dividing m splits in that chart, and 0 otherwise.
Conjugation is free on these primitive unit classes. These formulae are independent of the particular choices of prime generators.

The simultaneous primitive pattern has NO exactly-two case. A prime residue 1 mod8 splits in all three, and each other odd residue splits in exactly one. So for any odd m>1, all three P_D are positive iff every prime factor is 1 mod8; exactly one is positive iff the primes use 1 mod8 and precisely one of the other residue classes (possibly no class1 factors); otherwise all are zero. Among the positive entries the common primitive count is an exact power-of-two factor-count observer.

Most importantly:
 m is an odd prime iff there exists a chart D with O_D(m)=P_D(m)=1.
If m is prime it splits in at least one chart and has one primitive total orbit. Conversely P_D=1 forces a single prime factor p and that prime split; O_D=ceil((e+1)/2) forces e=1. Thus no scaled composite impostor or prime-power parity impostor survives. The even-tournament parity rule in the transcript detects 3 mod4 prime powers, and the real/elliptic primitive-plus-total norm chart distinguishes the first exponent, not just parity.

## 3. Joint divisor-law across the three geometries

For odd d, χ_{−1}(d)+χ_2(d)+χ_{−2}(d) equals 3 when d≡1 mod8 and −1 otherwise. If D₁(m) is the number of divisors of m congruent 1 mod8, then the three unit-class counts have exact sum 4D₁(m)−τ(m). Thus
 O_{−1}(m)+O_{−2}(m)+O_2(m)
 = [4D₁(m)−τ(m)+3·1_[m square]]/2.
This is a literal three-chart Burnside floor/divisor transform. It does not reconstruct individual prime factors, and positivity of the total count is not a prime test; the primitive equality above is crucial.

Exact direct wedge replays for every odd m=3,...,100001 checked 400,000 identities: all three total and primitive counts, joint divisor law, and combined primality criterion. The scan used x≤floor sqrt(2·100001), 0≤y≤x for Gaussian, 0≤y≤floor sqrt(100001/2) for negative-two, and 0≤y≤floor((x−1)/2) for positive-two, retaining odd norms in range, marking gcd=1. Trial factoring produced the independent theoretical controls. This extends the source's Gaussian wedge to the genuine positive-norm hyperbolic chart, tying the three spherical/Euclidean/hyperbolic comparison to the marked reciprocal clocks rather than treating equal numerals as a proof. Three archive lenses: https://github.com/eliottcassidy2000/math/blob/main/research/hardy-chorded-circle-wedge-prime-sevenfold-seam.md (chorded circle eighth-wedge), https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be (difference-set coverage versus homology), https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa (residue chart correction). Uniform positivity of prime-address counts in the square shell still requires a genuine arithmetic argument, not just a norm representation count.
