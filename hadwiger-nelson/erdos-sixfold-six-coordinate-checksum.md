# Sixfold: exact candidate atlas and a six-way invisible register

Read the entire [Sixfold section](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/six.tex) at the pinned source, including words, Wheel, ordinary phases, twin jumps, context splitting, Flood, blocks and anchored jumps. The source reports 31 representative candidates and the progression 623,344,279,21,4,2,0 surviving contexts. This note checks the elementary candidate generator, not the SAT replay.

## Finite census

For 6 colors, words of 6 masks (sizes 2 and 3), require cyclic neighbors disjoint, opposite union size at most 4, no strict inclusion between distinct letters, and no complementary triples. Literal labeled candidates: 74790. By number of triple letters: 0:50310; 1:17280; 2:6480; 3:720. Minimal cyclic period 2:90, 3:90, 6:74610. Quotienting by common S6 label permutations and cyclic shifts gives 31 orbits with sizes [90,90,270,540,720,720,720,720,720,1080,1080,1080,2160,2160,2160,2160,2160,2160,2160,4320,4320,4320,4320,4320,4320,4320,4320,4320,4320,4320,4320]. Thus it reproduces the source's catalog size without its solver.

## Exact obstruction to proper-coordinate reads of clusters

Split the colors into two named triples A,B. At even positions take any two-element subset of A, indexed by its omitted color j in Z/3; at odd positions use similarly B. EVERY one of the 3^6=729 words is a candidate: neighboring and opposite positions have disjoint palettes (union four); all letters have size two. The pair graph is the union of two triangles (max degree 2). Let K_s be the 243 words whose sum of the six omitted-color indices is s modulo 3.

The three sets are disjoint, and for every fixed proper subset of r positions and any choice of their indices, the number of extensions in each K_s is exactly 3^(5-r). This follows by choosing all but one remaining index freely, after which the last is fixed by the sum. In particular every proper named-coordinate deck, even the entire five-position marginal deck, is identical. The pair graph g and opposite-pair residue graph r agree (r is the complete bipartite graph A x B); even residue multiplicities agree since each is a function of a pair of opposite letters. Nonetheless a named full word belongs to exactly one cluster. Any proper-coordinate observation scheme alone is blind to it, including arbitrary functions of at most five positions, even if all their values are recorded.

For example the full joint character exp(2pi i sum(j)/3) is constant exp(2pi i s/3) on K_s, so a degree-six interaction separates perfectly. This realizes a six-way Latin checksum in the actual local candidate alphabet. If one insists on rotation closure, adjoin the shifted words with A and B exchanged at even/odd sites; index sum is unchanged under cyclic rotation, and the same proper-deck ambiguity persists.

The source's support clauses are necessary tests, explicitly not a claim that they recover the joint cluster. K_s are only abstract banks at the candidate stage; the Wheel, physical beams, ordinary phases, actual simultaneous realizability, and eventual flood exclusion impose substantially more. Thus no counterexample to the Sixfold theorem is asserted. Rather this establishes the information loss in the marginal layer even before the physical exclusions.

## Reproduction (Python)

```python
from itertools import permutations, product
P=[a for a in range(64) if a.bit_count() in (2,3)]
W=set()
def go(w):
    i=len(w)
    if i==6:
        if not w[0]&w[-1]: W.add(w)
        return
    for a in P:
        if i and a&w[-1]: continue
        if i>=3 and (a|w[i-3]).bit_count()>4: continue
        if any(a!=b and ((a&b) in (a,b) or
               (a.bit_count()==b.bit_count()==3 and a|b==63)) for b in w):
            continue
        go(w+(a,))
go(())
assert len(W)==74790
U=set(W); sizes=[]
maps=[[sum((m>>i&1)<<p[i] for i in range(6)) for m in range(64)]
      for p in permutations(range(6))]
while U:
    w=next(iter(U)); orbit=set()
    for m in maps:
        v=tuple(m[a] for a in w)
        orbit.update(v[j:]+v[:j] for j in range(6))
    assert orbit<=W
    sizes.append(len(orbit)); U-=orbit
assert len(sizes)==31
K=[[v for v in product(range(3),repeat=6) if sum(v)%3==s] for s in range(3)]
assert all(len(k)==243 for k in K)
for omit in range(6):
    from collections import Counter
    D=[Counter(v[:omit]+v[omit+1:] for v in k) for k in K]
    assert D[0]==D[1]==D[2]
```

Connections: [pair-reading collision](https://github.com/eliottcassidy2000/each-problem/commit/807a396b15ddf5b126142970a37df78f73e6b00f), [boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). Next personal reading: Part 2 opener, Parity.
