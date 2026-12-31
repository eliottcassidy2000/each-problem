# Three quarters in an oversized sheet space: the even two-bank case

This completes the remaining case of the [mixed-bank bounds](https://github.com/eliottcassidy2000/each-problem/commit/b0bb481b2752124001deb95ec319446f5f239020) for the [skew double](https://github.com/eliottcassidy2000/proven-conjectures/commit/2b8fd7e53dd197612aa9905a5996b3eb26f11a3a). The restriction to *unchanged arcs across founders* is essential to the optimization problem.

**Sheet-space theorem.** In the singleton tower of height h, if U≤F₂^h has dimension d with 2d≥h+2, every transitive subset of U has cardinality at most 3|U|/4. This is sharp when h=2m, d=m+1.

**Corollary.** For two ordered founders at height 2m, the exact maximum sum of two internally transitive bank sizes with all cross pairings zero is 2·2^m. There are maximizers with unequal bank sizes whenever m≥1.

## The obstruction is a 2-by-2 alternating rectangle or a matched triangle

Label sheets from the innermost doubling outward. For two copies of the same founder, the earliest different bit orients the twin pair from 0 to 1; every subsequent common 1 reverses the result. Between distinct founders the sign relative to the base is (−1)^(x·y).

Split U at its first nonconstant bit. Earlier bits are all zero. Suppressing these bits and the split bit, the two halves are W and v+W in a suffix of length s≤h−1, with dim W=d−1=:b and S=|W|. Arcs from the first half to the second have sign

    (−1)^[x·v + x·y],     x,y∈W.

Let H be dot product restricted to W, q its rank, R its radical. Then q≥2b−s≥1. In a transitive set the retained cross rows must have nested out-neighborhoods: opposite 01 and 10 patterns on two rows give a directed 4-cycle. The same applies to columns.

Suppose more than 3S/2 vertices remain. Both halves then have density >1/2 and some half has density >3/4.

* If q≥2, take the less dense half. The linear parts of its sign exponents on the opposite half range uniformly over a q-dimensional space or its affine translate (rows have linear part Hx; columns have Hy+v|W, writing v|W for x↦x·v). More than half the half-bank cannot have all its linear parts in a subspace of dimension one. Select two independent ones. Each joint bit pattern occurs on exactly S/4 opposite vertices. In particular both discordant patterns survive in the denser half. Impossible. In fact for q≥3 equality is impossible too: at equality either the same argument applies, or both densities are 3/4. In the latter case three independent linear parts survive on one side; the opposite side retains at least six of eight patterns, but a chain in the three-cube has at most four.
* If q=1, H(x,y)=p(x)p(y) for a nonzero functional p. If v|W is independent of p, the two column types have independent linear parts v|W and v|W+p. Both occur among any >S/2 columns, ruling out >3S/4 retained rows. If instead >3S/4 columns remain, they meet all four classes (p(y),v·y). There is a retained row x with p(x)=1. Its incident signs force the two column parity classes to be separated in any transitive order, one entirely before x and one entirely after. But in the **cumulative-parity lexicographic order** of the suffixes z=v+y, the within-half sign for z preceding z' equals (−1)^(z·z'). Indeed at the first differing bit the earlier common parity plus the earlier vertex's bit is zero mod 2, giving the formula by the sheet rule. Between opposite p-classes that exponent is v·v+v·y+v·y'. Thus choosing one representative of each of the four classes would require the lex comparisons between the two pairs to form a checkerboard (or its negation) in order to give one uniform arc direction. No total order permits this. Impossible.
* If q=1 and v|W lies in the span of p, then v∈W+W^⊥. Since s=2b−1 by the dimension guard and rank, W^⊥=R⊂W. Thus v∈W. Match equal suffixes across the halves. More than S/2 matching pairs are complete, so two complete pairs have suffixes x,y with p(x)=0,p(y)=1. Write x',y' for their second copies. Both internal arcs have the same direction; x→x', x→y', y→x', y'→y. If x→y then x'→y'→y→x'; otherwise y→x→y'→y. Impossible.

## Optimization and sharpness

Put B=2^m, h=2m. The two bank spans are orthogonal so their dimensions sum to at most 2m. If both dimensions are ≤m the total is ≤2B. If one dimension is m+1 the theorem gives 3B/2 for that bank and the dimension bound gives B/2 for the other. If one dimension is at least m+2, its cardinality as a transitive set is <πB/2 by the [singleton skew-norm bound](https://github.com/eliottcassidy2000/each-problem/commit/b0bb481b2752124001deb95ec319446f5f239020) and the other has size at most B/4, again enough.

To attain equality for m≥1, use a common high-bit code of equal pairs 00 or 11 on the last 2m−2 bits. On the low two bits give one founder any transitive triple from the four-sheet tournament (for instance take the two top vertices of the second doubling and the bottom twin of their sink). Give the other only 00. Each high-bit code fiber is transitive in cumulative-parity order, and all lower arcs between distinct low-bit vertices survive since the high codes are mutually orthogonal. This gives 3B/2 and B/2; the larger bank is inside a space of dimension m+1, proving sharpness. For m=0 both singleton banks work.

This settles the specified bank optimization, not the height of an arbitrary transitive subset that is allowed to change cross arcs.

## Literal small-space replay

Enumerate reduced row bases and take a source followed by a maximum transitive set in its out-neighborhood. For h=2,4,6, respectively 1 of 1, 4 of 15 and 12 of 651 spaces of dimension m+1 meet the bound. This check uses the actual block recursion, not the rank proof.

```python
from itertools import combinations,product
from functools import lru_cache
from collections import Counter
def spaces(h,d):
 for P in combinations(range(h),d):
  slots=[(i,j) for i,p in enumerate(P) for j in range(p+1,h) if j not in P]
  for mask in range(1<<len(slots)):
   b=[1<<p for p in P]
   for m,(i,j) in enumerate(slots): b[i]|=((mask>>m)&1)<<j
   z=[0]
   for x in b:z += [y^x for y in z]
   yield z
for m in range(1,4):
 h=2*m; S=1<<m
 T=[[False]]
 for i in range(h):
  N=len(T)
  T=[[T[x%N][y%N] ^ (x>=N and y>=N and x!=y) if x%N!=y%N else x<y
      for y in range(2*N)] for x in range(2*N)]
 def trans(z):
  o=[sum(1<<j for j,y in enumerate(z) if T[x][y]) for x in z]
  @lru_cache(None)
  def tau(mask):
   return 1+max((tau(mask&o[i]) for i in range(len(z)) if mask>>i&1),default=-1)
  return tau((1<<len(z))-1)
 a=Counter(trans(z) for z in spaces(h,m+1))
 assert max(a)==3*S//2
 print(h, sorted(a.items()))
```
