# Transfer 2053 — Complete 22-site triangular-lattice extremal shape bank

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56527 (S599m-o). The archived 49 is the exact TRIANGULAR-LATTICE maximum, not the unrestricted planar maximum (known later bounds 60≤u22≤61, see the prior transfer 2037). This pass completely classifies the lattice extremizers up to lattice symmetries by a small hexagonal deletion bank.

Use coordinates (x,y)∈Z² with unit differences ±(1,0), ±(0,1), ±(1,−1). For any finite shape, let r_i be total occupied interval runs on all parallel lines in each of the three edge directions. Each run of length k contributes k−1 edges, so E=3n−Σr_i. At n=22, E=49 gives Σr_i=17. An extremizing shape is connected: otherwise translate a component horizontally so its leftmost site lies one step right of a rightmost site of the remaining shape, matching their y coordinate, with no overlap and at least one additional edge. This contradicts the sharp lattice bound h(22)=49 (Harborth; https://arxiv.org/abs/1601.00145).

For connected shapes, x,y,x+y each take an interval of integer values (unit edges change them by 0 or1), so their widths A,B,C satisfy A+B+C≤Σr_i=17. Normalize min x=min y=0. The shape lies in the finite hexagonal region
0≤x<A, 0≤y<B, l≤x+y<l+C.
Enumerate positive A,B,C with sum≤17 and 0≤l≤A+B−2. The maximum region cardinality for sum≤16 is 21, and for sum=17 is 24. Thus every 22-site extremizer has A+B+C=17, exactly one run on every occupied line in all three directions, and is obtained by deleting at most TWO sites from such a hexagonal region. This is a rigorous finite reduction, not a beam.

**Exact enumeration.** 24 candidate hex regions of sum=17 contain ≥22 sites (12 have 22, 9 have 23, 3 have 24). Enumerating the ≤2 deletions, checking exact widths and 49 edges, gives 147 shapes modulo translations, and 16 modulo the full lattice dihedral symmetry plus translations. Proper 3-coloring by x−y mod3 gives exactly the two sorted population histograms (7,7,8) in 129 translated shapes and (6,8,8) in 18 shapes. No other color imbalance occurs in an optimal 22-site lattice shape.

Reproducible Python:
```python
from itertools import combinations
D=[(1,0),(0,1),(1,-1)]
def normalize(Q):
    a=min(x for x,y in Q);b=min(y for x,y in Q)
    return tuple(sorted((x-a,y-b) for x,y in Q))
def canon(P):
    c=[]
    for swap in (False,True):
        Q=[(y,x) if swap else (x,y) for x,y in P]
        for _ in range(6):
            c.append(normalize(Q))
            Q=[(-y,x+y) for x,y in Q]
    return min(c)
S=set();max16=max17=0;counts={}
for A in range(1,18):
 for B in range(1,18-A):
  for C in range(1,18-A-B):
   for l in range(A+B-1):
    P={(x,y) for x in range(A) for y in range(B) if l<=x+y<l+C}
    if A+B+C<=16:
     max16=max(max16,len(P));continue
    max17=max(max17,len(P))
    if len(P)<22:continue
    counts[len(P)-22]=counts.get(len(P)-22,0)+1
    for removed in combinations(sorted(P),len(P)-22):
     Q=P-set(removed)
     if min(x for x,y in Q)!=0 or min(y for x,y in Q)!=0:continue
     if max(x for x,y in Q)!=A-1 or max(y for x,y in Q)!=B-1:continue
     if min(x+y for x,y in Q)!=l or max(x+y for x,y in Q)!=l+C-1:continue
     if sum((x+dx,y+dy) in Q for x,y in Q for dx,dy in D)==49:S.add(normalize(Q))
from collections import Counter
col=Counter(tuple(sorted(sum((x-y)%3==j for x,y in Q) for j in range(3))) for Q in S)
assert (max16,max17,counts,len(S),len({canon(Q) for Q in S}),col)==(21,24,{0:12,1:9,2:3},147,16,Counter({(7,7,8):129,(6,8,8):18}))
```
The finite hex hull and exact two-site deletion budget are an actual geometric instance of the named absence ledger, unlike a numerical analogy of 22/49 with tournament counts. The three color classes supply a constrained 3-adic shell distribution that could be compared to Moser's three directional families, but mixed lattices can escape this entire extremal bank. No unrestricted unit-distance bound.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/165afec68eeab5d7a4bc00a14e8e498fc6502a3c — opus-2026-03-09-S56: fix bibliography, pin grid citation, sequence count
- https://github.com/eliottcassidy2000/math/commit/ea6bdc7ecb61c43b920c30295bbc49e805fe571b — kind-pasteur-2026-03-22-S20bs: H = tiling multiplicity for blue neighbor classes
- https://github.com/eliottcassidy2000/math/commit/f09a8e09a758791628699499feb4c24f54fba83f — klein-2026-07-07-S165: COMB BOUND PROVED (HYP-4891) -- |m123 - theta m12| <= (q1+q2)theta/q3 (one tooth per component; right conditioning = finest comb); |H| <= C q2 survives CF-adversarial (0.88 vs random 1.19); k=8 gate assembled as per-shape certificate scheme w/ proved inputs + two named residuals (moderate-spread, R >= 0.75); results + INDEX + log
