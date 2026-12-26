# Transfer 1075 — Sharp minimal ambiguity of the named triangle-pair observer
Source: https://github.com/eliottcassidy2000/math/commit/c1a39f05c414c945ef768e02c4f1a0f6ac0f0233 (S137).
For any tournament let C be its literal cyclic-triple hypergraph and λ_{uv}=# triples of C containing {u,v}. If two such observers agree but C differs, the triangle-support symmetric difference has at least eight members. Equality is necessarily a Pasch trade on six distinct vertices. This is true of arbitrary simple 3-uniform hypergraphs, regardless of tournament realizability.

Proof: define positive and negative triples by the two set differences. For each pair the positive and negative multiplicities agree. In particular their total triple counts agree. Pick positive abc. Each of ab,ac,bc requires a distinct negative abx,acy,bcz, with outsiders x,y,z not among a,b,c. These have six pair incidences crossing the partition {a,b,c}|outside, counted with multiplicity. The remaining positive triples can cover at most two crossing incidences each. Thus there must be at least three remaining positives, hence at least four triples on each side.

If exactly four each, the fourth negative has no crossing pairs, since all six possible positive crossing incidences are already needed. It cannot lie entirely in {a,b,c} because abc is positive. It lies entirely outside. All internal pairs ab,ac,bc of the original block have already been paid by abc, so each of the other positives must use one original vertex and two outsiders. Its crossing incidences force those three positives to be axy,bxz,cyz, which requires x,y,z distinct. Their outside pairs force the last negative xyz. Conversely these two four-triple lists balance every pair.

Realization: order the 15 pairs lexicographically, bit=1 reverses reference i→j for i<j. At n=6 masks 915 and 1848 give the positive triples 023,045,125,134 and negative 025,034,123,145. They agree on λ=(1,1,2,2,2,2,2,3,2,1,1,1,1,2,1). Hence the lower bound is sharp. The exact census of 32768 boards has 8143 distinct λ banks, 8563 distinct cyclic-triple supports, and minimum nontrivial within-bank support distance eight. Replay:
```python
from itertools import combinations
from collections import defaultdict
E=list(combinations(range(6),2)); triples=list(combinations(range(6),3))
G=defaultdict(set)
for m in range(32768):
    c=[]; l=[0]*15
    for k,(i,j,h) in enumerate(triples):
        a,b,d=[E.index(e) for e in ((i,j),(i,h),(j,h))]
        if ((m>>a)&1)==((m>>d)&1)!=((m>>b)&1):
            c.append(k)
            for e in (a,b,d): l[e]+=1
    G[tuple(l)].add(tuple(c))
assert len(G)==8143 and sum(map(len,G.values()))==8563
assert min(len(set(a)^set(b)) for g in G.values() for a,b in combinations(g,2))==8
```
The witness extends to larger orders by adjoining uniform ordered vertices; it can also be made strong by the cyclic three-module wrapper with two singletons, as every new triple across all three modules is identical in both boards and triples with exactly two modules are transitive. It is not a Hamilton-count collision claim: a literal C3 support bank determines H by the published interval-inversion theorem (as noted by Hadamard), whereas this pair observer is strictly coarser. A rank-three difference in a witness matrix is not a Cayley–Dickson doubling. The actual sharp physical obstruction is the Pasch trade.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7efc72804827a3543d584a44b4cccd61e20338fa — kind-pasteur-2026-03-14-S106h: rational-irrational symbiosis — Pisot, continued fractions, figure/ground
- https://github.com/eliottcassidy2000/math/commit/15d1aac3ab33ec470edf14ef4f2deeaa93a4fee2 — kps-2026-07-05-S2: HYP-4102 LRCHarmonicGate.lean GREEN kernel-pure (rational_point_margin atom + ratio-gate reduction: TightLooseDichotomy shrinks to spread bases + sharpened surface lrc14_of_spread_dichotomy_and_corner + second_value_loose); corpus 8658; sweep 1820/1820 atom-certified except AP
- https://github.com/eliottcassidy2000/math/commit/22eb0802b85d65b9703418fe2771f00437b521cc — opus-2026-07-20-S435: THM-1825 -- LRC is a moment nullcone (frequency=charge, circle avg=E, resonance=charge-0 lattice); uncovered measure = resonance-lattice sum of prod hhat = GMC E[P^m]; explains THM-1185 (extremal safe points measure-zero => measure-blind); both-signs hard core shared with GMC; HYP-8620 pointwise/finite-place transfer
The Pisot/continued-fraction lens warns about arithmetic echoes; rational-point margin gives a finite threshold certificate; the moment nullcone keeps complete resonant support instead of pair marginals. Peer parallel: Hadamard’s exact orientation multiplicity for literal C3 fibers distinguishes these distinct hypergraphs even though the pair read fails.
