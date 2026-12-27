# Transfer 726 — the logarithmic witness-denominator law, from exact large-prime escape classification

Source [S128c96 HYP-8050](https://github.com/eliottcassidy2000/math/commit/4cdfee4771d08def85cc18a696e540e824e047a8). Its finite small-denominator law was explicitly refuted by {3,...,13,1+L,2+L}, L=lcm(14,...,41); its q=43,j=2 escape is confirmed independently. The replacement target was a height-dependent ladder, and its proposed inverse-class atlas was only verified in selected small-modulus cases. Transfer [725](https://github.com/eliottcassidy2000/each-problem/commit/ef8dae6946fb1e643e7ce32a4e42728ec7d921c5) showed real clearance ≥2/27 for every two-far family and that no fixed denominator bank suffices. We now solve the *order of growth* of the witness-denominator ladder without classifying small composite moduli or invoking equidistribution.

Let A={1,...,13}, C=A minus D={a,b}, and V=C∪{x,y}, 14≤x<y. Let H=y. A prime p is bad if no numerator j yields min_{v∈V}||vj/p||≥3/41. Write |z|_p=min(z mod p,−z mod p).

**Large-prime escape theorem.** There is a fixed explicit cutoff P0=5659 (sharp, computed below) such that for every prime p>P0, p is bad if and only if:
- p divides x or y; or
- {|x|_p,|y|_p}=D; or
- 12∈D, and writing d for the other removed label, {|x|_p,|y|_p}={d,24} or {d,36}.

Equality is of unordered folded pairs. The last two options are exactly the GW and F3 substitutions; any nonzero inverse-class escape not of these forms disappears for large prime denominators. No assumption about p−1 or the two original speeds' being distinct mod p is needed.

## 1. Two-color run lemma at the stronger threshold

Put alpha=3/41 and b0=2alpha=6/41. A bad residue has a signed representative in [−floor(alpha p),floor(alpha p)] because p>41. Work on a run of L consecutive core-safe grid numerators, each killed by one of the two replacement residues u,v (nonzero). They need not be distinct, and may agree with a core speed. The proof of [723](https://github.com/eliottcassidy2000/each-problem/commit/8dcec74770b725799dd1d8f19711f3065aeb6e54) carries with p/7 replaced by b0 p:

* If both folded steps ≤b0 p, the smaller u has at most one bad run on the covered interval. The gap between its runs has length ≥(1−b0)p/u−1; a run for the faster v has length ≤1+b0 p/v≤1+b0 p/u. The gap is longer because (1−2b0)p/u>2. Thus L≤3+3b0 p/u.
* If u≤b0 p<v, v cannot hit consecutive sites; u hits at gaps at most two and its successive representatives do not wrap because 3b0<1. Its total hit span is at least L−3, so (L−3)u≤b0 p.
* If both >b0 p, the word must alternate; the same no-wrap bound along the two stride-two runs gives (floor(L/2)−1) max(|2u|_p,|2v|_p)≤b0 p. Coincident large steps cannot cover two consecutive sites, so cause no exception.

For an 11-core with widest continuous alpha-safe interval w>0, p≥8/w yields L≥pw−1. Therefore either at least one replacement in the original scale is ≤6b0/w, or both replacements in the doubled scale are ≤4b0/w. Once one small replacement z is fixed, the core C+z has widest safe width wz>0 (checked exactly over the finite range, including repetitions and core coincidences). At p≥4/wz the other replacement is at most 2b0/wz. Multiplying the whole residue set by 2 preserves grid feasibility. At large p the doubled core entries 2c are literal integers.

For each such bounded pair, compute its entire alpha-safe set with exact rational intervals. Every positive widest width s gives a grid witness for all p≥ceil(1/s). The only zero-width cases in the complete bank, including doubled cores and coincident inputs, are A,G,F3 and their doubles. Here G=A−12+24 and F3=A−12+36. After division by 2, all zero-width pairs in each named core D are precisely D or the two substitutions in the theorem if 12 was removed. These three real sets have zero strict alpha-safe width, so no equality at a p-grid is possible since p>41 and all phases have denominator dividing p. This proves necessity and sufficiency, including the trivial zero-speed case.

The run reduction is a restriction on two marked **physical steps**, not a census of all improper finite-field speed sets. It also avoids importing a 12-runner theorem by verifying each relevant intermediate width.

## 2. Exact bank and the height polynomial

The exact replay checks 78 named cores, 239645 pairs, 124166 distinct integer sets, with replacement bounds 148 and 146 in the original branch and 99 in the doubled branch. The analytic all-prime cutoff is 11480. The run prerequisites are already fulfilled above 1997. A second exact scan starting at p=2500 checks the ten positive-width integer candidates with width <1/2500, stopping for each when p*s≥1. It takes 5213 candidate-prime checks, with 751 raw hits (including doubled copies). The last positive-width grid failure is p=5659 on doubled {1,...,13}−{10,12}+{20,36}. Its undoubled vector has maximum grid numerator clearance 414, and 41*414<3*5659. Thus P0=5659 is sharp, not merely sufficient. There are just six distinct zero-width sets, and 184 raw normalized-pair records before the two scales are identified. On identifying scales, 66 cores have one unordered permitted pair and 12 have three. These are the large-prime form of the archive's small-modulus escape classification.

Now choose d∈D with d≠12. Every bad prime above P0 divides the positive nonzero integer

    N=xy (x²−d²)(y²−d²) < H^6.

If 12∉D, one can instead use

    N'=xy (x²+y²−a²−b²) < 2 H^4.

Indeed every bad prime either divides xy or selects one of the exact folded pairs, and the displayed quadratic expressions vanish in the corresponding residue class. Both residuals are positive because x,y>13. No prime valuation/multiplicity assumption is required. Thus if *all* primes in (P0,Q] are bad, then the exact product P(P0,Q)=∏_{P0<p≤Q}p divides N (or N') and

    H > P(P0,Q)^(1/6)
    H > (P(P0,Q)/2)^(1/4) if 12∉D.

Equivalently, the first Q for which the literal prime product exceeds H^6 is an unconditional denominator upper bound for every two-far vector of height H. Using the classical prime number theorem θ(Q)~Q, this gives a prime witness ≤(6+o(1)) log H, or ≤(4+o(1)) log H in the 66 ordinary cores. This bypasses the source's uncertain next-prime rule. The explicit product criterion is valid without an asymptotic prime estimate or any black-box sieve assumption.

## 3. The logarithmic order is optimal

Let q*(V) be the least successful denominator at alpha=3/41 (not necessarily prime). Define B(H)=max q*(V) over all of the two-far vectors of height at most H, which is finite by 725 and rational continuity. The construction in 725, which generalizes the source's exact AP impersonation example, chooses L=lcm(1,...,Q), x=a+L,y=b+L. Both far speeds are >13 for Q≥14, and the set is primitive and duty-satisfying with no speed multiple of 14. Every denominator ≤Q sees AP, so q*>Q. Since log L=ψ(Q)~Q by the classical prime number theorem, for every fixed eps>0 and sufficiently large H choose Q=floor((1−eps)log H); then L+b≤H. We have

    (1−o(1)) log H ≤ B(H) ≤ (6+o(1)) log H.

The upper bound also applies to least successful *prime* denominator and the lower construction works for arbitrary denominators. Hence the answer to the prior question “can the least witness grow faster than logarithmically?” is **no on this entire 78-core two-far stratum**, and logarithmic growth is attainable in order. The constants 1 and 6 are not asserted optimal.

Sharper branch: for a fixed gap e=y−x, if no signed difference between the entries of an allowed folded pair equals e, then for every p>max(P0,e+49) no nonzero matching is possible (the signed difference is at most 49 and congruence would be ordinary equality). Bad primes above that cutoff divide xy alone, giving asymptotic upper constant 2 for fixed such gap. For e=1 the only possible nonzero matches are from consecutive removed labels; no substitution with 24 or 36 is possible since d≤13. Thus the archive's near-equal example gap 1 has the degree-four ordinary residual even if 12 was removed. This is an actual integer gap constraint, not an assumed statistical property of successive escapes.

## 4. Three archive lenses and peer connection

* [S131's primitivity correction](https://github.com/eliottcassidy2000/math/commit/71220d55564002f2179c56f856f04e76c976059b) shows why scale normalization must precede a compressed-floor claim. Here the alternating word forces you to use the doubled scale; forgetting to divide it back would spuriously triple the allowed families.
* [S194's uncovered-measure Fourier formula](https://github.com/eliottcassidy2000/math/commit/57b4c028dbbc2bf7ec588b347f081b7f6cdab8c3) distinguishes integral zero mode from modular multiple-frequency aliasing. Here exact residuals bound the set of possible modular alias primes; the two channels do not coincide without a height budget.
* [S64's Paley pair cutoff](https://github.com/eliottcassidy2000/math/commit/3cb9a3f662390f5416f5346f9964758ebbd131a8) requires a real residue field and preserves reversal before comparing projected scores. The escape theorem likewise retains the signed residue before any normalization, not merely a triangle count or overlap statistic.
* Parmenides's [four-address reflection theorem](https://github.com/eliottcassidy2000/each-problem/commit/a3729fac04efedb784335ad2c095369b774cf244) uses a fixed polynomial of the addresses to force a unique reflected multiset. Here the fixed polynomial family is used in the reverse direction: finite signed residue alternatives imply divisibility of a nonzero height-bounded integer. The product of eligible primes, not just approximate matching of low moments, prices the remaining ambiguity.

Searches of abstract-structures, numerology and translations for prime escape ladder produced no indexed hits. This result establishes a restricted denominator theorem, not the unrestricted mod-p shell classification, the full lonely-runner conjecture, or any Pollock conjecture.

## 5. Exact replay

```python
from fractions import Fraction as F
from itertools import combinations,combinations_with_replacement
from math import ceil,floor
from functools import lru_cache
A=set(range(1,14));a=F(3,41);b=2*a
def add(L,v):
 R=[]
 for l,r in L:
  for j in range(max(0,ceil(l*v-(1-a))),min(v-1,floor(r*v-a))+1):
   c=max(l,(j+a)/v);d=min(r,(j+1-a)/v)
   if c<=d:R.append((c,d))
 return R
def safe(C):
 L=[(F(0),F(1))]
 for v in C:L=add(L,v)
 return L
def width(L):return max((r-l for l,r in L),default=F(0))
def run():
 cache={};rows={};cut=0;Hmax=Ymax=H2max=0;tests=0; start=0; thin=0; checks=0; hits=[]; low=2500
 from math import isqrt
 P=[p for p in range(low,11481) if all(p%d for d in range(2,isqrt(p)+1))]
 def check(V,L):
  nonlocal cut,thin,checks
  V=tuple(sorted(V))
  if V not in cache:
   s=width(L)
   cache[V]=s
   if s:
    cut=max(cut,ceil(1/s))
    if s*low<1:
     thin+=1
     for p in P:
      if p*s>=1:break
      checks+=1
      if not any(ceil(p*a)<=floor(p*b) for a,b in L):hits.append((p,V))
  return cache[V]
 for D in combinations(sorted(A),2):
  C=A-set(D);L=safe(sorted(C));w=width(L);assert w
  H=floor(6*b/w);H2=floor(4*b/w);cut=max(cut,ceil(8/w));start=max(start,ceil(8/w))
  Hmax=max(Hmax,H);H2max=max(H2max,H2)
  Z=set()
  for x in range(1,H+1):
   Lx=add(L,x);wx=width(Lx);assert wx>0
   Y=floor(2*b/wx);Ymax=max(Ymax,Y);cut=max(cut,ceil(4/wx));start=max(start,ceil(4/wx))
   for y in range(1,Y+1):
    s=check(C|{x,y},add(Lx,y));tests+=1
    if not s:Z.add((1,min(x,y),max(x,y)))
  C2={2*c for c in C};L2=safe(sorted(C2))
  for x in range(1,H2+1):
   Lx=add(L2,x)
   for y in range(x,H2+1):
    s=check(C2|{x,y},add(Lx,y));tests+=1
    if not s:Z.add((2,x,y))
  rows[D]=Z
  allowed={D}
  if 12 in D:
   d=next(v for v in D if v!=12)
   allowed|={tuple(sorted((d,t))) for t in (24,36)}
  assert {tuple(sorted((F(u,s),F(v,s)))) for s,u,v in Z}==allowed
  print(D,'zero',sorted(Z),'cut',cut,'tests',tests,'unique sets',len(cache),flush=True)
 print('summary','cutoff',cut,'bounds',Hmax,Ymax,H2max,'tests',tests,'unique',len(cache),'zero sets',sum(not s for s in cache.values()),'row max',max(map(len,rows.values())), 'sum',sum(map(len,rows.values())),flush=True)
 print("finite",start,thin,checks,len(hits),max(hits,default=None),flush=True)
 assert start==1997 and max(hits)[0]==5659
 p=5659;V=A-{10,12}|{20,36}
 assert max(min(min(j*v%p,-j*v%p) for v in V) for j in range(1,p))==414
 return rows
if __name__=='__main__':run()

```

Terminal output:
```
summary cutoff 11480 bounds 148 146 99 tests 239645 unique 124166 zero sets 6 row max 6 sum 184
finite 1997 10 5213 751 (5659, (2, 4, 6, 8, 10, 12, 14, 16, 18, 22, 26, 40, 72))
```
