# S309: full weight and local-deck fingerprints miss marked multiplier symmetries

Source: [March 24 S309](https://github.com/eliottcassidy2000/math/commit/4867041e2ae39a3412071d872d63f292f2fec7a9), proposing tournament fingerprints from score and chart Hamming weight. There are two distinct failures: a single chart weight is not a class invariant at all, and even genuinely invariant full distributions of weights or small induced decks need not distinguish classes or marked cyclic stabilizers.

## Pinned chart fingerprint failure and infinite collisions

At order four, lex free-edge masks 2 and 3 (bits 02,03,13) are isomorphic by the map (0,1,2,3)→(1,2,3,0), yet have weights 1 and 2. Thus using an arbitrary chart's Hamming weight as a rejection prefilter can reject a true isomorphism. Full class-fiber weight histograms are invariant, including under converse because reverse-order reflection permutes the free bits. However they are not complete.

A simple infinite family: put a directed triangle between transitive singleton chains of lengths a,b with a+b=n−3. The SCC order distinguishes every placement a, b (converse exchanges them). There is exactly one pinned chart word, of weight 1, because H=3 and |Aut|=3. Hence every placement has identical normalized weight histogram δ₁. In the converse-merged setting the raw hist counts are doubled for uncentered placement pairs, while the centered one (if present) is not doubled, so choose two noncentered placements for raw-count equality at n≥6.

Even the score multiset plus full *raw ordinary fiber* weight histogram can collide. At n=7, masks 9 and 11 are distinct even after converse merging. Both have sorted scores [0,2,2,3,4,5,5]. Their respective complete ordinary fibers are

```
9:  [9,47,129,226,743,751,1025,1538,1636,1764,4612,5128,5636,5832,5870]
11: [11,111,161,163,738,742,1058,1604,1775,4098,4100,4104,5768,5860,5868]
```

Both have weight counts (weights 2 through 9) [3,3,2,2,2,1,1,1]. Both are non-SC so raw merged counts are twice these. Appending a common source preserves the score-multiset equality (all old scores unchanged, add n), raw ordinary weight histogram (all new contacts forced forward in every Hamilton rechart), and distinct ordinary classes. Symmetric source/sink padding preserves merged distinctness by the [isometric padding theorem](https://github.com/eliottcassidy2000/each-problem/commit/d932024adf3b24dd40e1a7090790a0501cd5d47a), and preserves all stated histograms. This gives infinite examples. These finite tests concern exact histogram counts, not rounded Krawtchouk means.

## Four-decks miss the actual composite multiplier stabilizer

For odd N define D from a binary mask x of length (N−1)/2: for d=1,…,(N−1)/2 choose +d if bit d−1 is 1, otherwise −d modulo N. The circulant tournament has arrows i→j iff j−i∈D. Marked multiplier stabilizer is {u∈(Z/N)^×:uD=D}. We obtain the following exact counterexample pairs:

| N | masks | stabilizers | common induced 4-deck counts |
|---:|---|---|---|
|21|17,175|{1}, {1,4,16}|1764,756,756,2709|
|27|32,208|{1}, {1,10,19}|6183,1539,1539,8289|

The four count coordinates are sorted score sequences (0,1,2,3), (1,1,1,3), (0,2,2,2), (1,1,2,2); these distinguish the four isomorphism types at order four. All lower induced decks agree as well, by counting each lower card's multiplicity in all four-cards. The Z/27 example is directly on the 9-divisible composite shell, and the nontrivial stabilizer contains the order-three multipliers 1+N/3 and 1+2N/3. Its two sets are

```
D_32  = {6,14,15,16,17,18,19,20,22,23,24,25,26}
D_208 = {5,7,8,14,15,16,17,18,21,23,24,25,26}
```

This distinction is about the *marked multiplier* stabilizer; it does not presume that every tournament isomorphism of these composite circulants is affine. It answers the small-register question negatively even with every induced type count through order four.

## Infinite persistence on the 9-divisible shell

Take any odd prime t≠3 and N=27t. Define the circulant connection set D_N by choosing a difference d with nonzero residue mod27 iff that residue belongs to the specified D_27; for differences d=27a, choose a∈{1,…,(t−1)/2}. This is precisely the lexicographic blowup of the base circulant by the same cyclic interval t-tournament on every residue fiber. Equality of all decks of sizes≤4 persists under this substitution: partition an induced card into occupied residue modules and their occupancy sizes, count each base induced tournament type and the identical internal induced types, then join those types according to the base arcs. Thus the two inflated boards have identical 4-decks.

A unit multiplier u preserves this connection set iff its reduction mod27 preserves base D_27 and its reduction modt preserves the internal interval difference set. The two conditions are independent by CRT. The latter internal stabilizer is trivial: the sum of its chosen differences is (t²−1)/8, nonzero modulo t, so preservation of the set forces u≡1 modt. Consequently the two inflated marked stabilizers still have size 1 and 3. All such N are divisible by 9. Four-deck data therefore cannot read the leading composite multiplier symmetry shell uniformly, although the full multiplier bank does. This is an explicit infinite family, different from the existential [growing same-deck result](https://github.com/eliottcassidy2000/each-problem/commit/c0acc145654d9624c92bc448b81b453499d67123).

## Exact replay

For each N and mask, enumerate all unordered four-subsets; compute their four induced outdegrees and increment the appropriate sorted-score bin. For stabilizers, enumerate all units modulo N and check set equality. This requires only binom(N,4) small cards and φ(N) set comparisons. Full chart fibers n=4…7 can be enumerated through all free-bit words and canonicalized under directed Hamilton orderings, yielding the histograms shown above. Independent review reproduced both marked-circulant examples and the inflation/CRT argument. The proof is a failure of a proposed fingerprint, not a proof that five- or higher-decks cannot detect these specific witnesses.

Independent replay also confirmed masks 9 and 11 each have H=15 and trivial automorphism, with converse canonical masks 352 and 288 respectively. Both are distinct merged classes.