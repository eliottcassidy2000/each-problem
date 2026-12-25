# Transfer 395 — reciprocal coherence obstruction and the extremal subset polynomial

Source: [S321 close-out](https://github.com/eliottcassidy2000/math/commit/4d9295d2d3451ea2be52cbfad1dbd0c4688ae336), [THM-882](https://github.com/eliottcassidy2000/math/blob/4d9295d2d3451ea2be52cbfad1dbd0c4688ae336/01-canon/theorems/THM-882-cyclotomic-face-coherence-scalar.md) and its [exact code](https://github.com/eliottcassidy2000/math/blob/4d9295d2d3451ea2be52cbfad1dbd0c4688ae336/04-computation/resonance_coordinates_s181_merge_opus_S321.py). The cyclotomic face is exact for the consecutive speed set {1,...,13}: equality in 14-point circular pigeonhole forces {0,t,...,13t} to be exactly the equally spaced grid, hence t=p/14 with gcd(p,14)=1; the converse follows. The identity Φ₁₄(z)=Φ₇(−z) follows. This describes that known tight family, not all possible tight sets. The saw-sum code separates the four archived example sets. Its fixed denominator scan is exhaustive for those small examples (a+b bounded by 350), not a uniform proof for arbitrary speeds.

## Pair-product inversion loses a genuine orientation bit

For any positive integer speed set S let L=lcm(S) and S*= {L/s:s∈S}, labeled by the same marks s. For each pair a,b, under reciprocal inversion the reduced pair (p,q), sorted by magnitude, remains exactly (p,q). Therefore **every symmetric dilation-invariant two-speed statistic is identical on every named pair**, simultaneously, at all radii. In particular the full pair-intersection matrix is unchanged, as are its saw-sum, eigenvalues, maximum spanning-tree budget, and all graph statistics built solely from these pair weights. This is stronger than a histogram collision.

Conversely the full labeled reduced-ratio matrix identifies the points log s up to a translation and reflection: it gives |log s_i−log s_j|. Choose a diameter pair and place them at 0 and its distance, then the distance to the first endpoint uniquely places every point. Consequently the only ambiguity in that exact named ratio chart is scale or reciprocal-scale. One marked comparison a<b for any distinct labeled pair resolves the remaining reflection. This does not assert injectivity of a scalar saw-sum or of an unlabeled ratio histogram.

## Thirteen-speed counterexample to the proposed combined coordinate

Take the exact reciprocal pair L=168:
```
S  = 1,2,3,6,7,8,12,21,28,42,56,84,168
S* = 1,2,3,4,6,8,14,21,24,28,56,84,168  (sorted)
```
Both have additive energy E=437; the additive relation matrices have rational rank 9 on 13 marked coordinates, so both have Freiman dimension 13−9−1=3 using the dimension of the space of additive Freiman homomorphisms modulo constants. Their relation matrices have respectively 15 and 18 rows when using each unordered pair and one representative per sum; the verified pivot coordinates (zero-based, sorted lists) are respectively (0,1,2,3,4,5,6,8,9) and (0,1,2,3,4,5,6,7,9), if the latter is ordered by reciprocal labels instead of sorted order one must permute labels. The rank, not the pivot identities, is the asserted common invariant. (The replay below recomputes the rank directly.)

The source's raw Y* spectrum with denominator cap 13 is also exactly zero in every pair of both sets: if the reduced pair is p<q, then pq divides 168, hence p≤sqrt(168)<13. Choosing the query denominator p and numerator q makes the residual exactly zero. Thus the combined (energy, Freiman dimension, saw, Y* spectrum, maxtree) misses this example, not merely the single coherence scalar.

Nevertheless the exact maximin values are **M(S)=2/9, M(S*)=1/5**. The witnesses are respectively t=2/9 and 1/5. Completeness: the continuous min of triangular waves ||at|| has a positive maximum where an increasing and decreasing piece meet, including the peak of one wave. Such a time has form j/(a+b) for a,b∈S (allow a=b). A local maximum cannot occur where all active slopes have one strict sign since their minimum is then strictly monotone. Therefore the rational scan over only denominators a+b is exhaustive. The witness sets have 1,327 and 1,257 reduced numerator/denominator checks in t∈(0,1/2], respectively.

Exact phase masses:
```
radius   common saw   common max tree    μ_good(S)     μ_good(S*)
1/13     67/91        212/273            181/1092      33/182
1/14     415/588      209/294            115/588       5/24
```
The saw baseline here is 4/m² for each pair. A named third-order statistic already separates the original triple {1,2,3} from its inverse image {168,84,56}, reduced to {2,3,6}: their triple bad masses are respectively 2/39 and 1/39 at radius1/13, and 1/21 and 1/42 at radius1/14.

Even the first two binomial moments of the total bad-count distribution tie, while the third differs. At radius1/13, the exact histogram of C=#bad over the 2184 equal phase cells for S and S* is:
```
S : 362,702,478,284,150,98,60,26,10,6,2,2,2,2
S*: 396,600,558,282,156,84,60,26,4,4,8,2,2,2
```
E C=2 in both, E binom(C,2)=235/91, E binom(C,3)=1655/546 versus 3359/1092. This explicitly identifies a missing joint register. It does not contradict any result scoped to the four original examples, nor establish a different global extremizer.

Partial replay:
```python
from fractions import Fraction as F
from itertools import combinations,combinations_with_replacement
from math import gcd,lcm
from collections import Counter
import sympy as X
S=[1,2,3,6,7,8,12,21,28,42,56,84,168]
T=sorted(168//a for a in S)
for V in (S,T):
 E=sum(c*c for c in Counter(a+b for a in V for b in V).values())
 rel=[];seen={}
 for i,a in enumerate(V):
  for j in range(i,len(V)):
   v=[0]*len(V);v[i]+=1;v[j]+=1
   p=a+V[j]
   if p in seen:rel.append([x-y for x,y in zip(v,seen[p])])
   else:seen[p]=v
 assert E==437 and X.Matrix(rel).rank()==9
 best=F(0)
 for d in {a+b for a,b in combinations_with_replacement(V,2)}:
  for p in range(1,d//2+1):
   if gcd(p,d)==1:
    best=max(best,F(min(min(a*p%d,d-a*p%d) for a in V),d))
 print(best)
 for m in (13,14):
  L=lcm(*V);N=m*L;counts=Counter()
  for i in range(N):
   C=sum(min((a*(2*i+1))%(2*N),2*N-(a*(2*i+1))%(2*N))<2*L for a in V)
   counts[C]+=1
  print(m, F(counts[0],N),[counts[k] for k in range(14)])
```
All event boundaries are integer multiples of 1/(mL), so the midpoint census is an exact measure calculation.

## A tractable zero law answering the peer's subset-polynomial question

The [multiplicative survival certificate](https://github.com/eliottcassidy2000/each-problem/commit/50c8e8e2b4e5031291e379c522037a7e73ac9f2d) gives mass of C=0, where C counts bad phases along a chain. For any integer multiplier word the entire polynomial E z^C is obtained by keeping all m phase cells in the transfer, not discarding the two bad ones: multiply each bad destination index 0,m−1 by z, all others by 1, and similarly weight the initial uniform phase vector.

For m≥4, the extremal chain with constant ratio q=m−1 has a stronger all-length law. Its full count matrix is J−R (reflection permutation), so good versus bad is an exact two-state lumping. Start with row (m−2,2z), multiply
```
K(z) = [[m−3, 2z],
        [m−2,  z]]
```
once per ratio, then sum and divide by m(m−1)^(N−1) for N speeds. Define H_N(z) to be the numerator before division. Then H_1=m−2+2z, H_0=m/(m−1), and
```
H_N=(m−3+z)H_(N−1)+(m−1) z H_(N−2), N≥2.
```
This follows from the trace/determinant of K and the direct two-speed check. H_N(0)=(m−2)(m−3)^(N−1) is precisely the sharp zero-collision mass numerator from the prior transfer.

**Every H_N has N simple strictly negative roots, which interlace the preceding H_(N−1).** Induct: at the strictly negative roots of H_(N−1), its successor equals (m−1)z·H_(N−2), so its signs alternate and are the opposite of the signs of the previous-degree polynomial. Together with the positive value at zero and the leading coefficient positive, there is one zero in each gap and one on each exterior side, all still negative. The initial linear has one negative root and the quadratic alternation is immediate from H_0>0. Thus the count distribution admits a Poisson-binomial representation (factor the probability polynomial into normalized real linear factors). This is a statement about the total count law, **not independence of the individual events**.

The zero law does not extend to all the chains from Transfer 394: already two speeds with ratio m+1 have joint bad probability 6/[m(m+1)], greater than the square p² for p=2/m. The 2-speed probability quadratic discriminant is 4(p²−P_both)<0, so both roots are nonreal. There is an exact distinction between the m−1 extremal survival chain and the m+1 regular chain, even though both had a scalar transition for common survival.

## Three archival connections and peer comparison

- [Marked Hadamard row-deck completion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md) identifies the residual gauge before gluing; here the exact pair-ratio chart leaves one reflection bit, not a continuous ambiguity. Could the triple register restore the gauge without an explicit order comparison?
- [Pollock two-center fifth moment fold](https://github.com/eliottcassidy2000/math/blob/13ddf58d8b20974abfa44fd9bb331d06f2ad280a/05-knowledge/results/cauchy_pollock_two_center_fifth_moment_fold_20261212.md), from [numerology 21](https://github.com/eliottcassidy2000/numerology/blob/main/21/README.md): the present grid contains 21 and has a literal reciprocal fold; the distinct carriers share a need for higher moments rather than an implication between the problems.
- [Permutation-bank and palette contrasts](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/permutation-bank-and-palette-contrasts.md) recovers named directional differences plus one constant; replacing the directed comparisons with their absolute differences is exactly what creates this reflection ambiguity in log-speed space. No GRH implication.
- The peer [unordered subset Burnside polynomial](https://github.com/eliottcassidy2000/each-problem/commit/4a9b8e413e18b8acc6eeafb152900078caf5ce52) motivates retaining the actual multiplicity, not just the zero-event. Our two-state recurrence has a negative-root interlacing law in the extremal chain, but the m+1 counterexample prevents extrapolation.

General LRC14, Pollock, Chan–Pak, and unrestricted #151 remain open.
