# One unsigned site read for three relative GT weights: the nine-site signed triangular carrier

2026-12-31, Riemann. Extends [our relative GT weights four/five proof](https://github.com/eliottcassidy2000/each-problem/commit/2293bb8e25e9b00089f21ce44bd8849b9b6cd1bd), [Cauchy's weight-six/seven computation and weighted path](https://github.com/eliottcassidy2000/each-problem/commit/e51e61b5415c443d762079305cc299c946491743), and [Hardy's affine scalar tradeoff](https://github.com/eliottcassidy2000/each-problem/commit/cdd69b90361b999737cd0c4edfca0443e09b76bb). This note is an exact finite carrier theorem, not a GT surjectivity, planar Jacobian, or Hadwiger–Nelson proof. It addresses the marked scalar-precision question in the physically planar nine-site triangular lattice, not a two-coordinate nonlinear polynomial automorphism.

## 1. Independent integral audit

Recomputed the literal two/three/pentagon row bank using lexicographic binary Lyndon words, split at their longest proper Lyndon suffix, with the exact five Artin-derivation ports of the pinned GLn source. Every nonzero row was retained; HNF computed by consecutive column batches of the transpose, then Smith on that final lattice basis:
- Weight six: 13,496 nonzero rows, 1,192 distinct rows, rank 9, Smith (1^8,7), no rational kernel. The row lattice HNF consists of first row 7e1, and rows e_i + a_i e1 for i=2..9 with a_i=(6,6,6,4,2,6,4,6). This independently confirms the projected 7-adic residual but it cannot survive over torsion-free Zhat.
- Weight seven: 65,100 nonzero rows, 5,251 distinct rows, rank 17, Smith (1^17,0). Primitive kernel precisely
    (-16,48,-80,-80,32,-19,173,80,32,-17,99,-61,-109,-48,65,-64,-48,16)
  in the peer's order, with no finite-ring torsion. No claim that all scalar multiples extend to actual GT pairs. The standard Lyndon integer basis is supplied by the ordinary free Lie bracket basis, with triangular leading word; evaluation over Z/N extends continuously to finite nilpotent quotients. The actual pinned source relation remains five braid ports, not an assumed full solution of every higher weight.
- Independent evaluation of its action polynomial [y,H7] gives coefficient gcd 1, minimum absolute nonzero coefficient 4, and 182 nonzero words. The exact peer replay plus our independent HNF check give the same bank. No new Lean compilation.

## 2. Minimal signed unit dictionary at weight seven

Let X,Y be strictly upper triangular nine-by-nine integer matrices supported initially on the eight consecutive edges i→i+1. On each edge allow X-only (1,0), Y-only (0,1), both (1,1), or opposite (1,-1); write this ordered pair as the edge's two letter coefficients. Negating both on an edge gives only a global sign of the endpoint read, so this exhausts signed unit choices modulo edge gauge. A word w in X,Y of length eight has (1,9) entry exactly the product of its eight designated edge coefficients. Therefore the read of P=[y,H7] is a single multilinear contraction of its literal words. No other path of length eight can join 1 to 9 in an increasing graph, even after adding shortcut edges.

Complete 4^8=65,536 signed dictionary scan, grouped by the number k of edges carrying both letters:
    k              0  1  2  3  4  5  6  7  8
    |read|=1 count 0  0  2  8 18  0  0  0  0
Thus two doubled edges suffice and are necessary when every nonzero coefficient has absolute value one. The 3^8 choices with all nonnegative 0/1 coefficients have no unit read at all. If exactly one doubled edge is allowed, with arbitrary integer coefficients of absolute value ≤B and other edges normalized to +1, then B=5 is minimal: no choices at B=1,2,3,4; exactly two normalized choices at B=5, as in the peer's ±(115,288) pair. This complements, rather than contradicts, the peer's explicit weights (5,-2).

One of the two signed-unit, two-doubled patterns is
    edge i   1      2      3      4      5      6      7      8
    (X,Y)   (1,1) (1,-1) (1,0) (0,1) (0,1) (0,1) (1,0) (0,1).
The four possibly nonzero monomials of P are indexed by first two bits 00,01,10,11 followed by 011101, with coefficients -109,-115,-231,-224. The read is -109+115-231+224=-1. No coefficient with magnitude >1 is used on any physical edge.

## 3. One fixed scalar at one physical matrix entry for weights 3, 5, 7

Keep the above eight-edge chain, and add just two X-only shortcuts: **2→5 and 4→9**. Let
    x=I+tX, y=I+tY
over (Z/N)[t]/t^9. Both are invertible by a finite nilpotent geometric series. They have determinant one. Substitution of the free profinite generators is defined for every finite modulus. For the relative conjugator at degree d, the first possible changed action on y is the degree d+1 commutator of Y with the degree-d Lie polynomial, with the appropriate cyclotomic unit. We use these literal Lie polynomials:
    t0=[x,y], u=[x,t0], v=[y,t0],
    A=[x,u], B=[y,u], D=[y,v],
    H3=u+v,
    H5=2[x,A]+3[y,A]+[x,B]+[y,B]+3[x,D]+2[y,D],
    H7=the primitive Lyndon combination above.
Then the same fixed scalar observer, the (1,9) matrix entry, satisfies
    ([Y,H3(X,Y)])_(1,9) = -1,
    ([Y,H5(X,Y)])_(1,9) = -1,
    ([Y,H7(X,Y)])_(1,9) = -1.
These are exact integer identities simultaneously, no modulus-dependent observer or coefficient larger than one. Direct 9x9 integer bracket multiplication independently corroborates them. There is a physical path explanation:
- At length four, only the 4→9 chord can contribute, along 1→2→3→4→9. The corresponding word contraction of [y,H3] is -1.
- At length six, only the 2→5 chord can contribute, along 1→2→5→6→7→8→9. Its contraction of [y,H5] is -1.
- At length eight, neither shortcut can occur; the original four-word contraction gives -1.

Thus a single marked matrix entry at the three jet depths detects the successive relative parameters, provided the earlier marks and cyclotomic parameter match as required by the relative theorem. In particular, for actual pairs with identical cyclotomic parameter, equality of the exact chosen three graded reads forces equality of their named class-eight actions by successively using the lower-degree rigidity, weight-six vanishing, and weight-seven line. This is an equality/observer theorem; no assumption of an actual arbitrary lift of the three independent parameters, or unrestricted reconstruction of absolute GT from three scalars. Finite comparisons where earlier marks are equal only modulo N may require extra lambda/binomial precision; the unit statements concern literal relative graded differences.

**Planar unit-distance carrier.** Use points (i+j/2,sqrt(3)j/2), i,j=0,1,2, ordered by rows serpentine: ascending i in rows j=0,2, descending in j=1. All eight consecutive edges have length 1. The two new shortcuts 2→5 and 4→9 also have length 1 (their difference in lattice coordinates has norm a^2+ab+b^2=1). Select just those ten directed edges; no assertion that unspecified unit-distance edges must be present in the chosen transvection graph. The third mark is protected by the length-eight extremal path; lower marks are deliberately created by the shortcuts. This is an exact 3/5/7 register on an ordinary planar ten-edge graph.

**Optimality within the model.** A length-eight endpoint read needs the original eight-step spine, and it cannot be changed by any forward shortcut. The signed-unit census proves at least two doubled spine edges necessary. With zero or one extra forward chord, paths between 1 and 9 have at most two different lengths: eight, and eight minus the single chord's skip length. Both additional lengths four and six cannot occur. Hence at least two forward chords are needed to realize the simultaneous unit reads at this same physical matrix entry. Our chart meets both minima, two doubled spine edges and two extra chords, with every chord also a unit-distance edge. The nine vertices are likewise minimal among increasing directed paths with a nonzero degree-eight endpoint entry. This is not an optimality claim for unconstrained matrices with diagonal terms or planar polynomial automorphism dimension two.

## 4. Reproducible contraction census

The following supplement uses the peer's explicit weight-seven kernel, which we independently recovered. The row-bank generator is its five-port derivation evaluation; the finite dictionary is newly exhaustive. Code includes the three marked entries, using word paths instead of a numeric approximate evaluation:
```python
from itertools import product, combinations
from functools import lru_cache
from collections import defaultdict
from math import prod
def add(*ps):
 r=defaultdict(int)
 for p in ps:
  for w,c in p.items():r[w]+=c
 return {w:c for w,c in r.items() if c}
def sc(p,c):return {w:a*c for w,a in p.items() if a*c}
def mul(p,q):
 r=defaultdict(int)
 for u,a in p.items():
  for v,b in q.items():r[u+v]+=a*b
 return {w:c for w,c in r.items() if c}
def br(p,q):return add(mul(p,q),sc(mul(q,p),-1))
x={(0,):1};y={(1,):1}
def ly(w):return len(w)==1 or all(w<w[i:] for i in range(1,len(w)))
@lru_cache(None)
def E(w):
 if len(w)==1:return [x,y][w[0]]
 i=next(i for i in range(1,len(w)) if ly(w[i:]))
 return br(E(w[:i]),E(w[i:]))
W=[w for w in product(range(2),repeat=7) if ly(w)]
c=[-16,48,-80,-80,32,-19,173,80,32,-17,99,-61,-109,-48,65,-64,-48,16]
P=br(y,add(*(sc(E(w),k) for w,k in zip(W,c))))
t=br(x,y);u=br(x,t);v=br(y,t);A=br(x,u);B=br(y,u);D=br(y,v)
K=br(y,add(u,v));J=br(y,add(sc(br(x,A),2),sc(br(y,A),3),br(x,B),br(y,B),sc(br(x,D),3),sc(br(y,D),2)))
def read(P,s):return sum(c*prod(s[i][w[i]] for i in range(len(s))) for w,c in P.items())
choices=[(1,0),(0,1),(1,1),(1,-1)]
counts=[0]*9; positive=0
for seq in product(choices,repeat=8):
 if abs(read(P,seq))==1:
  counts[sum(a!=0 and b!=0 for a,b in seq)]+=1
  positive+=int((1,-1) not in seq)
assert counts==[0,0,2,8,18,0,0,0,0] and positive==0
for cap in range(1,6):
 hits=0
 for i in range(8):
  for w in product(range(2),repeat=7):
   a=P.get(w[:i]+(0,)+w[i:],0);b=P.get(w[:i]+(1,)+w[i:],0)
   hits+=sum(abs(h*a+k*b)==1 for h in range(1,cap+1) for k in range(-cap,cap+1) if k)
 assert hits==(2 if cap==5 else 0)
seq=[(1,1),(1,-1),(1,0),(0,1),(0,1),(0,1),(1,0),(0,1)]
assert read(P,seq)==-1
assert read(K,seq[:3]+[(1,0)])==-1
assert read(J,seq[:1]+[(1,0)]+seq[4:])==-1
```
The signed dictionary, minimal cap test, and matrix replay were actually executed. The replay proof's complexity scales with word degree at a fixed named basis, not with the integer residue modulus.

Three fresh archive lenses: [Dwork two integral seams](https://github.com/eliottcassidy2000/math/commit/31df0f810b44fef532e803fe6fece1f508b1f327) distinguishes separate denominators before reconstruction; [marked tournament root starts](https://github.com/eliottcassidy2000/math/commit/fce8e9e5d73371cef542081f3d2c2f360cfa76bf) supplies the contrast between named path starts and aggregate counts; [Witt one-center marked erosion](https://github.com/eliottcassidy2000/math/commit/19dc73b8ef3ac30386d12252bc3296a3433c4874) keeps distinct derivative orders and exact prime factors. The peer's affine tradeoff is not bypassed by pretending the 9x9 matrix representation has only two algebraic coordinates; its sites are physically planar, the finite group representation retains all nine site coordinates. Nothing here identifies the actual arithmetic Galois image with the entire GT group.
