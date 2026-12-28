# Transfer 1207 — exact order-eight extension census and score/deletion hash residuals

[Opus S213](https://github.com/eliottcassidy2000/math/commit/091760260890be674440fa961bd16d97aa010cf9) attempted n=8 using score and directed-triangle count, then suggested Hamilton count to split the hash. Score already determines triangle count, and H does not make the hash injective. Later archive reports 91161 edges; we independently confirm the exact graph and measure a different, joint score/H deletion read.

## Complete enumeration, no full 2^28 tournament sweep

Starting with the exact 456 seven-site classes, extend each by a new site in all 128 ways and canonicalize. Every eight-site class occurs (delete a vertex). Sort vertices by score ascending, then minimize the lexicographic upper-edge bit mask among all permutations within tied score groups. This is a true isomorphism canonicalizer, not a hash. Bit 1 reverses the transitive arc i→j for i<j. There are 58368 extensions, 6880 distinct classes. Flip each of the 28 named arcs of each representative, canonicalize, discard loops and deduplicate neighboring classes. This independently confirms 91161 simple edges, 3160 raw silent arcs (matching the previous partition formula), 2279 classes with at least one silent arc. The exact degree histogram is
```json
{"2":2,"4":4,"6":2,"7":10,"8":16,"9":12,"10":16,"12":8,"13":20,"14":28,"15":128,"16":78,"18":2,"20":1,"21":3,"22":14,"23":48,"24":87,"25":271,"26":974,"27":2178,"28":2978}
```

## Score/H hash and deck refinements

A subset-end Hamilton DP generates H for every induced subboard in one pass. For each parent use s=sorted score, H=Hamilton count, D_s=multiset of one-deletion score multisets, D_H=multiset of one-deletion H values, D_{s,H}=joint multiset of (score multiset,H) per deletion. Exact grouping of all 6880 ordinary classes:

| read | number of groups | largest fiber |
|---|---:|---:|
|s|167|577|
|s,H|2413|32|
|s,D_s|3060|39|
|s,H,D_s|5732|8|
|s,H,D_H|5839|2|
|s,H,D_s,D_H|6556|2|
|s,H,D_{s,H}|6747|2|

The last read has 133 doubletons and 6614 singletons. Of the doubletons 107 are ordinary converse pairs. **All 26 other pairs are nonstrong and arise by reversing their unique nonsingleton strong component without reversing the whole ordinal sum.** Ordered SCC size patterns: (6,1,1) four, (1,1,6) four, (7,1) nine, (1,7) nine. Thus on the strongly connected bank this read separates all classes *up to converse* at n8, not all labeled or ordinary classes.

Every one of the 133 doubletons still ties on the multiset of H values and even the multiset of triangle counts of all two-deletion cards. The joint score/H two-card read cuts the bank to 49 doubletons, including 14 nonconverse pairs. The 14 nonconverse pairs are (same mask convention):
```json
[[24338431,74686463],[24599935,82288255],[58128895,87669631],[91979775,217309183],[96141311,217563135],[125501439,213630975],[133158911,232251135],[221756794,229588604],[225950707,229889782],[234848111,264159101],[263437946,263929468],[263962491,268140158],[263970679,268140285],[264224631,268132221]]
```

In particular the first pair `24338431,74686463` has parent sorted scores (0,1,4,4,4,5,5,5), H=43, identical one-card H multiset (9,11,13,13,15,15,43,43). The six-site strong core is reversed while the sink chain remains in place. This explains why purely converse-insensitive Hamilton-card statistics can never distinguish these cores: H factors multiplicatively over an ordinal join, and each subset induces a join of subsets.

**All-order obstruction:** for any chiral strong A, take B=A→one sink and C=A^op→one sink. They are neither isomorphic nor converse (the latter would reverse the SCC order); nevertheless their full named-by-subset H arrays agree under the natural bijection. Indeed each subset retains a subboard of A or its converse and possibly the sink; H is unaffected by converse and multiplicative under join, including the singleton/empty case. The extra score record may distinguish some such pairs, as it does in the finite bank. Thus even keeping Hamilton counts of every subset cannot reconstruct arbitrary tournaments up to converse.

## Reproducibility

For canonicalization build the adjacency signed by upper-arc bits and the list of score groups. Recursively enumerate choices of unused vertices in the lowest-score nonempty group; output the minimum lex-bit integer over these orderings. For extension copy the representative's upper arcs to indices i,j<n−1, then enumerate all choices for (i,n−1). The full edge check canonicalizes each mask XOR 2^k. For each representative A and subset U initialize dp[{v},v]=1, then add dp[U,u] to dp[U∪{v},v] if u→v and v∉U. Sum dp[U,u] to obtain H(U). Its score word uses popcounts of each vertex's outmask intersected with U. Sort the requested card reads as strings of exact integer tuples. For converse tests canonicalize the bit complement; for SCC tests form reachability from each vertex, intersect mutual reachability classes, sort the classes by the direction of their cross arcs, then canonicalize the internal core and its converse separately. All integer DP values are safely below 8!.

## Archive lenses

[Fingerprint product S20fx](https://github.com/eliottcassidy2000/math/commit/34e5d28116bb305ad2caf92e23914f22d8d0e342) should not treat score/H as a unique key. [Folded deletion register](https://github.com/eliottcassidy2000/math/commit/92d6519360b1606a31a187d440936fa69baa2246) uses stronger slot and graph-card invariants; this note isolates the much cheaper score/H deck and its exact SCC residual. [Ordinal-sum residue monoid](https://github.com/eliottcassidy2000/math/commit/a76d055e2538c940255f37db00345339a6b92d5b) explains the multiplicative preservation of H under component reversal. The peer's new two-vertex score-conditioning decomposition provides a separate local view of the score/H fiber, not an isomorphism test.

No OEIS submissions or unrestricted reconstruction assertions.
