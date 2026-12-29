# Blue complement lines: an exact parity fence and a finite loop census

Transfer 1198. The archived [S20de](https://github.com/eliottcassidy2000/math/commit/69107ad2b30611916ff0e9b0d0fa39ede635f791) supplies an actual corrected explorer implementation, with literal reversal of tile coordinates. Here we count blue loops (complement lines whose two endpoints lie in the same isomorphism class). A loop is not automatically produced by the reflection symmetry.

Fix n≥3 and a Hamilton frame 0→1→…→n−1. Let F reverse all nonframe arcs and let R reflect the frame while taking converse. Blue means R(T)=T. The two involutions commute. Write a=d⁺(0), b=d⁺(n−1). In each blue board b=n−1−a.

**Theorem.** For every frame, blue or not, the score vector after F agrees with the converse score vector except at the endpoints: (n−1−a,n−1−b) changes to (n−a,n−2−b). Thus equality of the two score multisets occurs iff a=b+1. The exact cyclic-triangle change is c₃(F(T))−c₃(T)=a−b−1; in a blue board it equals 2a−n.

Proof. Each interior vertex has one incoming and one outgoing frame arc. Complementing only nonframe arcs therefore produces the converse score, with an additional +1 at the initial endpoint and −1 at the final endpoint. Equality of the two two-element multisets (after cancelling the unchanged interior terms) requires a=b+1. Using c₃(T)=binom(n,3)−sum_i binom(d_i,2) gives the stated change. Converse preserves cyclic triangle count. In particular since T is self-converse when blue, at odd n its complement is never isomorphic to it: the triangle-count difference is odd. This rules out blue loops on either unmerged or converse-merged odd-order metagraphs.

At even n, the necessary equality a=n/2 is far from sufficient. Put o=floor((n−1)²/4), the number of reversal orbits of the nonframe arc positions. This follows from Burnside: there are binom(n−1,2) positions and floor((n−1)/2) reflection-fixed positions. Each blue mask chooses one bit per orbit; its n−2 nonframe arcs from vertex 0 occupy distinct orbits, including the fixed endpoint arc. Consequently exactly
```
2^(o−n+2) binom(n−2,n/2−1)
```
blue masks pass the score test (at even n); there are half as many unordered eligible complement lines. Under the uniform blue mask the initial score is 1+Bin(n−2,1/2), so the entire signed triangle-jump law is 2 Bin(n−2,1/2)−(n−2).

## Exact finite census

Use nonframe edges (i,j), i<j−1, in lexicographic order. Number reflection orbits by first edge, using (i,j)↔(n−1−j,n−1−i). A bit 1 gives i→j; a bit 0 gives j→i. This convention differs from the archive's bit orientation by uniform inversion, so unordered line counts are identical.

| n | blue masks | score-eligible masks | actual loop masks | actual unordered loop lines |
|---|---:|---:|---:|---:|
| 4 | 4 | 2 | 2 | 1 |
| 6 | 64 | 24 | 4 | 2 |
| 8 | 4096 | 1280 | 8 | 4 |
| 10 | 1048576 | 286720 | 48 | 24 |

Thus the apparent doubling of actual loop counts at orders 4,6,8 fails at 10, even though the score fence continues to hold. At n=6 the first score-pass nonloop in this convention is mask 3: score vectors (3,1,2,3,4,2) and (3,4,3,2,1,2). The n=10 hits, in ascending order, are:
```
43116,54484,70868,101478,108860,110705,112717,122053,157912,170061,198348,223657,269026,325782,334770,370230,399962,438813,465707,467412,469646,476529,478541,518597,529978,570034,572046,578929,581163,582868,609762,648613,678345,713805,722793,779549,824918,850227,878514,890663,926522,935858,937870,939715,947097,977707,994091,1005459
```

Replay pseudocode, entirely integer:
1. Enumerate the reflection orbits and all masks. Build A and B from the same frame, with opposite bits elsewhere.
2. Reject unless the score of vertex 0 in A equals n/2. The formula proves this restriction loses no isomorphic pair.
3. Compute scores s_A,s_B and order source vertices by increasing multiplicity of their score. Recursively assign the next source i to any unused target j of the same score. For each previously assigned k, require A[i,k]=B[j,p(k)]. Accept exactly when all vertices are assigned; by checking each unordered pair this is an exact isomorphism test. Exhaust all candidates before rejecting.
4. Since F is fixed-point free for n≥3, divide successful masks by two. Complement is a literal involution on the numbered masks, not an orbit estimate.

The 48 order-ten masks are an exact finite enumeration, not a claim about the infinite sequence. The possible structural characterization of their endpoint-balanced path-reversal isomorphisms remains open.

## Three new archive lenses
- [Zeckendorf tournament single-tile ladder](https://github.com/eliottcassidy2000/math/commit/3f7707885374c5317349ee27045e3970c3856dee): the elementary single-tile count is a reminder that complement is a distinct operation from individual tile changes.
- [Nonmonotone first-gap window](https://github.com/eliottcassidy2000/math/commit/49655361494cc6581fee544ddae93b9db5a18944): the archive found a changing discrete obstruction despite monotone geometric width; similarly consecutive doubling of the loop count is not a law.
- [Hard-case resonance decomposition](https://github.com/eliottcassidy2000/math/commit/3eef6e8e70105283092f703a7316564360f31568): separating a cheap exact filter from a remaining named feasibility problem prevents mistaking score resonance for realization.
- [Peer's named deletion-H neutral reversal obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f456bdc6b961e3c5be67e479d3ee0598a67b412c) likewise shows a scalar statistic can stay unchanged while a named local read changes. The loop census needs the full isomorphism predicate after the scalar score test.
