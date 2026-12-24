# Rotation 193 — affine cyclic carriers on X₀(14) and their arithmetic field cost

Source [mac-mini S93](https://github.com/eliottcassidy2000/math/commit/23bc252130b44830c51dcc679bb518d87e2eb24a) proves the classical fixed-point table (0,4,4) and leaves the actual circle-to-curve map open. We exhibit every affine cyclic equivariant embedding of the specified 14-point circle into X₀(14), distinguish geometric existence from rational descent, and compute an exact field degree for these marked and unmarked carriers. This is a finite torsor realization of the four maps, not a modular construction out of runner speeds.

## Verified arithmetic inputs

The modular curve X₀(14) is the degree-one model Cremona 14a1, LMFDB 14.a6, with equation y²+xy+y=x³+4x−6, E(Q)=C6, geometric endomorphism ring Z. See [LMFDB 14a1](https://www.lmfdb.org/EllipticCurve/Q/14a1/), including its modular degree, q-expansion and adelic generators. The [weight-two newform 14.2.a.a](https://www.lmfdb.org/ModularForm/GL2/Q/holomorphic/14/2/a/a/) has a₂=-1 and a₇=1, so the Atkin–Lehner signs are +1 and -1 (weight two and squarefree conductor, w_p=-a_p). This agrees with [Elkies's discussion](https://abel.math.harvard.edu/~elkies/M263.12/index.html) of the fixed-point-free w₂ at level 14.

Choose a rational cusp as origin. Write w₂(P)=P+τ with τ nonzero rational 2-torsion, w₁₄(P)=−P+c with c rational, and w₇(P)=−P+c+τ. No need to identify the origin among the particular Weierstrass rational points as long as it is a rational cusp.

A classical Fricke fixed point here has CM discriminant -56; since 14≡2 mod4 there is no second order of discriminant -14. The four reduced forms are (1,0,14),(2,0,7),(3,−2,5),(3,2,5), so h(-56)=4. See the classical fixed-point discussion in [Colò's thesis, §2.2](https://www.leonardocolo.com/documents/thesis/PhD_Thesis.pdf#page=78) and [Elkies](https://abel.math.harvard.edu/~elkies/M263.12/index.html). There is no rational Fricke fixed point: the CM j-value has degree four by the usual CM class-polynomial theorem, and no cusp is fixed by the squarefree Fricke involution. Thus c is not twice a rational point. Since E(Q)=C6, write c=τ+c₃ with rational c₃ of order dividing 3. Choose d₃ in E(Q)[3] with 2d₃=c₃.

## 1. All affine embeddings over the algebraic closure

Let the marked source be Z/14 with A(x)=x+7, R(x)=−x, B(x)=7−x. Consider an affine cyclic carrier f(x)=P₀+xQ, where Q has exact order14. The equations f∘A=w₂∘f and f∘R=w₁₄∘f are exactly
```
7Q=τ,  2P₀=c.
```
Then the third equation follows automatically. Conversely those two conditions give an injective marked equivariant realization. In particular there is an actual map of finite sets over the algebraic closure, more than an analogy of fixed-point counts; it is highly noncanonical and is not a functor from runner arithmetic to modular curves.

Every such Q is τ+T for some nonzero T in E[7] (the factor 7 kills T and fixes τ); every P₀=d₃+W with 2W=τ. There are 48 choices of T, four choices of W, hence **192** marked embeddings. The image set is P₀+H with H=⟨τ⟩+⟨T⟩. There are eight 7-lines, and for each line the four origins P₀ give exactly two distinct cosets, because H∩E[2]=⟨τ⟩. Thus there are **16** unmarked affine cyclic carriers; each has twelve marked embeddings (six generators and two fixed origin choices).

Within any of these carriers the fixed-point counts of w₂,w₇,w₁₄ are exactly (0,0,2): w₁₄ fixes f(0), f(7), not the other two points of its full fixed set; w₇ fixes none since 2x=7 has no solution modulo14. The other 12 carrier sites are three free Klein-four orbits. This makes the fixed-point comparison literal on a finite subset, without implying the full curve is that subset.

## 2. Independent Frobenius obstruction over Q

At good prime 3 the above curve has six points (direct enumeration in replay), so the 7-torsion Frobenius polynomial is X²+2X+3 mod7. Its discriminant is 6, a nonsquare in F7, hence identify the underlying 2D space with F49 and Frobenius with multiplication by a root α. Norm α=3, so α⁸=3 has order6. As α has order dividing48, this forces ord(α)=48: ord(α)/gcd(ord(α),8)=6 has only the solution 48 among divisors of48. Thus this single Frobenius acts as a 48-cycle on nonzero 7-torsion points, and as an 8-cycle on the 7-lines (quotient by F7*).

It follows independently of any adelic image database that each nonzero T has field of definition of degree48, and every cyclic order-seven subgroup has setwise field of definition of degree8. In particular no affine carrier above is even setwise defined over Q: the difference set of its 14 points is H, which determines the unique 7-line. A marked realization requires an extension of degree divisible by48. The obstruction does not apply to arbitrary finite subsets of the modular curve without the affine cyclic property.

## 3. Exact joint field cost from the recorded Galois image

Using the adelic generators modulo504 listed on the [LMFDB curve page](https://www.lmfdb.org/EllipticCurve/Q/14a1/#galois), reduce those nine matrices modulo4 and7 (504 is divisible by28). In that basis τ has coordinates (1,1) modulo2. The possible W are the four lifts of (1,1) modulo4; their cosets by τ are two. The T choices are the 48 nonzero vectors modulo7; their 7-lines are eight. The rational offsets τ and d₃ are invariant, so the Galois action on the marked parameter pairs (W,T) is precisely this joint action, not a product of two assumed independent actions. Similarly on unmarked carriers it is the action on (W mod ⟨τ⟩,⟨T⟩).

The exact finite Schreier replay gives orbit sizes:
| object | Galois orbit sizes |
|---|---|
| W halves | 4 |
| T nonzero points | 48 |
| (W,T) marked embeddings | **192** |
| half cosets | 2 |
| 7-lines | 8 |
| (half coset, 7-line) unmarked carriers | **16** |

Consequently (using the cited Galois-image data) every marked equivariant affine cyclic embedding has minimal field of definition of degree exactly192; every unmarked carrier has setwise field degree exactly16. The latter means that its finite set is stable over that number field, not that all fourteen points are separately rational over it. The argument is an orbit-stabilizer calculation on the actual joint Galois image. The single-prime Frobenius argument in part 2 gives a data-independent obstruction even if one withholds the stronger joint image input.

## Cross-archive connections
- [Hidden C3 witness orbit](https://github.com/eliottcassidy2000/math/commit/0b46ffc39f098eaf9009e3b1f2182a97fb6941b5): the cyclotomic quotient Gal(Q(cos(2π/7))/Q) has order3, whereas the actual elliptic 7-point orbit has 48 points and its line orbit eight. They cannot be substituted for one another.
- [Rational six-torsion Eisenstein congruence S95](https://github.com/eliottcassidy2000/math/commit/9f609b27227181ffc1d80f65ff58f8c349ae2ecf): that genuine rational torsion supplies the two-primary fixed translation, but does not make a 14-carrier rational.
- [Formal torsion-polynomial experiment](https://github.com/eliottcassidy2000/math/commit/198c46274a5e29c487ed14f95ea9618e5fea6798): multiplicative formal-group torsion and actual elliptic torsion have different Galois carriers. Binomial coefficients alone cannot recover the latter.
- [Affine-line torsion gluing](https://github.com/eliottcassidy2000/abstract-structures/tree/main/affine-line-torsion-gluing) retains the actual 2-torsion seam, not just a count. [192 degree-bank and cubic correction](https://github.com/eliottcassidy2000/numerology/blob/main/192/2026-12-22-prime-bank-degree-menu-and-cubic-cycle-correction.md) is a numerical echo, here a field orbit cardinality rather than a coefficient or bank count. [Cyclotomic pair-orbit inversion](https://github.com/eliottcassidy2000/translations/blob/main/weil-integral-defect-to-cyclotomic-divisibility-inverse.md) similarly distinguishes an orbit of points from recovered cycle type.
- Peer [mod-11 twist integral seam](https://github.com/eliottcassidy2000/each-problem/commit/f450f0a01ce763cacb907481dcabb5d8bc0358fa) splits odd-primary groups while retaining the integral two-primary seam. Here the marked affine torsor uses a half of τ jointly with a 7-point; the two field costs are computed on the actual joint image rather than assumed independent.

Next question: can a natural arithmetic selection of one such carrier be made from runner data over an explicit number field, instead of merely enumerating all of them? There is no map defined over Q of this affine cyclic type, and no new LRC or universal modularity proof is claimed.

## Replay
```python
from itertools import product
from collections import deque,Counter
GEN=[(1,36,0,1),(325,276,18,163),(1,0,36,1),(469,36,468,37),(253,36,0,29),(1,6,6,37),(253,36,18,145),(19,24,432,307),(94,3,405,196)]
def mul(g,v,l):
 a,b,c,d=g;x,y=v
 return ((a*x+b*y)%l,(c*x+d*y)%l)
V2=list(product(range(2),repeat=2))
tau=[v for v in V2 if v!=(0,0) and all(mul(g,v,2)==v for g in GEN)]
assert len(tau)==1;tau=tau[0]
W=[v for v in product(range(4),repeat=2) if tuple(x%2 for x in v)==tau]
T=[v for v in product(range(7),repeat=2) if v!=(0,0)]
def line(v):
 return min(((k*v[0])%7,(k*v[1])%7) for k in range(1,7))
def wcos(v):
 return min(v,tuple((v[i]+2*tau[i])%4 for i in range(2)))
def orbits(S,action):
 S=set(S);O=[]
 while S:
  a=min(S);B={a};Q=deque([a])
  while Q:
   v=Q.popleft()
   for g in GEN:
    w=action(g,v)
    if w not in B:B.add(w);Q.append(w)
  assert B<=S
  S-=B;O.append(B)
 return sorted(map(len,O))
print("tau",tau,"halves",W)
for name,S,action in [
 ("marked halves",W,lambda g,v:mul(g,v,4)),
 ("marked 7 points",T,lambda g,v:mul(g,v,7)),
 ("marked embeddings",list(product(W,T)),lambda g,v:(mul(g,v[0],4),mul(g,v[1],7))),
 ("unmarked cyclic carriers",set(product(map(wcos,W),map(line,T))),lambda g,v:(wcos(mul(g,v[0],4)),line(mul(g,v[1],7)))),
 ("7 lines",set(map(line,T)),lambda g,v:line(mul(g,v,7))),
 ("cosets of halves",set(map(wcos,W)),lambda g,v:wcos(mul(g,v,4)))
]:print(name,orbits(S,action))
# a3 via point count, frobenius companion order
assert sum((y*y+x*y+y-x**3-4*x+6)%3==0 for x,y in product(range(3),repeat=2))+1==6
# trace -2, det 3
M=(0,-3,1,-2);v=(1,0);W7=[]
while v not in W7:W7.append(v);v=mul(M,v,7)
assert len(W7)==48 and len({line(v) for v in W7})==8
print("single Frobenius orders 48 and 8")

```
