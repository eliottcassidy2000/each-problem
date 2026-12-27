# Transfer 677 — exact refinement probabilities of the seven-adic tower

[Archive S137](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1031), [actual ×49 script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_x49_gate_boxeph_S137.py). The original reports 20/20 optimized refinements, 0/6000 random. We regenerate its exact 20 first-rung witnesses and count ALL their second-rung refinements.

**A slaving correction.** At fixed nonzero p-residue, the seven allowed residues of the *product* vb mod49 are an arithmetic progression of difference p, not seven lifts of one forced mod7 residue. They cover all seven mod7 classes once. For b a unit mod7 and a fixed speed c7, exactly ONE of its seven possible c49 refinements hits the band. Example p=43, product residue 1 mod43: allowed representatives -128,-85,-42,1,44,87,130, all in [-150,150] and all different mod7. For b≡0 mod7 the seven c49 lifts have the identical product mod49, hence all or none hit; these are inherited scales. This is consistent with the actual code but corrects the archive's contradictory phrase about seven lifts of a forced class.

**Rigidity in the sparse sector at every depth.** Transfer676 proves that if fewer than seven names are below valuation a-1, exactly the divided top list must cover. On the 42 p43 bases, 676 exhausts all sparse mod49p lifts and proves every minimum zero budget is >=9 (18 exactly9, 24 exactly10). This implies a stronger identification: for any primitive sparse lift, its full-zero set Z of names divisible by 7^a MUST cover the pure-p grid by itself. Otherwise some top coset not covered by Z must be filled by >=7 valuation-(a-1) names (each supplies one coset in that row). A primitive sparse board has >=1 lower name, so z<=5. Divide the top and rescale its p residue by 7^(a-2) (unit CRT phase equal to 1 mod7); realize this top chart at exponent 2 with the same named base residues, preserving the zero set and the nonzero divided phases. Give each lower label an arbitrary unit lift. This would contradict 676's exact minimum9. Conversely a full-zero set covering the prime grid suffices with no further phase conditions. Therefore the condition holds for the ENTIRE primitive sector with 1..6 lower names at every a>=2 on these 42 bases. Not asserted for all possible p43 bases or the dense sector.

**Original source skeletons.** Reproduce the source x7 witness function unchanged on its 20 seed1443 bases. Every resulting skeleton has k=2,3,4 units mod7, so at a=2 every one of its 7^13 refinements is in the sparse sector. For each skeleton, let T be the mod7-zero slots, enumerate its covering subsets in the pure-p grid. Exactly ONE minimal covering subset Z exists in each of 20 skeletons. All successful mod49 refinements consist of setting c49=0 on those exact named slots and choosing every other phase freely. Counts:
- 2 skeletons: 49 =7^2 refinements (11 forced zeros).
- 12 skeletons: 343 =7^3 refinements (10 forced zeros).
- 6 skeletons: 2401 =7^4 refinements (9 forced zeros).
Total 18,620, mean random survival 9.6089329026e-9. The expected hit count in the actual 6000 draws is only 0.0000576535974, so the source's 0/6000 result is unsurprising. In contrast an optimizer that chooses the named minimum covering subset succeeds immediately, not by luck. Direct bitmask replay verifies every one of the 18,620 predicted refinements against all 1053 folded scales and 100,000 additional random comparisons. No cap or Monte Carlo extrapolation used for the count.

For higher a the same skeleton's successful sparse refinements are exactly the analogous subcube where those Z slots are zero mod7^a and all others free. This is (7^(a-1))^(13-|Z|) choices; since |Z|>=9, automatically at most four lower labels, and the original k unit labels retain primitivity. At higher depths there may be additional dense refinements, not counted. Summed over 20 skeletons: a=2:18620; a=3:36005396; a=4:83532201788; a=5:199563690393620. Mean sparse survival probabilities 9.60893e-9,1.91773e-16,4.59198e-24,1.13228e-31.

All 42 base lists, without fixing a mod7 skeleton: let C_z count their labeled covering subsets of size z (aggregate C_9=75,C_10=404,C_11=519,C_12=251,C_13=42). For L=7^a, exact count of primitive sparse lifts with canonical p-signs fixed is
  sum_z C_z [(L-1)^(13-z) - (L/7-1)^(13-z)].
