# Simultaneous Hankel minors of actual prime half-gap folds generate the unit ideal

Let p_i be the consecutive odd primes, G₀(i)=(p_(i+1)−p_i)/2 and G_(d+1)(i)=|G_d(i+1)−G_d(i)|. Use Δ for **signed** forward difference, Y_(d,t)=Δ^t G_d. For a prime index e define

    D_(d,t,r)(e) = det [Y_(d,t)(e−d−t−r+i+j)]_(0≤i,j<r).

The rightmost supporting prime on the anti-diagonal i+j=r−1 is exactly p_e. The complete support is from p_(e−d−t−r) through p_(e+r−1).

**Theorem.** Fix a nonempty finite family F of triples (d,t,r), d,t≥0, r≥1, and 7/12<θ<1. In every sufficiently large interval I=[X,X+X^θ],

    gcd_e | ∏_{f∈F} D_f(e) | = 1,

where e ranges over anchors with all supports in I. Even a bounded number of anchors suffices, depending only on F and θ. In particular for **every prime** ℓ there is a *single* anchor where all these Hankel matrices are invertible over F_ℓ simultaneously. The anchor can depend on ℓ. This does not assert that one product equals ±1 or is a unit modulo every prescribed composite.

This combines the [uniform-modulus bounded witness](https://github.com/eliottcassidy2000/math/commit/722ddebe343b3cf331ae10e956bebd73b854c878) with the [marked first-exit construction](https://github.com/eliottcassidy2000/abstract-structures/blob/4321cc7a13d39fcc7f0e9ef9981d18b2fd6c86f3/cards/marked-ray-escape/gilbreath-monochromatic-prime-cluster-and-first-exit.md). A single nonzero cell does not prove the determinant result: one must prevent cancellation across permutations and align all the axes.

## Input from primes

We use [Maynard, Dense clusters of primes in subsets, Theorem 3.4](https://compositio.nl/Content/prize2018_maynard.pdf#page=5) only with fixed parameters. For any desired number m of consecutive hits, take its k. For distinct fixed shifts H_j all divisible by a fixed even L divisible by each prime ≤k, force the base n into a unit class mod L. For each unselected integer between the extreme shifts, force n plus that integer to vanish modulo its own auxiliary prime bigger than the span and not dividing L. This leaves n in a fixed progression. The k resulting forms in its parameter are admissible: at slope primes all values are units and other primes exceed k. Theorem 3.4 with exponent strictly between 7/12 and θ gives m or more primes among those shifts in any fixed positive fraction of I for sufficiently large X. Indeed the parameter interval has length comparable with X^θ divided by a fixed slope, and its starting point is comparable with X divided by that slope. The auxiliary congruences make all intervening nonselected sites composite. We need no control over which shifts survive. The same argument supplies consecutive strings in either class ±1 mod 2ℓ for fixed ℓ by including 2ℓ in L and choosing the appropriate unit class.

## One bounded nonzero product

Take m large enough for a common anchor and all supports. Use H_j=L B^(2^j), with integer B to be chosen before X. For the selected consecutive primes let the corresponding exponents be a_i=2^(j_i) in increasing order. They are strictly convex even if many shifts were skipped.

Freeze every absolute-value sign on this finite block, choosing either sign at ties. After dividing out L/2 the cells Y_(d,t) are integer combinations of B^(a_i), since the common base n cancels. Their coefficient ℓ¹ norm is at most 2^(1+d+t), and the coefficient on their final prime is ±1 by its unique dependency path. For a determinant of order r, regard the frozen expressions as polynomials in B. In a permutation term π the maximal exponent is

    Σ_i a_(e−r+1+i+π(i)),

using local consecutive indices. It is uniquely maximized by the identity: uncrossing any inverted pair strictly increases the sum by strict convexity. Within the identity product only the rightmost term of every factor can attain that exponent. Hence the leading coefficient is ±1. The total coefficient norm of the determinant is at most r! 2^(r(1+d+t)). Choose B larger than all these bounds; the leading power dominates all lower terms even with their signs. This argument works for every possible survivor subsequence and frozen sign pattern.

The resulting integer product is nonzero and has absolute value at most some fixed C: only finitely many tuples of shifts occur and translating a tuple does not affect gaps. This pays for all primes ℓ>C.

## Eliminate every small prime with one exit apiece

For each ℓ≤C prime, place a long consecutive string of primes 1 mod 2ℓ in the first third of I, a string −1 mod 2ℓ in the middle third, and enough further primes in the final third. These are fixed applications; take the maximum of finitely many thresholds. Choose the first string to have at least max_F(d+t+r) primes. Let e be the index of the first exit from its residue after that string. There are enough primes on either side of e, whether or not e belongs to a selected tuple.

All half-gaps wholly inside the run vanish mod ℓ. The half-gap ending at e does not. On each successive fold its right-edge descendant remains nonzero: taking the absolute difference against a zero residue gives it up to sign. Signed differences also propagate this nonzero residue. Thus every D_f(e) has zeros strictly before its anti-diagonal and nonzero entries on that anti-diagonal modulo ℓ. Reversing columns triangularizes **all** matrices at that same e. The product is nonzero mod ℓ, as required. One bounded product and at most π(C) further products suffice.

## Consequences

For fixed d,r use t=1. The differences of successive r-windows of G_d are the rows of these Hankel matrices. Their integer span is ℤ^r: for each square matrix its determinant times every coordinate vector belongs to the row lattice by the adjugate identity, and Bézout combines the determinants. Hence the r-windows themselves affinely span the full integer lattice, even using a bounded number of windows.

Consequently no nontrivial affine relation modulo **any** m≥2 can hold on every such window, even if no single coefficient is a unit. This includes constant residues, periodic repetitions of fixed lag and fixed-order affine recurrences. For r=1 it recovers the constant-residue obstruction. Packing disjoint power-length intervals in [X,2X] gives Ω(X^(1−θ)) disjoint certificates for any fixed finite bank. There is no growing-order cutoff, prime-gap estimate at Cramér scale, or conclusion about the apex at prime 2.

## Finite check, not the asymptotic argument

On the 70435 primes in [10^6,2·10^6) take all 18 triples d=0,1,2; t=0,1; r=1,2,3. On each of 34 disjoint blocks of 2048 primes, the gcd of the simultaneous products reaches one within the first 207 eligible anchors. This checks the marked indexing, including the sign after folding.

```python
from math import gcd
N=2000000
b=bytearray([1])*(N+1)
for p in range(2,1415):
 if b[p]: b[p*p::p]=bytes((N-p*p)//p+1)
P=[i for i in range(10**6,N) if b[i]]
def det(a):
 s=e=1
 for j in range(len(a)-1):
  i=next((i for i in range(j,len(a)) if a[i][j]),None)
  if i is None:return 0
  if i!=j:a[i],a[j]=a[j],a[i];s=-s
  f=a[j][j]
  for i in range(j+1,len(a)):
   for k in range(j+1,len(a)):
    a[i][k]=(a[i][k]*f-a[i][j]*a[j][k])//e
  e=f
 return s*a[-1][-1]
G=[(y-x)//2 for x,y in zip(P,P[1:])]
forms=[]
for d in range(3):
 Y=G
 for t in range(2):
  for r in range(1,4): forms.append((Y,d+t+r,r))
  Y=[b-a for a,b in zip(Y,Y[1:])]
 G=[abs(b-a) for a,b in zip(G,G[1:])]
def val(e):
 R=1
 for Y,L,r in forms:
  R*=det([Y[e-L+j:e-L+j+r] for j in range(r)])
  if not R:break
 return R
for size in (2048,8192,65536):
 A=[]
 for start in range(0,len(P)-size+1,size):
  g=0
  for e in range(start+6,start+size-2):
   g=gcd(g,val(e))
   if g==1:break
  A.append((g,e-start-5))
 print(size,len(A),sum(g==1 for g,c in A),max(c for g,c in A),[g.bit_length() for g,c in A if g!=1])
```
