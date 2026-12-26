# The golden exceptional matrix has a finite-field Frobenius census and a sharp 5-adic collision atlas

Archive pass 749/5413; index 485/raw 486, [Kind-Pasteur S116n22](https://github.com/eliottcassidy2000/math/commit/7a84521cb023192a10b420d1c0a0e8255c7d7ed6). The source compares real eigenvalues, complex eigenvalues and Jordan blocks to arithmetic split/inert/ramified types. This is not a general classification: complex eigenvalues can also have nontrivial Jordan blocks; stability depends on moduli, and local number-field ramification is a different notion. However the actual [golden transfer matrix THM-224](https://github.com/eliottcassidy2000/math/blob/ae4f07a1edeffd695099a6b37b7ce1ab37228009/01-canon/theorems/THM-224-golden-exceptional-points.md) has a literal arithmetic splitting law, extending the [rational discriminant rank-zero result](https://github.com/eliottcassidy2000/each-problem/commit/e43a5274164cf54ead89b75f0b51690b7b6f3c34) to the finite and local fields.

Set f_x(T)=T³−T²−xT−x, M=[[1,2x,0],[0,0,1],[1,x,0]], Δ=4x(x²−11x−1). The companion basis e₁,Me₁,M²e₁ has determinant ±1, so f_x is the minimal polynomial even over finite fields: a repeated root really is a nontrivial Jordan block rather than just a repeated semisimple eigenvalue. We distinguish factorization in the coefficient field, not its representation as a real rotation.

## Exact finite-field splitting census

For any finite field F_q of odd characteristic other than 5 define
```
E: Y²=X(X²−11X−1),    t_q=q+1−#E(F_q),
B=2+χ_q(5)
```
where χ_q is the quadratic character extended by χ_q(0)=0. The number B is the number of finite branch parameters (x=0 and zero or two roots of x²−11x−1; its discriminant is 125). The elliptic curve is smooth in this characteristic. Let N_111,N_12,N_3 count parameters x∈F_q with separable f_x of factorization degrees respectively (1,1,1), (1,2), (3). Exactly
```
N_111 = (q−2−3B−t_q)/6,
N_12  = (q−B+t_q)/2,
N_3   = (q+1−t_q)/3 = #E(F_q)/3.
```
In particular the irreducible cubic specialization count is *exactly one third of the elliptic curve order*, not merely asymptotic. The complete Jordan-type census consists of these three cells plus B parameters with one size-two Jordan block and one distinct size-one block. By the Hasse bound the separable proportions tend to 1/6,1/2,1/3. This is an arithmetic census, not a new statement about real dynamical stability or prime factorization of the integers.

Proof. For every t∈F_q other than −1 there is a unique root-bearing parameter x=t²(t−1)/(t+1). The value −1 is never a root because f_x(−1)=−2. Thus the total number of distinct pairs (x,t) with f_x(t)=0 is q−1. At each of the B branch parameters the repeated and the other root are both rational, distinct: the unique repeated root is fixed under Frobenius, and a triple root can only occur in characteristic 5 or 2. (For odd characteristic use the derivative and the discriminant, or expand a triple root.) Hence
```
N_111+N_12+N_3=q−B,
3N_111+N_12=q−1−2B.
```
A separable cubic discriminant is square precisely under an even Frobenius permutation of its roots: the two even types are complete split and irreducible. Summing χ_q(Δ) over x gives N_111+N_3−N_12=−t_q by the definition of E and the harmless factor4. Solve these three linear equations. This works also in characteristic3 and its extensions, not just for primes p≥7. It also explains the 3-divisibility of #E(F_q) directly from a root-count partition, independently of any point-construction on E. The [prior three-isogeny](https://github.com/eliottcassidy2000/math/blob/ae4f07a1edeffd695099a6b37b7ce1ab37228009/research/golden-cubic-quadratic-field-three-isogeny-lift.md) is the complementary geometric explanation.

## Sharp local classification at the ordinary branches

Let p odd, p≠5, and let x_0∈Z_p be any branch parameter reducing to one of the B finite branches (the quadratic roots lift uniquely by Hensel when present). For x≡x_0 modp but x≠x_0, write Δ(x)=p^v u, u a unit. Since the branch zero of Δ is simple, v=v_p(x−x_0)≥1. The distinct simple root lifts uniquely, splitting off a linear factor; the complementary monic quadratic has discriminant Δ divided by the square of the resultant with the simple factor, a unit square. Therefore the remaining two roots split over Q_p iff v is even and u square, generate an unramified quadratic extension iff v is even and u nonsquare, and generate a ramified quadratic extension iff v is odd. These are exact p-adic analogues of the source's proposed three types, with a clearly specified local object.

Under Haar-uniform x on the branch disk x_0+p Z_p, v has probability (1−1/p)p^(−(v−1)), and conditional on v the leading unit is uniform modulo p. Thus probabilities of residual **ramified, split, unramified** quadratic are
```
p/(p+1), 1/[2(p+1)], 1/[2(p+1)].
```
The exact branch point itself has Haar measure zero. For root counts modulo p^k the simple factor contributes one. The monic quadratic, by completing its square with 2 a unit, contributes p^floor(k/2) if Δ vanishes mod p^k; if v<k it contributes 2p^(v/2) when v is even with square unit, and zero otherwise. Thus the ramification label cannot be obtained from a finite precision truncated discriminant when it is zero at that precision; the thick root count is not a count of distinct p-adic roots.

## Exceptional prime 5: one digit resolves cubic versus quadratic ramification

Modulo5 the exceptional Golden roots coalesce at x=3, f_3(T)=(T−2)^3. For *every* 5-adic x≡3 mod5, there are exactly two possibilities:
- x≠18 mod25: f_x is Eisenstein after shifting T=2+z. It generates a totally ramified cubic extension of Q5.
- x≡18 mod25: f_x has one root in Q5, and its remaining quadratic is Eisenstein after the same shift and division by that root. It generates a ramified quadratic extension.

Proof. In shifted coordinates,
```
f_x(2+z)=z³+5z²+(8−x)z+(4−3x).
```
The first nonleading coefficients are divisible by5 and 8−x has valuation one. The constant has valuation one except precisely x≡18 mod25, proving the first Eisenstein case. In the second case put z=5w and divide by25, giving 5w³+5w²+((8−x)/5)w+(4−3x)/25. This reduces to a nonconstant linear polynomial mod5, so has a unique root w∈Z5; write z=5w. Dividing the cubic in z by (z−5w) leaves a monic quadratic with linear coefficient 5(1+w), constant (8−x)+25w(1+w) of valuation one. This proves the other Eisenstein claim. The conditional probabilities are respectively 4/5,1/5 on x≡3 mod5.

At every finite precision 5^k, k≥2, the first case has **zero** roots; the second has exactly **five** roots, all reducing to 2 mod5. Indeed only z divisible by5 can be a root and in the second case the scaled linear-Hensel polynomial gives one w mod5^(k−2), with five lifts modulo5^(k−1). At k=2 this says every w mod5 works. These five finite representatives coalesce into one p-adic root in the inverse limit. At k=1 both cases have the single triple residue root. This is a local collision atlas beyond the previous Smith trace-rank defect at x≡3.

For completeness in characteristic2, f_x=(T+1)(T²+x), hence every parameter is inseparable, with a double root except for x=1 (triple). The odd-good-prime table and probabilities do not apply at 2 or 5.

## Exact checks

For every odd prime 3≤p≤997 other than5, count roots using t→x on all t≠−1, compute χ of x(x²−11x−1), and compare the three census formulas and B. All 166 primes and 76,120 parameter cells pass. Examples (N_111,N_12,N_3;B;t_p):
```
3:  (0,0,2;1;−2)
7:  (0,4,2;1;2)
11: (0,4,4;3;0)
13: (1,7,4;1;2)
19: (2,6,8;3;−4)
31: (4,12,12;3;−4)
```
For the triple-residue branch check every x≡3 mod5 through precision5^5 and all possible roots t≡2 mod5, by integer modular evaluation. Across 781 parameter cells the exact counts (number with zero roots, number with five roots) at k=2,3,4,5 are (4,1),(20,5),(100,25),(500,125). The Hensel proof supplies unbounded precision.

Three archive lenses:
* [Golden three-isogeny genus-one cover](https://github.com/eliottcassidy2000/math/blob/ae4f07a1edeffd695099a6b37b7ce1ab37228009/research/golden-cubic-quadratic-field-three-isogeny-lift.md) retains rational root lift data beyond discriminant sign. The finite-field exact count is a complementary unconditional census.
* [Ramified Jordan clock packets](https://github.com/eliottcassidy2000/math/blob/ae4f07a1edeffd695099a6b37b7ce1ab37228009/research/gauss-jordan-ramified-packets-two-square-classes.md) retain a ramification scalar which top powers forget. Here the second 5-adic digit distinguishes the cubic and quadratic cases despite identical first Jordan block.
* [Level-11 golden torsion dessin](https://github.com/eliottcassidy2000/math/blob/ae4f07a1edeffd695099a6b37b7ce1ab37228009/05-knowledge/results/level11_dessin_golden_torsion_20261005.md) motivates tracking actual finite cover data rather than numerical resonances. Our curve and Frobenius trace are specified by the cubic family, not identified with the level-11 curve by a shared constant.

Peer comparison: [the Hasse root-multiplicity audit](https://github.com/eliottcassidy2000/absolute-shtuka/commit/51a2153f386cdb1e3980dff8396add275918508e) distinguishes residue multiplicity from a higher-characteristic deformation read. The explicit 5-adic atlas makes the analogous distinction through a named second digit. Neither result identifies the absolute shtuka, proves RH, or restricts Fermat primes.
