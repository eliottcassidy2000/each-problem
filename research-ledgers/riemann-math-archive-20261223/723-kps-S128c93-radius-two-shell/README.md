# Transfer 723 — two foreign marks force a bounded real bank (radius-two shell)

Source: [S128c93, HYP-8020](https://github.com/eliottcassidy2000/math/commit/092c007b8a90e2c888b68d99dfd806e8cd1f8482). The archived proposed descent uses small multiplicative subgroups and structured overlap moments to try to prove all 13-speed improper grids are close to the AP/GW families. Its 400-trial greedy samples at safe primes 719,839,983 had only 2,3,1 successful covers; they establish neither absence of other normalized orbits nor a uniform shell theorem. The random-pair resonance null is explicitly acknowledged. We prove the next stage *within* the radius-two shell without any smoothness or random sampling assumption.

Let A={1,...,13}, G={1,...,11,13,24}. For p prime, p>14, fold signed residues to 1,...,(p−1)/2. A speed set is improper at p if every nonzero numerator j has some speed v with |jv|_p < p/14. The orbit allows a common nonzero scalar, individual signs and permutations. By radius two we mean a representative with at least eleven of the thirteen labels of A or G. Last transfer [722](https://github.com/eliottcassidy2000/each-problem/commit/ffa7bbfbe5208bf608078afc11fb1205994e309c) treated radius one with a sharp cutoff p>2339.

## Two-color physical run lemma

Suppose on L consecutive integer sites every site is bad for x or y, with 1≤x<y≤p/2 (or interchange labels). Bad residues have unique representatives in [−D,D], D=floor(p/14). The following bounds do not use pair densities.

* If both x,y≤p/7, the slower step x can have at most one bad run in the covered interval. Indeed, if two of its consecutive bad runs occur, the intervening nonbad gap has length at least (p−2D)/x−1≥6p/(7x)−1: the real unwrapped walk has to travel at least p−2D between successive copies of the bad band. Every step in that gap must be y-bad. Any y-bad run has length ≤1+2D/y≤1+p/(7x), by the no-wrap argument from transfer 722. The former lower bound exceeds the latter upper bound because x≤p/7. Thus the x-bad run is a single interval; the two exterior portions are each y-bad. All three runs have length ≤1+p/(7x), so L≤3+3p/(7x).
* If x≤p/7<y, y cannot be bad at consecutive sites: a difference of two bad representatives has magnitude ≤2D<p/7. Hence x-bad sites appear at gaps at most two, including within one site of either end. Their unwrapped increments are x or 2x: no alternative differing by p can fall inside [−2D,2D]. The span of the x-bad sites is at least L−3, so (L−3)x≤2D≤p/7.
* If both x,y>p/7, no color can occur twice consecutively. For L≥4 the sites alternate (a doubly bad interior site would have no allowable neighbor). Each color is bad on an arithmetic progression of step two of length at least floor(L/2). The one-mark argument for step two yields (floor(L/2)−1) max(|2x|_p, |2y|_p)≤p/7.

This handles the full two-color word, even if its phase starts at an arbitrary grid numerator. Small-prime exhaustive sanity replay tests all pairs for p=17,...,101, restricted to runs of length≥5; it is not used to establish the inequalities.

## From a residue shell to a finite integer bank

For each of the 156 named eleven-speed cores C=B minus two labels, let w be its maximum continuous closed safe interval length at threshold 1/14. Exact rational intersection gives w>0. If p≥8/w, one interval contains L≥pw−1 consecutive grid sites. Then L−3≥pw/2 and floor(L/2)−1≥pw/4 (use floor(L/2)≥(L−1)/2). The previous cases yield the alternatives:

1. The original unscaled set has **at least one replacement x≤6/(7w)**. For each such x outside C let wx be the maximum safe interval width of C∪{x}. Exact computation verifies wx>0 throughout. At p≥4/wx one remaining replacement must have y≤2/(7wx), by the one-mark run argument.
2. Or multiplication by 2 gives the normalized core 2C and **both replacements ≤4/(7w)**. This is a legitimate scalar change modulo p. For p>96 no element of 2C wraps. The transformed replacements remain distinct and outside 2C because multiplication by 2 permutes folded residues.

This is a constructive reduction to fixed integer sets, independent of large p. Each candidate with positive widest interval width v has a grid witness for p≥ceil(1/v). The remaining zero-width candidates can be checked directly, preserving their actual endpoint marks. Enumeration need not classify any other real 13-speed set, and it does not require an external 12-runner theorem: every relevant C+x is checked here.

## Boundary jet and three archive connections

* [S132's matrix-tree relaxation](https://github.com/eliottcassidy2000/math/commit/b03097a122e5a1be9465ca8d663eb0e054960ff6) drops the outdegree-one constraint on Hamilton paths to get a determinantal count. Here the cover relaxation similarly drops the successor constraint; reinstating consecutive bad sites is the missing local constraint.
* [S512's threshold-decorated A000568 fibers](https://github.com/eliottcassidy2000/math/commit/d9f872f27784f4a61aca33885746a570842322b0) separates good and bad chambers by retaining actual threshold colors rather than raw isomorphism class. The alternation branch above is exactly such a marked two-color word, with the doubled phase an actual scalar action.
* [S560's exact Burnside mirror computation](https://github.com/eliottcassidy2000/math/commit/8c17e6cc6e341f46edfbaad5533fae4ab3d63d9e) distinguishes odd and even orbit lengths before combining them; similarly the no-adjacent branch must first double the physical step instead of treating it as a small unscaled residue. The integer-bank scan uses only exact fractions.
* Weil's [anisotropic volume jet](https://github.com/eliottcassidy2000/each-problem/commit/57d93dc15675f3e34cac1db3c8e241b1df141405) asks which named boundary contacts survive. Both A and G have precisely six closed safe points t=a/14, a=1,3,5,9,11,13. At these six points the two binding speeds, in ordered phase +1/14,−1/14, are respectively (1,13),(5,9),(3,11),(11,3),(9,5),(13,1). These are verified by intersecting every rational safe arc. The changed speed 12↔24 is never binding at these points. The physical volume jet therefore equals 12ε for each founder in the stated small-ε range. A doubled founder has twelve points, with duplicated contact pairs, and jet 24ε. Thus the two families are not distinguished even by the complete ordered binding-speed bank; the first physical jet separating them must mark a *nonbinding* speed or vary the threshold enough to encounter another wall.

Searches for shell resonance in abstract-structures, numerology, translations returned no indexed hits. The architectural connections above come from pinned historical sources rather than fabricated hits.

## Exact conclusion

**For every prime p>5040, every improper orbit of radius at most two is exactly the AP or GW orbit.** (The bound is sufficient, not asserted sharp.) All 156 cores were scanned. The maximum bounded first-replacement speed is 150, maximum second-replacement bound 124, and 190,829 distinct integer candidate sets were checked (including multiplied cores). The only zero-width candidates are exactly A,G,2A,2G. The maximal tail cutoff 5040 occurs at A minus {4,12}, with w=9/1232, first bound 117 and doubled bound 78; the minimal positive width among new candidates there is 1/5040. For p beyond the cutoff every positive-width candidate has a witness. The two zero-width families have only denominator-14 witnesses and so remain improper at every prime p>14. This deduction remains valid for p where neither p−1 nor its large factors have any special arithmetic form.

The computation checks rational interval widths, not a sample of residue covers. It leaves primes 2340–5040 for a sharper radius-two onset, and, more importantly, leaves **the unrestricted shell inclusion** completely open. If the archived global claim “distance≤2 for every sufficiently large prime” can be established separately, this result upgrades it immediately to exact two-orbit rigidity without any further large-field sum-product input.

## Replay (Python 3, all rational arithmetic)

```python
from fractions import Fraction as F
from itertools import combinations
from math import lcm,ceil,floor
A=set(range(1,14));G=set(range(1,12))|{13,24}
def safeadd(L,v):
 # intervals as Fraction; only enumerate hits
 R=[]
 for a,b in L:
  for j in range(max(0,ceil(a*v-F(13,14))),min(v-1,floor(b*v-F(1,14)))+1):
   c=max(a,F(14*j+1,14*v));d=min(b,F(14*j+13,14*v))
   if c<=d:R.append((c,d))
 return R
def safe(C):
 L=[(F(0),F(1))]
 for v in sorted(C):L=safeadd(L,v)
 return L
def width(L):return max((b-a for a,b in L),default=F(0))
if __name__=='__main__':
 maxx=maxy=tot=0;tail=0;zeros=set();seen=set()
 for B in (A,G):
  for D in combinations(sorted(B),2):
   C=B-set(D);L=safe(C);w=width(L);assert w>0
   H=floor(F(6,7)/w);HH=floor(F(4,7)/w)
   cut=ceil(8/w);cnt=0;minw=F(1)
   # one small case
   for x in range(1,H+1):
    if x in C:continue
    Lx=safeadd(L,x);wx=width(Lx);assert wx>0,(C,x)
    Y=floor(F(2,7)/wx);maxy=max(maxy,Y);cut=max(cut,ceil(4/wx))
    for y in range(1,Y+1):
     if y in C or y==x:continue
     V=tuple(sorted(C|{x,y}))
     if V in seen:continue
     seen.add(V);s=width(safeadd(Lx,y));cnt+=1
     if not s:zeros.add(V)
     else:cut=max(cut,ceil(1/s));minw=min(minw,s)
   # two big case, multiply all speeds by2
   C2={2*c for c in C};L2=safe(C2)
   for x,y in combinations(range(1,HH+1),2):
    if x in C2 or y in C2:continue
    V=tuple(sorted(C2|{x,y}))
    if V in seen:continue
    seen.add(V);s=width(safeadd(safeadd(L2,x),y));cnt+=1
    if not s:zeros.add(V)
    else:cut=max(cut,ceil(1/s));minw=min(minw,s)
   maxx=max(maxx,H);tot+=cnt;tail=max(tail,cut)
   print('core',max(B),D,w,H,HH,'count',cnt,'cut',cut,'min',minw,flush=True)
 print('summary',maxx,maxy,tot,tail,sorted(zeros),flush=True)

```

Exact terminal output:

```
summary 150 124 190829 5040 [(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13), (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 24), (2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26), (2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 26, 48)]
```
