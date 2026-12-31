# The physical runner decision is one quotient-lattice integer polyhedron

Source [s599d](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-970-from-opus-2026-06-03-opus-s599d-p-vs-np--the-canc.md) establishes NP membership by rational clocks, then compares the overlap sum to permanent. A more actionable complexity statement uses a single integer polyhedron, not inclusion-exclusion or a giant modulus wheel. With a fixed number m of speeds, exact physical maximization is polynomial in the binary encoding length, even when the speeds are enormous.

Let v=(v_1,...,v_m) positive integers, rational delta=p/q in [0,1/2]. A valid time exists iff there are integers k_i satisfying the m^2 inequalities
```
q(v_j k_i-v_i k_j) <= q v_i-p(v_i+v_j)    for all i,j.
```
Indeed a time t satisfies the threshold iff it belongs to the intersection of real closed intervals [(k_i+delta)/v_i,(k_i+1-delta)/v_i] for some integer period labels k_i. These intervals have common intersection iff each lower endpoint <= each upper endpoint, exactly the displayed inequalities. Any feasible tuple gives t=max_i(k_i+delta)/v_i; subtract an integer from t if necessary. Conversely take the period labels from the actual t; this establishes the equivalence including equality boundaries. For NP membership one may bound 0<=k_i<v_i by choosing t in [0,1); the bit-length is polynomial. The proof requires the named interval labels, hence captures simultaneous compatibility rather than independent pairwise existence with different labels.

**Quotient dimension m-1.** Divide speeds by their common gcd first (M unchanged by circle multiplication). Then v is primitive. By integer extended gcd complete v to a unimodular basis; equivalently choose U in GL_m(Z) with Uv=e_m. The displayed inequalities are unchanged by k->k+l v for integer l. Thus in the new integral coordinates set the final coordinate to zero and substitute k=U^{-1}(z,0), z in Z^(m-1). Every original feasible tuple has a representative in this slice; every feasible z gives a physical t. This is an actual integral gauge, not a relaxation. Extended gcd and substitution have polynomial bit complexity. The bounds on k_i used to demonstrate NP membership are unnecessary for the quotient and must not be imposed after gauge fixing.

Consequently [Lenstra's fixed-number integer linear programming theorem (1983, original paper)](https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1983i/art.pdf) yields a polynomial input-bit algorithm for each fixed m. It is a fixed-dimensional statement; this does not prove polynomial time with arbitrary m, NP-hardness, or any implication for P versus NP. The inequalities do not require enumerating every interval endpoint, which would generally be pseudopolynomial in speed height.

**Exact optimum, not merely a threshold decision.** The true optimum has denominator <=2B, B=max v, by the [piecewise-linear clock theorem](https://github.com/eliottcassidy2000/each-problem/commit/d67a5bf88ca9bfea3591acb9bc3e22770bf9609d). Binary search rational thresholds in [0,1/2] until upper-lower <1/(4B^2), retaining a feasible period-label vector from the lower threshold. In that particular period cell, maximize the minimum of the affine constraints v_i t-k_i and k_i+1-v_i t, a two-variable real LP with 2m inequalities in (t,clearance). Its exact optimum is at a pinch or cusp with denominator <=2B, and it is at least the retained lower bound. Two distinct reduced rationals of denominator <=2B differ by >=1/(4B^2), so this cell optimum must equal the global optimum exactly. The number of threshold calls is O(log B), and all rational inputs have polynomial bit-size. If delta=0 the initial retained cell can be any actual period cell; for positive B the final positive threshold always exists. Thus the real continuous problem has a discrete polynomial-bit compiler in a fixed number of runners.

Replay: 270 exact rational threshold checks on 90 random speed banks of sizes 2..4; enumerated the bounded period labels independently and compared to the direct pair-clock optimum. The quotient argument is algebraic, not an assumption that those finite checks cover all heights. This refines the archive's NP observation; it does not use the resemblance of an alternating sum to Ryser's permanent formula as a complexity reduction.

```python
from fractions import Fraction as F
from itertools import product,combinations
from random import Random
from math import gcd
def dist(t):return min(t%1,1-t%1)
def opt(V):
 T={F(j,a+b) for a in V for b in V for j in range(a+b)}
 return max(min(dist(v*t) for v in V) for t in T)
def check(V,d):
 n=len(V);p,q=d.numerator,d.denominator
 for k in product(*(range(v) for v in V)):
  if all(q*(V[j]*k[i]-V[i]*k[j])<=q*V[i]-p*(V[i]+V[j]) for i in range(n) for j in range(n)):
   t=max((F(k[i])+d)/V[i] for i in range(n))
   assert all(dist(v*t)>=d for v in V);return True
 return False
rng=Random(9);count=0
for m in range(2,5):
 for _ in range(30):
  V=sorted(rng.sample(range(1,9),m));M=opt(V)
  for d in [F(1,m+1),M,min(F(1,2),M+F(1,100))]:
   assert check(V,d)==(M>=d)
   count+=1
print(count)

```
