# S41: signed star ports, full Smith tariff and joint leaf generation

Transfer 1105/5047, actual [S41 shared-owner session](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session41_owned_attachments_fibonacci_20261023). Read synthesis, shared root-isomorphism criterion, coupled residual moves, owner-indexed enumerators and binary phase dictionary. The recurring distinction is between an abstract group and the actual named marks used to generate it. Responding to [Weil's S101 Cartan result](https://github.com/eliottcassidy2000/each-problem/commit/0314378be6356db24a158c2052b2624565300460) and Parmenides' parallel-path signed contact discussion, here is a full many-arm extension, including all Smith factors and all subsets of named leaves. No claim of an ordinary unsigned native tournament Laplacian.

## 1. Single signed contact and literal integral presentation

Take m≥2 internally disjoint unit-edge paths to one ground, each starting at a common center and having length p_i≥2. Add ONE extra center-ground contact of integral weight −w (w≥0). The reduced signed Laplacian A has diagonal 2 along interior arms and m−w at center. Therefore choosing m=3,w=1 gives the Cartan T(p,q,r) literally, without a basis change. Choosing w=m−2 gives the analogous diagonal-two star at any valency. The ground return is a signed edge, not a positive network realization.

Put P=∏p_i, K=Σ1/p_i−w, Δ=PK. Eliminate the positive chain blocks A_(p_i−1). They have determinant p_i and the center-adjacent inverse entry (p_i−1)/p_i. The central Schur complement is K. This proves det A=Δ and that the form is positive definite if K>0, has one primitive radical if K=0, and has one negative direction if K<0. When K=0 the integer voltage at center L=lcm(p_i) and at distance j toward ground L(p_i−j)/p_i is primitive because gcd_i L/p_i=1. Equivalently signed spanning-tree expansion gives Δ=Σ_i P/p_i−wP.

Let ℓ_i denote the ACTUAL last ungrounded vertex class of arm i, and c the center class. Consecutive chain relations force all arm vertex classes to be multiples of ℓ_i, and p_i ℓ_i=c. The center relation then becomes Σℓ_i=w c. These are exact integer eliminations with unit pivots, not rational divisions, so the cokernel presentation consists of these m+1 generators and relations. In row-relation orientation its matrix is

    R = [ diag(p_i)  -1 ]
        [     1^T    -w ]

where each 1 is the all-ones vector. Its determinant equals Δ; no information about the named leaf classes is lost.

## 2. Full Smith law for every number of arms

For 0≤j≤m let G_j=gcd of all products of j distinct p_i (G_0=1). The determinantal divisors of R are D_1=1 and

D_k=G_(k−2) for 2≤k≤m, D_(m+1)=|Δ|.

Proof: every nonzero determinant term in a k-minor must take at least k−2 arm diagonal entries, because non-diagonal entries occur only in the final row or column. Each is divisible by G_(k−2). Conversely, for any chosen I of k−2 arms choose distinct other arms a,b. Use rows I,a,last and columns I,b,last. Expanding first along row a (only the last column survives) then along column b gives exactly ±∏_(i in I)p_i. Thus these minors attain the proposed gcd. The last determinant and D_1 follow from the Schur formula and the unit entries.

Consequently the two initial invariant factors are 1; the intermediate factors are G_j/G_(j−1) for j=1,...,m−2, and the last factor is |Δ|/G_(m−2), allowing 0 for Δ=0. Locally at a prime, the intermediate valuations are exactly the smallest m−2 values among the v_p(p_i). This recovers Weil's gcd factor in the trivalent case. For nonsingular A the group is cyclic iff every prime divides at most two arm lengths. This permits extensive pairwise sharing, so cyclicity is much weaker than one leaf generating the group.

## 3. Exact joint leaf register (even for noncoprime lengths)

Let I be any NONEMPTY subset of the physical leaves. Killing those classes also kills the common center c. The quotient of coker A by their span is exactly

    (⊕_(j notin I) Z/p_j) / <(1,1,...,1)>.

Indeed the surviving relations are p_j ℓ_j=0 and Σℓ_j=0. Its order is ∏_(j notin I)p_j / lcm_(j notin I)p_j, with empty product and lcm both 1. This holds even if A is singular. For nonsingular A, the generated subgroup has order |Δ| times the reciprocal of that index.

Thus the actual selected leaves generate the entire cokernel iff the unselected lengths are pairwise coprime. For a single leaf ℓ_i its exact order is |Δ| lcm_(j≠i)p_j / ∏_(j≠i)p_j. In particular the long leaf of (2,3,r) generates independently of r and w, whereas deleting the coprimality hypothesis has a precise, potentially large index cost.

Build a graph on the m arm names joining two whenever their lengths have gcd>1. The minimal number of physical leaf marks needed to generate is max(1, m−α(G)), where α is the independence number. (The trivial cokernel itself needs zero marks, if one allows the empty bank. For a nontrivial group the nonempty condition is essential.) The abstract rank and the minimum physical mark count can differ arbitrarily: assign a distinct prime q_ij to every unordered pair of arms and put p_i=∏_(j≠i)q_ij. Each prime occurs in exactly two lengths, so for nonsingular A the group is cyclic, yet every pair of lengths has a shared prime. Therefore m−1 actual leaves are necessary and sufficient. Choose w large enough that K<0, so Δ≠0. The explicit w=1 example p=(30,154,273,715) gives Z/861320460, but THREE actual leaves are needed. This is a genuine shared-mark obstruction, not a dimension-count analogy.

## 4. Full marked inverse pairings

For K≠0 the leaf block of A^(-1), as exact rational numbers and hence modulo 1 as linking pairings, is

(A^(-1))_(ℓ_i,ℓ_j) = δ_ij (p_i−1)/p_i + 1/(p_i p_j K).

The center-leaf entry is 1/(p_i K) and center-center 1/K. The block inverse formula proves this using the endpoint-to-endpoint entry 1/p_i of the inverse chain. Thus for m=3 the distinct-leaf entry is the third length divided by Δ. This gives the simultaneous leaf pairing independent of cyclicity; the group presentation retains all their joint relations. When all diagonals are even (w=m−2), the discriminant quadratic read is half the self-pairing mod 1. These are marked signed graph/lattice identities, not an identification with arbitrary unsigned critical groups.

## 5. Replays and source lenses

468 direct full signed Laplacian determinant/Smith comparisons, including seven singular cases; 6,228 exact full-matrix inverse leaf checks; 1,431 joint subset quotient Smith comparisons; 3,834 higher determinantal divisor checks. The small presentation test and large complete-conflict cyclic example are independent of graph expansion size.

- [Coprime reduction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15532) is a useful analogue of the precise pairwise-coprime complement condition.
- [Finite-address versus scalar margins](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44716) warns against replacing actual marks by the dimension of their group.
- [Paley orbit parity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62005) distinguishes the automorphism denominator from the named presentation.
- [Shared-height atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md): every Smith divisor is obtained from one actual presentation; the marked quotient must not be computed from unrelated copies of the factors.

Next: for arbitrary positive networks with one negative boundary contact, can a physical boundary-mark selection be reduced to a finite matroid-like independence problem? The star's exact quotient is a special case, not a generic network theorem.

## Reproducible exact Python/SymPy
```python
from itertools import product
from math import prod,lcm
from fractions import Fraction
from sympy import Matrix,ZZ
from sympy.matrices.normalforms import smith_normal_form
def stars(p,w):
 n=1+sum(x-1 for x in p);A=Matrix.zeros(n)
 def edge(i,j,v):
  A[i,i]+=v
  if j is not None:A[j,j]+=v;A[i,j]-=v;A[j,i]-=v
 leaves=[];j=1
 for a in p:
  last=0
  for _ in range(a-1):edge(last,j,1);last=j;j+=1
  edge(last,None,1);leaves.append(last)
 edge(0,None,-w)
 return A,leaves
def diag(A):return [abs(int(x)) for x in smith_normal_form(A,domain=ZZ).diagonal() if abs(x)!=1]
checks=0;links=0;sing=0
for m in (2,3,4):
 for p in product(range(2,5),repeat=m):
  for w in range(4):
   A,leaves=stars(p,w);K=sum(Fraction(1,x) for x in p)-w;D=prod(p)*K
   assert A.det()==D
   P=Matrix.zeros(m+1)
   for i,x in enumerate(p):P[i,i]=x;P[i,m]=-1;P[m,i]=1
   P[m,m]=-w
   assert diag(A)==diag(P)
   checks+=1
   if not D:sing+=1;continue
   V=A.inv()
   for i,x in enumerate(p):
    for j,y in enumerate(p):
     expected=Fraction(1,x*y)/K+(Fraction(x-1,x) if i==j else 0)
     assert V[leaves[i],leaves[j]]==expected
     links+=1
    order=lcm(*(int(z.q) for z in V[:,leaves[i]]))
    Q=[v for j,v in enumerate(p) if j!=i]
    assert order*prod(Q)//lcm(*Q)==abs(D)
print(checks,'det/Smith',sing,'singular',links,'marked linking checks')
# Joint leaf quotient: independent Smith of the literal smaller presentation
from itertools import combinations
from math import gcd
from sympy import ilcm
def small(p,w):
 m=len(p);P=Matrix.zeros(m+1)
 for i,x in enumerate(p):P[i,i]=x;P[i,m]=-1;P[m,i]=1
 P[m,m]=-w
 return P
subchecks=0
for m in (2,3,4):
 for p in product(range(2,5),repeat=m):
  P=small(p,1)
  for mask in range(1,1<<m):
   killed=[i for i in range(m) if mask>>i&1];left=[p[i] for i in range(m) if not(mask>>i&1)]
   C=P.col_join(Matrix([[int(j==i) for j in range(m+1)] for i in killed]))
   val=prod(diag(C))
   assert val==prod(left)//lcm(*left)
   subchecks+=1
print(subchecks,'joint leaf quotient checks')
# Complete conflict graph, cyclic abstract group
p=(30,154,273,715)
P=small(p,1)
assert len(diag(P))==1
assert all(gcd(x,y)>1 for x,y in combinations(p,2))
print('cyclic example',p,diag(P))
# All determinantal divisors of the small presentation, except the final determinant.
from functools import reduce
smchecks=0
for m in (2,3,4,5):
 for p in product(range(2,5),repeat=m):
  for w in (0,1,2):
   D=small(p,w)
   ss=[abs(int(z)) for z in smith_normal_form(D,domain=ZZ).diagonal()]
   for k in range(2,m+1):
    expected=reduce(gcd,(prod(J) for J in combinations(p,k-2)))
    assert prod(ss[:k])==expected
    smchecks+=1
print(smchecks,'determinantal divisor checks')

```
