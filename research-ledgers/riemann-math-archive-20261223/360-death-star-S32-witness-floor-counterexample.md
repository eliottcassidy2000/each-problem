# Transfer 360 — audit the actual witness-floor interface; finite one-to-four far cover tree

Source: [death-star S32](https://github.com/eliottcassidy2000/math/commit/de136b332eeffb2a820f8a7fa77b166fdccec439). The archived build/axiom audit reports zero sorry warnings and standard axioms only for the conditional assembly; not a fresh Lean build. Inspect the actual pinned [assembly](https://github.com/eliottcassidy2000/math/blob/de136b332eeffb2a820f8a7fa77b166fdccec439/04-computation/lean/TournamentH7/TournamentH7/LRC14Assembly.lean), [skeleton](https://github.com/eliottcassidy2000/math/blob/de136b332eeffb2a820f8a7fa77b166fdccec439/04-computation/lean/TournamentH7/TournamentH7/LRCFourteenSkeleton.lean), [GOOD carrier](https://github.com/eliottcassidy2000/math/blob/de136b332eeffb2a820f8a7fa77b166fdccec439/04-computation/lean/TournamentH7/TournamentH7/LRCGoodSet.lean) and [safeSet/slow measure](https://github.com/eliottcassidy2000/math/blob/de136b332eeffb2a820f8a7fa77b166fdccec439/04-computation/lean/TournamentH7/TournamentH7/LRCDenseCovers.lean). Their definitions make the first endgame parameter false as written. This is not a defect in the Lean kernel and does not refute LRC.

## 1. Two counterexamples to the literal hfloor

The skeleton's shape P is the sublist of absolute speeds <=13; E is the list of offsets Vmax-|v| for remaining speeds. G2 is the Lebesgue measure on [0,1) of safeSet(P) intersect goodSet(E); goodSet is a union over a in E of phases whose right arc (0,1/7] contains no displaced phase. The asserted parameter hfloor quantifies over ALL nonzero 13-speed lists and demands G2>=mP=14249/252252.

- v=(1,...,13): E empty, goodSet empty by definition, G2=0. Even if goodSet(empty) were changed to univ, the safe set has measure zero: fourteen points 0,t,...,13t on the circle must have adjacent distances >=1/14 (all pairwise differences are represented), so all fourteen gaps equal 1/14. Thus t=a/14 with gcd(a,14)=1, a finite set on [0,1).
- A counterexample WITH the far cluster and divisor-cover branch: P={1,...,13} minus {6}; v=P union {14}. Distinct, primitive, each integer 2..14 divides at least one speed. E={0}, hence goodSet=univ. Its positive-length safe intervals are the two intervals [29/182,9/56], [29/168,27/154], and their reflected copies. Their total length is 7/858 < 14249/252252, so hfloor fails even there. Their endpoints follow by direct rational cell enumeration below; isolated safe points have zero measure. Restricting to a family that includes a multiple of 14 does not repair this parameter.

## 2. Exact replacement for the small-cluster floor

Let P be any subset of [1,13]. Partition [0,1] by all endpoints (14k±1)/(14p) for p<=13. There are 177 open cells in the common partition. The safe-set indicator for P is constant on every open cell. Record the 13-bit mask of all speeds safe at its midpoint; sum cell lengths by masks. A superset zeta transform gives all 8192 safe-set masses. Exact minimum by |P|=0,...,13:

1, 6/7, 66/91, 55/91, 1979/4004, 2243/5880, 3029/10780, 45107/229320, 2479/17640, 10601/114660, 14249/252252, 313/9702, 7/858, 0.

The old mP is indeed the minimum with TEN small speeds, not twelve. Fifteen size-11 cores and nine size-12 cores fall below it (one size-13 core has zero). For nonempty E of size at most 6, some circular gap is >1/7 by pigeonhole. At size 7 the only exceptional phase is an equally spaced seven-point configuration, and since E contains zero and all offsets are integers, such a phase must satisfy e*t in (1/7)Z for some e!=0. This is a finite set on [0,1); repeated offsets only decrease distinct phase counts. Hence goodSet(E) has full measure for 1<=|E|<=7, and G2 equals the safe-set mass. In this range a corrected universal positive floor is 7/858, sharp by the displayed P and one far speed. Or use the size-specific table; duplicates in the small list do not affect its safe set, and at least one far entry means the small set has at most 12 distinct speeds. Handle E empty separately with the direct 1/14 sieve. No lower bound for larger E is inferred from this repair; hpartA also remains a separate obligation.

## 3. Rung-three constant and direct finite cover check

The archived FragmentationLemma uses lambda=1/13; this is distinct from the actual threshold 1/14. Transfer 359 yields, at lambda=1/13 (beta=2/13), normalized terminal cutoff T_j=2j/13 * (1+floor(2(j-1)/(13-2j))). Across j=1..6 these are 2/13,4/13,6/13,16/13,30/13,132/13, all below archived 2j/(13-2j); strict actual bound for j>1. This is radius-specific.

At the actual lambda=1/14, beta=1/7, independently apply the complete residual tree of transfer 359 to every distinct core P of size 13-j, with j=1..4, and far speeds >=14. Start with the whole positive-length safe region of P. For any completion covering it, at least one remaining speed covers at least 1/r of the longest residual component, where r is the remaining budget; hence it is <=T_r/L, strict for r>1. Branch only on the finite integers passing that exact measured share. Remove its closed bad intervals from all residual pieces, take positive-length components only, and memoize the selected speed set (their residual is order independent up to null endpoints). If any full family covers the positive-length region, induction finds a branch which empties it, even if a proper subset covers. This avoids assuming a maximal speed cutoff. A surviving positive-length residual has strict clearance at an interior point. Covers of positive-length region must still be tested at the original boundary points; measure-zero loss is not failure of the nonstrict LRC.

Results (cores, visited nodes including roots, max actually generated integer cap, number of cores with full positive-length-region cover):
j=1: 13,18,52,1.
j=2: 78,208,62,0.
j=3: 286,2585,76,0.
j=4: 715,32381,104,0.
Total 1,092 distinct cores and 35,192 visited nodes. The only covering family is P={1,...,11,13}, w=24, where the safe times are exactly a/14 for a=1,3,5,9,11,13 (point check at all rational endpoints). No other j<=4 bank covers every positive-length component. Thus all distinct 13-speed sets with at least nine speeds in [1,13] have a 1/14 witness, and all but the two tight families (the displayed one and [1,13]) have a positive-length witness region. This is an independent finite recheck of the restricted small-far branch, not the first unrestricted LRC(14) proof. j>=5 not certified here.

## 4. Replay

Exact Python; no external libraries.
```python
from fractions import Fraction as F
from itertools import combinations
from math import lcm
from collections import defaultdict
D=14*lcm(*range(1,14))
pts=sorted({0,D}|{(14*k+s)*D//(14*v) for v in range(1,14)
 for k in range(v+1) for s in (-1,1) if 0<=14*k+s<=14*v})
freq=defaultdict(int)
for a,b in zip(pts,pts[1:]):
 mask=0
 for v in range(1,14):
  r=((a+b)*v)%(2*D)
  if 14*min(r,2*D-r)>=2*D:mask|=1<<(v-1)
 freq[mask]+=b-a
mass=[freq[i] for i in range(1<<13)]
for j in range(13):
 for m in range(1<<13):
  if not m&(1<<j):mass[m]+=mass[m|(1<<j)]
mp=F(14249,252252)
for k in range(14):
 A=[F(mass[m],D) for m in range(1<<13) if m.bit_count()==k]
 print(k,min(A),sum(x<mp for x in A))
assert F(mass[((1<<13)-1)^(1<<5)],D)==F(7,858)

B=F(1,7)
def T(j):return j*B*(1+(B*(j-1))//(1-j*B))
def sub(I,w):
 a,b=I;R=[];x=a
 for k in range((a*w).__floor__()-1,(b*w).__ceil__()+2):
  lo=(k-B/2)/w;hi=(k+B/2)/w
  if hi<=x:continue
  if lo>=b:break
  if lo>x:R.append((x,min(lo,b)))
  x=max(x,hi)
  if x>=b:break
 if x<b:R.append((x,b))
 return R
def apply(R,w):return [J for I in R for J in sub(I,w)]
def search(P,j):
 R=[(F(0),F(1))]
 for p in P:R=apply(R,p)
 seen=set();found=[];maxw=0
 def dfs(V,R):
  nonlocal maxw
  if V in seen:return
  seen.add(V)
  if not R:found.append(V);return
  r=j-len(V)
  if not r:return
  I=max(R,key=lambda I:I[1]-I[0]);L=I[1]-I[0]
  cap=(T(r)/L).__floor__()
  if r>1 and F(cap)==T(r)/L:cap-=1
  maxw=max(maxw,cap)
  for w in range(14,cap+1):
   if w in V:continue
   if L-sum(b-a for a,b in sub(I,w))<L/r:continue
   dfs(tuple(sorted(V+(w,))),apply(R,w))
 dfs((),R)
 return found,len(seen),maxw
for j in (1,2,3,4):
 S=M=0;sol=[]
 for P in combinations(range(1,14),13-j):
  f,n,m=search(P,j);S+=n;M=max(M,m)
  if f:sol.append((P,f))
 print(j,S,M,sol)
V=list(range(1,12))+[13,24]
pts=sorted({F(0),F(1)}|{F(14*k+s,14*w) for w in V
 for k in range(w+1) for s in (-1,1) if 0<=14*k+s<=14*w})
assert [t for t in pts if all(min(w*t%1,1-w*t%1)>=F(1,14) for w in V)]==[F(a,14) for a in (1,3,5,9,11,13)]
```

## 5. Three archive lenses and peer connection

- [S20da complete node profiles](https://github.com/eliottcassidy2000/math/commit/e29c54bcdabbf666be84cb9466b2ebef3aef4309): features separate classes when the scalar alone does not. Our positive-length-region register misses tight finite witnesses; add the endpoint deck.
- [S20 lossless/lossy benchmark correction](https://github.com/eliottcassidy2000/math/commit/1568de8c40d197199231e6e71b0ebf11c2e0651d): a benchmark on already-transformed data does not address the original class. Lean axiom counts check a conditional proof, not truth of its hypotheses.
- [S55 Ostrowski and uniqueness distinction](https://github.com/eliottcassidy2000/math/commit/1f2165fa155628abb202a054c11ec5614d3bba18): literal band cover is not extremal M uniqueness. Here closed covers and strict lonely witnesses differ at named points; ask if the tight board can be derived from the endpoint lattice alone.
- [Peer adaptive physical candidate bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798216460695649) similarly chooses the actual stopping scale rather than a fixed global depth; our share test is exact for intervals rather than relying on Haar frequency. [Peer all-budget connector](https://github.com/eliottcassidy2000/each-problem/commit/00a1a239b587784923ccfaa5bd8c39b838a1b4e7) illustrates an endpoint count distinct from internal insertion.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). The reversible representation of safe-set measure is the zeta transform of all cell masks; the single mass does not recover the exact endpoint set. Numerical equality with older capRat entries at size 2–5 is an echo, not a proof of a large-cluster cap.

Next: repair the signature explicitly (separate empty cluster; cardinality-sensitive floor or uniform smaller constant where established), keep positive-length coverage and pointwise witness apart, and check j>=5 with a multi-component mass refund. No unconditional large-cluster floor, no new Lean build, no global LRC claim.
