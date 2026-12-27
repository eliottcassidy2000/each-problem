# The arc-use collision reaches asymptotically maximal vertex connectivity

The [N/3-connected C₃,C₅ collisions](https://github.com/eliottcassidy2000/each-problem/commit/35e7328a8e2f0e86b1636b78ae477609a8a545c8) can be lifted to vertex connectivity **N/2−O(1)**. At every even N≥10 there are strong tournaments with identical joint actual arc-use profiles (C₃,C₅), different Hamilton counts, and vertex connectivity (N−8)/2. At every odd N≥19 the same holds with vertex connectivity (N−17)/2. Since any tournament has connectivity at most (N−1)/2, the leading connectivity constant is optimal. This does not resolve the full odd-length arc-use observer on strongly connected tournaments.

## The reflection-symmetric exterior lemma

Keep the two founder marks from the prior note: the joint arc triple (C₃,C₅,indeg(tail)+outdeg(head)) and the pooled incoming/outgoing vertex records (degree, corresponding two-edge path count). Also keep coefficientwise domination of ordered path-cover counts, strict for a single run. As proved there, both properties hold for the eight-site pair A,B and for the 17-site pair A⊕{v}⊕A, B⊕{v}⊕B.

Let Q be any strong marked quotient with an anti-automorphism fixing the marked vertex. The exterior divides into O (beaten by the mark) and I (beating the mark); the anti-automorphism exchanges them. Replace the mark by either of the two core tournaments.

A crossing cycle of length at most five contains just one core run. Two visits to the core require two nonempty exterior returns O→…→I, each of at least two exterior vertices, hence at least six sites. Thus all short crossing cycles factor into a directed core path and an exterior path from O to I of one, two or three edges.

- On an internal core arc, the additional C₅ uses either a two-vertex core path (fixed by the named arc) or a three-vertex path extending that arc. The latter has exactly indeg(tail)+outdeg(head) choices. The matching core arc triples therefore give the same actual C₃,C₅.
- On a spoke from a core site i to o∈O, let L_j(o) count j-edge exterior paths from o to I. Its C₃ is L₁(o) and its C₅ is L₁(o)p_in(i)+L₂(o)d_in(i)+L₃(o). The reverse spoke from the anti-image of o into i uses the same exterior counts and the outgoing vertex record. Together these use only the matched pooled records.
- On an exterior arc, the crossing contribution depends on the exterior paths using that arc and the total core paths of zero, one or two edges. Those totals agree (in particular the two-edge total is half the sum over the pooled two-edge counts). Exterior-only cycles also agree.

The Hamilton count is a nonnegative linear combination of the ordered core path-cover bank, by collapsing each core run to the marked symbol. The coefficient on the one-run term is H(Q)>0, so the different Hamilton counts persist.

## Nearly half-connected realization

Take Q to be the interval circulant on Z/(2s+1), with arcs i→i+1,…,i+s, and mark zero. Negation is the required rooted anti-automorphism. If fewer than s vertices are deleted after substitution, fewer than s quotient sites vanish. The cyclic successor order of surviving quotient sites then has every forward gap ≤s, giving a directed cycle through all of them. Every surviving vertex in any module is reachable from every other by following this quotient cycle (including two sites in the same module, by going around it). This proves vertex connectivity at least s. An exterior vertex beaten by the marked core still has exactly s out-neighbors, whose deletion disconnects it, giving equality.

With the eight-site cores the total order is 2s+8, and with the 17-site cores it is 2s+17. Thus s≥1 yields the stated even and odd families. The construction uses a fixed-size discrepancy in the core rather than a cut of size N/3.

## Archive comparisons

- [The dilate rate and diagonal detector](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7615-L7622): multiplicity can grow while the local state stays fixed. Here the core discrepancy is fixed while the reflected exterior grows.
- [Odd-cycle spectral margin](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34415-L34420): the regular odd cyclic carrier has a different structural behavior from the even case. Here its forward gaps give a sharp connectivity certificate.
- [Interval versus Paley comparators](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56842-L56848): the additive interval orientation retains a literal order not supplied by generic spectral symmetry. Here that order gives the surviving cyclic successor route after deletion.
