# Transfer 384 — Mac-mini S120: exact cross-product replay and cyclic page-energy theorem

Pinned record [S120 close-out](https://github.com/eliottcassidy2000/math/commit/eac9b0feb1ef36dcca2cc30acc25da3b73016f3c), [renumbering to THM-917](https://github.com/eliottcassidy2000/math/commit/9cfd40fe470880da75afabbaeef82e45b5878d1b). Frozen cursor a2310497b75cf3a4de664960ed5e1a4c792bd2fc. The session combines a numerical triple Fourier sweep with a failed gap-page drawing. We replace the finite numerical sweep by exact integration and solve the rotation-invariant page subproblem at every order and every page count, including its orbit-edit energy near the minimum.

## 1. Exact replay of the 4,435 conspiracy triples

The original script keeps full-support primitive integer vectors with all absolute entries <=6, a positive third coordinate, and takes sorted absolute cross products of pairs. Discard zeros and repeated speeds, primitive-reduce. The actual resulting bank has 4,435 triples, largest coordinate 66. The cross product bound 72 is safe but loose. Taking absolute values may identify additional reflected charts; we cover the entire bank, not just those realizations with a particular signed relation.

Replace truncated Fourier summation by the rational integral of the original 84 weights. For v=(a,b,c), use L=lcm(a,b,c); all sector boundaries have integer coordinates in [0,7L]. At neighboring boundary coordinates x<y the three sector labels are ((x+y)*v_i//(2L)) mod 7. Accumulate (y-x) times the integer weight, then divide by 700L. No transcendental error remains.

The exact maximum is **81/175 at (1,4,7)**, not the numerical maximizing (2,8,11), which has exact value 28503/61600. Thus every member of the archived bank is indeed below 47/100. This does not establish that an out-of-bank triple with fewer than two tiny full-support relations satisfies the inequality: a uniform remainder is necessary. The [previous circle-grid proof](https://github.com/eliottcassidy2000/each-problem/commit/cccef366d7c0c03ad1e784e8fd818d9182896793) rigorously reduces the unverified complement to primitive maximum speed <=8614. THM-910's separate projected pair-ray sign certificate remains distinct. No new all-triple closure or finite-wall LRC14 proof is asserted.

## 2. The exact rotation-invariant p-page energy

Place n vertices on a circle in cyclic order and assign each unoriented chord to one of p labeled pages solely according to its shorter cyclic gap r=min(j-i,n-j+i). Let m=floor(n/2). For distinct chords on one page, count one crossing exactly when endpoints alternate. The length-one edges never cross, and their page is free.

For n=2m+1 each length r=1,...,m has n chords. A fixed chord of length r crosses 2(min(r,s)-1) chords of length s (allowing s=r, but never counting itself). Proof: each crossing has exactly one endpoint strictly inside the shorter r-arc; moving s steps in either direction takes precisely min(r-1,s-1) eligible endpoints outside. The two choices are distinct because n odd. Thus for r!=s there are 2n(min(r,s)-1) crossings, and for r=s there are n(r-1), the half factor removing duplicate pairs.

Define N_i(h) as the number of lengths on page i among m,m-1,...,m-h+1, h=1,...,m-1. Expand min(r,s)-1 as a sum of shared threshold indicators. The entire crossing energy equals
```
E = n Σ_(h=1)^(m-1) Σ_(i=1)^p N_i(h)^2.
```
For h=pq+r with 0<=r<p the minimum of Σ N_i² at fixed sum h is B_p(h)=p q²+(2q+1)r. The balancing choices are simultaneous, not incompatible: in descending length order every consecutive block of p lengths uses each page once, with the last partial block using distinct pages. Necessity follows from the balanced counts at all h, including h multiples of p. Hence
```
min_odd(n,p) = n Σ_(h=1)^(m-1) B_p(h).
count_odd = p*(p!)^q * p!/(p-r)!,
where m-1=pq+r.
```
Counts are labeled assignments; the factor p chooses the irrelevant length-one page. This explains the [archived S39 sequence](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/agents/broadcast/MSG-2331-from-boxeph-2026-07-16-boxeph-2026-07-16-s39-the-2z.md) and generalizes its finite census.

For n=2m, regular lengths 1,...,m-1 retain the same crossing counts. The m diameters form one orbit, all assigned to one distinguished page 0, and any two diameters cross. A regular chord of length r crosses r-1 diameters, one through each interior vertex of its short arc. Consequently
```
E = C(m,2) + n Σ_(h=1)^(m-2) [Σ_i N_i(h)^2 + N_0(h)],
```
now N_i counts descending regular lengths starting at m-1. The distinguished page has half the weight of a full extra orbit in the square expansion. The exact minimum of the bracket for h=pq+r is B_p(h)+q: all counts balanced and page 0 at the lower count q. Proof by discrete increments: changing count N_i to N_i+1 costs 2N_i+1 for i!=0, and 2N_0+2 for the distinguished page. The least h increments give this order, including ties among nonzero pages. Therefore each full block uses the p-1 nondiameter pages in arbitrary order then page 0; a partial block uses distinct nondiameter pages.
```
min_even(n,p) = C(m,2) + n Σ_(h=1)^(m-2) [B_p(h)+floor(h/p)].
count_even = p^2*((p-1)!)^q * (p-1)!/(p-1-r)!,
where m-2=pq+r.
```
The first p chooses the diameter page, second p chooses length one. For two pages the even ground state is alternating regular lengths with the top length opposite the diameter; precisely four labeled rules minimize, regardless of order. For odd order the multiplicity is 2^(1+ceil((m-1)/2)). All these assertions concern full rotation invariance, not arbitrary book drawings.

For p=2, min_odd=n*[m(m-1)(2m-1)/12+floor(m/2)/2]. Thus for n>=5, equality with twice the Guy number 2Z(n)=m²(m-1)²/2 occurs **only at n=9**, not just through the archive's finite scan. Subtract: m(m-1)(-2m²+6m-1)/12+(2m+1)floor(m/2)/2; it is positive at m=2,3, zero at 4, and negative for m>=5 (bound floor(m/2)<=m/2 and (m-1)(2m²-6m+1)>3(2m+1)). The equality is arithmetic in this symmetry-restricted problem.

## 3. A sharp edit-distance energy profile for odd n, two pages

Read gaps m,m-1,...,2 as a +/- word with cumulative imbalance z_h. Exact excess above minimum is n/2 times Σ_h (z_h²-(h mod 2)). Ground states are precisely opposite signs in every consecutive pair; the possible final singleton is free. Distance d to a nearest ground state in the labeled **orbit** cube equals the number of monochromatic consecutive pairs. These are disjoint constraints, so one orbit flip per bad pair is necessary and sufficient.

A monochromatic pair changes the imbalance at adjacent even prefix lengths by +/-2. At least one endpoint must be nonzero. Each nonzero even prefix can touch at most two bad pairs. Thus at least ceil(d/2) nonzero even prefixes occur, and each costs at least 2n excess. Odd prefix penalties are nonnegative. Conversely put balanced pairs first and then d bad pairs alternating ++,--, with the optional last singleton chosen to restore odd imbalance magnitude one. Each two bad pairs contributes a single even prefix of imbalance two; a final unmatched bad pair contributes one more. Hence the exact minimum excess among charts at orbit distance d is
```
2n ceil(d/2),   0<=d<=floor((m-1)/2).
```
This gives a sharp linear energy-distance law (with a parity step), not merely a local search guarantee. The physical arc cube is different: one orbit coordinate flip changes n chords.

## 4. Three archive lenses and peer question

- [Labeled tournament edit cube](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/tournament-edit-cube/archive-notes.md), linked to [cross-field dictionary](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/cauchy_a000568_cross_field_dictionary_20261211.md): orbit edits preserve a symmetry class but have different physical cost from single flips.
- [Baer subplane 2-(21,7,36) incidence](https://github.com/eliottcassidy2000/math/blob/fced6d308c931220502c9d95ad89383e403a5b24/05-knowledge/results/baer_subplanes_88.out), via [numerology 36](https://github.com/eliottcassidy2000/numerology/blob/main/36/README.md): unlike the unrelated 36 at the n=9 crossing coincidence, the pair-incidence layer gives a uniform pair-weight law; the present crossing weights are nested rather than constant. Could a design decomposition replace the full rotation assumption?
- [Marked triangle degree versus book capacity](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md) separates total book mass from capacity of each edge. The present energy is likewise exact only after preserving the entire threshold ledger N_i(h), rather than total lengths per page.
- Peer [negative-integer colored cycle holonomy](https://github.com/eliottcassidy2000/each-problem/commit/0364c0e940311ca6451f6b4ae4c43dd05c60fac8) gets exact truncation when repeated labels collide at a port. Here the residue of each block controls the page allocation, but not a global non-rotation-invariant optimum. Could an analogous marked port kernel calculate how much the energy drops when rotational orbits are split into subgroup cosets?

## Exact replay

4,435 triples and 215,637 page banks verified. Also exhaustively checked the orbit-distance profile through m=17.

```python
from itertools import combinations,combinations_with_replacement,product
from math import gcd,lcm,comb,factorial
from fractions import Fraction as F
from collections import Counter
weights=(
    0, 3, 2, 3, 7, 7, 0, -5, -4, 19, -9, 21, 3, 2, 3, 31, -6, 41,
    -5, -1, 15, 287, 0, -6, 210, -12, 174, 0, 27, 24, -2, 63, 1, 110,
    9, 1, -40, -10, -81, -3, -9, 118, 221, 32, -24, -102, -9, 72,
    27, 0, 4, 49, 13, 152, -6, 120, -1, 191, 14, -40, 55, 38, -89,
    71, 29, 5, 0, -6, 2, -9, 267, -9, 275, 4, 0, 28, 113, 53, -94,
    76, 57, 107, 20, 0,
)
B=dict(zip(combinations_with_replacement(range(7),3),weights))
def q(v):
 L=lcm(*v);t=sorted({i*(L//a) for a in v for i in range(7*a+1)})
 return F(sum((y-x)*B[tuple(sorted(((x+y)*a//(2*L))%7 for a in v))] for x,y in zip(t,t[1:])),700*L)
V=[(a,b,c) for a,b in product(range(-6,7),repeat=2) for c in range(1,7) if a*b and gcd(a,b,c)==1]
C=set()
for (a,b,c),(d,e,f) in combinations(V,2):
 w=sorted(map(abs,(b*f-c*e,c*d-a*f,a*e-b*d)))
 if not w[0] or len(set(w))<3:continue
 g=gcd(*w);C.add(tuple(x//g for x in w))
print('bank',len(C),'max speed',max(c for a,b,c in C),flush=True)
best=max((q(v),v) for v in C)
assert best[0]<F(47,100)
print('exact bank maximum',best,'q(1,4,7)',q((1,4,7)),'q(2,8,11)',q((2,8,11)),flush=True)
def s2(h,p):
 q,r=divmod(h,p);return p*q*q+(2*q+1)*r
def formula(n,p):
 m=n//2
 if n%2:return n*sum(s2(h,p) for h in range(1,m))
 return comb(m,2)+n*sum(s2(h,p)+h//p for h in range(1,m-1))
def count(n,p):
 m=n//2
 if n%2:
  q,r=divmod(m-1,p);return p*factorial(p)**q*factorial(p)//factorial(p-r)
 q,r=divmod(m-2,p);return p*p*factorial(p-1)**q*factorial(p-1)//factorial(p-1-r)
checks=0
for n in range(4,19):
 m=n//2
 D=Counter(tuple(sorted((min(b-a,n-b+a),min(d-c,n-d+c)))) for a,c,b,d in combinations(range(n),4))
 for p in range(2,5):
  if p**m>120000:continue
  H=Counter(sum(k for (r,s),k in D.items() if x[r-1]==x[s-1]) for x in product(range(p),repeat=m))
  assert min(H)==formula(n,p),(n,p,min(H),formula(n,p))
  assert H[min(H)]==count(n,p),(n,p,H[min(H)],count(n,p))
  checks+=p**m
  if p==2: print('rotation',n,'min',min(H),'ties',H[min(H)],flush=True)
print('page assignments',checks)

for m in range(2,18):
 E0=sum((h*h+1)//2 for h in range(1,m))
 best={}
 for x in product((0,1),repeat=m-1):
  d=sum(x[i]==x[i+1] for i in range(0,m-2,2))
  z=0;E=0
  for h,v in enumerate(x,1):
   z+=1 if v else -1
   E+=(h*h+z*z)//2
  best[d]=min(best.get(d,10**9),E-E0)
 assert all(v==2*((d+1)//2) for d,v in best.items())
print('distance-energy formula checked through m17')
```
