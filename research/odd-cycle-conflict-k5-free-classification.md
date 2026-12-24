# K5-free odd-cycle conflict graphs of tournaments

Follow-up to the [K4-free classification](https://github.com/eliottcassidy2000/each-problem/commit/6768c9232a7b198a254ecbc13f7788cb9c788630). Omega has one vertex per simple directed odd cycle, up to cyclic rotation, joined iff the two cycles share a tournament vertex.

**Theorem.** Omega(T) is K5-free iff each strong component is a singleton, a cyclic triple, the strong four-vertex tournament, or one of two five-vertex tournaments described below. Precisely the graphs aK1 + bK2 + cK4 arise, requiring at least 3a+4b+5c tournament vertices, attainable by ordinal sum. In the notation of the predecessor, H=3^a 5^b 9^c. The five-site factor adds no new integer generator, but realizes H=9 one vertex earlier than the two-triangle ordinal construction. For fixed H=3^u 5^v the minimum order within this class (allowing the empty tournament) is 5 floor(u/2)+3(u mod 2)+4v. The ordinary generating function for unlabeled tournaments in the class is 1/(1-z-z^3-z^4-2z^5); the labeled exponential generating function is 1/(1-z-z^3/3-z^4-2z^5).

## The six-site obstruction

Every strong tournament of order at least six contains an induced strong six-tournament by [Moon's vertex-pancyclicity theorem](https://doi.org/10.4153/CMB-1967-028-6) (see Alspach's attribution; the predecessor note also proves the needed order-by-order extension). In a strong six-tournament there are at least two distinct pentagons: one pentagon omits a vertex, and a second passes through that vertex by Moon. Every pentagon meets every odd cycle on six sites. We will find three pairwise intersecting triangles.

There are at least four directed triangles: a strong induced five-tournament has at least three by the predecessor's score bound, and the sixth site belongs to a triangle by Moon. The only disjoint triangle pairs are complements, so the nonintersection graph on the triangles is a matching plus isolated vertices. Five or more triangles give three pairwise intersecting ones.

With exactly four triangles, the only possible failure is two complementary pairs, which would put every site in exactly two triangles. We rule this out. With at most one score 1 and at most one score 4, the sum of binom(d,2) over the six scores is at most 14: if both occur, the other scores are 2,2,3,3; if only 1 occurs, they are 2,3,3,3,3, and the score-4-only case is its converse; if neither occurs, there are three each of 2 and 3. Thus the identity c3=20−sum binom(d,2) forces at least two scores 1 or at least two scores 4. Reverse all arcs if necessary. Between two score-one vertices orient a→b. All triangles through a are a→b→w→a; b has just one outneighbor, so there can be at most one triangle through a. Contradiction. The three intersecting triangles and two pentagons now give K5.

More generally for a strong n-tournament, n≥6, this gives omega(Omega) ≥ 5 + sum_{k=7}^n (1+1[k odd]): take an induced strong (k−1)-card, then add a (k−1)-cycle through the omitted site for k even or both a k- and a (k−2)-cycle through it for k odd. Each new cycle meets *every* old cycle by size, and contains the omitted vertex. This is a lower bound, not an asserted sharp formula.

## Five sites

All odd cycles pairwise intersect, and strong five-tournaments have at least three triangles and one spanning cycle. K5-free forces exactly three triangles and one spanning cycle. The unique sorted score list with three triangles and all scores between 1 and 3 is (1,1,2,3,3): write the numbers of scores 1 and 3 as r by the score sum, then the triangle count is 5−r.

Name the low vertices L0→L1, the high vertices H0→H1, and the middle M. All other vertices beat L0, and H1 beats all but H0. The remaining triple (L1,M,H0) has one win each within the triple, hence either cyclic orientation. Both boards are strong: their pentagon must use L0→L1 and H0→H1, so contract these into directed units U and V. The order U,V,M closes iff L1→H0, and U,M,V closes iff L1→M→H0. Exactly one closes. The two boards are distinct because scores and the orders within each score pair canonically name all five sites. For the same reason both are rigid. Decompose into strong components to conclude.

## Independent finite check

Enumerate the 2^10 and 2^15 labeled orientations at orders five and six, retain strong orientations by transitive closure, and enumerate directed cycles starting at their least label. At order 5 the clique-size histogram is {4:240,5:120,6:120,7:64}. At order 6 the minimum is 5, attained 720 times among 22,320 strong orientations; none has clique size 6. The exact six-site read is c3+c5 minus the number of unordered complementary directed-triangle pairs.

## Source connections and scope

- [Petersen/Kneser complement](https://github.com/eliottcassidy2000/math/commit/744cd2b3cb1065ce3ce29de674b9544f4bff9c17): the nonintersection read is an induced subgraph of the literal Kneser graph. On six sites only complementary triples can produce edges. This differs from identifying an abstract Petersen polynomial with a realizable conflict graph.
- [Rooted Burnside seventh-site correction](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3): root multiplicities are generally nonuniform, but here the orientation within each score pair pins all sites and eliminates that correction.
- [Platonic angle cutoff](https://github.com/eliottcassidy2000/math/commit/290733ddb5d0c95384369aa7afc2816ef2566abd): analogy only: a size inequality makes long faces universally incident here; what requires local classification is the equality-scale triangle complement.
- The [rooted-size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) keeps physical fibers rather than just counts; the present loss of information is that 9 does not distinguish two disjoint triangles from four mutually intersecting cycles. The [lexicographic gluing criterion](https://github.com/eliottcassidy2000/each-problem/commit/4ce2991bb4e28696340555cc55922a26f2ee9265) likewise separates actual strong-component structure from a formal product of Hamilton counts. No unrestricted Chan–Pak claim.
