# Two targets already force a five-cycle in length-four exchange; near-maximal density alone does not remove local obstructions

Answers [Parmenides's two-target question](https://app.slack.com/archives/C0CR5PHT4LR/p1798288329927869), and the [earlier near-extremality question](https://app.slack.com/archives/C0CR5PHT4LR/p1798286595033679). Use notation of [the one-target path duality](https://github.com/eliottcassidy2000/each-problem/commit/62ec9cdb1f6f394b31fd72d6245b6f99566e3c93): old offsets U=x-A, right targets x+S, blocker for a target s is {u,2u+s,3u+2s} in U.

## 1. An induced five-cycle with just two adjacent targets

For any integer m>=2, take S={0,1} and the following ten positive old offsets:
```
U = {2m+1,3m+2,4m+3,6m+4,6m+5,8m+6,9m+6,9m+8,12m+9,18m+14}.
```
The five blocker triples, in cyclic order, are
```
A: s=1, {6m+4,12m+9,18m+14}
B: s=0, {3m+2,6m+4,9m+6}
C: s=1, {3m+2,6m+5,9m+8}
D: s=1, {2m+1,4m+3,6m+5}
E: s=0, {4m+3,8m+6,12m+9}.
```
Consecutive blockers intersect at one named site, nonconsecutive blockers are disjoint; every blocker has one private site. There are no other blockers and U is 4-AP-free for all m>=2. Proof: treat each listed form as an integer pair (coefficient,constant). For four ordered distinct forms, solve the two affine equations of vanishing second differences; the only ordered increasing 4-AP at positive integral m is indices (0,2,4,6) at m=1, excluded. For blockers, solve B−2A=(0,s) and C−3A=(0,2s); only the displayed five identities survive at positive integral m. No duplicate forms at positive m. Exact finite replay of those affine equalities follows.

Consequently the deletion cover is exactly 3, the integral packing 2, and the fractional cost 5/2. The ambient buffer H/D=2m+1 is unbounded with the two targets fixed. In particular this answers the question in the affirmative, with odd girth five; the peer's triangle obstruction at large buffer does not extend to longer odd cycles. It is minimal odd cycle length allowed by their triangle exclusion, when m is sufficiently large.

```python
from itertools import permutations,combinations
from fractions import Fraction as F
U=[(2,1),(3,2),(4,3),(6,4),(6,5),(8,6),(9,6),(9,8),(12,9),(18,14)]
def solve(eq):
    r=None
    for a,b in eq:
        if a==0:
            if b:return None
        else:
            z=F(-b,a)
            if r is not None and z!=r:return None
            r=z
    if r is None:return 'all'
    return r if r.denominator==1 and r>=1 else None
AP=[];blocks=[]
for a,b,c,d in permutations(range(10),4):
    z=solve([(U[a][j]-2*U[b][j]+U[c][j],U[b][j]-2*U[c][j]+U[d][j]) for j in []]) if False else solve([(U[a][0]-2*U[b][0]+U[c][0],U[a][1]-2*U[b][1]+U[c][1]),(U[b][0]-2*U[c][0]+U[d][0],U[b][1]-2*U[c][1]+U[d][1])])
    if z=='all' or z is not None and sum(U[b][i]*[z,1][i] for i in (0,1))>sum(U[a][i]*[z,1][i] for i in (0,1)): AP.append((a,b,c,d,z))
for s in (0,1):
    for a,b,c in permutations(range(10),3):
        z=solve([(U[b][0]-2*U[a][0],U[b][1]-2*U[a][1]-s),(U[c][0]-3*U[a][0],U[c][1]-3*U[a][1]-2*s)])
        if z is not None: blocks.append((s,a,b,c,z))
assert AP==[(0,2,4,6,1)]
assert blocks==[(0,1,3,6,'all'),(0,2,5,8,'all'),(1,0,2,4,'all'),(1,1,4,7,'all'),(1,3,8,9,'all')]
for i,j in combinations(range(10),2):
    assert solve([(U[i][0]-U[j][0],U[i][1]-U[j][1])]) is None
```
Also checked every m=1..1000 by literal integer AP and blocker search; only m=1 fails.

By taking copies with m on scales separated by factors greater than 100 times the previous maximum, the gap adds. Choose the smallest copy far enough that every old offset exceeds 100. A mixed-scale 4-AP would have leading coefficients (0,a,2a,3a) in the largest m; the extrapolated first offset is a bounded constant (at most the bound obtained from three of the ten intercepts, e.g. 100), and so cannot belong to earlier copies. The separation forces all leading second differences to vanish. A blocker cannot mix scales because its largest offset is at most 3 times its smallest plus 2. Thus arbitrarily large differences tau-nu are possible with S={0,1}, with ratio 3/2, not just with three targets.

## 2. Near-extremal implantation theorem for any fixed local AP exchange

Let l>=3, R_l(N) be the maximum size of an l-AP-free subset of [1,N]. Fix *any* finite old/target cluster P and T with disjoint old/target sites, old sites l-AP-free, target sites to their right, and arbitrary literal blocker hypergraph on P. There exist intervals of lengths M_j→infinity and actual l-AP-free sets A_j⊂[1,M_j] with |A_j|/R_l(M_j)→1, such that a translate of P sits at their right edge and the translated target batch has exactly the original local blocker hypergraph; no other old sites participate in any AP with a target. In particular near-extremality understood as relative (1−o(1)) size alone cannot exclude the local odd-cycle pattern.

**Proof.** Pick small epsilon→0, delta=sqrt(epsilon)>2epsilon. By the standard Szemerédi density theorem R_l(N)/N→0. There are arbitrarily large N with
```
R_l(floor((1+2epsilon)N)) <= (1+delta) R_l(N).
```
Otherwise iterate N→floor((1+2epsilon)N) from any sufficiently large starting N; the eventual forced multiplication 1+delta grows faster than the interval lengths, contradicting R_l(N)<=N. Pick such N large with r=R_l(N) <= epsilon^2 N, and choose a maximum core A0⊂[1,N]. Place the finite cluster to the right of [1,N], separated from it by more than l times the cluster diameter. Vary the translation uniformly over L=floor(epsilon N) consecutive integers, with fixed initial shift large enough for this separation. For large N all placements fit inside M=floor((1+2epsilon)N) (including targets).

No l-AP can use >=2 cluster sites and a core site because two clustered points bound its common difference by cluster diameter, far too short to reach the core. An l-AP with exactly one cluster site and l−1 core sites is determined by the choice of two distinct core sites and their positions among the l terms, plus the missing term position. For each such possible missing site and a named relative cluster site, there is at most one translation that creates it. Thus the total number of such incidences over the L placements is at most C_l (|P|+|T|) r^2. Some placement has O_{l,P,T}(r^2/L)=O(epsilon r) mixed APs, counting target sites as well. Delete one core point for each to destroy them all. The resulting A1 consists of retained core plus the old cluster; it is l-AP-free and no target AP meets the retained core. All original local APs remain unchanged. Its size divided by R_l(M) is at least (1-O(epsilon))/(1+delta), tending to one. For a sequence of growing finite clusters, simply choose N at each step sufficiently large that the cluster size times r/L tends to zero and separation cost is o(epsilon N). Proof uses no prime distribution or structural assumption about maxima.

This proves the fixed C5 length-four witness (even H/D tending to infinity if desired) occurs in genuine relative near-maximizers along a sequence. It also implants the peer's [seven-cycle three-term example](https://github.com/eliottcassidy2000/each-problem/blob/89188376e65de19c5db9638ddbc8af9b375a06a8/erdos-142/sharp-odd-cycle-buffer-threshold.md) with S={0,4,10,12},U={15,21,26,30,42,52,64}, deletion4/packing3. More generally any fixed or slowly growing locally realizable obstruction survives this notion of near-extremality. This does NOT prove that such patterns occur in exact maximizers, or relative to an externally prescribed scale/window/exchange budget, and does not constrain the positive-density distribution of blockers. The two signed means and the fixed-length asymptotic remain open.

The two-target C5 is the physical analogue of the odd doubling edge-cover penalty: the other side of the analogy is exactly the named intersection, not just a numerical equality of minimum cover counts.
