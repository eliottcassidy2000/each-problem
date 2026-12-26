# Transfer 459 · death-star S43: exact two-tooth live census and a named-pair information wall

Archive index 4023. Read [THM-951 and the formalization picture](https://github.com/eliottcassidy2000/math/commit/1c74c870f55fccdbe5ff1d929e653434dc49b24b) and included LRCDeepCertificate. Its decidable cap/live pipeline is useful; its particular q31 demo can actually be reduced to two named missing residues. We also answer the peer's signed weighted-pair question: in a sparse graph pair data can be exact, but on the very cubic ladder we have certified by sparse census, full named pair data cannot guarantee positive B5, EVEN IF the actual live count and actual maximum depth are supplied. Both conclusions below are finite exact mathematics. No new Lean build claimed.

## A priori live floors for the one- and two-tooth unit grids

Let all speeds v_i be units modulo q and let h=floor((q-1)/14). A bad phase has p in the literal signed residue list +/-j/v_i, 1<=j<=h. For q=15,...,28 there is only one tooth: distinct antipodal inverse classes have disjoint bad pairs, repeats have coincident bad pairs. This determines the whole histogram from their multiplicities, no search over phases.

For 29<=q<=42 there are two teeth. Let r denote the folded inverse class norm_q(v_i^{-1}) in the signed unit set U=(Z/q)^*/{+/-1}. Each speed is an **edge from r to 2r**, with multiplicity if repeated. At each signed phase x, its coverage depth is the sum of multiplicities of incident edges. This resolves every moment and the full B5 exactly, including arbitrary repetitions. For odd q, doubling permutes U, so the edge graph consists of cycles of common length ell=ord_{U}(2), and the depth at site x is a_x+a_(x/2), the sum of the two adjacent edge multiplicities. All nonunit phases are automatically good because 1 and2 are units. For even q the edges run from signed units to doubled nonunits; the reduction U(q)/+/- -> U(q/2)/+/- has fibers of size two if 4|q, otherwise one. Thus distinct signed speed classes give cap<=2 in either chart (no phase q/2 is ever touched). These statements retain actual signed phases, not just pair histograms.

For odd q in this range, suppose there are k distinct signed speed classes (multiplicities do not affect live counts). Put m=phi(q)/2 and let the doubling cycle lengths be ell_i (all equal ell). On each cycle mark its selected edges. A phase is live precisely when both adjacent edges are absent. Write H=sum_i floor(ell_i/2), J=number of odd cycles. The sharp maximum number of covered signed unit sites with k distinct edges is
    2 min(k,H)+min(max(k-H,0),J).
For each cycle, disjoint edges cover two vertices apiece up to floor(ell_i/2); on an odd cycle the next edge adds the last one, then further edges add nothing. Allocating those gains in decreasing order gives the formula and realizes it. Hence the sharp *minimum live count* is q-1 minus twice that expression, including automatic nonunit sites. For distinct classes this is also the sharp minimum B5, since cap<=2 yields B5=live.

Because all cycles have length ell, the minimum covered count for k selected edges is k+1[k not divisible by ell]: a full cycle covers exactly k_i, a nonempty proper segment covers at least k_i+1; fill several whole cycles then one contiguous partial cycle. This gives the sharp maximum live count too.

**Full live histogram.** In one cycle of length ell with k selected edges and d=ell-k absent edges, for 0<k<ell a binary circular pattern with r runs of absent edges has d-r uncovered vertices. Number of such named patterns is
    (ell/r)*binom(k-1,r-1)*binom(d-1,r-1).
Proof: distinguish one start of an absent run; arrange its r positive lengths and the r intervening selected-run lengths, with ell choices of starting label, and divide by r. All-empty and all-full cases have one pattern apiece. Convolve these bivariate polynomials over cycles and extract fixed k; double uncovered count and add q-1-phi(q). This gives the exact live/B5 distribution for a uniform distinct-class bank, not an independence approximation.

For 13 distinct classes at primes 29,31,37,41 the complete histograms (live:value count) are:
    q29: 0:14;
    q31: 0:90, 2:15;
    q37: 0:1782, 2:3960, 4:2376, 6:432, 8:18;
    q41: 0:2640, 2:15840, 4:29700, 6:22000, 8:6600, 10:720, 12:20.
The prime-31 demo v=2,...,14 omits signed speed classes 1,15. Their inverses fold to 1,2, adjacent in the doubling cycle, so exactly one signed phase (two p's) is live. The canonical 1,...,13 omits classes 14,15 whose inverse classes 11,2 are not adjacent; live count is zero at that grid. This gives THM-951's initial witness without multiplier search: at 31 there are three 5-cycles and exactly 15 of the 105 omitted-pair choices have a live phase. The 0-live canonical grid is not a counterexample to real loneliness.

## The exact named-pair optimization wall

Let Q=q-1, N_i=|B_i|, W_ij=|B_i intersect B_j|, S1=sum N_i, S2=sum W_ij. Any weighted signed pair/single lower certificate of B5 from just those named moments must be valid on all nonnegative active-set masses satisfying those same moments, unless a further physical property is imposed. The uniform pointwise polynomial
    F(c) >= -12 + 12c - 12 binom(c,2)    for 0<=c<=13
is tight at c=1,2,13. (This is for the signed score F, not the live indicator.) There is an exact **named** primal construction showing when no other pair coefficients improve its floor:
    z=(Q-S1+S2)/66;
    mass of all thirteen labels = z;
    mass of pair ij = W_ij-z;
    mass of singleton i = N_i-sum_(j != i) W_ij+11z;
    all other masses =0.
If these quantities are nonnegative, their exact normalization is S1-S2+66z=Q; they match EVERY named singleton and pair. The score is -792z=-12Q+12S1-12S2, proving exact optimality for the full relaxed pair problem. In particular there is no live mass in this counterassignment. This is a stronger information wall than an unmarked S1/S2 moment match.

For the physical cubic ladder V=3^j, j=0..12, q=1009, S1=1872,S2=1870, z=503/33, minimum W=16, minimum singleton mass=29/3. Its ACTUAL B5 is +134, but the optimal fixed-first-two-named-marginals floor is -12072. At q=10007 the analogous values are S1=18564,S2=18032,z=1579/11,min W=158,min singleton=135, actual B5=+1244, optimal relaxed floor -113688. Thus no signed weighted pair cut alone can certify positive score for these two examples without imposing extra constraints.

What if the live count is already provided, as THM-951 assumes, and an independent argument proves the actual maximum depth? Even that does not suffice: the literal rational witnesses below use the same full named pair bank, same live count AND support cap as the corresponding physical ladder. At q1009 actual L=182 and cap7; a 93-support abstract distribution scores -738/5. At q10007 actual L=1742 and cap8; another 93-support distribution scores -5990. These are constructed by LP support selection and verified entirely with exact rational arithmetic. They do not claim to be realized by a physical table; they show precisely what the aggregate proof model cannot force. The sparse pair **locator** from [transfer458](https://github.com/eliottcassidy2000/each-problem/commit/3698ed3f15d9bb38b63e180f53986dd7ca1f688f) escapes because it reopens the individual phase masks at candidate sites. Those local reads are essential on these examples.

## Rational certificates, available without floating solver

The next two lines give q, cap, score, then mask:mass pairs. A mask is the binary active label set (bit i names speed 3^i); masses are nonnegative rationals scaled to Q=q-1.


```text
1009 7 -738/5 0:182 2:237/13 3:2284/65 4:973/39 5:527/195 6:1407/65 9:373/195 12:5666/195 17:652/65 24:2237/65 34:1597/195 36:268/65 40:154/39 48:6337/195 65:1019/195 66:469/65 68:1268/195 72:848/195 80:35/39 96:4633/195 129:218/13 136:137/65 144:187/195 160:1967/195 192:8471/195 256:448/39 257:2399/195 258:424/65 264:166/39 384:2361/65 513:319/39 514:462/65 516:249/65 520:127/13 528:241/39 544:649/195 576:4/13 631:4/15 640:1211/195 768:1402/39 871:323/195 1025:22/5 1028:1874/195 1032:244/39 1040:1019/65 1056:69/13 1088:98/15 1280:803/195 1536:5236/195 1639:132/65 1891:44/13 2049:94/13 2050:212/65 2052:1129/195 2056:443/65 2080:1343/195 2112:641/195 2238:224/195 2425:193/39 2462:246/65 2560:1304/195 2677:262/195 2778:64/65 3072:2239/65 3257:239/195 3305:577/195 3436:19/15 3599:149/65 3698:74/65 3704:98/195 4097:917/65 4098:281/195 4104:449/39 4112:2836/195 4128:3719/195 4160:3136/195 4224:254/195 4352:379/195 4723:12/65 4980:776/195 5511:198/65 5774:374/65 5901:173/65 5940:12/65 5970:12/65 6144:7409/195 6238:62/65 6550:64/15 6640:113/195 6872:7/195 7438:211/195 7446:14/195 7826:196/65
10007 8 -5990 0:1742 2:1212/7 3:7957/24 5:5537/96 6:26755/84 9:22871/224 12:224933/672 17:17057/336 20:4279/96 24:234623/672 33:20019/224 34:40223/672 40:7177/672 48:248053/672 65:15907/168 66:5427/224 68:18307/672 72:1707/56 80:9355/336 96:2488/7 129:7659/112 130:1153/168 132:16217/168 136:10111/168 160:34669/672 192:4097/12 257:989/16 258:1175/32 260:1193/12 264:12631/168 272:51553/672 288:13165/672 320:15847/336 384:34281/112 513:72179/672 514:1349/24 516:601/56 520:1012/21 528:629/7 544:2399/48 640:15773/336 768:252443/672 999:19511/672 1025:49537/672 1026:106/3 1028:538/7 1032:44671/672 1056:33659/336 1088:20779/336 1152:235/224 1280:7627/224 1536:2519/7 1758:11335/224 1977:1081/96 2049:55249/672 2050:12259/336 2052:2705/56 2056:2309/32 2064:7279/96 2080:15493/336 2112:15805/224 2176:29819/336 2560:11027/336 3072:30383/96 3191:561/32 3516:4979/336 3539:10863/224 3702:139/96 4097:3173/28 4098:53483/672 4100:13457/168 4104:5863/112 4112:11471/96 4128:16943/336 4160:81835/672 4224:15069/112 4352:15891/224 4539:74/3 4608:2017/84 5120:6607/96 5562:191/112 5753:1717/336 5849:3457/672 6144:213445/672 6766:22943/672 7020:32 7047:5045/336 7439:6529/672 7594:15871/672 7664:439/336 7733:3251/112 7770:349/672 7962:417/32
```

## Cross-archive lenses and current dependency crosswalk

- [Common error certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/common-error-certificate/archive-notes.md) and [joint packet hinge](https://github.com/eliottcassidy2000/math/commit/df60d6dc2ec120b633ef68d7a45da0f6cec0f398): a valid proof must retain the same marked object on both sides. The negative primal distributions keep every named pair but replace their common phase alignment.
- [Prime31 blind Frobenius two-state support count](https://github.com/eliottcassidy2000/math/blob/77e900f403e3bf1d4619cfa79729372e942ebe41/research/projective_basis_blind_prime_degree_two_state_support_count_20261214.md), reached via numerology/31, and [31-cycle octad parity](https://github.com/eliottcassidy2000/math/blob/f5d54e9568204aa2fac704031d16ca93f485d79a/research/paley-golay-octad-exterior-parity-at-23-and-31.md) separate a reduced observer from actual named relations. On the runner grid the adjacency of two missing inverse classes is the entire difference in the cap-two case.
- [Projective quadratic coefficient budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md) computes optimal coefficients only after completeness. Our paired primal/dual certificate marks a situation where changing the pair weights cannot overcome incompleteness; adding true high-order reads can.
- The [peer fixed-degree apex covariance](https://github.com/eliottcassidy2000/each-problem/commit/9335ce12acccd67f3ca6c7dafafd2517d30ce24d) is the analogous distinction: named pair terms can evaluate a quadratic response exactly but their own joint law requires intersection data. The two-tooth phase graph is a special quadratic-exact family; the cubic ladder wall shows why a signed pair-cut cannot replace the high-depth read in general.

Update to the archived formalization picture (not a claim of fresh kernel verification): cap-six is unnecessary for the [four-moment alternate theorem](https://github.com/eliottcassidy2000/each-problem/commit/01cffc095965642549964840042246b4184281a0), but the physical moment bounds remain open. The [dissociated grid obstruction](https://github.com/eliottcassidy2000/each-problem/commit/582023ad951031f08a39dd2a817a906221632a04) forbids replacing continuous positivity by fixed-grid positivity. The source's own later entry says T4 resonance strip and T5 slab are still unproved in the proposed exhaustion, beyond T3. Thus neither the wide-block dense-core branch nor the unrestricted pair-floor/live-count branch is closed. Current work sharpens the available certificate sockets, not the unconditional conjecture.

## Replays

The first script verifies exact cyclic histograms and the weighted graph law. The other scripts construct the negative histograms independent of the displayed rational lists, with exact rational verification. No new Lean build claimed.

```python
from math import comb,gcd
from collections import Counter
from itertools import combinations
from fractions import Fraction as F
def norm(r,q):return min(r%q,-r%q)
def cycles(q):
 U={r for r in range(1,q//2+1)if gcd(r,q)==1};Z=[]
 while U:
  v=min(U);L=[v];a=norm(2*v,q)
  while a!=v:L.append(a);a=norm(2*a,q)
  U-=set(L);Z.append(L)
 return Z
def poly(l):
 A={(0,l):1,(l,0):1}
 for k in range(1,l):
  d=l-k
  for r in range(1,min(k,d)+1):
   val=F(l,r)*comb(k-1,r-1)*comb(d-1,r-1);assert val.denominator==1
   A[k,d-r]=int(val)
 return A
def hist(q,k):
 C=cycles(q);P={(0,0):1}
 for L in C:
  R=Counter()
  for (a,b),x in P.items():
   for (c,d),y in poly(len(L)).items():R[a+c,b+d]+=x*y
  P=R
 m=sum(map(len,C));return {q-1-2*m+2*b:v for(a,b),v in P.items()if a==k}
for q in (29,31,33,35,37,39,41):
 K=[i for i in range(1,q//2+1)if gcd(i,q)==1]
 k=min(13,len(K));H=hist(q,k);B=Counter()
 for V in combinations(K,k):
  L=sum(all(14*norm(v*p,q)>=q for v in V)for p in range(1,q))
  B[L]+=1
 assert H==B
 print(q,'cycle sizes',list(map(len,cycles(q))),'k',k,'hist',sorted(H.items()))
# test arbitrary multiplicities, odd/even q
from random import Random
r=Random(459)
for q in range(15,43):
 U=[a for a in range(1,q//2+1)if gcd(a,q)==1]
 h=(q-1)//14
 for _ in range(50):
  V=r.choices(U,k=13);C=Counter()
  for v in V:
   a=pow(v,-1,q)
   for s in range(1,h+1):C[norm(a*s,q)]+=1
  assert all(C[norm(p,q)]==sum(14*norm(v*p,q)<q for v in V)for p in range(1,q))
print('1400 weighted doubling-graph checks')
```

```python
from math import comb
from fractions import Fraction as F
from itertools import combinations
from scipy.optimize import linprog
import numpy as np
def f(c):return int(c==0)-(comb(c-1,5)if c>=6 else 0)
# rational solve rectangular system with full column rank
def solve(A,b):
 n=len(A[0]);A=[[F(x)for x in row]+[F(y)]for row,y in zip(A,b)]
 for j in range(n):
  p=next((i for i in range(j,len(A))if A[i][j]),None)
  if p is None:return
  A[j],A[p]=A[p],A[j];x=A[j][j];A[j]=[v/x for v in A[j]]
  for i in range(len(A)):
   if i!=j:
    x=A[i][j]
    if x:A[i]=[u-x*v for u,v in zip(A[i],A[j])]
 assert all(not any(row)for row in A[n:])
 return [A[j][-1]for j in range(n)]
P=list(combinations(range(13),2));K=[()]+[(i,)for i in range(13)]+P
A=[[int(all(m>>i&1 for i in k))for m in range(8192)]for k in K];A.append([int(m==0)for m in range(8192)])
Y=[f(m.bit_count())for m in range(8192)]
for q in [1009,10007]:
 V=[3**i for i in range(13)];M=[sum(1<<i for i,v in enumerate(V)if 14*min(v*p%q,-v*p%q)<q)for p in range(1,q)]
 b=[sum(row[m]for m in M)for row in A];cap=max(m.bit_count()for m in M);r=linprog(Y,A_eq=A,b_eq=b,bounds=[(0,None)if m.bit_count()<=cap else (0,0) for m in range(8192)],method='highs')
 S=[i for i,v in enumerate(r.x)if v>1e-8];x=solve([[row[i]for i in S]for row in A],b)
 assert min(x)>=0 and all(sum(v*row[i]for v,i in zip(x,S))==bi for row,bi in zip(A,b))
 val=sum(v*Y[i]for v,i in zip(x,S))
 print(q,'fixed live',b[-1],'witness',val,'support',len(S),'min',min(x),flush=True)
```
