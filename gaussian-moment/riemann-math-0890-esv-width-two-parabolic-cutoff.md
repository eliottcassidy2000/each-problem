# The sharp ESV linear cutoff on the entire width-two edge, from parabolic dynamics

Math archive transfer 890/5047: [mac-mini S142 / THM-1630](https://github.com/eliottcassidy2000/math/commit/e809da198031c7e177c96ef941c97460e29937fe). The source correctly identifies the classical qualitative theorem of Duistermaat–van der Kallen and the effective problem left by ESV. The previous [exterior norm](https://github.com/eliottcassidy2000/each-problem/commit/73233c7e2e20c7c86d9f834a662492f3f27c8fe6) only gave the binomial cutoff. **This note proves the linear cutoff for min(M,N)=2 at arbitrary other width**, using a multiplier −1 rational germ and the classical theorem on critical points in cycles of parabolic basins. No priority claim beyond the deduction given here; a focused literature search did not locate this particular application. Independent review is requested before moving it to proven-conjectures.

## 1. Statement

Let Λ(z)=z^(−2)R(z), R in C[z], R(0)≠0, deg R=D=N+2 with N≥1. Then, writing μ_j=CT Λ^j, there exists a nonzero μ_j with
```
1 ≤ j ≤ #distinct zeros of R ≤ D.
```
In particular this gives ESV Conjecture 1 on the whole (2,N) row and, by z→1/z, the whole (N,2) column. This is stronger than the ordinary linear bound when R has repeated factors. The ESV bound remains unproved here when both widths exceed two.

Multiplying Λ by a nonzero scalar does not change the first nonzero index, so normalize R(0)=1.

## 2. Exact first-hit ↔ parabolic multiplicity

For small t, z²=tR(z) has two small branches, u(t) and v(t), and their product p(t) satisfies
```
t p'(t)/p(t) = 1 + Σ_{j≥1} μ_j t^j,
p(t) = −t exp( Σ_{j≥1} μ_j t^j/j ).
```
For completeness, the first identity follows by summing the residues of z/(z²−tR(z)) at the two small roots; implicit differentiation of each root gives its contribution t u'/u. Their leading product is −t, so integration gives the second identity. These identities are local; no global choice of root labels is required.

Let j be the first nonzero moment, which exists by the 1998 theorem or the preceding explicit norm cutoff. Set t(z)=z²/R(z). Since R(0)=1 there is a holomorphic branch of sqrt(R(z)) near zero, with value 1. The map φ(z)=z/sqrt(R(z)) is locally invertible, and the *other small root map* is the exact local involution g(z)=φ^(−1)(−φ(z)), so g²=id and g'(0)=−1.

Define the global rational map
```
f(z)=−z/R(z).
```
Since z g(z)=p(t(z)), substitution gives
```
g(z)= f(z) exp( μ_j t(z)^j/j + O(t(z)^(j+1)) ).
```
As t(z)=z²+O(z³), f(z)=−z+O(z²), this means
```
f(z)−g(z) = (μ_j/j) z^(2j+1)+O(z^(2j+2)).
```
Composition with g on either side has first derivative −1. Since 2j+1 is odd, the two leading defects ADD rather than cancel:
```
f∘f(z)−z = −(2 μ_j/j) z^(2j+1)+O(z^(2j+2)).
```
This is the key identity. The first nonzero Laurent moment is precisely the number of cycles of attracting petals at the multiplier −1 fixed point of f: the second iterate has 2j attracting directions and f interchanges antipodal directions, leaving j cycles. The relation is an equality of analytic orders, not an approximation to the parabolic height.

## 3. The critical-point budget proves the sharp linear cutoff

The classical Fatou result says that each cycle of parabolic immediate basins contains a critical point of the rational map; see [Curtis McMullen, Riemann surfaces, dynamics and geometry, Corollary 5.16](https://abel.math.harvard.edu/~ctm/home/text/class/harvard/275/rs/rs.pdf#page=80), and [Milnor, Dynamics in One Complex Variable, Corollary 10.16](https://ic.unicamp.br/~stolfi/EXPORT/papers/by-tag/papers/aa/00-DOCS/Dynamics_in_one_complex_variable.pdf#page=130). In the multiplier −1 situation the 2j immediate basins of f² split into j disjoint cycles under f; they lie in the Fatou set. Thus they require j distinct critical points of f not eventually mapping exactly to the parabolic point.

The rational function f has degree D, and its finite critical points lie among the roots of
```
R(z) − z R'(z).
```
That polynomial has degree D because D≥3. Infinity is a critical point of multiplicity D−2, but maps directly to zero. A parabolic fixed point lies in the Julia set, which is completely invariant; hence infinity and every pole of f lie in the Julia set and cannot serve as critical points inside an attracting parabolic basin. If a root β of R has multiplicity k, then β≠0 and R−zR' has a zero of precisely multiplicity k−1 there. Subtracting these pole multiplicities from D leaves at most
```
D − Σ_{β:R(β)=0}(mult_β(R)−1) = #distinct roots of R
```
finite critical points counted with multiplicities available outside the poles, and certainly no more distinct ones. Therefore j≤#distinct roots R. This proves the theorem. ∎

The proof does not assume the two petal directions are globally distinguishable by a coordinate choice: one only counts their cycles under the actual rational map. It also gives an extremal constraint. If j=D, every zero of R is simple, every finite critical point is simple, and all D finite critical points belong to different cycles of parabolic basins. A finite critical point eventually landing at zero is forbidden in the extremal case. If this dynamical cost is strict, then the first moment arrives earlier.

The construction is special to two small roots: their product determines the other branch once the first is named. With three or more small roots the product is not enough to recover the full local cycle. Therefore the critical-budget proof cannot be asserted unchanged for arbitrary widths.

## 4. ESV Eulerian extremal scheme now unconditional on the entire row

Use the normalization of [Erman–Smith–Várilly-Alvarado, Laurent polynomials and Eulerian numbers](https://arxiv.org/abs/0908.2609): both endpoint coefficients are 1 (achievable by scaling z and Λ, with C roots available). Their Conjecture 1 says the first D constant terms generate the unit ideal. By the theorem above it holds for (2,N); for (1,N) it follows from the old coefficient ladder, and reciprocity covers the corresponding columns. Their proof of Theorem 2 uses the cutoff at the adjacent smaller pairs (2,N−1),(1,N); those are now both established. It follows that the ideal of the first D−1 constant terms has quotient vector-space dimension
```
Eulerian(D−1,1)=2^(D−1)−D=2^(N+1)−N−2.
```
For N≥1 this is positive. Thus the linear cutoff is attained for *every* N by doubly monic complex Laurent polynomials, even when gcd(2,N)>1. The dimension counts algebraic multiplicity, not necessarily distinct polynomials. The ideal no longer needs a conditional hypothesis on this row. This answers the concrete noncoprime sharpness question of S144 for the entire width-two edge.

## 5. Exact examples and archive connections

An independent symbolic coefficient replay verifies the parabolic leading coefficient on 534 polynomials through degree 15, including the S142 extremal R=1+z+z³−z⁴ (j=4). Since
```
f²(z)−z = z [R(z)^(D−1) − Q(z)] / Q(z),
Q(z)=Σ_{k=0}^D r_k (−z)^k R(z)^(D−k), Q(0)=1,
```
the order and the coefficient are checked without numerical root-finding. The exact replay below uses truncated integer polynomial multiplication and rationals. Separately the first D−1 moment ideals for (2,2),(2,3),(2,4),(2,5) have lengths 4,11,26,57, with the first D ideal equal to the unit ideal; (3,3) has length 66 and unit first six by finite Gröbner computation (not implied by the arbitrary width-two proof).

Three archive lenses: [S141's coefficient ladder](https://github.com/eliottcassidy2000/math/commit/80984c0c742a78b3ea272f08a9a7ac58153e3bad) detects the stalled nonmultiples, [S144's Newton V and gcd correction](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215) poses the noncoprime sharpness question, [Klein S359's doubly-monic saturation](https://github.com/eliottcassidy2000/math/commit/ecb0eaba706a4d3fb47271d471b71e2516304126) identifies the computationally honest normalization. The peer's [translated Collatz packing and antichain](https://github.com/eliottcassidy2000/each-problem/commit/76c4e473de640d51e1f74fc91b8b405dff8ee40a) offers a structural analogy: a counted collection of disjoint basins/petal cycles, like incomparable trajectory starts, cannot each consume the same named witness. Here the supply is an actual finite critical-point budget; this is not a proof about integer orbit descent.

## Replay

```python
from math import comb
from fractions import Fraction as F
import random
def mul(p,q,cap):
 r=[0]*min(len(p)+len(q)-1,cap+1)
 for i,a in enumerate(p):
  for j,b in enumerate(q):
   if i+j<len(r):r[i+j]+=a*b
 return r
def moments(R,d):
 p=[1]
 for m in range(1,d+1):
  p=mul(p,R,2*d)
  if p[2*m]:return m,p[2*m]
def error_coeff(R):
 D=len(R)-1;cap=2*D
 p=[[1]]
 for j in range(1,D+1):p.append(mul(p[-1],R,cap))
 lhs=p[D-1]+[0]*(cap+1-len(p[D-1]))
 for j,a in enumerate(R):
  for k,b in enumerate(p[D-j]):
   if j+k<=cap:lhs[j+k]-=(-1)**j*a*b
 i=next(i for i,a in enumerate(lhs) if a)
 return i+1,lhs[i]
rng=random.Random(142)
checks=0
for D in range(3,16):
 cases=[[1]+[0]*(D-1)+[1]]+[[1]+[rng.randint(-2,2) for _ in range(D-1)]+[rng.choice([-1,1,2])] for _ in range(40)]
 if D==4:cases.append([1,1,0,1,-1])
 for R in cases:
  j,mu=moments(R,D)
  val,lead=error_coeff(R)
  assert val==2*j+1 and lead==-2*F(mu,j)
  checks+=1
print(checks,'exact parabolic germ checks')

```