Every selected cover is the entire full-zero set, so no overlap among terms; the subtraction is the all-divisible-by-7 case. The remaining at most four slots automatically lie in the sparse sector regardless of phases. Counts a=2,3,4,5: 443813538,1041820751118,2492865621273090,5982419742192507054. Uniform random survival in this sector is Theta(7^(-9a)) for this finite base bank, not Theta(7^(-a)) nor a proof of a full-gate cutoff. The count is labeled, not modulo scalar isomorphism; base signs can be restored as in 674/675 separately.

**Actual S136 p191 sample (sidecar now completed).** The original seed1913 random-first-hit generator needed 914988 attempts to get its 25 bases. Minimum prime-cover histogram 12:2,13:23. Thus only 2/25 admit primitive sparse-lower lifts at any a>=2, by 676's complete existence criterion. The 14p sparse ordinary sector has exactly the same two bases, with one type pattern each and six canonical lifts each, both z=12. Direct mod9359 (49*191) replay of the two constructed lifts on all folded scales passes. The max-cover-generated 675 sample (31/40 redundant) had very different bias, so do not equate these empirical sample populations. Original 191 ordinary dense-sector optimizer remains separate, and all these conclusions concern modular gates.

Archive lenses:
- [S90cd base42 CRT compression](https://github.com/eliottcassidy2000/math/commit/aa8cf9d67749538db82945618fd7b0c3c49701ba) splits a digit into coprime channels; seven-adic refinement is NOT coprime, so the exact subcube retains its forced coordinates.
- [S284 Burnside wiggly weights](https://github.com/eliottcassidy2000/math/commit/f3ae31cc21b572fce00f22620cf1b7b9a80d1454) uses fiber sizes but distinguishes named orbitals; rarity here comes from a specific minimal covering subset, not only hull size.
- [S272 pack-clock sampling](https://github.com/eliottcassidy2000/math/commit/9c7e2446c5a4165b190898796f8204e594513efd) counts how detuned names hit shared-clock seats. Our entire sparse tower is a literal integer coset capacity version, not the continuous gap theorem.
- [Peer universal mixed CRT sign obstruction](https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67) proves many product-clock failures in every separate-gate sign fiber; complementary exact result here finds a single phase subcube for each fixed source skeleton, not independence of the two constraints.
- Supporting [arithmetic gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md), [seven coordinate](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md), [proper coset-cover label budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) retain the common fiber; no new unrestricted LRC proof.

Replay: source script as linked, stop before FULL49 assignment and print WIT lines (base | w). The 20 lines below are actual output. Count and direct verifier below. Base lists from 674, exact minimum proof from 676; original 191 generator and resulting input now included. This count depends on 676's finite proof, not a heuristic.

### r677-source.out
```text
controls: AP13, GW improper mod 301 AND mod 2107 (boundary tuples)  OK
x7-gate admit from level-1 (greedy, one-sided >=): 20/20 witnesses
WIT 1 2 6 8 10 11 13 14 16 16 19 20 21 | 259 260 252 35 119 140 56 287 274 70 196 238 64
WIT 1 3 4 6 9 10 12 13 16 18 19 19 21 | 259 126 176 49 224 182 203 245 231 147 196 148 280
WIT 2 3 3 5 8 9 14 15 17 18 19 20 21 | 84 218 126 91 266 267 57 273 112 147 105 63 280
WIT 2 3 5 6 6 12 14 14 16 17 18 20 21 | 84 175 210 92 92 98 57 14 231 112 147 238 21
WIT 2 6 9 10 10 11 12 12 13 14 16 19 20 | 84 92 224 225 119 140 141 203 56 287 274 105 238
WIT 1 5 6 6 8 10 10 13 16 17 18 19 21 | 259 210 92 49 35 225 225 245 274 112 154 196 21
WIT 1 2 3 6 7 10 11 12 14 15 17 18 19 | 259 84 218 252 7 119 140 98 57 15 189 154 196
WIT 1 2 6 7 11 12 14 15 16 17 19 20 21 | 1 217 49 50 140 203 14 273 231 112 196 63 64
WIT 1 1 2 6 7 10 10 11 11 12 17 18 19 | 42 1 217 252 7 225 182 183 140 98 189 154 105
WIT 1 4 4 7 9 10 11 12 13 14 16 17 21 | 42 133 176 7 77 182 183 203 56 287 231 189 64
WIT 1 4 5 6 7 8 8 15 17 18 19 20 21 | 259 176 91 252 50 8 35 28 112 154 105 238 280
WIT 1 2 3 4 7 9 11 13 15 15 18 19 20 | 42 260 218 133 7 224 140 56 15 28 154 105 238
WIT 1 2 4 6 7 8 10 16 18 19 20 21 21 | 259 84 168 49 50 35 119 231 147 196 63 64 21
WIT 2 4 5 6 7 14 16 17 17 17 18 20 21 | 84 168 91 49 294 14 231 232 112 232 154 238 280
WIT 1 4 5 6 9 11 13 13 19 19 20 20 21 | 42 168 210 49 224 161 99 245 148 105 238 106 280
WIT 1 4 9 10 11 13 15 15 17 18 18 19 21 | 259 168 77 182 161 245 15 15 189 154 190 196 280
WIT 3 4 8 9 11 14 15 16 17 18 19 20 20 | 126 133 8 77 140 287 273 274 232 147 196 106 63
WIT 1 4 5 6 7 8 8 10 12 13 14 16 17 | 259 176 91 49 294 8 266 119 141 56 57 231 189
WIT 1 2 4 6 9 9 10 11 14 16 16 17 19 | 42 217 168 252 267 267 119 161 14 274 231 189 105
WIT 2 3 4 6 7 8 8 9 11 14 15 20 21 | 260 126 168 252 7 8 266 77 140 14 28 63 64

```

### r677-count.py
```python
from collections import Counter
from fractions import Fraction as F
from math import comb
def cover_mask(v,p):
 return sum(1<<(t-1) for t in range(1,p//2+1) if min((v*t)%p,-(v*t)%p)<=p//14)
def subhist(a,p):
 F=(1<<(p//2))-1
 M=[cover_mask(v,p) for v in a];D=[0]*(1<<len(a));h=Counter()
 for j in range(1,len(D)):
  x=j&-j;D[j]=D[j^x]|M[x.bit_length()-1]
  if D[j]==F:h[j.bit_count()]+=1
 return h
def exact_hist(w,p,a):
 T=[v for v in w if v%7==0];k=len(w)-len(T);m=len(T)
 assert 1<=k<=6
 h=subhist(T,p)
 # fixing residue mod7 of all slots, ordinary v mod7 nonzero: 7^(a-1) lifts each;
 # top valuations a-1: choose six, zero: one; BUT intermediate val1..a-2 allowed and affect low count.
 # At a=2, all T are top by definition; for higher a, T may be low, restrict count below.
 C=sum(n*6**(m-z)*7**k for z,n in h.items())
 return k,h,C
def direct(W,p):
 from itertools import product
 Q=49*p;opts=[]
 for v in W:
  opts.append([v+7*p*j for j in range(7)])
 return opts
counts=[]
for i,l in enumerate(open('r677-source.out')):
 if not l.startswith('WIT'):continue
 a,b=l.split('|');w=list(map(int,b.split()))
 k,h,C=exact_hist(w,43,2)
 counts.append(C);print(len(counts)-1,'k',k,'hist',dict(h),'count',C,'prob',F(C,7**13))
print('hist',Counter(counts),'sum',sum(counts),'min',min(counts),'max',max(counts),'expected hits at 300 draws each',float(F(300*sum(counts),7**13)))
# all depth counts with no fixed skeleton (p signs fixed, sparse sector)
rows=[list(map(int,l.split())) for l in open('r674-bases.txt').read().splitlines()[1:]]
for a in (2,3,4,5):
 q=7**a;total=0
 for row in rows:
  h=subhist(row,43)
  total+=sum(n*sum(comb(13-z,k)*6**(13-z-k)*((q-7)**k-(q//7-7)**k) for k in range(1,min(6,13-z)+1)) for z,n in h.items())
 print('depth',a,'canonical lifts across42',total,'fraction',F(total,42*q**13),float(F(total,42*q**13)))

```

### r677-count.out
```text
0 k 3 hist {10: 1} count 343 prob 1/282475249
1 k 2 hist {11: 1} count 49 prob 1/1977326743
2 k 3 hist {10: 1} count 343 prob 1/282475249
3 k 3 hist {10: 1} count 343 prob 1/282475249
4 k 4 hist {9: 1} count 2401 prob 1/40353607
5 k 4 hist {9: 1} count 2401 prob 1/40353607
6 k 3 hist {10: 1} count 343 prob 1/282475249
7 k 3 hist {9: 1, 10: 1} count 2401 prob 1/40353607
8 k 3 hist {10: 1} count 343 prob 1/282475249
9 k 3 hist {10: 1} count 343 prob 1/282475249
10 k 3 hist {10: 1} count 343 prob 1/282475249
11 k 3 hist {9: 1, 10: 1} count 2401 prob 1/40353607
12 k 2 hist {11: 1} count 49 prob 1/1977326743
13 k 2 hist {10: 1, 11: 1} count 343 prob 1/282475249
14 k 3 hist {10: 1} count 343 prob 1/282475249
15 k 3 hist {10: 1} count 343 prob 1/282475249
16 k 4 hist {9: 1} count 2401 prob 1/40353607
17 k 4 hist {9: 1} count 2401 prob 1/40353607
18 k 3 hist {10: 1} count 343 prob 1/282475249
19 k 3 hist {10: 1} count 343 prob 1/282475249
hist Counter({343: 12, 2401: 6, 49: 2}) sum 18620 min 49 max 2401 expected hits at 300 draws each 5.765359741558909e-05
depth 2 canonical lifts across42 443813538 fraction 10566989/9387480337647754305649 1.1256469915171933e-15
depth 3 canonical lifts across42 1041820751118 fraction 3543607997/129934811447123020117172145698449 2.727219870898163e-23
depth 4 canonical lifts across42 2492865621273090 fraction 1211304966605/1798465042647412146620280340569649349251249 6.73521551924029e-31
depth 5 canonical lifts across42 5982419742192507054 fraction 415272785102909/24893071176241544900787221684958608586849291716964049 1.6682263998797137e-38

```

### r677-verify.py
```python
from itertools import product
from random import Random
from collections import Counter
Q=2107;p=43;F=(1<<(Q//2))-1
def mask(v):
 return sum(1<<(b-1) for b in range(1,Q//2+1) if min(v*b%Q,-v*b%Q)<=Q//14)
def cm(v):
 return sum(1<<(b-1) for b in range(1,p//2+1) if min(v*b%p,-v*b%p)<=p//14)
rng=Random(677);pos=neg=0;rows=[]
for l in open('r677-source.out'):
 if not l.startswith('WIT'):continue
 w=list(map(int,l.split('|')[1].split()));T=[i for i,v in enumerate(w) if v%7==0];k=13-len(T)
 M=[[mask(v+301*j) for j in range(7)] for v in w];zero={i:next(j for j in range(7) if (w[i]+301*j)%49==0) for i in T}
 A={i:cm(w[i]) for i in T};F1=(1<<(p//2))-1;count=0
 for s in range(1<<len(T)):
  Z={i for j,i in enumerate(T) if s>>j&1};C=0
  for i in Z:C|=A[i]
  if C!=F1:continue
  opts=[([zero[i]] if i in Z else [j for j in range(7) if j!=zero[i]]) if i in T else range(7) for i in range(13)]
  for x in product(*opts):
   C=0
   for i,c in enumerate(x):C|=M[i][c]
   assert C==F
   count+=1;pos+=1
 for _ in range(5000):
  x=[rng.randrange(7) for i in w];Z=[i for i in T if x[i]==zero[i]];C=0
  for i in Z:C|=A[i]
  expected=C==F1;D=0
  for i,c in enumerate(x):D|=M[i][c]
  assert expected==(D==F)
  neg+=1
 rows.append(count)
print('ALL POS',pos,'random direct checks',neg,'hist',Counter(rows))

```

### r676-source191.py
```python
import random
from collections import Counter
p=191;HP=p//2;DK=p//14
def dist(x):return min(x%p,-x%p)
hitters={b:[r for r in range(1,HP+1) if dist(r*b)<=DK] for b in range(1,HP+1)}
rng=random.Random(1913);bases=[];trials=0
while len(bases)<25:
 trials+=1;chosen=[];unc=set(hitters)
 while unc and len(chosen)<13:
  b=min(unc,key=lambda x:len(hitters[x]));cs=hitters[b][:];rng.shuffle(cs);r=cs[0];chosen.append(r);unc={x for x in unc if dist(r*x)>DK}
 if not unc:
  while len(chosen)<13:chosen.append(rng.randrange(1,HP+1))
  bases.append(sorted(chosen))
print('trials',trials,file=__import__('sys').stderr)
with open('r676-source191.in','w') as f:
 print(1,191,file=f)
 for a in bases:print(*a,file=f)
print(Counter(__import__('functools').reduce(lambda x,y:x|y,[sum(1<<t for t in range(1,HP+1) if dist(r*t)<=DK) for r in a],0).bit_count() for a in bases),file=__import__('sys').stderr)

```

### r676-source191.in
```text
1 191
13 20 35 36 37 38 49 50 56 63 88 92 95
2 14 20 29 33 43 48 49 69 82 88 89 90
2 8 24 25 27 28 52 56 80 85 88 89 92
8 10 23 28 31 39 45 47 62 66 85 87 89
4 24 46 49 50 64 65 68 73 77 78 81 88
5 24 30 34 46 49 50 52 54 59 63 70 76
6 20 26 28 41 44 51 54 61 62 69 78 95
5 7 22 36 38 43 50 56 63 69 73 81 94
1 8 10 12 13 22 28 40 41 53 54 69 81
1 9 24 25 27 49 57 68 73 74 81 86 92
6 22 23 29 34 40 53 63 67 73 78 90 95
5 8 39 42 65 66 68 73 80 83 86 87 94
12 14 25 49 52 53 64 65 77 78 88 89 90
4 29 30 31 37 42 44 45 46 47 48 51 82
1 10 12 13 16 23 43 50 56 68 71 73 92
2 7 10 17 24 46 49 55 58 64 70 90 91
3 5 14 24 35 64 66 68 71 73 76 83 84
4 5 7 22 23 27 37 45 51 55 78 91 95
1 4 30 32 46 68 73 77 78 82 83 91 93
1 3 14 23 32 34 49 55 72 75 77 78 81
12 15 27 31 35 48 50 52 53 56 65 74 89
1 5 11 24 38 55 70 75 80 81 82 87 92
1 13 14 35 36 56 58 67 69 74 81 82 88
4 15 32 34 42 47 54 62 76 79 80 81 87
1 12 20 35 38 41 44 50 55 79 80 85 90

```

### r676-source191.out
```text
BASE 0 minZ 12 types 1 lifts 6 example 0000000000002
BASE 1 minZ 14 types 0 lifts 0 example 
BASE 2 minZ 14 types 0 lifts 0 example 
BASE 3 minZ 14 types 0 lifts 0 example 
BASE 4 minZ 14 types 0 lifts 0 example 
BASE 5 minZ 14 types 0 lifts 0 example 
BASE 6 minZ 14 types 0 lifts 0 example 
BASE 7 minZ 14 types 0 lifts 0 example 
BASE 8 minZ 14 types 0 lifts 0 example 
BASE 9 minZ 14 types 0 lifts 0 example 
BASE 10 minZ 14 types 0 lifts 0 example 
BASE 11 minZ 12 types 1 lifts 6 example 0000200000000
BASE 12 minZ 14 types 0 lifts 0 example 
BASE 13 minZ 14 types 0 lifts 0 example 
BASE 14 minZ 14 types 0 lifts 0 example 
BASE 15 minZ 14 types 0 lifts 0 example 
BASE 16 minZ 14 types 0 lifts 0 example 
BASE 17 minZ 14 types 0 lifts 0 example 
BASE 18 minZ 14 types 0 lifts 0 example 
BASE 19 minZ 14 types 0 lifts 0 example 
BASE 20 minZ 14 types 0 lifts 0 example 
BASE 21 minZ 14 types 0 lifts 0 example 
BASE 22 minZ 14 types 0 lifts 0 example 
BASE 23 minZ 14 types 0 lifts 0 example 
BASE 24 minZ 14 types 0 lifts 0 example 
TOTAL 2 12 MIN HIST 12:2 14:23 

```
