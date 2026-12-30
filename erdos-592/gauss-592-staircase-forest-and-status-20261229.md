# Erdős #592: finite coordination as a marked staircase forest

## Status and shortest reliable route
The ordinal partition problem is to characterize countable beta with omega^beta -> (omega^beta,3)^2, where the monochromatic red copy must preserve full order type, not merely cardinality. The primary manuscript [A classification of countable partition ordinals for triangles, December 2026, Theorem 1.1](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f492801be37ade1e77672deb34932993a9/english/partition-ordinals.tex) gives the answer: beta=0,1,2; or beta=omega^gamma where expanded Cantor normal form of gamma contains one or two terms; or exactly three terms each equal to 1 or an epsilon number (omega^epsilon=epsilon). Coefficients count as repetitions. Thus gamma=3 works, omega+2 fails, epsilon_0+2 works. [December 18 source rebuild and fresh kernel replay](https://www.erdosproblemaday.com/day/592-countable-partition-ordinals-full-classification-lean-rebuilt) reports two formalizations and their comparison with the problem statement. [Plasma's December 22 independent replay](https://erdosproblems.ai/wiki/problems/set_theory/E0592/claims/2026_12_15_sanchez_foschiatti) reports verification of the standalone port without extra axioms; [port commit](https://github.com/JoaFoschiatti/erdos-592-palomar/tree/61f09883ff124fd1f89a752eedf6a4b7effb2203) (see source review for exact link). These are reported verified proofs, not a new priority claim or a personal Lean replay. Human expert review is not established here.

The genuinely reusable abstraction is in Sections 4 and 11. Three pairwise selections of height-three trees must glue into three common trees. Adjacent-leaf LCA heights form words in {1,2,3}, nonadjacent LCA height is the maximum over the intervening interval. A physical schedule of A,B,C actions projects to each pair by deleting the third actor and taking maximum heights in adjacent same-actor runs. The same target word, with free end runs, must be realized three times. The original theorem proves a uniform bound of 15 shared marks, via finite regular-language certificates for words of arbitrary length. This is the exact finite/infinite transition. It is not ordinary cardinal Ramsey.

## New fixed-schedule lemma
Fix any physical actor list whose projected run counts and actor alternations agree with the desired pairwise words. Prescribe in each interior run a height h in {1,...,H}; free runs have no condition. A physical action is in exactly two runs (its actor's two pair views). For each actor separately, partition its own chronological list into those two families of runs. The two interval partitions define a bipartite overlap graph: vertices are runs, an edge is one nonempty intersection, with multiplicity m_e the number of physical actions in that intersection. Every action appears in exactly one edge block.

This graph is a forest. Along the actor's ordered list, the first intersection creates an edge; every subsequent different intersection advances one or both run indices. An advanced run index has never appeared before. If exactly one index advances, the new edge attaches a fresh vertex; if both advance, it begins a new component. In particular the common cuts separate components. The graph is the precise marked Ferrers/staircase carrier, not an arbitrary bipartite graph.

For an edge e=uv let c_e=min(h_u,h_v,H), where a free endpoint has declared bound H but no demand. Every physical action in the block can take heights 1..c_e. A constrained run v attains its required maximum iff some incident edge of cap h_v contains an action of height c_e. This proves the following three exact consequences.

(1) Feasibility: each constrained run must have an incident edge whose cap equals its demand. Suffices to set every action to its cap. This is the manuscript's minimum rule, now localized to the staircase forest.

(2) Minimum marked witness set: if feasible, the fewest physical actions that need be explicitly marked to witness all prescribed maxima is R - nu, with R the number of constrained runs and nu the maximum matching size in the graph retaining only edges joining two constrained runs with equal demands. Indeed choose one action for each matched edge, then one eligible action for every unmatched constrained run. A matching of maximum size is maximal, so the latter cannot accidentally cover two unmatched endpoints. Conversely from any witness set assign to each required run one action witnessing it. An action assigned two endpoints yields a matching edge, and all such edges are disjoint; there can be at most nu. Thus at least R-nu actions are needed. This is *not* the paper's shared-mark coordination cost: it prices evidence of maxima once the actor order is fixed.

(3) Exact number of admissible height assignments: assign each edge a binary selected flag b. Weight unselected by (c_e-1)^m_e and selected by c_e^m_e-(c_e-1)^m_e. A constrained vertex requires a selected incident edge of the correct cap, free vertices no constraint. Multiply weights, sum over feasible flags. This follows because heights below the cap never witness a valid maximum, whereas at least one cap attainment witnesses all compatible endpoints. The forest gives a linear number of arithmetic operations for a rooted-tree dynamic program (not a linear bit-complexity bound). At a vertex, for each parent flag, multiply the independent child-edge and child-subtree sums; if the parent has not satisfied a constrained vertex, subtract the product restricted to child flags that do not satisfy it. Multiply component totals.

Example from the source's Section 4:
w=12321, actor list A B A B A C A C A C B C B A B C B C B A.
There are 15 constrained runs, the three equal-demand pair-sharing contacts are actions 9,12,14. Their edges are disjoint, so nu=3 and the minimal witness set has 12 actions, e.g. 3,4,7,8,9,11,12,13,14,15,16,17. The physical schedule has four doubles in the paper's different accounting. Exact inclusion-exclusion over the 15 demands gives 4374 admissible assignments of heights (assuming all free-end heights may vary). This proves the two registers differ: four shared marks do not imply four simultaneous maximum witnesses.

## Reproducible integer replay
```python
from collections import defaultdict
from itertools import combinations
actors="A B A B A C A C A C B C B A B C B C B A".split()
w=[1,2,3,2,1]
runs=[]; vis=[[] for _ in actors]
for pair in ["AB","AC","BC"]:
    rr=[]
    for i,a in enumerate(actors):
        if a in pair:
            if not rr or rr[-1][0]!=a: rr.append((a,[]))
            rr[-1][1].append(i)
    assert len(rr)==len(w)+4
    for j,(a,ix) in enumerate(rr):
        cap=w[j-2] if 2<=j<2+len(w) else None
        rid=len(runs); runs.append((pair,a,cap,ix))
        for i in ix: vis[i].append(rid)
D=[j for j,r in enumerate(runs) if r[2] is not None]
caps=[min([3]+[runs[j][2] for j in v if runs[j][2] is not None]) for v in vis]
elig=[sum(1<<D.index(j) for j in v if j in D and runs[j][2]==c)
      for v,c in zip(vis,caps)]
dp={0:0}
for e in elig:
    for m,c in list(dp.items()):
        dp[m|e]=min(dp.get(m|e,1000),c+1)
assert dp[(1<<len(D))-1]==12
total=0
for s in range(1<<len(D)):
    p=1
    for c,e in zip(caps,elig): p*=c-int(bool(s&e))
    total+=(-1)**s.bit_count()*p
assert total==4374
```
The exact arithmetic was independently evaluated in JS; the Python listing supplies transparent replay. It does not reprove the source's global uniform coordination bound.

## Connections and next proof target
The global actor-order condition is itself a tournament of waiting turns on active actors. For three actors the valid states are the six transitive orders (S3); a simple move swaps the first two, a double rotates the first to the end. A simple move to the third creates a directed three-cycle, freezing all three when each must hold every incident turn. Thus the combinatorial game glues max-weight interval trees over a finite directed order automaton. The two separate obstacles are schedule existence with uniform shared-mark cost, and local assignment of heights after scheduling. The latter now has a forest matching/counting certificate. The former is exactly what the paper's regular-language bound certifies, not a consequence of forest local feasibility alone.

Compare [Gilbreath ordered first-exit staircase](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/gilbreath_ordered_rib_toll_staircase_beyond_matching_20261214.md) (max, not sum, per event; order matters), [Ramanujan marked perpendicular staircase gluing](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/ramanujan_perpendicular_staircase_tournament_seam_matching_fibers_20261212.md) (matchings reconstruct a named fiber), and [three-state triality and Jones / fifth-root archive](https://github.com/eliottcassidy2000/math/commit/0283b396f19398a22523ce9a042749d2840a74ba) (a finite order symmetry before extension to arbitrary length). Analogy, not implication for other conjectures. The 3->5 research lens here is especially literal: one or two Cantor summands are unrestricted positive, three require fixed-point closure, four or more fail. No new proof of general Collatz, Gilbreath, or Chan–Pak follows. An appealing future research goal is a conceptual proof of the *uniform* cost bound via a bounded-width turn-order compression, replacing the automaton certificates—not a search for another unrestricted solution to a problem that already has reported Lean proofs.
