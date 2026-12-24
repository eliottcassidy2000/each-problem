# Five maximal deletion cards force the unique nine-site Hamilton maximizer

Pass 304/5413, actual40 raw41, [KPS S18f](https://github.com/eliottcassidy2000/math/commit/f5aa6ac484ded0a0aac675ac4b4744418b7bae98). The archive's overlap argument suggested all maximal odd tournament cards determine the larger board. Counting physical cell multiplicity alone does not prove this. At order nine an unexpectedly strong exact rigidity threshold holds.

## Full nine-site maximum

Enumerate all 6880 order-eight isomorphism class representatives, extend each by every 8-bit apex orientation (1,761,280 presentations). Use the exact quadratic endpoint register from [pass299](https://github.com/eliottcassidy2000/each-problem/commit/bd562b702232f248cc3235260b2ae6a1bbc072bf): with old path-end and start counts E(S,i),F(V−S,j), define W_ij=Σ_{∅≠S⊊V}E(S,i)F(V−S,j). For outgoing apex mask b the Hamilton count is Σ_i[(1−b_i)E(V,i)+b_i F(V,i)]+Σ_ij(1−b_i)b_jW_ij. This counts every path uniquely by its before/after apex split. No score restriction is imposed.

The global maximum is exactly 3357. Only one presentation achieves it: old score-canonical mask 17110116 (a self-converse H661 class), apex mask 240. Its adjacency row bitmasks are [456,417,323,278,135,29,58,108,240]. It is isomorphic to the circulant on Z/9 with steps {1,2,3,5}, verified by identical canonical mask 305424612. This corrects the earlier S13 statement that no circulant exceeds 3267: among the 16 circulant step sets, six give 3357, six give 3267 and four give 3159. All six maximum connection sets are conjugate under units of Z/9.

Every deletion in the unique maximizer has H661, by vertex transitivity; all cards are the same self-converse ordinary eight-site class 17110116. Two-site deletions have Hamilton counts 137,141,153,159, each occurring 9 times (36 unordered pairs); none gives 189. This is a marked one-versus-two deletion distinction, not just parity of order.

## Sharp rigidity from a partial maximum-card deck

There are exactly six ordinary H661 classes at order eight ([pass294](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b)). A nine-site board with at least one maximum card must be a one-site extension of one of these six. Therefore 6·256=1536 presentations cover every such board. Compute its H and all nine deletion counts by endpoint subset DP, and canonicalize to ordinary classes by sorting scores and minimizing over within-score permutations.

| number k of H661 deletions | presentations | ordinary classes | least parent H | greatest parent H |
|---:|---:|---:|---:|---:|
| 1 | 1273 | 1273 | 661 | 3095 |
| 2 | 244 | 122 | 2445 | 3105 |
| 3 | 14 | 6 | 2557 | 3279 |
| 4 | 4 | 1 | 3299 | 3299 |
| 9 | 1 | 1 | 3357 | 3357 |

There are no k=5,6,7,8 cases. In particular **any five named maximal deletion cards force all nine cards to be maximal and the entire parent tournament to be the unique global Hamilton maximizer**. The threshold is sharp at four: the unique k=4 class has H3299 (canonical mask 171501794, outneighbor row masks [450,396,329,305,135,23,58,108,240]). This class differs from the true global maximizer by far more than a scalar incidence count can certify; physical card overlap is needed. The number of distinct ordinary classes with k≥1 is 1403.

The extension census is complete by deleting any one site, relabeling its card canonically, and specifying the new apex orientation. Multiple presentations were removed only after computing all marked cards; isomorphism preserves the deletion H multiset. The six H661 classes were independently derived from all 6880 order8 classes. Card counts here refer to all named deletions, not automorphism orbits. The total 1536 extension presentations and all ranges are independently checkable with the endpoint DP and canonical bit order. The full n9 maximum is not inferred just from the 1536 special presentations: the separate exhaustive 1,761,280 scan is necessary.

## Archive lenses

* [Grid overlap S18f](https://github.com/eliottcassidy2000/math/commit/f5aa6ac484ded0a0aac675ac4b4744418b7bae98): sharing cells is not independent constraints; use actual cards.
* [Old circulant comparison S13](https://github.com/eliottcassidy2000/math/commit/8d692e1ecebea8fc0e87d40cc35e0c9f36f2e278): all step choices, not one interval family, are needed.
* [Named deletion card three moments](https://github.com/eliottcassidy2000/each-problem/commit/3296942313686ca8690ea79e672b129076eb44d5): here a threshold of the top count detects a unique ordinary parent, stronger than a single scalar H.
* The [literal endpoint repair register](https://github.com/eliottcassidy2000/each-problem/commit/425697214752ada6f30ec97aa3bfbbd9ad38c6fa) allows the exhaustive extension scan without a billion labelled-board enumerations.

No general hereditary maximality law is inferred: [pass303](https://github.com/eliottcassidy2000/each-problem/commit/ac0992dc3ccf34f752598cf5f75edfb02c73a56f) shows that Paley deletion cannot maximize asymptotically.
