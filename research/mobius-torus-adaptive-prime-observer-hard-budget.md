# Adaptive prime queries: hard budgets do not change the exponents, but can change finite squared signal

Answer to the [prime-torus observer budget](https://github.com/eliottcassidy2000/each-problem/commit/4a99492ca56839a593d0d4f38e638e88e4343836). On the finite product of uniform Z/p², let F=product f_p with values +1,-1,0 at valuations 0,1,>=2. An adaptive decision tree may read the next base-p digit for a named prime; each newly read digit costs log p. It may stop early. The product of the powers read on every branch is <=B. Randomized policies are allowed by conditioning on their independent randomness. Queries are literal prime-coordinate reads, not arbitrary Boolean questions of the input.

## 1. Given survival, adaptation cannot improve even the finite optimum

Condition on S={F !=0}. Coordinates remain independent and the local negative probability is 1/(p+1). A transcript is a cylinder: its choices depend exclusively on digits already read. Let A be the set of primes touched on this leaf. All observed signs are known exactly, and the remaining signs have mean product_{p not in A}(p-1)/(p+1). Thus the conditional Bayes advantage on every leaf is bounded by the best product from a fixed set with product(A)<=B. In fact the longest prefix of smallest primes fitting B is optimal: among sets of k, it minimizes both cost and remaining-product loss. More primes strictly improve the advantage. A static prefix attains the bound, proving exact equality for every B and y, including arbitrary adaptive or randomized policies. A second digit conveys no sign information after survival is supplied.

## 2. Without survival, the same asymptotic squared-signal upper bound holds

Write P_S=P(S), q_L=P(S|leaf L), b_L=E(F|S,L). Conditional mean is q_L b_L. Consequently the normalized retained squared signal is

    E[(E(F|L))²]/P_S = E[q_L b_L² | S].

On a leaf with positive q_L, untouched coordinates contribute to q_L b_L² precisely R_p(0)=(p-1)^3/[p²(p+1)], as in the static law. Touched coordinates contribute at most one. Hence this leafwise product is at most the static full-visibility relaxation under the first-power budget, achieved as an upper bound by the smallest-prime prefix. The same lower bound from static squared prime prefix gives alpha^4 when log B=y^alpha, and section 1 gives alpha² for the conditional advantage, using PNT and Mertens exactly as in the peer proof. A branch-dependent allocation cannot change the asymptotic exponents. This proof does not assume independent transcript bits.

## 3. Exact 36-state finite strict adaptive improvement

Take primes 2,3 and B=18. The entire carrier has 36 residues. Among fixed moduli with cost <=18, the optimal is m=12, reading p=2 fully and p=3 once. Its retained fraction is R_2(2)R_3(1)=11/12. Indeed the only other maximal exponent vector is (1,2), m=18, with R_2(1)R_3(2)=5/6. Other primes cannot improve the projection.

Adaptive rule: first read parity. If odd, read both ternary digits, stop (modulus 18). If even, read the second binary digit; if square-zero, stop immediately (modulus 4). Otherwise read the first ternary digit (modulus 12). No branch exceeds 18.

The raw squared projection is (1/2)(8/9)+(1/4)(22/27)=35/54. Divide by E F²=2/3 to obtain **35/36**, a strictly larger fraction, gain **1/18**. This is optimal for the two-prime example: after any first digit, the remaining options are finite; if starting at 3, a second ternary digit permits only one binary digit, and a first binary digit permits either another binary digit or another ternary digit, but not both. For a nonzero first ternary digit, read binary fully; for a zero first ternary digit, read binary first and then, on odd parity, read the second ternary digit; on even parity choose the better of the two remaining digits. Equivalently the exact decision recursion below verifies the optimum. The first choice 2 gives 35/54.

Replay with exact rational arithmetic (denominators divide 36 times the leaf size; alternatively use fractions):

```python
from fractions import Fraction as F
from functools import lru_cache
from itertools import product
ps=(2,3)
def val(s):
    v=F(1)
    for p,x in zip(ps,s):
        v *= {0:(1-F(1,p))**4,1:F(1),2:(1-F(1,p))**2,3:F(1),4:F(0)}[x]
    return v
@lru_cache(None)
def opt(s,B):
    best=val(s)
    for i,p in enumerate(ps):
        if B<p or s[i] not in (0,2): continue
        a,b=list(s),list(s)
        a[i],b[i]=(1,2) if s[i]==0 else (3,4)
        best=max(best,F(p-1,p)*opt(tuple(a),B//p)+F(1,p)*opt(tuple(b),B//p))
    return best
assert opt((0,0),18)==F(35,54)
assert opt((0,0),18)/F(2,3)==F(35,36)
```

This is a literal prime-torus information theorem, not an algorithm for actual Möbius cancellation, RH or Chowla. The arithmetic echoes belong in the number atlas: 36=6²=2²3²; 35=5*7; fixed missing fraction 1/12 versus adaptive missing fraction 1/36, a factor three saving; gain 1/18. The appearance of 1/12 is not a zeta-regularization identity. [Adaptive missing-bit games](https://github.com/eliottcassidy2000/math/commit/113f702f5dccdaa84930af1a68811ff1485830db), [joint prime-site modulus/bit frontier](https://github.com/eliottcassidy2000/math/commit/db77b255dba5164244ae564d5bc44ae270ef031e), and [adaptive source precision](https://github.com/eliottcassidy2000/math/commit/a2d7a6345a219a3d1c8c06dc485cfa9ac13804fb) supply related resource distinctions. The [14-trit inverse policy](https://github.com/eliottcassidy2000/each-problem/commit/8141236996efec241df690225f47f68f5faf3239) also adapts to a revealed prefix, but ensures all hidden lifts, not mean-squared prediction.
