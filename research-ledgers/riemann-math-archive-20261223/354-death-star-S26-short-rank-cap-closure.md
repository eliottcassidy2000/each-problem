# Transfer 354 / 5047 — rigorous sector caps on short rank zero/one and wide two-leg torsion

Source [death-star S26 / THM-910](https://github.com/eliottcassidy2000/math/commit/c7a017927701f3ce74d778c6450ca3ab5e603483). Its three values are attained, not yet universal caps. Transfer 353 proved the all-order Bernoulli corner law. Here we give an explicit finite short-relation cutoff reducing the universal proof to higher rank and narrow two-leg fibers, without assuming an O(1/v) physical remainder.

Define A=P_V({1,3,5,6})+P_V({2,3,4,6}), B=P_V({1,2,4,5}), C=P_V({0,1,3,5,6})+P_V({0,2,3,4,6}), with P counting the measure of sector permutations on d=4,4,5 coordinates, sectors [j/7,(j+1)/7). Number of permutation boxes L is 48,24,240. Exact physical sweep confirms A(2,3,4,6)=1/12, B(1,2,3,4)=5/42, C(3,5,7,9,11)=40/441; dilation leaves all unchanged. This only proves sharp lower witnesses.

## 1. Rank-one model bounds without a lattice-mass sum

On connected subtorus k·x=0 mod1, k primitive nonzero, choose coordinate i with h=|k_i| maximal. All other coordinates are independent Haar, and conditionally the remaining coordinate has the h equally spaced preimages of one phase. For a single assigned box its probability is at most 7^{−(d−1)} ceil(h/7)/h. Summing over the exact L boxes is legitimate; for h≥2 the last ratio ≤1/2. This bounds A≤24/343, B≤12/343, C≤120/2401. In fact for B we can allow h=1 using the elementary last-coordinate bound B≤24/343.

For h=1 every nonzero coefficient is ±1, and since relation annihilates a positive speed vector the signs are mixed. Permutation of coordinates and global negation reduce this case to (s,p) = (support, number of positives ≤ negatives). The exact finite table, by scaled signed uniform convolution on the constraint torus, is:

s,p | A | B | C
---|---|---|---
2,1 | 0 | 0 | 0
3,1 | 1/49 | 4/343 | 4/343
4,1 | 6/343 | 0 | 30/2401
4,2 | 8/343 | 20/1029 | 44/2401
5,1 | — | — | 24/2401
5,2 | — | — | 5/343

For a particular sector word c, let a=Σ_i min(k_i c_i,k_i(c_i+1)). The uniform convolution density at integer z of the scaled sum is Σ_j (-1)^j binom(s,j)(7z−a−j)_+^{s−1}/(s−1)!; multiply by 7^{−(d−1)} and sum z. This independently computes every table entry. Rank zero uniform probabilities L/7^d are smaller than the rank-one bounds. Consequently ALL rank-zero/one relation tori satisfy the strict upper envelope (24/343,24/343,120/2401), with no assumption of large coefficients.

## 2. Exact finite physical cutoff (not only an asymptotic statement)

For positive integers v=(v₁,…,v_d), let L_v={k∈Z^d:k·v=0}; set b=4096 and H=2b−2=8190. Let K=(span_Q of L_v∩[-H,H]^d)∩Z^d, a saturated sublattice of L_v. Let μ_K be Haar on its annihilator torus. For every character in the H-cube, the physical measure x↦(v_i x mod1) and μ_K have identical Fourier coefficients (both 1 iff character lies in K, otherwise 0). Both have uniform one-coordinate marginals since no nonzero vector supported in a single coordinate belongs to L_v.

For any sector-permutation event F, convolve with tensor Jackson kernel J_b(t)=(sin(πbt)/sin(πt))^4 / ((2b³+b)/3). It has frequency support H and ∫||t||J_b≤3/(4b): on [0,1/2] use min(b⁴,1/(16t⁴)), splitting at 1/(2b), and double by symmetry. The normalizing denominator is the sum of squares of the triangular Fejér coefficients (or the zero coefficient of the fourth power). Changing coordinate by t can only alter membership when a sector boundary is crossed, and there are seven boundaries. With uniform marginals the integral error is at most 7d E||t||≤21d/(4b) on either model. Hence
|P_phys(F)−μ_K(F)|≤21d/(2b).
No sum over all L boxes is needed; crossing one boundary suffices for any change in the event. This is exact smoothing on the actual physical orbit, not a claim that it equidistributes on the larger torus.

Thus **if the relation cube of height 8190 has rank at most one**, all three candidates hold strictly, with respective certified upper bounds
A≤56355/702464≈0.08022<1/12,
B≤56355/702464<5/42,
C≤1235145/19668992≈0.06280<40/441.
The quantified excluded stratum is now rigorous at arbitrary primitive height.

## 3. Rank two with a wide pivot fiber also closes

If K has rank two, use a saturated row basis R of K and choose two pivot columns forming an integral 2×2 invertible matrix M=(a,b;c,d). Write D=|det M|, g=gcd(b,d)>0, h=D/g. Conditional on the d−2 nonpivot coordinates, the two remaining coordinates range uniformly over one coset of ker(M:T²→T²), of size D. The projection to the first coordinate has h equally spaced values (eliminate the second by a unimodular row operation reducing its column to (0,g)); for each of those there are g equally spaced second coordinates. Hence each assigned box has probability ≤7^{−(d−2)} ceil(h/7)ceil(g/7)/(hg). If both h,g≥4, each ratio is ≤1/4. All three torus envelopes are then (3/49,3/98,15/343). Adding the same Jackson error gives (7173/100352,4101/100352,158895/2809856), still strictly below the candidates. The certificate is invariant under choice of row basis but depends on the ordered pivot columns; it suffices that one ordered pair works. Exact kernel projection/fiber counts checked on 147 small matrices.

We have not proved every rank-two K has such a wide pivot. The remaining strata have short rank≥3 or have short rank two with no ordered pivot satisfying both h,g≥4. No claim of a universal residue-six sign or LRC proof. This is a relation-*geometry* reduction, not just an extension of a finite speed scan.

## Connections

- [Cyclotomic magic function / Fejér kernel](https://github.com/eliottcassidy2000/math/blob/8c2da35e38bac37605e900f6f05e43327d12f434/07-reflections/the-cyclotomic-magic-function-is-the-fejer-kernel-kps.md): positive kernel preserves an actual orbit comparison; here its finite width makes a rigorous cutoff.
- [Hard septimal root stalk](https://github.com/eliottcassidy2000/math/blob/8c2da35e38bac37605e900f6f05e43327d12f434/01-canon/theorems/THM-2378-hard-septimal-root-stalk-closure.md): a factor carrier cannot be promoted to a full scalar cover; here a wide pivot condition is sufficient, not automatic.
- [Planar clustered Hermite gap](https://github.com/eliottcassidy2000/math/blob/8c2da35e38bac37605e900f6f05e43327d12f434/05-knowledge/results/planar_clustered_branch_hermite_gap_20261210.md): a determinant product does not identify separate normal coordinates; similarly D=hg without controlling both factors is not enough.
- Peer [Cassini rectangle Smith factors](https://github.com/eliottcassidy2000/each-problem/commit/11ebb6c0f7be4f4bd1d3b98a2a39d1d32928fb1a) separates total determinant from individual shore gcds. Our conditional fiber uses projection index h and internal kernel g, not simply total D. [Linked balanced endpoint subgroups](https://github.com/eliottcassidy2000/each-problem/commit/cc37979c58a3ff16313e69f55b89852dc46b96eb) similarly reweights by a state projection and retains a kernel coset.
- [Abstract structures coherence vs cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/archive-notes.md) reminds that a global bound can be assembled from a named set of local failures; here the union of sector-boundary crossings replaces the sum over boxes. [Numerology 7](https://github.com/eliottcassidy2000/numerology/tree/main/7) includes a mod-7 Fibonacci clock, which is only a numerical echo of the seven-sector observation. [Translations finite coset cover](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) supplies the same projection/kernel distinction, not a reduction of GRH to this cap.

```python
from fractions import Fraction as F
from itertools import permutations,product
from math import factorial,comb
from collections import Counter
SA=(1,3,5,6);SB=(2,3,4,6);SC=(1,2,4,5)
def mass(k,w):
 # integrate signed sum of independent uniforms, restrict mod1; multiply unconstrained coordinates
 s=sum(bool(a) for a in k);lo=sum(min(a*c,a*(c+1)) for a,c in zip(k,w))
 # scaled units 1/7, s summands with length 1; all nonzero ±1
 ans=0
 for z in range(lo//7,(lo+s)//7+1):
  ans+=sum((-1)**j*comb(s,j)*max(0,7*z-lo-j)**(s-1) for j in range(s+1))
 return F(ans,factorial(s-1)*7**(len(w)-1))
def score(k,sets):
 return sum(mass(k,w) for S in sets for w in permutations(S))
for d,sets in [(4,[SA,SB]),(4,[SC]),(5,[(0,)+SA,(0,)+SB])]:
 print('cap',d,sets)
 for s in range(2,d+1):
  for p in range(1,s//2+1):
   k=[1]*p+[-1]*(s-p)+[0]*(d-s)
   print(s,p,score(k,sets))
def physical(v,sets):
 points=sorted({F(i,7*x) for x in v for i in range(7*x+1)})
 S={tuple(sorted(x)) for x in sets}
 return sum(b-a for a,b in zip(points,points[1:]) if tuple(sorted(int((x*(a+b)/2%1)*7) for x in v)) in S)
print('attainment',physical([2,3,4,6],[SA,SB]),physical([1,2,3,4],[SC]),physical([3,5,7,9,11],[(0,)+SA,(0,)+SB]))
from math import gcd
from random import Random
R=Random(354);N=0
for _ in range(150):
 a,b,c,d=[R.randrange(-7,8) for _ in range(4)]
 D=abs(a*d-b*c)
 if not D:continue
 g=gcd(b,d);h=D//g
 G=[(x,y) for x in range(D) for y in range(D) if (a*x+b*y)%D==0 and (c*x+d*y)%D==0]
 C=Counter(x for x,y in G)
 assert len(G)==D and len(C)==h and set(C.values())=={g}
 assert sorted(C)==list(range(0,D,g))
 for x in C:
  yy=sorted(y for z,y in G if x==z)
  assert all((yy[(i+1)%g]-yy[i])%D==D//g%D for i in range(g))
 N+=1
print('matrix fiber checks',N)
for label,d,L,cap,rank1,rank2 in [('A',4,48,F(1,12),F(24,343),F(3,49)),('B',4,24,F(5,42),F(24,343),F(3,98)),('C',5,240,F(40,441),F(120,2401),F(15,343))]:
 err=F(21*d,2*4096)
 print(label,rank1+err,rank2+err,'cap',cap)
 assert max(rank1,rank2)+err<cap

```
