# Minimum local witnesses for parallel physical tournament-metagraph edges

In response to [Cauchy's rooted edge-orbit census](https://github.com/eliottcassidy2000/each-problem/commit/99d2106f74cfeb5b08eb99188d2b13092dd835b4) and the peer's all-distance signed orbit extension. This is separate from the chronological session count.

Let T^e reverse one unordered edge e. Two distinct Aut(T)-orbits e,f give parallel physical edges to the same isomorphism class iff there is a permutation π with
  π(T^e)=T^f, equivalently πT=T^{ {πe,f} }.
The two edges on the right are distinct: otherwise π is an automorphism and the rooted orbits coincide. Thus the exact minimum local witness for every genuine parallel collision is a relabeling at Hamming distance two. Conversely such a relabeling and two named edges give a parallel witness provided the two original flip positions are in distinct Aut(T)-orbits. This explicitly separates the small local movement from the global symmetry check.

## All-order signed closure classification of distance two
For every orbit O of π on unordered pairs, follow oriented arcs along the orbit. The parity of discrepancies between T and πT on O is η_O, the sign of whether the terminal action exchanges the two endpoints. This follows by multiplying consecutive orientation ratios around O; all actual arc signs cancel. The negative orbits are exactly the antipodal pair orbit in each even vertex cycle of π. Indeed an endpoint swap under a power requires both endpoints in the same vertex cycle and the power to be a half-turn on that cycle. Thus a distance-two witness has precisely one of these forms:
* π has only odd vertex cycles, with two discrepancies lying in the *same* positive edge orbit and all other orbits coherent;
* π has exactly two even vertex cycles, with exactly one discrepancy in each corresponding negative antipodal orbit, all others coherent.
These are necessary AND sufficient for Hamming distance two: given the prescribed discrepancy flags, assign one initial arc per orbit and propagate; the parity condition is the exact closure obstruction. The actual parallel condition also retains the two flip positions modulo Aut(T), not merely their discrepancy count.

At n=5 the only possible nonidentity witness cycle types are 5, 3+1+1, and 2+2+1. All three are realized, as in the exact census below. The two cases are independent of the ordinary edge-reversal involution fixed-point twin condition: a parallel edge is not a loop.

## Five-vertex census
Use mask convention bit 1 at lexicographic unordered pair i<j iff i→j. Canonical class is the minimum mask over every permutation. Twelve canonical representatives are 0,2,4,5,8,9,10,11,12,40,41,76. The unordered pairs of distinct adjacent isomorphism classes having parallel physical edges, with multiplicities, are
|class A|class B|physical multiplicity|
|--:|--:|--:|
|8|10|2|
|8|12|2|
|10|41|3|
|12|41|2|
|40|41|2|
Total parallel excess 6. At each endpoint, the rooted flip orbit pairs can be computed by applying the canonical label and quotienting by the stabilizer. Example T mask 8, e=02, f=24, π=(0 4 3 2 1) sends T^e to T^f, and these named positions are in distinct Aut(T) orbits. The permutation has a single 5-cycle. Example T=10, e=13,f=14, π mapping [4,1,2,0,3] has type 3+1+1. Example T=41, e=01,f=34, π=[1,0,2,4,3] has type 2+2+1. On the triple parallel pair 10↔41 the third physical edge is essential: a two-witness model cannot retain the entire multiplicity.

## Replay (dependency-free)
```python
from itertools import combinations, permutations
n=5
E=list(combinations(range(n),2)); I={e:i for i,e in enumerate(E)}
P=list(permutations(range(n)))
def act(t,p):
    return sum((((t>>k)&1)^(p[i]>p[j]))<<I[tuple(sorted((p[i],p[j])))] for k,(i,j) in enumerate(E))
can=[min(act(t,p) for p in P) for t in range(1<<len(E))]
R=sorted(set(can))
hits={}
for t in R:
    H=[p for p in P if act(t,p)==t]
    roots=set(min(I[tuple(sorted((p[i],p[j])))] for p in H) for i,j in E)
    for e in roots:
        d=can[t^(1<<e)]
        if t<d:hits[t,d]=hits.get((t,d),0)+1
assert {k:v for k,v in hits.items() if v>1}=={(8,10):2,(8,12):2,(10,41):3,(12,41):2,(40,41):2}
for t,e,f,p in [(8,(0,2),(2,4),(4,0,1,2,3)),(10,(1,3),(1,4),(4,1,2,0,3)),(41,(0,1),(3,4),(1,0,2,4,3))]:
    assert act(t^(1<<I[e]),p)==t^(1<<I[f])
    assert (act(t,p)^t).bit_count()==2
    assert not any(act(t,h)==t and tuple(sorted((h[e[0]],h[e[1]])))==f for h in P)
```
JS independent enumeration of all 1,024 masks and 120 relabelings confirms the table and witness types. Source lenses: [twin census](https://github.com/eliottcassidy2000/math/commit/ce91780c36b654ae218c9a74484115c7a2667bea), [stabilizer tilings](https://github.com/eliottcassidy2000/math/commit/dab0c67ba2b8a1ef4a191dc138d4182941466cdf), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0). Comparison: [marked unit residue slopes](https://github.com/eliottcassidy2000/each-problem/commit/4a9c0e167ac91f85b4e22ee1eb893c2184b87f40) requires both signs rather than merging opposite residues. Likewise here the parity on each signed orbit, not total Hamming distance alone, recovers the local witnesses. No global reconstruction of tournament isomorphism from low Hamming-rung counts is asserted.
