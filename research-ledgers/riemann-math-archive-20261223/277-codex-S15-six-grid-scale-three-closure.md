# Rotation 277/5047 — codex S15: three finite grids replace the scale-three 950-million-edge proof

Source [chronological S15/S16 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8814-L8867), [THM-862, later terminal closure](https://github.com/eliottcassidy2000/math/blob/10c67c1291774bf42598c5f35845be38c94ca39d/01-canon/theorems/THM-862-scale-three-hamming-six-decision.md). The old proof is already complete: 950,540,566 candidate edges, 0 covering terminals. The following is an independent, much smaller **uniform rational witness certificate** for precisely its classified scale-three face, with no continuous metric recursion or upper height cutoff. The [current HYP-6820 audit](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/05-knowledge/hypotheses/HYP-6820-q25-and-n12-uniformity-audit.md) closes scales through 35, bounds remaining primitive H6 scales by 840, and identifies c=36 as the next untreated composite scale. Thus this is an improved proof of an already closed scale, not a claim that c=12 is the current frontier.

## Exact finite grid incompatibility

Let Q be the retained six speeds, with remaining labels r and proper arithmetic rays w_r=s_r+h k, k>=0. For a denominator q define P_q={a:1<=a<=floor(q/2), forall v in Q, 13 min(av mod q,-av mod q)>q}. This is exactly the half-grid of strictly safe points for the retained core. For any speed w let B_q(w) be the bitset of those a where 13 min(aw mod q,-aw mod q)<=q. The inequality at the danger boundary is NONSTRICT, so rejecting a covering tuple certifies strict clearance >1/13.

Each ray has exactly the residues congruent to s_r modulo gcd(q,h), with no need to stop the speed at any bound. The attainable coverage mask bank on P_q is therefore the literal set of B_q(v) for those residues. A full speed tuple can cover P_q iff one mask from each bank has union P_q. The converse holds for this grid predicate: every chosen residue is realizable by arbitrarily large proper positive speeds, and distinct labels select distinct speeds (their residues mod13 differ). It does not say that passing the grid implies continuous coverage.

If a prefix has already fixed a speed, remove its danger mask and that label. The same criterion applies to the remaining labels above the last speed, since every residue can be lifted above any finite height. Both directions are exact for the chosen grid. To decide root coverage, enumerate the at most (q/gcd(q,h))^6 tuples. A faster independent algorithm deletes dominated masks, chooses the uncovered point with fewest candidate label-mask options, and branches on that label/mask, recursing on the remaining labels and uncovered points. Complete branching is necessary because one ray cannot independently choose different phases for different points.

## Scale 3 — full exact small-grid proof

Use the classified THM-862 arithmetic bank, no quotient by the 68 sheet orbits. For each of the 1,504 contexts, test q=39k with k=1,...,8. The first failed grid distribution:

| k | denominator q | first rejected contexts |
|--:|--:|--:|
|1|39|0|
|2|78|0|
|3|117|1280|
|4|156|8|
|5|195|144|
|6|234|40|
|7|273|28|
|8|312|4|
| | TOTAL | 1504 |

**Every primitive proper AP-centred scale-three H6 packet admits a rational time a/q with strict clearance >1/13 and q in {117,156,195,234,273,312}.** Proof: any hypothetical packet with M<=1/13 must have one of the 1,504 contexts by the archived common-sheet classification. Its six rays cannot cover even the first rejected grid for that context, so a rational safe point for the full twelve speeds exists, contradiction. This argument has no metric height assumption whatsoever. In fact the complete 1,504-context coverage matrix for k=1,...,8 has kill counts (0,0,1280,164,1052,1368,1480,1272). Exact set cover of these eight context-index bitsets has minimum cardinality three, with precisely the menus (3,7,8) and (6,7,8). Thus the shorter universal witness bank {117,273,312} suffices, as does {234,273,312}. Minimality is only for this grid menu and whole-context certificates; it is not a minimal universal rational denominator claim.

Two independent implementations give the same first-kill census: the branching/dominance algorithm and exhaustive Cartesian tuples (no mask pruning). The latter's exact record digest (Python repr of sorted enumeration records as in replay below, UTF-8) is 6dd150276a1d95688ee64c3e4196e01166ac3e21ed057001aabb954e46ae5a6b. At the last grid each ray has at most 8 phases.

For comparison, on the full 146,912 cap-admissible first edges, imposing the same successive grid constraints after the candidate gives 146,912 -> 137,430 -> 18,480 -> 15,606 -> 2,554 -> 1,084 -> 182 -> 0. But the root theorem is stronger: all contexts are eliminated before a first speed is even specified.

## Scale 2 and an obstruction at scale 1

The same replay at c=2, h=26, k=1,...,12 removes 63 out of 64 signed-doubling contexts before any first-speed choice. First-kill counts: k=2:1,3:4,4:9,5:15,6:4,7:14,8:13,9:1,11:1,12:1. The one survivor is exactly R={7,8,9,10,11,12} with starts 1,3,5,7,9,11. This is the real AP [12] equality context, so finite rational coverage banks cannot remove it wholesale. Digest 870802dc8bf962c56d2b7bef9e099bbe21f1b7062d599f5743f0e4700bf190fb.

Scale 1 is a genuine obstruction to any finite rational-grid-only proof excluding proper lifts: for every finite bank of rational times with denominator lcm L, replace every missing label r by r + 13 L k_r, k_r>=1. At those times this is indistinguishable from the original AP [12], which covers the entire circle at threshold 1/13. Thus no finite rational test can reject every proper scale-one lift; to rule out a continuous cover one needs physical height control or a non-finite family. This explains all 924 scale-one contexts passing our twelve grids. It is not a construction of a continuous covering family of such lifts.

As a separate continuation of the exact pair-polygon relaxation in [transfer 276](https://github.com/eliottcassidy2000/each-problem/commit/e4fca9b01c7993c0ddd9fda22f106061e7779525), the c=2 complete all-pairs/all-nonnegative-weights root test finished: 320 separate-component survivors -> 93 from five tested weights on pairs among four longest components -> 29 with every pair and all weights, 45/64 roots empty, 6960 pair evaluations, none skipped. The known AP first move survives. No new full-scale closure is inferred from these convex counts; the rational-grid certificate above is stronger in c=3.

## Reproducible exhaustive replay

The following is self-contained; only the classification from THM-861/862 is imported mathematically. The code enumerates exactly those signed provider obligations and proper bases, then the literal product of all grid masks for the six labels. This independent replay requires no geometric cap or interval arithmetic.

```python
from itertools import combinations,product
from collections import Counter
from math import gcd
from hashlib import sha256
from time import monotonic

def contexts(c,R):
    if c==1:
        yield {r:r+13 for r in R}
    elif c==2:
        if all(any(r!=o and o*pow(r,-1,13)%13 in (2,11) for r in R) for o in R):
            yield {r:2*r+13 if r<=6 else 2*r-13 for r in R}
    elif c==3:
        for k in range(4,7):
            for C in combinations(R,k):
                for units in product([1,-1],repeat=k):
                    e=dict(zip(C,units))
                    if not all({e[r]*(1 if r*pow(o,-1,13)%13 in (8,9) else -1)
                                for r in C if r*pow(o,-1,13)%13 in (4,5,8,9)}
                               =={1,-1} for o in C):continue
                    yield {r:next(w for w in range(1,39) if w%13==3*r%13 and w%3==e[r]%3)
                           if r in C else 3*r+39 for r in R}

def replay(starts,step,Q,q):
 P=[a for a in range(1,q//2+1) if all(13*min(a*v%q,(-a*v)%q)>q for v in Q)]
 U=(1<<len(P))-1
 B=[]
 for s in starts.values():
  B.append([sum(1<<i for i,a in enumerate(P) if 13*min(a*v%q,(-a*v)%q)<=q) for v in range(s%gcd(q,step),q,gcd(q,step))])
 # independent exhaustive Cartesian scan, no dominance or branching reductions
 for row in product(*B):
  M=0
  for m in row:M|=m
  if M==U:return True
 return False
for c in [3,2,1]:
 ss=Counter();surv=[];rec=[];t=monotonic()
 for R in combinations(range(1,13),6):
  Q=[c*x for x in range(1,13) if x not in R]
  for st in contexts(c,R):
   ss['contexts']+=1
   for k in range(1,13):
    q=13*c*k
    if not replay(st,13*c,Q,q):
     ss[k]+=1;rec.append((R,tuple(st.items()),k));break
   else:ss['surv']+=1;surv.append((R,st));rec.append((R,tuple(st.items()),0))
 print(c,ss,'surv',surv[:10],'sha',sha256(repr(rec).encode()).hexdigest(),'sec',monotonic()-t,flush=True)

```

## Three archive lenses, broader frontier, peer comparison

* [Mixed Kummer bank compression](https://github.com/eliottcassidy2000/math/commit/035bc8c804e8430f44de66d8092b4bc4787d3a94) reduces order-menu selection to a set cover. Here each label must choose exactly one residue mask; treating it as a union of all masks would be an invalid relaxation for sufficiency. Selecting a minimal denominator menu is a separate finite set-cover problem.
* [Simplicial Hamiltonian core](https://github.com/eliottcassidy2000/math/commit/9479064fcd4975cdc08cded2625cd2ffb40f08c4) reads compatibility of named local constraints, distinct from Hamilton counts; analogously each rational witness must be covered by one consistent six-label assignment.
* [CRT time-mask winding torsion](https://github.com/eliottcassidy2000/math/commit/9fd8a883f6e42a681be8f0acd75d7ab846a61f71) retains literal time denominators. Our chosen grids similarly use actual times, not independently optimized local phases across points.
* [Peer joint-date capacity cuts](https://github.com/eliottcassidy2000/math/commit/6ec5f40d62b774b68a2157b1263fc0fa27004523) shows simultaneous phase constraints need a common selection. Here the common selection is the six speed residues for every rational time on a grid. No assertion about Collatz date laws follows.

Consulted abstract-structures (exact/lossy capacity cuts), numerology (13,39,312 as literal modulus factors), translations (grid predicate is an exact residue translation; passing is insufficient for real coverage). Next test for higher ramification: at q divisible by 13c, give each label all q/13 residues congruent to cr mod13, add one required bit for each prime p|c which a residue covers iff it is not divisible by p. This is a safe relaxation of primitivity and avoids enumerating order/unit contexts. Start at c=36, whose search is not yet certified complete. Global n=12 sporadic emptiness and LRC remain open.

The minimum menu replay additionally constructs `E[k]={context: not replay(st,39,Q,39*k)}`, for k=1,...,8, and exhausts the 255 nonempty subsets of these eight bitsets; the first covering sizes and menus are as above. This preserves the context names, not just kill counts.
