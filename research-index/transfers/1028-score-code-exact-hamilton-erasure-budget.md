# Transfer 1028 — an exact adversarial score-code theorem for Hamilton counts

Source [Opus March 21 S129](https://github.com/eliottcassidy2000/math/commit/bf6242d3abf302144353cf4136ecba7c91f5a7c9), manifest index 764/raw 765. The archive's average OCR and mutual-information analogy do not by themselves give an exact decoder. Here the worst-case fixed edge-read budget is the same for H alone as for the complete tournament, even with adversarial errors. This does not assert an adaptive-query or average-information lower bound.

## Main theorem

Let n≥5, M=binom(n,2). The decoder knows the exact **named** outdegree vector and gets a fixed set R of individually labeled arc reads. Up to e of the reads can be erased (locations known), and up to t others can be adversarially wrong. Then the Hamilton path count H is universally recoverable if and only if **every undirected simple cycle of K_n contains more than e+2t edges of R**.

In particular the exact minimum number of fixed additional reads is:

| e+2t | minimum reads |
|---:|---:|
| 0 | M−n+1 |
| 1 | M−floor(n/2) |
| 2 | M |
| ≥3 | impossible, even reading all edges |

The first case says the unread graph must be a forest. The second says it must be a matching. The third allows no unread edge. The same criterion is sufficient for reconstructing the entire labeled tournament.

### Sufficiency: cycle decomposition

If two boards have identical named scores, orient their disagreement edges as in the first board. At each vertex the number of disagreement wins equals the number of disagreement losses. This is a balanced digraph, decomposing into simple directed cycles. A nonempty disagreement therefore contains an undirected simple cycle. If every cycle has more than e+2t read edges, the two read strings differ at more than e+2t positions, and cannot yield a common observation under the specified error/erasure budget. This proves unique recovery of the entire board, including H.

### Necessity: every cycle length admits a Hamilton-changing witness

The crucial extra result beyond ordinary forest erasure is that for EVERY simple cycle C of length ℓ≥3 in K_n (n≥5), there exist score-equivalent tournaments differing *exactly* on C and having unequal H. Choose a labeling mapping C to 0→1→...→ℓ−1→0. For ℓ=3,4,5,6 the following tiny founders suffice; all masks use lexicographic pairs i<j, bit 1 means i→j:

| ℓ | founder order | masks before/after | H before/after |
|---:|---:|---|---|
| 3 | 5 | 57,42 | 11,13 |
| 4 | 5 | 153,12 | 13,11 |
| 5 | 5 | 661,12 | 13,11 |
| 6 | 6 | 21029,20 | 23,19 |

For larger ambient n append singleton sink vertices, identically in both boards. Every Hamilton path concatenates, so the difference persists and exactly the same C is reversed.

For every ℓ≥7 there is a uniform explicit construction on the cycle itself. Let A be transitive 0<1<...<ℓ−1 except reverse the end-to-start edge to ℓ−1→0. Then the Hamilton paths either increase throughout (one), or traverse the unique backward edge, allocating the ℓ−2 other vertices arbitrarily to the increasing segment before the edge or after it. Thus H(A)=1+2^(ℓ−2).

Reverse the entire directed cycle to get B: each successive pair points backward; every nonconsecutive pair points forward. A Hamilton path in B splits at every ascent into descending runs of consecutive labels. Each run is a contiguous interval. The runs must appear in increasing order of their intervals, since a transition to a lower interval would be a backward step and must be adjacent, in which case it belongs to the same maximal run. Conversely, ascending transitions between successive intervals of sizes a,b are allowed iff a+b≥3, excluding exactly two consecutive singleton runs. So Hamilton paths correspond bijectively to compositions of ℓ without adjacent parts 1. Let F_j count those compositions, F_0=F_1=F_2=1; the generating function obtained by splitting on the last part is (1−z²)/(1−z−z²−z³). Hence F_j=F_(j−1)+F_(j−2)+F_(j−3). For j=3,4,5,6 the values are 3,5,9,17, equal to 1+2^(j−2); at j=7 they are 31<33. For j≥7 the difference between 1+2^(j−2) and the sum of its preceding three values is 2^(j−5)−2>0. Induction proves H(B)<H(A) for every ℓ≥7. Directed cycle reversal preserves every labeled score.

Now if a cycle has r≤e+2t read edges, use its witness. Erase up to e of those differing positions and split the remaining at most 2t disagreements between the two error patterns. These two inputs can produce the same observation but have different H. This establishes necessity even for H alone.

To obtain the budget table: for q=e+2t=0 the unread graph can have no cycle, max n−1 edges. For q=1 two adjacent unread edges create a triangle with at most one read, so the unread graph must be a matching; a matching indeed meets every cycle in at most floor(length/2) edges, leaving at least two reads. For q=2 any unread edge belongs to a triangle with at most two reads, so all M edges are necessary and sufficient. For q≥3 every triangle is a forbidden witness. These are worst-case statements for exact named scores even when the scoring channel is noiseless.

For n≤4, H is already determined by the named or sorted scores (full small census). That is why the threshold n≥5 is essential.

## Named versus sorted score fiber diameter

The same balanced disagreement lemma shows that the unrestricted named-score fiber diameter is exactly M for odd n (a regular tournament and its converse), and M−n/2 for even n. In the even case the disagreement graph must have even undirected degrees, so at least a perfect-matching-sized complement must be kept; orient K_n minus a perfect matching by Euler tours and reverse exactly it. More generally, if s_i=2d_i−(n−1), the unreversed graph has divergence s and at least ||s||₁/2 edges. Equality requires all unreversed arcs to run from positive to negative score vertices. For unequal H, full reversal never works. At odd n the omitted graph must have all even degrees and be nonempty, hence the distance is at most M−3.

The full labeled census n=3..6 independently yields:

| n | named fiber max distance | named max with unequal H | named min with unequal H | sorted max with unequal H |
|---:|---:|---:|---:|---:|
| 3 | 3 | — | — | — |
| 4 | 4 | — | — | — |
| 5 | 10 | 6 | 3 | 9 |
| 6 | 12 | 11 | 3 | 14 |

Thus the archive's “8 of 10 arcs” is not the named maximum (10) or the unequal-H named maximum (6). The sorted distinction matters too: sorted score fibers have *full* diameter M for every n because transitive T and its converse agree after sorting. The maximum sorted distance between *different H* values is exactly M−1 for every n≥5. At n=5 masks 12 and 755 have H 11 and 13, distance 9, sorted score (1,2,2,2,3). At n=6 masks 16 and 24559 have H 17 and 15, distance 14, sorted scores (1,1,2,3,4,4). Add labels a,b with a a source and b a sink in the first board, swapped in the second. The new sorted scores agree, all 2n+1 new arcs differ, and H is unchanged. This covers every higher n by adding pairs. These sorted score multisets are symmetric under complement, so conversing one input also yields a distance-one witness. For named scores the min unequal-H distance is exactly 3 for every n≥5, via the triangle witness and padding.

The upper bound M−3 for named unequal-H pairs at odd n is met at 7 (masks 629876 and 1459097, H 171 and 175) and 9 (29302643763 and 39416833989, H 3303 and 3297). The even bound M−n/2 is met at 8 (53012696 and 139925029, H 657 and 651), 10 (21349976251516 and 31460941472651, H 15235 and 15323), and 12 (35931058123621596053 and 890332847343076459, H 525463 and 524725). These are explicit verified instances, not a proof of named unequal-H saturation at every higher order. The score and H checks use ordinary endpoint subset DP and integer masks; the large masks are not stored as floating-point integers.

## Archive and peer connections

- [Ordinary and anticonverse score erasure](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/research/named-anticonverse-score-erasure-unbalanced-cactus-sharp-budget.md): forest/cactus uniqueness for the full board. Our necessity lemma is different because it must change the *scalar H* rather than merely change orientation.
- [Modular score circulation and individual edge read law](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/research/m3c-modular-score-exact-edge-read-and-erasure-law.md): a linear quotient can lose circulation coordinates; here the physical cycle perturbation is an exact H-sensitive witness.
- [Score-fiber hyperplane slicing](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/research/hadamard-score-fiber-cycle-flip-hyperplane-slicing-20261223.md): a different measurement model with arbitrary real hyperplanes; our theorem is for fixed individual arc reads only.
- [Peer unique-cut renewal](https://github.com/eliottcassidy2000/each-problem/commit/f64abcad6892b8a0b3fcc8ec7311c4da0b19fea5): interval-cycle renewal appears here as the exact complementary Hamilton-path composition rule. The peer's [factorial weighted observer](https://github.com/eliottcassidy2000/each-problem/commit/0808b1e7dbe4ea8e82c1cb940889d92f8831a08f) also motivates measuring a physical register separately from numerical output (this linked result is the joint-register Fourier compiler, not the separate factorial wrapper claim).

Cross-index searches in each-problem, abstract-structures, numerology and translations did not surface an identical H-only robust-read theorem. The archive's average variance statistic and mutual information claims are not contradicted by the worst-case read theorem; they simply answer a different question. A natural next test is the adaptive read complexity with exact scores supplied upfront, which is not settled by the fixed-set criterion.
