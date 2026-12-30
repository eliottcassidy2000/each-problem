# Oracle S2 transfer: a four-card reconstruction theorem on H=17 and H=19

**Scope.** This is an exact finite-core/all-order reconstruction theorem, not a proof of unrestricted Chan–Pak. Here H is the directed Hamilton path count. Historical source: [Oracle S2, 2026-05-31](https://github.com/eliottcassidy2000/math/commit/2a5aa98ff5692805ef5c0fc2b474ac8d32e0f84f). The preceding [S1 exhaustive odd-cycle core audit](https://github.com/eliottcassidy2000/each-problem/commit/6d2417bfe6711058bcdba3bcb5fd7a6837512041) supplies the complete small-height census; the class-count/non-self-converse observations themselves are not claimed new. The new result is the exact deck reconstruction and the simultaneous failure of the scalar H-deck.

## Theorem

For each n≥6, the complete (unlabelled, multiplicity-counted) four-vertex induced-subtournament deck distinguishes all tournaments of order n with H in {17,19}, up to isomorphism. The three-deck does not distinguish the classes within either height. Even the full family of scalar H-decks at every cardinality fails to distinguish padding positions, and at H=19 it distinguishes none of the 2(n−5) classes.

## Core proof

H is multiplicative under ordered strong-component composition: a Hamilton path must visit components in their forced order. For prime height 17 or 19, precisely one nontrivial component has that height; the remaining components are singletons (every nontrivial strong tournament has a directed triangle and at least three Hamilton paths). By the strong-tournament lower bound and the exhaustive S1 census, the nontrivial components are precisely these four six-vertex cores. The table lists outgoing bit masks by vertex from 0 to 5 (bit j means arc i→j).

| Core | H | Row masks | TT4 | C3+sink | strong4 | source+C3 | c3 |
|---|---:|---|---:|---:|---:|---:|---:|
| A | 17 | 32,1,3,7,15,30 | 9 | 0 | 6 | 0 | 4 |
| B | 17 | 38,8,2,5,15,30 | 6 | 3 | 3 | 3 | 4 |
| C | 19 | 40,1,3,6,15,30 | 6 | 1 | 6 | 2 | 5 |
| D | 19 | 52,1,2,7,14,30 | 6 | 2 | 6 | 1 | 5 |

A and B are self-converse; C and D are converses. All four are rigid. A direct census of the 32768 six-vertex labeled masks yields 720 labelings of each, with the representatives above. Strong cores of any other size cannot occur by the S1 audit (which uses [Busch's lower bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) and the [odd-cycle formula](https://arxiv.org/abs/2307.05569)).

Consequently every tournament in the theorem is uniquely TT_a ⊕ K ⊕ TT_b with a+b=n−6. In particular each height has 2(n−5) classes. The three-deck reads c3, hence separates heights but not the two cores or padding positions.

A strong four-card never contains a padding vertex, so its multiplicity distinguishes A from B. Define D4 as the number of source+C3 cards minus the number of C3+sink cards. Every triangle is inside K, and every padding vertex contributes once for every such triangle with sign +1 on the left and −1 on the right. Thus
D4(T)=D4(K)+c3(K)(a−b).
At H=17 the intrinsic difference is zero and c3=4; at H=19 it is ±1 and c3=5. The latter residue modulo five determines chirality. In either case a−b is now known, and together with a+b=n−6 this recovers a and b. This proves the reconstruction claim.

## Scalar H-deck obstruction

Let D_{K,j}(z)=Σ_{|S|=j} z^{H(K[S])}, including the empty board H=1. Then the corresponding polynomial at card size k for T is
D_{T,k}(z)=Σ_{j=0}^{min(k,6)} binom(n−6,k−j) D_{K,j}(z).
Indeed all chosen padding vertices must appear at their forced ends. This loses the split a,b even if every cardinality is read. C and D also have identical scalar decks, by reversal of every path, so both families of padding are invisible at height 19. A and B differ in their four-card H distributions (the strong four-card has H=5 and the source/sink triangle cards H=3).

## Reproducible finite checks

Enumerate the 15 unordered pairs on six labeled vertices, setting each arc independently. For each mask compute reachability by repeated union of outgoing neighbors, rejecting nonstrong masks. Count Hamilton paths by the recursion h({v},v)=1 and h(S,v)=Σ_{u∈S\{v},u→v} h(S\{v},u). Retain height 17 or 19. Canonicalize retained masks by minimizing the lexicographic 15-bit arc word over all 720 vertex orders. The resulting classes have the row masks above and 720 labeled boards each. For each representative, examine all 15 four-subsets, count cyclic triples, and classify as TT4, C3+sink, strong4, or source+C3 by the induced scores; these four types are exhaustive. Reversing each arc and canonicalizing verifies the converse claims. The three- and four-card reconstruction argument is independent of the computer after the finite core table.

The older [consecutive-vertex deck analysis](https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c) distinguishes the entire deck from a scalar weighted read. Here the signed source/sink difference is the decisive extra register: a local witness determines two arbitrarily long transitive tails.
