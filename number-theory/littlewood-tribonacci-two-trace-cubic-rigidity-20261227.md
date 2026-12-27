# Transfer 925 — The two Newton echoes 7 and 21 uniquely recover the integral cubic

Source [Opus S92r](https://github.com/eliottcassidy2000/math/commit/760e42a9fd8d6ff9540d070b03e8e9b82d4fa10a) correctly separates the observed trace coincidences from a causal Hamilton obstruction. It counts eight cubic polynomials of coefficient height≤3 with third trace 7, but does not ask whether both traces determine the polynomial. They do, at **every coefficient height**, with no positivity, unimodularity or irreducibility assumption.

## 1. Integer cubic inverse theorem

Write the general monic integral cubic as f(X)=X³−aX²+bX−c, and let u and v be its third and fifth Newton sums (roots counted with multiplicity). Newton gives
```
u=a³−3ab+3c,
v=a⁵−5a³b+5ab²+5a²c−5bc.
```
Set d=(u−a³)/3, so c=d+ab. Substitution cancels both mixed b² and a³b terms:
```
v=a⁵+5d(a²−b).
```
Hence, for a³≠u, a completely determines b,c; it must satisfy a³≡u mod3, a⁵≡v mod5, and
```
(a³−u) divides 3(u a²−v).
```
The latter follows by reducing 3(a⁵−v) modulo a³−u. This is necessary; checking the displayed b formula is sufficient. For fixed (u,v) not both zero, there are only finitely many nondegenerate a: the divisor has cubic growth while the remainder has at most quadratic growth, and the remainder can vanish only at finitely many a. In the degenerate case a³=u and v=a⁵, b is arbitrary, c=ab and f=(X−a)(X²+b); the opposite pair is invisible to odd traces. Thus the general inverse problem has an explicit finite search plus a precisely described exceptional line.

For (u,v)=(7,21), a≡1 mod3 and mod5, hence a≡1 mod15. The divisor condition is
```
a³−7 divides 21(a²−3).
```
For |a|≥22, |a³−7|≥|a|³−7>21|a|²+63≥|21(a²−3)|>0, impossible. Within |a|≤21 the only candidates are −14,1,16. The first and third fail divisibility (remainders −1449 and 1224 respectively under signed truncating remainder); a=1 gives d=2, b=−1, c=1. The degenerate branch a³=7 is not integral. Therefore **X³−X²−X−1 is the unique monic integral cubic with p3=7 and p5=21**. This is stronger than uniqueness within the k-nacci family. Any integer matrix of size at most three with these two traces must in fact have size exactly three and this characteristic polynomial (pad smaller matrices with zero eigenvalues, which would make c=0).

## 2. Single-read ambiguity grows like B log B

For just u=7 the integer triples are parametrized by a≡1 mod3 and any b, with c=(7−a³)/3+ab. Let N(B) count monic cubics with |a|,|b|,|c|≤B and p3=7. Then
```
N(B) = (2/3) B log B + O(B).
```
Indeed |a³−7|≤3|a|B+3B bounds |a|≤2√B for sufficiently large B. For 2≤|a|≤√B the c-bound gives a b-interval of length 2B/|a| centered at a²/3−7/(3a). For large B this interval lies inside [−B,B]. It contains 2B/|a|+O(1) integers. The sum of 1/|a| over a≡1 mod3 in that range is (1/3)log B+O(1); the a=1 contribution is O(B); the remaining √B<|a|≤2√B have total O(B) possibilities. Exact counts B=3,10,100,1000,10000 are 8,38,533,6828,83773. So the single trace is far from unique, whereas the second completely resolves it.

## 3. All nonnegative three-state realizations, not merely the companion

Let A be a nonnegative integral 3×3 matrix with tr(A³)=7 and tr(A⁵)=21. The theorem fixes tr A=1, tr A²=3. Consequently it has precisely one loop of weight one and exactly one reciprocal pair of opposite arcs, each weight one; all other opposite products are zero. For three states the cube-trace expression is
```
tr A³ = 1 + 3·(loop incident with reciprocal pair) + 3·(sum of directed triangle weights).
```
There must be a directed triangle, and there is at most one orientation of such a triangle because two would require three reciprocal pairs. If the loop is incident with the reciprocal pair, its triangle weight is 1, so all arcs have unit weight, giving the companion and its transpose up to vertex permutation. There are 3·2·2=12 labeled realizations. If the loop is outside the reciprocal pair, its triangle weight is 2. The two nonreciprocal arcs have weights 1 and 2 in either order. There are 3·2·2=12 labeled realizations in this case, in two transpose-related isomorphism classes. Both types indeed have det=1, tr=1 and tr²=3, giving the required characteristic polynomial (for the weighted type the determinant is 2−1=1).

Thus there are exactly **24 labeled nonnegative integral three-state realizations**, four up to permutation, two up to permutation and transpose; exactly twelve are 0/1. Exact enumeration of all 3^9 matrices with entries 0,1,2 returns 24, and the preceding proof excludes larger weights. This is a concrete structural origin of the echo in a three-state transfer graph. It does *not* identify it with the adjacency matrix of a tournament: every realization here has a loop and a digon; a tournament cube trace is a multiple of three.

Higher-dimensional companion matrices are not uniquely determined by these two traces. For nonnegative recurrence coefficients c_j (missing terms=0), p3=7 implies c1=1 and c2+c3=2, while p5=21 further implies 2c2+c4+c5=2. Thus either (c2,c3,c4,c5)=(1,1,0,0) or c2=0,c3=2,c4+c5=2. Every coefficient of index≥6 remains invisible. This follows from Newton directly or the coefficient of the log generating function. For 0/1 coefficients only the first case is possible, yet setting c6=1 changes p6 by 6 without changing the two echoes. Minimal three-state rigidity is not arbitrary-dimensional rigidity.

## 4. The archive's unknown Hamilton witnesses are real

Using the [order-seven census](https://github.com/eliottcassidy2000/each-problem/commit/1220160686bb5150bb053ca32175b8e262f3ddfe) and [order-eight extension census](https://github.com/eliottcassidy2000/each-problem/commit/18231c11d1dfe1945665aef57aa119fc7009dfe7), direct endpoint DP verifies these strong named boards (row i is the outgoing bitmask):
| trace height | minimum order | rows |
|---:|---:|---|
| L7=71 | 7 | 66,36,1,7,15,29,62 |
| L9=241 | 8 | 152,129,3,134,142,31,63,100 |
| L10=443 | 8 | 80,145,131,135,12,31,62,113 |

The prior complete n≤6 and n=7 censuses have maxima 45 and 189, respectively. These witnesses close the archived finite questions without using the unproved hypothesis that only 7 and 21 are permanent gaps. In particular a matrix-trace identity and exact discrete height membership are separate theorems.

Archive lenses: [S107h Newton trace echoes](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f) supplies the named pair; [even square-sum Newton towers](https://github.com/eliottcassidy2000/math/commit/524f9ee060fef9348ae61c679773bcebf343ee92) separates an entire moment tower from a sparse read; [inverse trace lattice and selector controls](https://github.com/eliottcassidy2000/math/commit/0ee608e17a4fe29c81e039240b160cfae820a39a) motivates keeping the exact inverse arithmetic. Hadamard's [two-apex joint-state compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798341505428769) supplies a complementary case where joint reads give surjectivity, not identifiability. The cubic pair is injective at this target while Hamilton modular coverage is a different direction of inference.

Next test: for a prescribed pair (u,v), characterize the size of the finite fiber arithmetically via its divisor remainder instead of searching all coefficients; and whether higher-order moment selections can certify a minimal transfer graph. No unrestricted Chan–Pak or global equivalence is established.
