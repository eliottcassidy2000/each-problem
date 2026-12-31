# S206: the average merged full-tiling thickness tends to exactly two

Source [S206](https://github.com/eliottcassidy2000/math/commit/c2ed46e1165710625b9c1c8caf9954b5fc5eb7b2). Fix a directed Hamilton path P of n sites, D=binom(n-1,2) free off-spine signs, F=flip ALL off-spine bits, R=converse followed by reversal of path order. The tiling edge is an unordered F-pair, then group its endpoint classes modulo converse; discard loops for simple adjacency, retain their counts separately. This is NOT the graph of one-arc flips. The archived prediction of factorial mean thickness comes from using single-arc edge counts as the denominator for full-tiling pairs.

**Theorem.** As n grows, all but exp(-Omega(n)) of full-tiling F-pairs lie on distinct pure black edges of thickness exactly 2 (each such edge carries the pair and its R partner). In particular E_tiling=(1+O(exp(-c n)))2^(D-2) for an absolute c>0; mean nonloop thickness tends to 2, and the fraction of simple nonloop edges that are pure black thickness two tends to 1. This does not bound the largest exceptional edge thickness.

## Proof: typical path tiling has a stronger approximate rigidity

For a labeled board T and signed vertex action g in S_n x C2 define the displacement graph with edges whose orientation changes between T and gT. Call T good if every nonidentity g has displacement graph of maximum degree >4. Under the uniform path tiling measure, goodness has probability 1-exp(-Omega(n)).

For an ordinary permutation pi moving k vertices, 2<=k<=n/2, take disjoint adjacent vertex pairs (i,pi(i)) from the nontrivial vertex cycles, at least k/3 pairs (floor(l/2)>=l/3 for cycle length l>=2). For each fixed outside vertex w, the two slots iw and pi(i)w are independent fair bits unless one is a prescribed spine slot. For each selected pair at most four w are spoiled by spine fixing. On the remaining >=n-k-4 fixed sites, the comparisons across different chosen pairs and different w use disjoint random bits, hence are independent fair mismatch indicators. A displacement maximum degree <=4 forces at most four mismatches for each chosen pair. Its probability is at most
[2^(-(n-k-4)) sum_(j=0..4) binom(n-k-4,j)]^(k/3)
(with integer number of pairs understood; if more unspoiled sites use only n-k-4). This is exp(-Omega(kn)) uniformly in this range. Union over at most n^k permutations works. A converse times a permutation in this range reverses all edges among the >=n/2 fixed sites, making the max-degree condition impossible for large n.

For k>n/2 the unordered edge permutation moves at least k(n-1-k/2)=Omega(n^2) slots. For each prescribed mismatch vector the full independent-bit probability is <=2^(-M/2) (one linear dependence per moved slot cycle). The max-degree-four condition allows at most 2n mismatches, so their number is 2^O(n log n). Condition on the n-1 prescribed spine orientations at cost 2^(n-1) and union over 2n! signed actions. Failure is exp(-Omega(n^2)). Pure converse also obviously fails the degree cap. This proves the uniform conditional estimate.

## Why one good board controls its entire edge fiber

For any directed Hamilton path Q in T, flipping the off-Q arcs gives F_Q(T)=converse(T) with the Q edges reversed again. Suppose its merged class equals that of F_P(T). There is a signed vertex action g with
F_P(T)=g F_Q(T).
Since converse commutes with every action,
T = gT with the edge set P symmetric-difference gQ reversed.
The symmetric difference of two path-edge sets has maximum degree <=4. Goodness therefore forces g=id. Then P=Q as unordered edges; a path directed throughout T has only one valid traversal orientation, so the marked path tiling is identical.

If a competing F-pair touches the same unordered merged edge, choose its endpoint in the merged class of T. If necessary compose its path chart with R to make that endpoint an ordinary isomorphic copy of T, not the converse. It now corresponds to a Hamilton path Q of T, and the preceding argument shows that chart is the original. Thus the only possibilities are the original F-pair and its reflected pair.

No good tiling can give a loop: F_P(T) equivalent to T up to signed g would force a displacement graph equal to the one path P under either g or converse*g, max degree <=2; if that signed action were identity the path would have to be empty, impossible. Nor can R fix a good tiling, since that would give a nonidentity reverse-converse action fixing T exactly. Both F-pairs are black and distinct (R cannot exchange members of a nonloop pair since it preserves each merged class). Hence every nonloop edge with a good tiling witness has precisely thickness 2 and is pure black.

There are 2^(D-1) unordered F-pairs. All but at most exp(-Omega(n))2^D have a good endpoint; each good-witness edge accounts for exactly two pairs. Remaining edges or loops are at most the exceptional pair count. This yields the asserted edge count and mean; no exchange of labeled measure with uniform class measure is needed.

## Finite census and first strict counterexamples

The exact tiling classifier used in [S202 replay](https://github.com/eliottcassidy2000/each-problem/commit/88e3a241c619318c3c340f620b5de2df63509870) was re-run through n=8, classifying every path tiling and its R partner, then counting F-pairs. Columns are nonloop edges, total loop pairs, pure blue, pure black, mixed, max blue weight, max black weight.
| n | E | loops | blue | black | mixed | max blue | max black |
|--:|--:|--:|--:|--:|--:|--:|--:|
|3|1|0|1|0|0|1|0|
|4|2|1|1|1|0|1|2|
|5|18|4|8|10|0|1|2|
|6|173|26|22|147|4|2|14|
|7|6032|114|196|5786|50|2|16|
|8|437981|622|1633|436191|157|4|26|

At n6 one mixed nonloop edge contains precisely pairs (27,996),(119,904) black and (502,521) blue in the lex off-spine bit indexing. A blue-thickness-two edge has (100,923),(334,689); at odd n7 a mixed edge has blue pairs (1368,31399),(6324,26443) plus six black pairs. Thus purity first fails at six, and the claimed odd-order blue unit bound fails at seven. The mean-thickness limit is not a statement that these exceptions disappear entirely.

Historical joins: [orientation matrix complementarity](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd), [rooted cut-code distance](https://github.com/eliottcassidy2000/math/commit/862b839e60b1846e3aae058d7b78e77d95feae4d), [marked role discipline](https://github.com/eliottcassidy2000/math/commit/bfd5de60c36de2195de66b58a7e42aece72f4973). The peer [sharp coordinate-cube theorem](https://github.com/eliottcassidy2000/each-problem/commit/9cb1f307c41a5467fecaee1bb2ad0a4a0519c7c9) protects all free slots from competing alignments; here the two actual path supports have bounded degree, so generic rigidity proves uniqueness of their full edge register. Distinct from the [unmerged self-flip exponent](https://github.com/eliottcassidy2000/each-problem/commit/eb95efe3a9eecba06cb2e225b019a96e9ed22e5d), which controls rare exact ordinary loops, not the complete converse-merged thickness.
