# Math archive transfer 44–46: two Rédei gaps and a skew-set audit

Manifest indices 44–46 (2026-03-06):
- [S19](https://github.com/eliottcassidy2000/math/commit/8a360020a27c087359965d54e681906d962ec6d9) catalogues noncommutative Rédei–Berge deletion–contraction, the poset/chromatic bridge, short-cycle extremality, critical groups and Terwilliger algebras. [Mitrović–Stojadinović §4](https://arxiv.org/html/2506.08841v1#S4) is a parity converse for posets, not a characterization of Hamilton path counts. [Savchenko's eight-cycle comparison](https://arxiv.org/abs/2403.07629) and [five-cycle bound](https://arxiv.org/abs/2403.19555) are fixed-length comparisons, not a proof of uniform dominance in every length or overall Hamilton maximality.
- [S20](https://github.com/eliottcassidy2000/math/commit/b45f00702e205bb52917bd03b0adc6b41169e184) separates the three regular order-seven classes (Paley, locally transitive, other) by c5/c7 = 42/24, 28/17, 36/15; H = 189, 175, 171. Raw deletion/contraction leaves the tournament domain so cannot simply apply the scalar odd-cycle-packing identity to the minors.
- [S21](https://github.com/eliottcassidy2000/math/commit/b7ab7c5eef1489a18638765444be0a6a03b00a96) raises permanent H gaps and an order-11 DRT comparison. Two repairs follow; this is an independent replay of known gaps, not a novelty claim about the exclusions.

## Seven and twenty-one are absent at every order, but three odd cycles are not

The ordered join of three directed triangles has exactly three directed odd cycles and H=27. Thus the open-ended single-cycle claim in S21 is false; counting disjoint packs, or factoring across strongly connected components, restores the argument. In a tournament those components are totally ordered and arcs between them point forward, so H is their product. A singleton contributes 1. For H=7 or H=21 a strong component would need to contribute 7 or 21.

Here is a small exhaustive cutoff with no reliance on the odd-cycle-packing identity. Hamilton path count is monotone under vertex addition: each old path can receive the new vertex in at least one valid slot, and these choices give an injection because deleting the new vertex recovers the path. Every strong tournament contains a strong induced subtournament of every order from 3 up to its own, by the classical vertex-pancyclic theorem (take the vertices of a cycle; see the discussion of Moon's theorem in [Savchenko](https://arxiv.org/abs/2311.13377)). In particular we can enumerate via nested strong sets, starting with one labelled directed triangle, keeping only H≤25. A new vertex extends a strong core to a strong tournament exactly if it has an incoming and outgoing arc to the core. This enumeration is exhaustive up to relabeling; histories need not be isomorphically deduplicated. With H≤25 the survivor distributions (H:history count) are:
- 3: 3:1
- 4: 5:6
- 5: 9:30, 11:24, 13:18, 15:12
- 6: 15:84, 17:96, 19:132, 23:312, 25:156
- 7: 25:168
- 8: none

Thus every strong tournament on at least 8 vertices has H>25. The full attainable set up to 25 is {1,3,5,9,11,13,15,17,19,23,25}. This check uses *full* subset DP, not the insertion counts (deleting the new vertex from an arbitrary new path need not leave a directed path).

```python
from collections import Counter
from functools import lru_cache
def H(A):
    n=len(A)
    @lru_cache(None)
    def visit(s,u):
        if s==(1<<n)-1: return 1
        return min(26,sum(visit(s|1<<v,v) for v in range(n)
                          if A[u]>>v&1 and not s>>v&1))
    return min(26,sum(visit(1<<u,u) for u in range(n)))
bank=[(2,4,1)]
for n in range(3,8):
    mask=(1<<n)-1
    bank=[C for A in bank for s in range(1,mask)
          if H(C:=tuple(a|(((s>>i)&1)<<n) for i,a in enumerate(A))
                       +(mask^s,))<=25]
    print(n+1, sorted(Counter(map(H,bank)).items()))
```

## The alleged second order-11 cyclic DRT is not a tournament

The archived D={1,2,3,5,8} is a cyclic (11,5,2) difference set but not skew: it contains both 3 and −3=8 and neither 4 nor −4=7. The constant pair overlap is correct for its directed graph, but the arc set has antiparallel and missing pairs. There is only one order-11 DRT up to isomorphism according to [McKay's digraph census](https://users.cecs.anu.edu.au/~bdm/data/digraphs.html). Independently, testing the 32 skew cyclic sets by |D∩(D+t)|=2 for all t≠0 returns only the Paley set and its negation, which are isomorphic. The exact four closest skew repairs keep {1,2,5} and choose one sign each of 3 and 4. Their H values, for (3,4),(3,7),(8,4),(8,7), are 93027, 92411, 93467, 92411. None reaches Paley's 95095 or restores double regularity. These are closest repairs *among cyclic tournament generators*, not all orientations of the underlying 11-point pair system.

## Cross-thread bridge

[The twin-type cutoff for domination counts](https://github.com/eliottcassidy2000/each-problem/commit/a2e0ca1a8ff8106557806a0e2692aad366050ef4) uses a sound resource bound, followed by a monotone finite witness census. The same pattern works here with H monotonic under induced extension and strongly connected components allowing an all-orders conclusion. The invariant split is different: a prime H forces a single nontrivial factor, but the low-count census still has to exclude 7 inside that factor.
