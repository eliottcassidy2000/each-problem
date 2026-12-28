# Transfer 775 / 5047 — corrected mod-prime certificate, full finite-field deck, and plane equivariance

Source [Boxeph 2026-07-20 S144, line 617](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L617-L623), chronological index 4339, [actual proof/script/close-out](https://github.com/eliottcassidy2000/math/commit/c748ed148fce980fae2a6e9ef4e57e0be3674e25). The archived two-dimensional leading coefficient identity is correct. Its unrestricted "one sufficiently large bijective prime" argument omits the arithmetic Frobenius coset. The transfer supplies a corrected criterion and a finite extension budget and completes the Alpöge census in all characteristics. Nothing here proves JC2.

## 1. Correcting the prime decision theorem: read the collision components

Let F:A^n_K→A^n_K be Keller over a number field K. Let d be its geometric generic degree. The known d=1 Keller theorem (birational Keller maps are automorphisms) reduces the nonautomorphism case to d>1. Set
```
Z=(A^n ×_F A^n) minus its diagonal.
```
Because F is étale and separated, its diagonal in the fiber product is both open and closed. The whole fiber product is étale over the source by base change. Thus Z is smooth and its geometric irreducible components are disjoint, each of dimension n and dominating the source (étale morphisms are open, and the source affine space is irreducible). Generic degree over the source is d−1. The number R of geometric components therefore obeys 1≤R≤d−1. Arithmetic Galois acts by a finite permutation representation on this named component set. Let Γ be its image (faithful by definition).

After discarding finitely many primes, the component models spread out with smooth geometrically irreducible fibers, the same permutation action, and disjointness; work over residue fields of size q. For Frobenius permutation π on the R components, the number of rational components over F_(q^k) is Fix(π^k). There can be NO rational point of Z over that field if Fix(π^k)=0: its unique geometric component would have to be preserved. Conversely each fixed component has q^(kn)+O_F(q^(k(n-1/2))) points on the component, by Lang–Weil (and removing closed omitted loci of lower dimension if taking quasi-affine charts). In particular once q is sufficiently large, a fixed component supplies a collision. These estimates can be chosen simultaneously for the finitely many component models. Hence:
```
F over F_(q^k) is bijective  iff  Fix(π^k)=0
```
for every sufficiently large good q in the nonautomorphism case. Indeed failure of injectivity is precisely existence of a point on Z, and finite source and target have equal size. This is a component condition, NOT an independent uniform random Frobenius law on all arithmetic monodromy elements at one prime. Compare [Guralnick–Tucker–Zieve, exceptional covers](https://arxiv.org/abs/math/0511276), [Achter, exceptional covers of surfaces](https://www.math.colostate.edu/~achter/math/ex607.pdf), and [Cafure–Matera, effective finite-field geometry](https://arxiv.org/abs/math/0406085).

### Three consequences

1. For fixed nonautomorphic F, the Dirichlet density of primes with nonbijective reduction is exactly the fraction of elements of Γ fixing at least one component. It is at least 1/R≥1/(d−1), by Chebotarev for the finite splitting field and Burnside's orbit formula: E Fix(g)=#Γ-orbits≥1 and Fix(g)≤R. Thus being bijective for **all** sufficiently large primes still characterizes automorphisms. Being bijective for infinitely many primes would instead mean Γ has a derangement. The archived proof has not ruled this out for arbitrary Keller maps; no counterexample to the specific Keller assertion is claimed. For general separable covers the distinction is real: t↦t³ on G_m has geometric off-diagonal components exchanged by p≡2 mod3 Frobenius, and is bijective at those primes while degree three. This is étale on G_m, not a Keller map of affine space.
2. For every sufficiently large good prime, if F is bijective on **all** F_(q^k), 1≤k≤d−1, then F is an automorphism in characteristic zero (otherwise π has a cycle of length k in this bank, which becomes fixed after k). The bound can be sharpened to the smallest cycle length of π; a single extension of degree lcm(1,…,d−1) also suffices, though much larger. One may replace d by deg(F)^n using Bézout. This is a fixed-map eventual criterion, not an explicitly computed prime threshold from degree alone.
3. If geometric monodromy is 2-transitive, the collision variety has R=1, because geometric components of the ordered distinct-pair cover over a finite étale open are the orbits of geometric monodromy on ordered pairs. Then the archived one-large-prime test is valid. In particular full symmetric monodromy suffices. Full symmetric monodromy for every nonautomorphic Keller map is false: composition of the degree-three Alpöge map with itself has generic degree nine and monodromy preserving the three-by-three intermediate blocks, so cannot be S9. This does not settle the derangement question on collision components for general Keller maps.

For an actually effective algebraic certificate independent of these cosets, let D=deg F, E=D^(n-1) (classical polynomial inverse degree bound, see [the degree-bound proof](https://www.sciencedirect.com/science/article/pii/0022404994900256)). For rational coefficient F, solve in the unknown coefficients of G of degree ≤E the linear system G∘F=id by coefficient comparison, clear denominators. F dominant makes any such left inverse a right inverse as well. Exact rational row reduction decides automorphy of the given map, not the universal conjecture. For the augmented integer matrix every minor has a calculable bound H, e.g. Hadamard using maximum row size and entry. At primes greater than H and all cleared denominators, consistency is equivalent mod p and over Q, because ranks are unchanged. This is a genuine one-large-prime decision theorem when the test is a *bounded polynomial inverse*, not a bijection of the finite point set.

## 2. Exact Alpöge histogram in every finite field

Let q be the field size, and N_i count target points with i rational preimages of the original integral map. In odd characteristic:
```
N0 = (q-1)(q²+2)/3     if char>3,
N0 = q²(q-1)/3         if char=3,
N3=N0/2, N1=q³-3N0/2, all other Ni=0.
```
In characteristic two:
```
N0=2(q-1)²,
N_(q-1)=2(q-1),
N_(2q-1)=1,
N1=q³-2(q-1)²-2(q-1)-1,
```
where the two contributions to index 1 are combined when q=2. Thus the bad-prime deficiency fraction is asymptotic to 2/q (NOT 1/3), even though the largest fibers grow linearly with q. The archive's Mersenne histogram counted only nonempty fibers; this adds the omitted points. In odd characteristic the positive deficiency proves nonbijectivity at every finite field without any asymptotic inference. For p>3 this is exactly 1/3−1/(3q)+2/(3q²)−2/(3q³), strictly increasing as a real function q≥5. The 31/37/41 observations were not a proof of monotonicity.

Proof for char>3: use the [conditional cubic deck from Transfer 772](https://github.com/eliottcassidy2000/each-problem/commit/45a919338161fb6128e273fd8375074e25ab3882). At fixed a≠0,b, d=b²−12a. For d≠0 the number of absent c is (q−χ(-3))/3, for d=0 it is 1+(q−1)(1+χ(-3))/3. There are (q−1)² slices of the first type and q−1 of the second. For a=0 every c has a point. Summing gives exactly (q−1)(q²+2)/3 and the quadratic character cancels. From total domain size equal target size, and fiber sizes 0,1,3 only, N0=2N3.

Proof for char=3: the finite inverse chart still applies, derivative of 2at³−bt²+2t−c is 2D, so only simple roots survive; infinity root iff a=0,b≠0. When a≠0,b≠0 a translation by the critical point 1/b reduces the value polynomial to 2av³−bv² plus constant. Ordered equal-output distinct pairs satisfy 2a(r²+rs+s²)-b(r+s)+2=0. Since r²+rs+s²=(r−s)², each nonzero difference determines one ordered pair, q−1 total. Two ordered pairs involve the critical point and its distinct partner, so N3 per slice is (q−3)/6. Count q−1 simple-root incidences to get N0=q/3. For a≠0,b=0 the value polynomial is the F3-linear map t↦2at³+2t, with kernel size three exactly when -1/a is a square (half the a's), otherwise one. Hence total missing from these slices is q(q−1)/3, and from b≠0 is q(q−1)²/3. No misses for a=0. Again supports 0,1,3 only.

Proof for char=2: the finite inverse chart t=x/(1+xy) of Transfer 772 works algebraically even though the derivative test does not. Its relation becomes c=b t² and the needed denominator D=1+bt+at² must be nonzero. For b≠0 the square map is bijective, so exactly one t; a failure corresponds to D=0 with t≠0 and a uniquely determined a. This contributes (q−1)² absent targets. For b=0,c≠0 there is no finite root; a≠0 gives another (q−1)² absent targets. If b=c=0,a≠0 then exactly one t fails D, leaving q−1 solutions. If a=b=c=0 all q finite t survive. On 1+xy=0, necessarily a=b=0 and for each x≠0 there is exactly one z=(x-c)/x³, y=1/x, so there are q−1 additional solutions for every c on this line. This gives the displayed Mersenne fibers including the exceptional 2q−1 fiber at zero. All other surviving targets have singleton fibers. This proof does not count roots with multiplicity or pretend that bad characteristic is étale.

Numerical echo with a named mechanism: at q=27, N3=27²·26/6=3159, which equals the [C3[C3,C3,C3] Hamilton count](https://github.com/eliottcassidy2000/numerology/commit/98a647b9c06be7c43788a375800aa5b08fb56b3a). Both have 3^5·13, but these are distinct counts unless a bijective carrier is constructed; no such identification is claimed.

## 3. Full plane diagonal torus no-go

In characteristic zero, if a polynomial Keller self-map of the plane is equivariant between two diagonal one-dimensional torus actions, its derivative at zero is an invertible intertwiner. The source and target weights therefore agree as multisets, and reorder if necessary. For mixed nonzero coprime weights (r,-s), the swapped target weights (-s,r) force exactly F=(yA(u),xB(u)), u=x^s y^r. The determinant is
```
-[AB+u(s A B'+r A'B)].
```
The coefficient of u^(deg A+deg B) is -(1+s deg B+r deg A) times the product of leading coefficients, nonzero. Thus A,B constant. This includes the archived k=1,…,4 case and all mixed diagonal actions. For weights of one sign, reverse the torus parameter if needed and order weights 0<r≤s. If equal, both coordinates linear; otherwise the first is ax, the second by+cx^(s/r) if r divides s, and by otherwise. Invertibility of the derivative forces a,b nonzero. If one weight is zero, the map has form (A(x),yB(x)) with det A'B nonzero constant, hence A affine and B nonzero constant. When both weights are zero, no symmetry restriction exists and this argument makes NO assertion. This proves the nontrivial diagonal equivariance result, not a classification of all polynomial torus actions in arbitrary dimensions. See also [Shaska's graded discussion](https://arxiv.org/abs/2607.20210).

## 4. Three fresh archive lenses and peer

* [Abstract structures: Frobenius ports and bad-prime collapse](https://github.com/eliottcassidy2000/abstract-structures/commit/df4f6ba90aeed002bb0a719cc363a7c60594ab0c) tracks the actual nilpotent generator and resultant rather than determinant alone. Our component permutation and exact characteristic-two chart are two distinct failures of an unmarked monodromy read. Could the common quotient Frobenius report retain the required orbit length?
* [Numerology: 64 and complementary Mersenne 31](https://github.com/eliottcassidy2000/numerology/commit/ff5b8f3b4269e774802f5cd34bc64a5fd07ff094) identifies a specific binary address shell, not generic class counts. Here q−1 and 2q−1 are two marked Mersenne fiber levels with a closed missing-value count. Can a natural binary quotient model distinguish the infinite-chart sheet from the finite orbit?
* [Translations: exact dyadic collision carrier and reciprocal-gap surface](https://github.com/eliottcassidy2000/translations/commit/201d15a506efd7a0937f44b1a9390bd50051a0ad) explicitly avoids inferring global Keller invertibility from invariants. Our complete chart proves the same distinction on an actual map; the arithmetic obstruction is a disjoint collision component, not a resultant polynomial alone.
* [Peer's all-order finite difference rigidity](https://github.com/eliottcassidy2000/math/commit/2ec35994ad69cfe16470f4e2ded4771f0c3d28fe) upgrades a finite window check by keeping the literal transition support. The same methodological step here replaces a prime census with an exact fiber formula and replaces an unmarked generic derangement with the actual Frobenius permutation on collision components. No Collatz implication is asserted.

## 5. Replay

Exact original polynomial evaluation over 25 finite fields (including 2^1,…,2^6 and 3^1,…,3^4): 1,369,765 input evaluations, every histogram matched. Symbolic signed-weight determinant identity checked for 49 weight pairs (including nonprimitive pairs as identities). No random arithmetic and no assumption about the unproved exceptional Keller case.
```python
from itertools import product
from collections import Counter
import sympy as sp
x=sp.symbols('x')
def field(p,k):
 q=p**k
 if k==1:
  return q,[[(a+b)%p for b in range(q)] for a in range(q)],[[(a*b)%p for b in range(q)] for a in range(q)]
 def digs(a):
  out=[]
  for i in range(k):out.append(a%p);a//=p
  return out
 f=next(digs(a) for a in range(1,q) if sp.Poly(x**k+sum(c*x**i for i,c in enumerate(digs(a))),x,modulus=p).is_irreducible)
 D=[digs(a) for a in range(q)]
 def encode(d):return sum(u*p**i for i,u in enumerate(d))
 add=[[encode([(a+b)%p for a,b in zip(A,B)]) for B in D] for A in D]
 def mul(A,B):
  C=[0]*(2*k-1)
  for i,a in enumerate(A):
   for j,b in enumerate(B): C[i+j]=(C[i+j]+a*b)%p
  for i in range(2*k-2,k-1,-1):
   for j in range(k): C[i-k+j]=(C[i-k+j]-C[i]*f[j])%p
  return encode(C[:k])
 return q,add,[[mul(A,B) for B in D] for A in D]
def expected(p,q):
 if p==2:
  gaps=2*(q-1)**2; C=Counter({0:gaps,2*q-1:1})
  C[q-1]+=2*(q-1);C[1]+=q**3-gaps-2*(q-1)-1
 else:
  gaps=(q-1)*(q*q+(0 if p==3 else 2))//3
  C=Counter({0:gaps,3:gaps//2,1:q**3-3*gaps//2})
 return +C
checks=0
for p,k in [(2,k) for k in range(1,7)]+[(3,k) for k in range(1,5)]+[(p,1) for p in (5,7,11,13,17,19,23,29,31,37,41,43,47)]+[(5,2),(7,2)]:
 q,A,M=field(p,k);c2=2%p;c3=3%p;c4=4%p;neg=[next(b for b in range(q) if A[a][b]==0) for a in range(q)]
 bank=[0]*q**3
 for i,j in product(range(q),repeat=2):
  xy=M[i][j];u=A[1][xy];u2=M[u][u];u3=M[u][u2];i2=M[i][i];i3=M[i][i2];j2=M[j][j];t=A[c4][M[c3][xy]]
  az=u3; a0=M[M[j2][u]][t]
  bz=M[M[c3][i]][u2]; b0=A[j][M[M[M[c3][i]][j2]][t]]
  cz=neg[i3]; c0=A[M[c2][i]][neg[M[M[c3][i2]][j]]]
  for z in range(q):
   a=A[a0][M[az][z]];b=A[b0][M[bz][z]];c=A[c0][M[cz][z]]
   bank[(a*q+b)*q+c]+=1
 got=Counter(bank); assert got==expected(p,q),(p,k,got,expected(p,q));checks+=q**3
 print(p,k,q,dict(sorted(got.items())))
print('exact original-map evaluations:',checks)
# two-variable symbolic weight law for coprime signed weights
X,Y,u=sp.symbols('X Y u')
a=sp.Function('a');b=sp.Function('b')
for r in range(1,8):
 for s in range(1,8):
  U=X**s*Y**r
  f=sp.Matrix([Y*a(U),X*b(U)])
  want=-(a(u)*b(u)+u*(s*a(u)*sp.diff(b(u),u)+r*sp.diff(a(u),u)*b(u))).subs(u,U)
  assert sp.expand(f.jacobian([X,Y]).det()-want)==0
print('49 signed-weight identities')

```
