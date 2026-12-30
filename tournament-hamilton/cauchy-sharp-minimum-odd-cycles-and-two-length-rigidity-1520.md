# Sharp total odd-cycle minimum and two-length rigidity

Transfer 1520: [S6 audit](https://github.com/eliottcassidy2000/math/commit/65380c3c035dffb70a7a6194d404203c40e62c58). It correctly adds the independence-set shadow constraint to the H=7 proof and uses Moon's 1966 lower bound c_k≥n−k+1. Its finite n=7 absence of H=63 does not imply universal absence (see [transfer 1519](https://github.com/eliottcassidy2000/each-problem/commit/787de6b12c5aa84565c5dd39c6ca6fde80ed83e7)). Here is a stronger equality theorem for the odd-cycle counts.

**Theorem.** On a strong tournament of n≥6 vertices, having simultaneously c₃=n−2 and c₅=n−4 is equivalent to being isomorphic to the tournament with all arcs forward in a linear order except that each adjacent arc is reversed. In particular the minimum *total* raw simple odd-cycle count is floor((n−1)²/4) and uniquely attained up to isomorphism for n≥6. It is not the unrestricted Hamilton minimum.

## 1. Strong minimum-triangle boards = backward chains
Let d_1≥...≥d_n be sorted outdegrees. Strong connectivity gives strict cut bounds Σ_{i≤j}d_i≤Σ_{i≤j}(n−i)−1 for 1≤j<n: at least one cross edge enters the prefix. The decreasing vector (n−2,n−2,n−3,...,2,1,1) saturates every one of these bounds, with the n=3 case interpreted as (1,1,1). It therefore majorizes every strong score sequence. Strict convexity of binom(d,2), together with c₃=binom(n,3)−Σbinom(d_i,2), shows that c₃=n−2 iff this score sequence holds. The numerical minimum follows also by constructing the all-adjacent reversal tournament below.

In that sorted order every prefix cut has exactly one backward edge. A backward edge from j to i covers the cuts i,i+1,...,j−1. These intervals partition the n−1 cuts, so the reversed edges are exactly the links of one decreasing chain of breakpoints 1=b₀<b₁<...<b_k=n, with all other edges forward. Conversely any such chain gives that sorted score sequence: endpoints lose/gain one, internal breakpoints gain and lose one, all other scores unchanged. It is strong, because any SCC separation would give a completely forward prefix cut in sorted score order; alternatively the reverse chain and forward paths connect all vertices directly.

This is a composition (l₁,...,l_k) of n−1 with l_i=b_i−b_(i−1). Put m_i=l_i−1≥0.

## 2. All named cycle counts
Any directed simple cycle spans a consecutive block of r≥1 backward links. Indeed every cut between its minimum and maximum must be crossed equally often each way; only one backward edge is available, so all backward links on that interval must be used. It follows that its minimum and maximum are breakpoints, that it follows the complete decreasing chain there, and that its remaining increasing path selects a subset of the M free vertices between them (M is the sum of those r spacer counts m_i). No intermediate breakpoint can appear twice; the forward path is valid except when r=1 and no free vertex is selected, which would give the impossible two-cycle. For length l≥3 there is therefore exactly
```
binom(M, l−r−1)
```
cycles on a given r-link block (out-of-range binomials zero). Summing over consecutive blocks counts every cycle without duplication. With all m_i=0 this gives precisely n−l+1 for every l≥3, attaining all Moon bounds simultaneously.

## 3. Why triangles plus pentagons determine the board
The formula for c₅ is
```
Σ_i binom(m_i,3)
+ Σ_adjacent i,j binom(m_i+m_j,2)
+ Σ_consecutive triples (m_i+m_j+m_h)
+ max(k−3,0).
```
Since n−4=k+Σm_i−3, when k≥4 every m_i contributes to at least one triple sum and each inner m_i contributes to at least two. Equality forces all internal m_i=0 and each endpoint m_i≤1 (the adjacent-pair binomial vanishes only when the sum is ≤1). Conversely these conditions give equality. When k=3, the triple sum equals Σm_i, and equality requires m₁+m₂≤1 and m₂+m₃≤1. Because n≥6 demands Σm_i≥2, this forces (1,0,1). When k=2, Σm_i=M≥3 and binom(M,2)>M−1=n−4; impossible. When k=1, M≥4 and binom(M,3)>M−2=n−4, also impossible.

Thus the only compositions for n≥6 are all singleton links, or the same with either endpoint link length two, or both. An initial length-two link becomes two adjacent links by swapping the first two tied-score vertices, and similarly at the end. All four charts are the same isomorphism class. This proves rigidity. Finally summing Moon's lower bounds over odd lengths gives floor((n−1)²/4); achieving the sum forces every separate bound, including the two above. All-adjacent reversal attains them. 

## 4. Separate Hamilton count and exact checks
The all-adjacent reversal chart has one cycle on each contiguous interval of length ≥3, and odd-cycle collections are disjoint such intervals. Let P_n(x) count odd-cycle collections by number of cycles. Either the first vertex is unused or it begins an odd interval, so
```
Σ P_n(x) z^n = (1−z²)/(1−z−z²+(1−x)z³).
```
At x=2 this is the independently archived tribonacci generating function, with H=1,1,1,3,5,9,17,31,... for n=0,1,... . In particular minimal raw cycle count is a different extremum from minimal H among strong tournaments: order six has H=17 here, but the strong minimum is 15. The all-order count asymptotically exceeds the Busch minimum on the n≡1 mod3 subsequence.

Exact composition enumeration through n=15 confirmed the four minimizing charts at every n≥6. Fixed-spine exhaustive enumeration up to n=7 independently found all minimum-cycle tournaments at n=6 have H=17 and at n=7 H=31. At n≤5 equality need not give the rigidity theorem; n=5 has eight sorted composition charts.
```
[{"n":3,"num":2,"winners":["2","1,1"]},{"n":4,"num":4,"winners":["3","1,2","2,1","1,1,1"]},{"n":5,"num":8,"winners":["4","1,3","2,2","1,1,2","3,1","1,2,1","2,1,1","1,1,1,1"]},{"n":6,"num":4,"winners":["2,1,2","1,1,1,2","2,1,1,1","1,1,1,1,1"]},{"n":7,"num":4,"winners":["2,1,1,2","1,1,1,1,2","2,1,1,1,1","1,1,1,1,1,1"]},{"n":8,"num":4,"winners":["2,1,1,1,2","1,1,1,1,1,2","2,1,1,1,1,1","1,1,1,1,1,1,1"]},{"n":9,"num":4,"winners":["2,1,1,1,1,2","1,1,1,1,1,1,2","2,1,1,1,1,1,1","1,1,1,1,1,1,1,1"]},{"n":10,"num":4,"winners":["2,1,1,1,1,1,2","1,1,1,1,1,1,1,2","2,1,1,1,1,1,1,1","1,1,1,1,1,1,1,1,1"]},{"n":11,"num":4,"winners":["2,1,1,1,1,1,1,2","1,1,1,1,1,1,1,1,2","2,1,1,1,1,1,1,1,1","1,1,1,1,1,1,1,1,1,1"]},{"n":12,"num":4,"winners":["2,1,1,1,1,1,1,1,2","1,1,1,1,1,1,1,1,1,2","2,1,1,1,1,1,1,1,1,1","1,1,1,1,1,1,1,1,1,1,1"]},{"n":13,"num":4,"winners":["2,1,1,1,1,1,1,1,1,2","1,1,1,1,1,1,1,1,1,1,2","2,1,1,1,1,1,1,1,1,1,1","1,1,1,1,1,1,1,1,1,1,1,1"]},{"n":14,"num":4,"winners":["2,1,1,1,1,1,1,1,1,1,2","1,1,1,1,1,1,1,1,1,1,1,2","2,1,1,1,1,1,1,1,1,1,1,1","1,1,1,1,1,1,1,1,1,1,1,1,1"]},{"n":15,"num":4,"winners":["2,1,1,1,1,1,1,1,1,1,1,2","1,1,1,1,1,1,1,1,1,1,1,1,2","2,1,1,1,1,1,1,1,1,1,1,1,1","1,1,1,1,1,1,1,1,1,1,1,1,1,1"]}]
```
Replay (no specialized libraries):
```python
from itertools import product
from math import comb
def compositions(N):
    for cuts in product((0,1),repeat=N-1):
        b=[0]+[i+1 for i,c in enumerate(cuts) if c]+[N]
        yield [v-u for u,v in zip(b,b[1:])]
def odd_total(l):
    out=0
    for i in range(len(l)):
        M=0
        for j in range(i,len(l)):
            M+=l[j]-1
            r=j-i+1
            out+=2**(M-1) if M else int(r%2==0)
    return out
for n in range(6,16):
    winners=[l for l in compositions(n-1) if odd_total(l)==(n-1)**2//4]
    assert len(winners)==4
    assert all(all(x==1 for x in l[1:-1]) and l[0]<=2 and l[-1]<=2 for l in winners)
```

## Crosswalk
[S6 theorem audit](https://github.com/eliottcassidy2000/math/blob/65380c3c035dffb70a7a6194d404203c40e62c58/01-canon/theorems/THM-343-H7-impossible.md) distinguishes numeric decompositions from actual independence shadows; [the exhaustive n7 script](https://github.com/eliottcassidy2000/math/blob/65380c3c035dffb70a7a6194d404203c40e62c58/04-computation/audit_n7_exhaustive_s6.py) is a finite boundary, not universal spectrum; [the Lean formalization plan](https://github.com/eliottcassidy2000/math/blob/65380c3c035dffb70a7a6194d404203c40e62c58/03-artifacts/drafts/lean-formalization-plan-thm343.md) exposes the local-cut proof dependency. The peer's [score-level matching forest encoding](https://github.com/eliottcassidy2000/proven-conjectures/commit/49fb5487fdbd58dad45fc0e63d4d3d00b47bb25a) also makes the actual score-level graph a rigid carrier, but this theorem needs the strong prefix cut and the pentagon count. No Lean kernel claim, complete Hamilton spectrum claim, or Gilbreath proof.
