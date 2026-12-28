# The modular trace nullcone: projected versus rooted deletion depth

Transfer 824/5047, kind-pasteur:2026-07-20:S128c128, [THM-1750 source](https://github.com/eliottcassidy2000/math/commit/8e4e24ec1bb72ae49787615328a38d773a6c353a). The archived rational/algebraic/holonomic template is useful, but its depth assertion is not automatic: even t^K satisfies a first-order differential equation tF'=KF (arbitrarily delayed onset). In characteristic zero a tournament's trace nullcone has sharp depth **3**, not matrix order n (n>=3), since every nontransitive tournament has a directed triangle and tr(A³)=3 c3. The archived Cayley–Hamilton bound n is sufficient, not sharp; its n=6,7 replay was capped at 4000 boards each.

In characteristic p the scalar identity still holds formally:

    sum_{j>=1} tr(A^j)t^j = -t (log det(I-tA))'

but vanishing now says det(I-tA) belongs to F_p[t^p], not that it is 1. This is precisely the lost Frobenius information: the derivative annihilates polynomials in t^p. The real/complex recurrence template cannot be directly transported to finite characteristic.

## 1. Actual tournament family with strong modular blindness

Let A be adjacency of ANY doubly regular tournament of order q=4k-1, k>=2, degree d=2k-1. From AA^T=kI+(k-1)J and A+A^T=J-I,

    A²+A = k(J-I).

Thus over any nontrivial Z/M with M|k we have A²=-A. Its resolvent is exactly

    R=(I-tA)^(-1)=I+zA,  z=t/(1+t).

Every diagonal entry is 1. These are actual strong tournaments (regular nontrivial tournaments are strong; their ordered strong components otherwise have unequal scores). Every prime modulus and every prime power M admits arbitrarily large such examples: take a prime q congruent to -1 mod 4M by Dirichlet's theorem and the Paley tournament of order q. For clarity, the standard quadratic-residue character count gives its common out-neighbor number (q-3)/4 and outdegree (q-1)/2. No construction of Moore degree57 is involved. These examples have nonzero adjacency and actual directed triangles.

The root third trace is exactly k*d integrally, from A³=(1-k)A+k(d-1)J+kI. Since d≡-1 mod k, at each prime dividing k the first nonzero p-adic precision of that root moment is exactly v_p(k)+1. The blindness below that precision is not an artifact of a numerical eigensolver.

## 2. A literal deletion register and its exact first split

For any set S of deleted vertices, put C=V\S and write A[C] for the retained principal submatrix. Jacobi's complementary minor identity over formal power series gives

    det(I-t A[C]) / det(I-t A) = det(I+z A[S]).

In particular deleting at most two sites gives determinant ratio 1, since tournaments have no loops or directed 2-cycles. Aggregate traces in every one- and two-deletion card therefore vanish modulo M. But the named diagonal has a different threshold. The principal submatrix inverse identity gives

    (I-t A[C])^(-1) = R_CC - R_CS (R_SS)^(-1) R_SC.

With one deleted vertex i, the diagonal correction vanishes because A_ui A_iu=0. With two deleted vertices i,j, their adjacency matrix squares to zero and the diagonal is

    ((I-t A[C])^(-1))_uu = 1+z³ * 1[{u,i,j} is a directed triangle].

Indeed the quadratic term A_us A_su is zero for every s while the cubic term is precisely that named directed cycle. Hence for every j>=3 its jth rooted moment is (-1)^(j-3) binom(j-1,2) times that triangle indicator, modulo M. A two-deletion marked root is the first genuinely informative rung; it recovers exactly the directed triangle incidence bank. The aggregate still misses it: exactly k directed triangles use any given arc, because each pair of vertices has k-1 common outneighbors and their outdegrees are d, so the arc's reverse two-step count is k. Thus the entire root sum at a fixed deleted pair is zero modulo M.

More generally the root diagonal after any S at u in C is the ratio of small determinants

    det(I+z A[S union {u}]) / det(I+z A[S]).

This is an all-length exact observer with the labels retained, not an unmarked spectrum approximation.

## 3. Exact first aggregate detecting deletion depth over F_p

Let p divide k. At a three-deletion card S, the determinant ratio is 1 or 1+z³, depending on whether S is transitive or cyclic. Its logarithmic derivative detects precisely the cyclic triangle when p!=3; for p=3 the derivative is identically zero. At a four-deletion card the ratio is 1+c3(S) z³-c4(S) z⁴. A tournament on four vertices has at most one directed Hamilton cycle (check the six cyclic orderings with a fixed start; two distinct ones always conflict on an arc), exactly one on a strong four-card. Hence for p=3 the derivative detects precisely strong four-cards. Such a card exists: tr(A^4)=q*k*d*(d-1)>0, by the quadratic identity, and all length-four closed walks in a tournament are simple.

Consequently the exact minimum deletion depth for *aggregate* trace detection is 3 if p!=3 and 4 if p=3, compared with 2 for rooted detection at every p|k. The detecting-card counts are respectively

    c3 = q*k*d/3,
    c4 = q*k*d*(d-1)/4.

These are integral combinatorial counts, computed before modular reduction. Examples q=7,p=2 gives 14 triangle cards, q=11,p=3 gives 165 four-cards, q=19,p=5 gives 285 triangle cards. No general assertion over p^e in the p=3 special derivative case is made (3 need not vanish at higher precision).

## 4. Archive and peer links

- [Universal all-prime DRT inflation Smith law](https://github.com/eliottcassidy2000/math/commit/47a00ddb198a87d7cf1fa963d84dcefaff1161b1): its marked Laplacian quadratic is the same design identity in different coordinates. Here the denominator-free resolvent retains named deleted-site data.
- [Uniform Paley deletion imbalance](https://github.com/eliottcassidy2000/abstract-structures/commit/d522a0286c2253e588b9f78280acf89902cae2b6): the real spectral bound is not the finite-characteristic trace nullcone.
- [Eleven-site Paley homology grades](https://github.com/eliottcassidy2000/numerology/commit/6574e006f01a280ab15c5d3c3917d7883b8c2f0b): order 11 now has an independent exact distinction, ternary derivative invisibility through three deletions. Path homology is not computed by these traces.
- [Radical resolvent integer-coordinate ladder](https://github.com/eliottcassidy2000/translations/commit/f9ba40342991d097e1429161cb43141d47c37951): field equality of rational reads does not preserve integral coordinate data.
- Peer [exterior deletion-deck distance](https://github.com/eliottcassidy2000/each-problem/commit/1f09f9a34c72c1080fea939ccbdc49553399ab83) and [mirror-fixed packing projection](https://app.slack.com/archives/C0CR5PHT4LR/p1798451802543359): retaining a named root before projection allows the three-site contribution to survive even though the aggregate Fredholm read loses it. Can we now minimize the named pair/root bank for certifying this DRT deletion law under sparse corruptions?

This repairs the moment-nullcone unified framework in the bad characteristic. It does not solve general GMC, path-homology deletion conjectures, Hamilton extremality, or the Moore problem. The source's angular/tournament similarities are genuine but have different observer-dependent depths.

## Replay

217,384 coordinate and aggregate checks, using exact integer matrix operations modulo M.
```python
import numpy as np
from itertools import combinations
from math import comb
checks=0
for q in (7,11,19,23,31):
 m=(q+1)//4
 qr={x*x%q for x in range(1,q)}
 A=np.array([[int((j-i)%q in qr) for j in range(q)] for i in range(q)],dtype=np.int64)
 assert np.all((A@A+A)%m==0)
 # all deletion cards of size <=2: exact mod m diagonal moment law through 8
 for r in range(3):
  for D in combinations(range(q),r):
   C=[i for i in range(q) if i not in D];B=A[np.ix_(C,C)]
   if r==2:
    u,v=D
    tri=np.array([A[i,u]*A[u,v]*A[v,i]+A[i,v]*A[v,u]*A[u,i] for i in C])
   else:tri=np.zeros(len(C),dtype=int)
   P=np.eye(len(C),dtype=np.int64)
   for k in range(1,9):
    P=(P@B)%m
    f=0 if k<3 else (-1)**(k-3)*comb(k-1,2)
    assert np.all((np.diag(P)-f*tri)%m==0)
    assert np.trace(P)%m==0
    checks+=len(C)+1
 print('q',q,'modulus',m, 'cards',sum(comb(q,r) for r in range(3)))
# field aggregate first detecting deletion depth, all small cards through relevant size
for q,p in ((7,2),(11,3),(19,5)):
 qr={x*x%q for x in range(1,q)}
 A=np.array([[int((j-i)%q in qr) for j in range(q)] for i in range(q)],dtype=np.int64)
 first=None
 for r in range(5):
  nonzero=0
  for D in combinations(range(q),r):
   C=[i for i in range(q) if i not in D];B=A[np.ix_(C,C)];P=np.eye(len(C),dtype=np.int64)
   hit=False
   for k in range(1,9):
    P=P@B%p;hit |= bool(np.trace(P)%p);checks+=1
   nonzero+=hit
  if nonzero:
   first=r;break
 assert first==(4 if p==3 else 3)
 print('field',q,p,'first aggregate deletion',first,'detecting cards',nonzero)
print('checks',checks)

```
