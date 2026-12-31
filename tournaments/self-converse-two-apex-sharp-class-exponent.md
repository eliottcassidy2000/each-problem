# Two self-converse apices fill a small gap but almost no large gaps

Let H count directed Hamilton paths. Feedback number is the minimum number of vertices whose removal leaves a transitive tournament. Put α = log₃ 2 = 0.63092975…. We count up to ordinary isomorphism, without apex markings.

**Theorem.** Among strong self-converse tournaments of feedback number exactly two, the number of classes with H ≤ X is Θ(X^α). The same holds with “at most two”. Among **all** self-converse tournaments of feedback number ≤2, strong or not, the number of **distinct values** through X is O(X^α). We make no matching lower claim for values. The unrestricted [two-apex class bank](https://github.com/eliottcassidy2000/each-problem/commit/813f91050378ea6bdcd380e38c1474344cecfb33) grows superlinearly instead.

**Gap consequence.** The [ordinary self-converse one-apex sequence](https://github.com/eliottcassidy2000/each-problem/commit/a23b23cdfe1c774975febb505551f787627b7f66) at D=2^t has D terms below 4D², with successive gaps at least D+2 for t≥2. At most O(D^(2α−1)) of these gaps can have all intermediate odd values realized by the entire self-converse feedback-two class, since each needs ≥D/2 distinct odd values. In particular the fraction is O(D^(2α−2)). This does not rule out a sparse infinite family of filled gaps.

There is a genuine small example: 25 and 31 are consecutive terms for t=2. Both **27 and 29** occur, with feedback number exactly two and strong connectivity. Take a transitive spine, two apices A→B, word W indicating whether A beats each spine vertex in increasing order, and the reversed complement for B. W=00010 gives 27 and W=0100 gives 29. [Replay](self-converse-two-apex-gap-replay.py) checks these by subset DP and by assigning vertices to three gaps; checks through spine width 11 cover 8,188 ordered inputs.

## 1. Two elementary size bounds

Adding a vertex never decreases H: an old Hamilton path always admits an insertion at one end or a transition, and deleting the inserted vertex recovers the old path.

For an apex with binary win word on a transitive spine, any 1 at i and 0 at j>i give H ≥ 2^(j−i−1). Put j just before the apex, i just after it, and distribute all intervening sites arbitrarily into the two increasing pieces. Use monotonicity for omitted vertices. Thus the substring from first 1 through last 0, if nonempty in that order, has length ≤2+log₂ X. The remaining portions are initial zeros and final ones.

A strong board on n spine vertices and at most two apices with H≤X has n=O(log(2X)). Indeed, remove the at most two substrings just bounded **from consideration as free positions**, keeping them in the graph. The complementary intervals break into a bounded number of contiguous runs on which every apex word is constant (a monotone word adds at most one split). Each such run is a transitive module in the full board. In a nontrivial strong tournament every proper nonempty module lies on a directed triangle after contraction: the quotient is strong, so some outneighbor of the contracted vertex beats an inneighbor. If these are u,v in that order, split the run arbitrarily before u and after v, using u→v in between. This gives 2^(run length) paths on that induced subboard. The case with no apex is trivial.

## 2. When the deletion pair is exchanged

First suppose a reversing involution swaps A,B and reverses the spine. B's word is the reversed complement of A's. The two-apex arc can point either way. At least one apex beats the first spine vertex, else it is a source.

Let j be the first prefix length admitting distinct wins for the two apices, i.e. two distinct sites each beaten by its assigned apex. If j≤⌊n/2⌋, the two matched sites can be taken as 1 and j. This holds whether one or both beat site 1. Name the apices so A beats 1, B beats j. Then n+1−j beats A and n beats B. Make paths in order

    (increasing, ending n+1−j) A (increasing, starting 1 and ending n) B (increasing, starting j).

Sites 2,…,j−1 can go into either of the first two gaps. Their reflections can go into either of the last two. Each of the n−2j central sites has all three choices. Consequently

    H ≥ 4^(j−2) 3^(n−2j).

At most O(2^(j−2) 2^(n−2j)) words for given n,j survive the first-match restriction: before j the two rows of wins occupy a single row or just the first column. The two j-prefixes specify both outer j-blocks by reflection. The middle has only one free row. Writing s=n−2j, sum 2^s over all s with 3^s≤X/4^(j−2), then sum over j. The resulting bound is

    O(X^α) Σ_{j≥2} (2/4^α)^(j−2) = O(X^α).

Suppose now there is no match in the first half. If both beat site 1 then every other first-half contact is forced to be a loss, costing only O(1) words per n. Otherwise name A the winner at 1. B loses throughout the first half and A wins throughout the last. Write l=⌊n/2⌋. If B→A, place n immediately before B and 1 immediately after A, and distribute the other n−2 vertices freely in increasing order before or after the consecutive pair. Thus H≥2^(n−2), while at most 2^(l+1) words occur at n, contributing O(√X) in total. We ignore bounded n≤1 here.

If A→B, discard the middle site when present. The resulting board is an ordinal sum of the first half with A and its converse with B, so H dominates the square of the first count. Since A beats 1, its last first-half loss must have index ≤2+½ log₂ X. Only O(√X) possible left words occur per n, and at most two choices for a middle bit. By §1 this contributes O(√X log(2X)).

## 3. Why invariant marking is not an assumption

Any self-converse tournament with at least two vertices has an involutory arc reversal ι. Square any reversal; the resulting automorphism has odd order m, since an involution would reverse an edge within a transposed pair. Taking the m-th power of the reversal works. A reversing involution cannot fix two vertices. Compare the [archived anti-Rédei calculation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24054-L24058).

Take any deletion set U of at most two vertices giving a transitive spine. If it is a preserved pair we are done by §2. Otherwise remove U∪ιU temporarily, leaving an invariant transitive chain C. Each vertex of the symmetric difference has a monotone word on C, because it and C belong together in one of the two transitive complements. These words cost O((n+1)^4) choices. At most one common vertex remains to be described; it is fixed and its word is reverse-complement symmetric. The first-1 to last-0 substring of this word is also reverse-complement symmetric, so §1 bounds its choices by O(√X) times a polynomial in n (the two monotone ends require only their lengths). The arcs on the at most four removed vertices cost a constant factor. Including the possible sizes gives O(√X polylog(2X)), absorbed by O(X^α).

For a nonstrong board the strong components are totally ordered, H multiplies and feedback numbers add. Self-converseness reverses this order. Singleton components have no effect. One nontrivial component is self-converse, or there are two paired components with equal counts, giving a square. This proves the value bound. Unlimited singleton padding is why we do not count nonstrong classes.

## 4. Lower bound for strong classes

Take n=⌊log₃(X/2)⌋, n≥6. Set B→A and let A's word start with 101010 and continue arbitrarily, B's word being the reversed complement. There is a spanning directed cycle A→1→…→n→B→A. Each apex lies on three triangles using disjoint base pairs (use 10 for A and the reflected pairs for B). A deletion of size two leaving a transitive board must therefore contain each apex. This makes the pair unique. Its orientation distinguishes A from B and the remaining chain is rigid. These 2^(n−6) choices give distinct classes. The two possible apex orders and assignment to three gaps give H≤2·3^n≤X. This proves the matching lower bound on classes, not on distinct H.
