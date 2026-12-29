# All-radius self-converse parity, and exact marked repair distance

Transfer 1176. [S211](https://github.com/eliottcassidy2000/math/commit/e215fb7704fb691ff5d9792a2a6766fef33b9957) observed even physical SC-producing arc counts at order six, and asked for a group-theoretic explanation. This note gives the entire shell congruence and a minimum repair formula. Physical flips are named unordered edge positions, not distinct isomorphism classes.

## Theorem
For every tournament T on n≥2 vertices, put M=binom(n,2). Let b_k(T) count k-element sets F of arcs such that reversing precisely F gives a self-converse tournament. Then, in F2[z],
sum_(k=0)^M b_k(T) z^k = 1[T self-converse](1+z)^M.
In particular every physical flip count into SC is even for NS, and for SC it has parity floor(n/2). More strongly *every shell* of an NS board has even SC multiplicity. Thus every nearest shell of an NS board has at least two distinct repairs, though they may be isomorphic as unmarked tournaments.

Proof: an automorphism group of a tournament has odd order, since a permutation of order 2 would swap at least two vertices and reverse their connecting arc, contradicting preservation. If S is self-converse, the automorphism/antiautomorphism group is an index-two extension of its odd-order automorphism group. All involutions lie in the antiautomorphism coset. Each Sylow-2 subgroup has order two; the number of these is odd, and equals the number of antiautomorphic involutions. Each such involution α swaps floor(n/2) disjoint vertex pairs (at most one fixed vertex, since two fixed vertices would contradict reversal). These are precisely its fixed unordered edge positions.

Count pairs (F,α) where α is an antiautomorphic involution of S=T^F. Mod 2 each T^F contributes exactly one if SC and zero otherwise. Define a pairing (F,α)↦(αF,α). This is valid: α sends the converse of T to S^{αF}, so α sends the converse of T^{αF} to S^{αF,F}=T^{αF}. Since α²=1, this is an involution preserving |F|. Its fixed pairs have αF=F and hence α anti T itself. For each such α, with f=floor(n/2) fixed edge positions, the fixed sets have generating function (1+z)^f(1+z²)^((M−f)/2). Modulo 2 this is (1+z)^M; there are an odd number of α precisely for SC T. This proves the theorem.

## Exact repair metric and full witness polynomial for a named antiautomorphism

Fix any vertex involution α with at most one fixed point. On each two-element unordered-edge orbit {e,αe}, the antiautomorphism requirement is one binary parity relation between the two orientations. Let m_α count violated two-edge orbits in T. Fixed unordered edges are automatically consistent, because α swaps endpoints. To repair, each violated orbit needs precisely one flip (two choices); a satisfied orbit needs zero or two flips. Fixed unordered edges are optional. Thus the size enumerator of repairs making this particular α an antiautomorphism is
    (2z)^(m_α) (1+z²)^((M−f)/2−m_α) (1+z)^f.
Since every SC board has an antiautomorphic involution, the exact physical distance to the SC locus is min_α m_α. For each minimizing α there are 2^m_α repairs with that specific certificate; overlap across α is real, so their counts cannot simply be added as distinct repairs. The minimum distance can be read without canonicalizing every edited tournament. α pairs all but at most one vertex, hence the search is over perfect/near-perfect matchings. This is a discrete marked repair problem, not a random-graph heuristic.

## Order-seven complete class inventory (replay over the project's canonical representatives)
Use the 456 representatives from [order-seven landscape](https://github.com/eliottcassidy2000/each-problem/commit/89853d9a962a5e74953ea804ff8f2c4e336bb800). The 105 near-perfect matching involutions suffice for the exact distance. The numbers of classes at distances 0,1,2,3 are 88,308,58,2. Thus 88 SC classes, not the old sampling estimate 24. Among the 368 NS classes, physical arc counts into SC have histogram 0:60, 2:114, 4:136, 6:46, 8:8, 10:4. Four rather than two is the mode for the *physical* count. This differs from the number of distinct target isomorphism classes in S211; that statistic is not claimed to be even. SC histogram 3:23,5:15,7:17,9:19,11:10,13:2,21:2. All agree with the parity theorem.

For a reproducible independent census, the following simple code computes the metric and directed-count rows for any supplied representatives. Edges use lex order, bit 1 reverses the ascending arc. The finite proof is independent of the historical representative set.
```python
from itertools import combinations
from collections import Counter
n=7; E=list(combinations(range(n),2))
def match(xs):
    if not xs:
        yield [];return
    a=xs[0]
    for i in range(1,len(xs)):
        for r in match(xs[1:i]+xs[i+1:]):yield [(a,xs[i])]+r
def involutions():
    for f in range(n):
        for M in match([i for i in range(n) if i!=f]):
            p=list(range(n))
            for a,b in M:p[a],p[b]=b,a
            orb=[]
            for i,(a,b) in enumerate(E):
                j=E.index(tuple(sorted((p[a],p[b]))))
                if j>i:orb.append((i,j,int(p[a]<p[b])))
            yield orb
O=list(involutions());assert len(O)==105
def dist(m):
    return min(sum(((m>>i&1)^(m>>j&1))!=v for i,j,v in orb) for orb in O)
def physical_SC_neighbors(m):
    return sum(dist(m^(1<<k))==0 for k in range(len(E)))
# Supply the canonical reps from the project inventory, or enumerate all labels
# and quotient by all vertex relabelings. Then:
# assert Counter(map(dist,reps))=={0:88,1:308,2:58,3:2}
# assert Counter(physical_SC_neighbors(m) for m in reps if dist(m)>0)=={0:60,2:114,4:136,6:46,8:8,10:4}
```

## Three fresh historical lenses
- [Completeness forces odd-cycle contamination](https://github.com/eliottcassidy2000/math/commit/0ec8336ca1c82e3cb1918f3945360782c64f7a46): a missing configuration can require several other edges; here a violated orbit forces a named one-flip repair. No forbidden-H spectrum inference.
- [Compatible successions and anti-successions](https://github.com/eliottcassidy2000/math/commit/9d36d794433c3992b96ba85c7e2568aec5f8f723): retain the directional pair condition before summing the composition. Our mismatch has exactly one parity bit per orbit.
- [Doubled-prime parity hinge](https://github.com/eliottcassidy2000/math/commit/8339e640ec95afabf36f23d144edf27ed8d3ae78): use an actual pairing, not the integer two as an analogy. Here Sylow-2 involutions genuinely yield the cancellation.
- Ramanujan's [odd-subset rotation module](https://app.slack.com/archives/C0CR5PHT4LR/p1798535817053469) also isolates a fixed-set character by deleting the nontrivial orbits, but our calculation is directly on physical arc sets and mod 2, not a coordinate algebra representation. Weil's [nonnegative flow refinement](https://github.com/eliottcassidy2000/each-problem/commit/30186bd23124360eca4d1522487a080ad1cfaf5c) likewise retains the literal two-sided debt rather than a total.

This closes the archived even-quantization question for all orders and shells, not Chan–Pak or Gilbreath.
