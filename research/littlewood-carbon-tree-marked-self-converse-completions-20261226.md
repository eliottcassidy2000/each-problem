# Carbon-tree carriers: exact self-converse tournament-completion criterion

Transfer 762/5413, index 498: [Opus S90aa](https://github.com/eliottcassidy2000/math/commit/6ccb68dcea6b30126e647831573e01824e3fa622). The archive analogizes alkane backbones, cycles and chirality to tournaments. Correct scope: a sparse path or ring is not itself a complete tournament; ordinary graph H₁ of a ring is Z, not a Möbius-band certificate. Bond energy is not determined by the archive's atomic-number difference (its own printed C=O ratio exceeds the claimed N triple-bond maximum). We use the purely mathematical carbon skeleton model, an unlabeled tree of maximum degree four, and a **marked** tournament completion whose anti-isomorphism must preserve that particular tree. This is not molecular stereochemistry or a physical energy model.

## Characterization for an oriented tree

Let D be any orientation of a tree G on n vertices. There exists a tournament extending D and a converse symmetry preserving G iff the following center condition holds:
- If G has a central edge, the rooted oriented halves must be isomorphic after reversing every arrow in one half.
- If G has a central vertex, the rooted branches, including the attachment-edge orientation, must form matched pairs of mutually converse rooted types. The singleton tree has the empty pairing.

Necessity: the group of marked ordinary automorphisms of a tournament has odd order, since an involution would exchange a pair and reverse its unique arc. Any marked anti-automorphism gives an anti-involution by taking an odd power (the square lies in the odd-order ordinary group). An anti-involution has at most one fixed vertex: two fixed names cannot have their arc reversed. It must preserve the center of the tree, so a central edge has its endpoints exchanged, and at a central vertex every branch must be exchanged with a different branch. The arrow compatibility requires precisely the stated reverse types. Sufficiency: choose the matched rooted isomorphisms and their inverses, giving an anti-involution on the oriented tree, with no extra fixed name. Every unordered pair outside the tree can now be oriented consistently on its orbit. A pair fixed as a set has its endpoints swapped, so its orientation remains a free bit. No two fixed vertices exist. This fills the complete tournament.

For each fixed compatible witness τ with m transpositions, the total number of labeled completions of the *given* D admitting τ is
  2^(m²−m) for n=2m,
  2^(m²) for n=2m+1.
Indeed the unordered complete pairs have (binom(n,2)+m)/2 orbits, and the tree edges have exactly m orbits: central edge contributes one singleton orbit, all other edges are paired; in the central vertex case all tree edges are paired. The latter bits are already prescribed by D. For a fixed τ there are exactly 2^m compatible orientations of G before prescribing D.

The total number of distinct completions is this factor times the number of compatible τ if the oriented tree has a 2-group of ordinary automorphisms. In fact any ordinary marked tournament automorphism then lies in both a 2-group and an odd-order group, so is trivial. Two different anti-involutions would compose to a nontrivial such automorphism. This condition holds for all compatible subcubic trees: a central vertex must have degree two, and away from the center there are at most two children. It also holds for compatible max-degree-four rooted branches if none has three identical oriented child types. In general multiple witness overlaps must be accounted for and the product only counts incidences.

For instance the all-forward marked path on five vertices has one reflection witness and exactly 16 completions; on six vertices it has exactly 64. On the five-vertex star a compatible orientation has two incoming and two outgoing edges at the center. There are two compatible branch matchings, its directed tree automorphism group is S₂×S₂, and exactly 32 of the 64 completions have a marked converse symmetry. These are counts on a specified carrier, not the number of unlabeled tournaments or their tilings.

## All un-oriented admissible carbon-tree shapes

Forget preassigned edge orientations and ask whether *some* orientation and marked self-converse completion exist. The same center condition discards the arrow tags: a symmetric central-edge pair, or a central vertex with paired identical rooted branches. Let B(x) be the ordinary generating function for unlabeled rooted trees with at most three children per vertex. These are the possible branches attached by a single center edge in a degree-four skeleton. Their cycle-index recursion is
 B=x[1+B+(B²+B(x²))/2+(B³+3B B(x²)+2B(x³))/6].
For order 2m, every admissible tree has a central edge joining two copies of a rooted size-m branch, so its count is B_m. Conversely joining identical rooted trees at their roots preserves maximum degree four and makes that edge central.
For order 2m+1, m≥1, the central vertex has degree two or four. Degree two gives B_m; degree four gives an unordered multiset of two rooted branch types of total size m, each repeated twice. Thus count is
 B_m + [x^m](B(x)²+B(x²))/2.
The center is indeed the unique center because there are two equally longest branches. Center decomposition is intrinsic, so there are no duplications. The total starts 1,1,1,1,2,2,3,4,7,8,14,17,32,39,... (order one included). In particular five trees at order six within maximum degree four yield only two reflection-admissible shapes, despite a generic unmarked self-converse tournament existing for every order.

## Replay
Enumerate all labeled Prüfer trees through n=8, filter maximum degree four, canonicalize by minimum rooted AHU code, test every involution with at most one fixed vertex directly on each representative. Counts agree with generating function:
```
{"rows":[[2,1,1],[3,1,1],[4,2,1],[5,3,2],[6,5,2],[7,9,3],[8,18,4]],"pairsChecked":2965,"boardChecks":67658}
```
Rows n, all admissible-degree un-oriented isomorphism classes, reflection-admissible classes. Additionally the 67,658 literal tournament checks through n=6 verify the per-witness completion formula and number of compatible oriented edge tags. Predicted shape counts through n=30:
```
[[1,"1"],[2,"1"],[3,"1"],[4,"1"],[5,"2"],[6,"2"],[7,"3"],[8,"4"],[9,"7"],[10,"8"],[11,"14"],[12,"17"],[13,"32"],[14,"39"],[15,"72"],[16,"89"],[17,"171"],[18,"211"],[19,"405"],[20,"507"],[21,"989"],[22,"1238"],[23,"2426"],[24,"3057"],[25,"6045"],[26,"7639"],[27,"15167"],[28,"19241"],[29,"38422"],[30,"48865"]]
```

Three archive lenses: [trees5/tournaments4 converse cover](https://github.com/eliottcassidy2000/math/blob/11e51840ef6918fa6fccba8b64ba72fde62b6675/05-knowledge/results/trees5_tournaments4_converse_20261005.md) distinguishes a tree fold from an unmarked tournament class; [geodesic local inverse orientation tags](https://github.com/eliottcassidy2000/math/blob/11e51840ef6918fa6fccba8b64ba72fde62b6675/research/golden-geodesic-exact-local-inverse-symmetry-and-orientation-tags.md) identifies the odd automorphism constraint; [tree-to-tournament cycle lineage](https://github.com/eliottcassidy2000/math/blob/11e51840ef6918fa6fccba8b64ba72fde62b6675/research/littlewood-tournament-fractal-cycle-memory-hypergraph-lineage.md) keeps actual graph cycles separate from homological memory. The peer's [24 regular labeled five-tournaments icosahedral double cover](https://github.com/eliottcassidy2000/each-problem/commit/8dc845c71e81339f0280c0daa1431f1e27226201) preserves a different exact marked involution. The present carrier theorem gives an all-order branch-pair rule without identifying either cycle graph with a full tournament. It offers no claim about stereoisomer counts, physical strain, or unrestricted H universality.
