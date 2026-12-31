# The exact second Hamilton rung on a perfect triangle packing

Source [oracle S13](https://github.com/eliottcassidy2000/math/commit/862294e6bde01627af77977544c33824b06f1a19) computes the unique odd cycle on C3 using OCF. The preceding [S10 triangle-packing theorem](https://github.com/eliottcassidy2000/each-problem/commit/0ee6b8982a408bba60abc1ac32a286c164ea0073) proves the first two values 3^k and 5*3^(k-1) when a spare site is available. When the k disjoint triangles cover all 3k sites, that second value is impossible. Here is the exact replacement.

## Theorem
Let n=3k, k>=2, and suppose the tournament has a perfect directed-triangle packing. Then
```
H(T)=3^k, or H(T)>=17*3^(k-2).
```
Both values are attained. The minimum is exactly the ordered join of k triangles. The second value is exactly the ordered join of k-2 triangles and a strong six-vertex component made of two uniformly joined triangles with precisely one cross arc reversed. This six-vertex core is unique up to isomorphism. Consequently the first rung has one isomorphism class, and the second rung has k-1 isomorphism classes (position of the six-site block).

## Proof
The first rung and equality classification follow from S10. If any nonchosen directed triangle occurs, it must meet either two or three of the chosen triples: no outside site exists, and a cycle entirely in one chosen triple is the same directed triangle. If two chosen triple blocks have nonuniform cross arcs, restrict to their union. An exact local six-site bank of 512 cross orientations (below) gives minimum H=17 among nonuniform cross patterns. Multiplying by 3^(k-2) on the other disjoint triples gives the claimed lower bound using [the constructive path-merge inequality](https://github.com/eliottcassidy2000/each-problem/commit/d6956226b28df1efc6ca1c36499e7a1536c917f0).

If all pairwise cross arcs are uniform, any new directed triangle must meet three distinct blocks whose quotient directions form a directed triangle. Every one of the 27 choices of one site from each then forms a directed triangle, besides the three original ones. The odd-cycle packing formula gives H>=1+2*30=61>17*3=51 on that nine-site union. Multiplying by the remaining 3^(k-3) gives a strict inequality, so equality at the second rung requires a nonuniform two-triple pair.

The local bank shows precisely 18 of its 512 cross patterns have H=17: those differing from one uniform orientation by exactly one arc, i.e. masks of weight one or eight. All are isomorphic: rotate each oriented triple to choose the exceptional endpoints, and exchange block roles to select the majority direction. They are strong because a forward block crossing and a return edge connect both strong triples. If H(T)=17*3^(k-2), partition T into this six-site core and the other k-2 triples. Product equality in the odd-cycle formula holds iff no crossing odd cycle exists (any such cycle adds a strictly positive packing term). The named triangle-overlap SCC theorem in S1 then forces exactly these SCCs. Conversely the ordered join of these blocks yields that H and contains the original perfect packing. Intrinsic SCC order proves the class counts.

The local H=17 core can also be calculated directly with a single-return arc. Besides the two original triangles, a crossing odd cycle contains a path of 1,2,3 vertices in each shore, with its marked endpoint fixed. An odd total size occurs in exactly the four choices (1,2),(2,1),(2,3),(3,2). Hence six odd cycles and exactly one disjoint pair (the original two triangles), giving 1+2*6+4=17.

## Independent local six-site check
Fix arcs 0->1->2->0 and 3->4->5->3. Enumerate all 512 binary choices of the nine cross arcs (bit 3i+j indicates i->3+j). Count Hamilton paths by subset-terminal dynamic programming:
```
dp[1<<i,i]=1
dp[S union {j},j] += dp[S,i] whenever i->j and j not in S
H=sum_i dp[all,i].
```
Exactly two uniform masks have H=9; all other masks have H>=17. The H17 masks are
1, 2, 4, 8, 16, 32, 64, 128, 255, 256, 383, 447, 479, 495, 503, 507, 509, 510.
This verifies the local lemma exhaustively and the general theorem is independent of n.

## Crosswalk
- [S10 spare-site second rung](https://github.com/eliottcassidy2000/each-problem/commit/0ee6b8982a408bba60abc1ac32a286c164ea0073): the finite-site restriction changes the extremal nontrivial SCC from a four-site core to a six-site core.
- [S2 exact two-triangle cross bank](https://github.com/eliottcassidy2000/each-problem/commit/6c077198661d2919a2c645a66b9099d0bba388db): literal cross edges, not just alpha arithmetic, identify the extremizer.
- [SCC triangle-overlap graph](https://github.com/eliottcassidy2000/each-problem/commit/06fbf611f6c6c47a05ad5343ee792693fff3f711) makes product equality a structural statement.
- [Weil single-return packing family](https://github.com/eliottcassidy2000/each-problem/commit/5ca1fb7079976989fe8ac4f92a9c8bd4d3f4654c) is the higher-order counterpart, where the single return pierces more than two blocks.

Status: exact first and second conditional Hamilton rungs and isomorphism class count at perfect triangle-packing order. Not unrestricted H-spectrum or Chan-Pak.
