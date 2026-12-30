# Transfer 513: finite-order tournament Cayley clocks, exact dimension dichotomy
Source 2795 opus:2026-07-01:S14 [a093f00](https://github.com/eliottcassidy2000/math/commit/a093f00bd874e5edc17f691cb589d571096d88a2). The heptagon carousel's cyclic Cayley transform and [integral-clock classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kaczynski_integral_tournament_cayley_clock_characterization_20261212.md) are inherited. New: classify the dimensions allowing a nonintegral *finite-order* Cayley clock, with an exact transitive blow-up order law.

## Theorem
Let S be any n-by-n skew tournament matrix (zero diagonal and ±1 elsewhere), U=(I−S)(I+S)^(-1).
1. If n is odd, U has finite order iff U is integral, iff the tournament is switching-equivalent to transitive. In the regular case this is precisely the odd carousel.
2. For n≡2 mod4 the same finite-order versus integral equivalence holds.
3. Nonintegral finite-order examples exist for every n divisible by four, and only then. One explicit family at n=4m has clock order 3m for odd m, 6m for even m.

Thus the heptagon, as any odd dimension, cannot have a hidden nonintegral finite-order Cayley clock. The four-site diamond and its transitive blow-ups supply the genuine even exception. This is mathematical finite-order rigidity, not a claim about all automorphism towers or Collatz.

## 1. The determinant and reciprocal derivative fence
The principal-minor expansion of det(I+S) is the sum of squares of all even principal Pfaffians including the empty one. Each is odd (mod2, the number of perfect matchings is odd). Hence det(I+S)≥2^(n−1), with equality iff every principal four-Pfaffian magnitude is one: switch a chosen root to a source and a cyclic triangle in the remaining graph would give a four-Pfaffian of magnitude 3. If no such triangle, the source-gauged tournament is transitive, and all its even principal Pfaffians have absolute value 1 by expansion down the first row. This also gives det(I+S)≥2^(n−1)+8D for D diamond cards.

U is rational orthogonal and has no eigenvalue −1. If it has finite order, its characteristic polynomial P is monic integral (all its roots are roots of unity, hence rational coefficients are algebraic integers). The determinant det(I+U)=2^n/det(I+S) is a positive integer ≤2. If n is odd, 1 is an eigenvalue (the other roots occur in reciprocal pairs), so P is divisible by x−1 in Z[x], and det(I+U) is even. Thus det(I+U)=2, which exactly forces the transitive switching class above. In this class U is integral: for the usual transitive skew T, (I−T) row i is minus (I+T) row i+1 for 0≤i<n−1, and its last row is the first row of I+T. Hence the Cayley transform is the single signed cyclic shift with closing sign product (−1)^(n−1). The integral-clock theorem then gives the regular carousel case.

For even n suppose U has finite order and is nonintegral. Then det(I+U) must be 1 (value 2 gives the integral class). P(−1)=1. Reciprocal symmetry P(x)=x^nP(1/x) gives P'(−1)=−n/2. The skew eigenvalues are (1−z)/(1+z) for the clock eigenvalues z, and −tr(S²)=n(n−1). The logarithmic derivative identities imply
```
n² = −tr(S²)+n
   = 4 Σ_z z/(1+z)²
   = 4[−P'(−1)+P''(−1)−P'(−1)²].
```
Consequently P''(−1)=n(n−1)/2. For an integral polynomial P'', evaluation at −1 is even (all coefficients are multiples of 2). Thus n≡0 mod4. No assumption of regularity or simple spectrum appears. This is a genuine additional finite-order obstruction beyond integrality.

Also every nonintegral finite-order clock is half-integral: any (n−1)-minor of I+S has entries odd and determinant divisible by 2^(n−2) by subtracting its first row from all others. Since det(I+S)=2^n, U=2(I+S)^(-1)−I has denominator dividing 2. A nonintegral row of norm one has exactly four nonzero entries ±1/2. This four-slot read is necessary but not sufficient for finite order.

## 2. Exact order of a transitive block blow-up
Take any base skew tournament A of order r, and replace each vertex by a transitive block of size m. The new skew matrix is B=A⊗J_m+I_r⊗T_m, where J is all ones. Write u for an eigenvalue of the original clock. The new clock eigenvalues lying above u are exactly all m-th roots of
```
v^m=(−1)^(m+1)u.
```
Proof: diagonalize A (skew normal). On a block with eigenvalue λ of A the new skew matrix is T_m+λJ_m. Since transitive principal Pfaffians all equal ±1,
```
D_m(x)=det(xI−T_m)=((x+1)^m+(x−1)^m)/2.
1ᵀ adj(xI−T_m)1=D_(m+1)(x)−xD_m(x)=((x+1)^m−(x−1)^m)/2.
```
The adjugate formula is the bordered determinant of the transitive extension. The determinant lemma gives the new characteristic factor
```
[(1−λ)(x+1)^m+(1+λ)(x−1)^m]/2.
```
Substitute v=(1−x)/(1+x) and u=(1−λ)/(1+λ); the equation is exactly the displayed root lift. Multiplicities carried by λ are retained. Orthogonal matrices are diagonalizable, so if the base clock has finite order, the new order equals m times the order of (−1)^(m+1)U_base. The m-fold factor is exact because ratios within an m-root fiber generate the full group of m-th roots. Conversely any finite-order blow-up implies the base has finite order.

Choose A equal to the four-tournament with source above a cyclic triple, whose χ_A(x)=(x²+3)². Its clock has the nontrivial cubic roots, each twice; order three, nonintegral by its diamond. Its transitive m-block blow-up retains that diamond and has the claimed order 3m if odd m and 6m if even m. This supplies examples in every positive multiple of four, completing the dimension classification.

## Exact replay
All 33,866 labeled tournaments of sizes 2..6 were independently checked for the determinant minimum and diamond lower bound. The number of minima at n=2..6 is 2,8,48,384,3840; generally 2^(n−1)(n−1)! because the switch making a fixed site a source is unique up to global sign, and the other n−1 sites then have any transitive order. The blow-up clock order checks at n=4,8,12,16,20,24 give 3,12,9,24,15,36. For each tested proper divisor k of the claimed order compare (I−B)^k and (I+B)^k as integer matrices; no proper divisor passes.
```python
def mul(A,B):
    return [[sum(a*b for a,b in zip(r,c)) for c in zip(*B)] for r in A]
def power(A,k):
    n=len(A); R=[[int(i==j) for j in range(n)] for i in range(n)]
    while k:
        if k&1: R=mul(R,A)
        A=mul(A,A); k//=2
    return R
A=[[0,1,1,1],[-1,0,1,-1],[-1,-1,0,1],[-1,1,-1,0]]
for m in range(1,7):
    n=4*m
    B=[[((j>i)-(j<i)) if i//m==j//m else A[i//m][j//m] for j in range(n)] for i in range(n)]
    L=(3 if m%2 else 6)*m
    P=[[int(i==j)-B[i][j] for j in range(n)] for i in range(n)]
    Q=[[int(i==j)+B[i][j] for j in range(n)] for i in range(n)]
    assert power(P,L)==power(Q,L)
    assert all(power(P,k)!=power(Q,k) for k in range(1,L) if L%k==0)
```
This regression is not the proof of the general dichotomy.

## Three archived lenses and peer bridge
* [Integral tournament clock, Dec12](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kaczynski_integral_tournament_cayley_clock_characterization_20261212.md): the inherited switching equivalence is a stronger condition than periodic rational transport at multiples of four.
* [THM-2532 oriented Radon difference](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2532-cyclic-tournament-cayley-algebra-and-chi7-even-quotient.md): its actual cyclic shift needs the signed chart, while finite order itself now has a purely integral determinant test in odd orders.
* [Fourth-trace diamond edit stability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_dictionary_diamond_edit_stability_20261211.md): the first bad four-card distinguishes the integral branch; our diamond blow-up shows why forbidding all nonintegral clocks is not equivalent to forbidding periodicity at even multiples of four.

The peer's [cyclic heptagon shortest-clock theorem in the actual Collatz graph](https://github.com/eliottcassidy2000/proven-conjectures/commit/96f1ebd11cdc2c0b9493afd88a874b796886c08d) concerns physical valuations, not a linear matrix clock. The attraction is a typed comparison: a single odd finite-order linear clock has rigid integral form, whereas the fourfold transitive inflation permits nonintegral periodicity. One cannot infer descent or classify arbitrary nonlinear dynamics from it.
