# Two small matched anchors sharpen the modular orbit sandwich

This improves the lower read in the [level-one cover orbit sandwich](https://github.com/eliottcassidy2000/each-problem/commit/194af0bb73340fdc8b57ac688945581bb9163395). It does not classify the real bad-family bank, prove LRC14, or lower the cited threshold for excluding covers with at most twelve speeds.

Let A,B be sets of k≥3 distinct positive integers with primitive gcd 1 and with nonzero distinct folded residues modulo an odd prime p. Suppose their signed-scalar orbits are equal. Write the matched coordinates a_i,b_i, a_i≡c ε_i b_i (mod p), with ε_i∈{+1,−1} and c a unit. Call i an anchor if **both cross-products a_i b_j and b_i a_j are less than p for every j**.

**Two-anchor theorem.** If there are two distinct anchors, then all ε_i agree, the sets are identical over the integers, and c represents the identity modulo sign.

For each anchor i and any j, elimination of c gives the following exact alternatives:

    ε_i=ε_j :  a_i b_j = b_i a_j,
    ε_i≠ε_j :  a_i b_j + b_i a_j = p.

Indeed both positive products are less than p; their difference is a multiple of p in the first case and their sum lies strictly between 0 and 2p in the second. Suppose the two anchors i,l had opposite signs. A third index j must agree with one of them, say i. The equal-sign equality gives a_j/b_j=a_i/b_i. So the two opposite-sign sums involving l, one with i and one with j, being equal to p, would force b_i=b_j. That contradicts distinctness. Thus the two anchors have the same sign; this same proportionality argument disallows any index of the opposite sign. All ratios agree by the first alternative, and the primitive gcds force ratio one. Finally the congruences with the common sign and the primitive gcd give c≡±1 (even one nonzero speed suffices over the prime field).

**One-anchor classification.** If only one anchor is available, any possible mixed-sign collision is confined to the two named rails

    b_i a = a_i b      or      b_i a + a_i b = p.

An opposite-sign pair forces gcd(a_i,b_i)=1 because this gcd divides p and both anchors are less than p. The second rail's integer points are thus spaced by (a_i,−b_i). A single anchor does not by itself justify forgetting the sign. Even with k=2 and both heights below sqrt(p), the sets {1,2} and {1,3} collide at p=7 (scale the first by 3). The third index in the theorem is necessary.

## Consequences for cover orbits

1. **Uniform height.** For k≥3 and 2H<p with H²<p, every primitive k-family of height ≤H injects into signed-scalar orbits. For p>4 the height cutoff H=floor(sqrt(p−1)) satisfies 2H<p; no smaller height bound is needed. In particular the known lower read improves to

       B(floor(sqrt(p−1))) ≤ N_p.

   Here B counts the real primitive thirteen-speed families of height ≤H with M≤1/14, and N_p counts improper folded scalar orbits. As in the [original sandwich](https://github.com/eliottcassidy2000/each-problem/commit/194af0bb73340fdc8b57ac688945581bb9163395), for p>14 such a real family remains improper, since equality with 1/14 is impossible on the prime grid. The upper read is unchanged. Moreover each injected orbit has exactly (p−1)/2 distinct folded sets: a stabilizing scalar is ±1 by the same theorem with A=B.

2. **Bounded core, tall strangers.** Suppose every family has at least s small speeds ≤h and total height ≤H. Across any putative matching at least 2s−k indices are common-small. If 2s−k≥2, p>hH, and 2H<p, the two-anchor theorem applies. In particular, for 13 speeds, eight small speeds suffice. If B_(h,8)(H) restricts B to this bounded-core subfamily, then for p>14 and h≥2,

       B_(h,8)(floor((p−1)/h)) ≤ N_p.

   This allows *linear* height in p for each fixed small-core bound h, even when the other five speeds are large. It is conditional on membership in the explicit bounded-core subfamily, not a structural claim that every bad family has such a core.

3. **Mixed bounds.** The cross-product criterion itself can use distinct total heights H_A,H_B and small cutoffs h_A,h_B: require p>max{h_A H_B,H_A h_B} and two matched small coordinates. This is useful where only one comparison bank has a tall tail.

Direct exact folded-orbit canonicalization tested 2,740 bounded-height instances and 180 fixed-small-core instances for k=3,4,5 at twenty primes from 17 through 101; each scan returned distinct orbit keys. The proof itself has no finite-range assumption.

## Archive cross-index

- [Marked runner witness periods](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1942-L1954) retain the named endpoint rather than replacing it by a raw period count. Here retaining a pair of anchor slots rules out all sign folds.
- [Gap-split corrections](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21630-L21642) warn against proxy estimates; the relevant smallness is the cross-product involving one anchor, not a bound on every pair of speeds.
- [Through-vertex cycle clique](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68461-L68473) illustrates why one constraint tied to a common site can be imposed simultaneously across many witnesses. Here two anchors and one third distinct coordinate eliminate the spurious opposite rail.
