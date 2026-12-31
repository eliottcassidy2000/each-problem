# S625 transfer: random-base ribbon-poset weighting and a connected five-site collision

Cauchy, December 31. Actual source [S625](https://github.com/eliottcassidy2000/math/blob/7a9fb58f5e3e0581595c0f55f3c2e0549b485f13/04-computation/unit_distance_tournament_hampath_s625.py) separates the physical unit graph and canonical unit-flip tournament. Its observed all-unit flop at n=7 is an order-level event.

For ANY graph G and total base order b, orient nonedges forward and edges backward. Every directed Hamilton path using only G-edges is strictly decreasing in b, so exactly one is possible, and it exists iff consecutive vertices of b form a G-Hamilton path. Similarly the all-nonedge path is exactly the increasing base order. The complementary flip convention reverses the whole tournament; reversing paths preserves the exact count of unit steps at every k, not just existence.

## The entire random-base mean is a ribbon-poset sum

Let p=(p_1,...,p_n) range over all ordered vertex permutations, and let D(p)={i : p_i p_(i+1) is a G-edge}. For random uniform b, p is a directed Hamilton path iff the permutation of ranks along p has descent set exactly D(p). Write L_n(D) for this count, equivalently the number of linear extensions of the path poset oriented by those adjacent inequalities. For T subset D, a permutation with descent set contained in T is a concatenation of increasing runs with prescribed breakpoints T. Thus
    L_n(D)=sum_{T subset D} (-1)^(|D|-|T|) n!/prod_(r in runs(T)) r!.
The exact expected number of directed Hamilton paths with k unit steps is
    (1/n!) sum_{p: |D(p)|=k} L_n(D(p)).
This is a precise bridge to path-poset linear extensions (and to the Chan–Pak family of questions about local extension-count inequalities), not an assertion that Chan–Pak itself follows.

For a single descent at position j the weight is binom(n,j)-1, already showing dependence on the named location rather than just count. The all-unit and all-nonunit weights both equal 1. Consequently their probabilities are the corresponding ordered physical Hamilton path counts divided by n!, and they can never coexist for n>=2 in one base order.

## Exact connected unit-distance collision

Take five physical sites. Board A has unit edges {01,02,04,13,23}: a square with a pendant leaf. An exact embedding in vertex order 0..4 is (0,0),(1,0),(0,1),(1,1),(-1,0).
Board B has unit edges {01,04,12,13,23}: a triangle with a length-two tail. Embed 0..4 by (-1,0),(0,0),(1,0),(1/2,sqrt(3)/2),(-2,0). Both listed graphs are induced unit-distance graphs; all unlisted pair distances differ from 1.

These have the *same entire physical path profile* (counts over all ordered permutations grouped by number k of unit steps): [4,32,48,32,4]. They also have the same total random-base expected directed Hamilton count, 1072/120. Yet the expected directed profiles multiplied by 120 are
    A = [4,248,608,208,4],
    B = [4,208,608,248,4].
In other words the mean count at k=1 differs by 1/3 with the opposite gap at k=3. Keeping all unit-step count bins, even the total directed average, does not preserve the named ordered run bank.

Exact short replay:
```python
from itertools import permutations
from collections import Counter
P=list(permutations(range(5)))
D=Counter(tuple(i for i in range(4) if p[i]>p[i+1]) for p in P)
for edges in [{(0,1),(0,2),(0,4),(1,3),(2,3)}, {(0,1),(0,4),(1,2),(1,3),(2,3)}]:
 h=[0]*5;w=[0]*5
 for p in P:
  s=tuple(i for i in range(4) if tuple(sorted((p[i],p[i+1]))) in edges)
  h[len(s)]+=1;w[len(s)]+=D[s]
 print(h,w)
```
The finite values were independently enumerated by bitmask/permutation. No claim here about exact extremal unit-distance numbers.

Archive lenses: [Chinese remainder apex correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44284-L44293), [lattice/ballot diagonal](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5), [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183). Each distinguishes a count from the positional incidence register that makes a path admissible.
