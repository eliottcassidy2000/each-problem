# S137 transfer: exact pair-codegree failure and the joint named-score repair
Source https://github.com/eliottcassidy2000/math/commit/c1a39f05c414c945ef768e02c4f1a0f6ac0f0233 .
Here lambda_ab is the number of cyclic triples through unordered pair {a,b}. This is a symmetric named edge register. A finite tournament invariant is measurable in the full discrete sigma algebra; "not determined by lambda" means nonmeasurability only with respect to the coarser finite partition, not a Vitali nonmeasurable set on the real line.

**Exact all-order invariant:** lambda determines the number d33 of disjoint directed triangle pairs:
let t=(1/3)Σ_edges lambda_e, r_v=(1/2)Σ_{e∋v} lambda_e. Then
d33=binom(t,2)−Σ_v binom(r_v,2)+Σ_e binom(lambda_e,2).
Two distinct triples intersect in zero, one or two sites. The middle sum counts single intersections once, double intersections twice; the last sum counts double intersections once. Thus the putative second independent channel delta d33 is identically zero in every lambda-preserving move, including at order seven. At n=7, if c5 is fixed, the whole H difference is exactly 2 delta c7. At order eight d35 is an additional independent term.

## Sharp finite boundary and marked repair
All labeled boards through n6: numbers of distinct named lambda keys at n=3,4,5,6 =2,11,208,8143, all H-pure. At order seven, complete 456-class enumeration yields 244 lambda-isomorphism buckets with exactly two H-mixed buckets. Here are two named pairs (out-neighbor bitmasks, physical labels 0..6):
A=[62,48,26,98,104,68,7], H111, c3,c5,c7=(11,23,9), d33=6;
B=[62,28,48,68,104,74,7], H109, c3,c5,c7=(11,23,8), d33=6.
C=[96,45,73,49,71,20,42], H141, c3,c5,c7=(12,30,14), d33=7;
D=[76,45,96,20,71,25,42], H143, c3,c5,c7=(12,30,15), d33=7.
A,B have literally equal lambda matrices; likewise C,D. Sorted scores also agree within each pair, but the *named* scores at the same sites are different.

At seven, in the two mixed lambda-isomorphism buckets, no relabeling simultaneously matches lambda and the score vector between different H. Thus adding the named score vector repairs H at every n≤7. At order eight, all 6880 classes checked: lambda alone gives 3299 isomorphism buckets with 24 H-mixed buckets; adding sorted score multiset gives 5786 buckets with 42 mixed (a mixed bucket may split into several mixed ones); the fully joint named (lambda,d) register gives exactly 6880 buckets, one per tournament isomorphism class. Thus the joint register reconstructs the ordinary isomorphism class at eight, far beyond H, whereas a sorted score bank loses the matching between sites. This is exact finite sufficiency, not an all-order theorem.

Replay: use the full classes from 456 seven-vertex reps and 6880 eight-vertex reps (all one-apex extensions then score-block canonicalization). Compute lambda by directed triple test, score by row sums, H via subset DP. For lambda isomorphism, partition vertices by the sorted multiset of their lambda-row entries, and minimize the upper-triangular lambda string across permutations within equal row signatures after sorting signature blocks. For joint isomorphism include named outdegree in each row signature, then encode ordered score entries followed by upper triangle of lambda. Equal canonical keys are equivalent exactly under the required simultaneous relabeling. Sorted-score version appends the sorted degree list to the lambda-only key. At n7 specifically test all permutations of the boards in the two H-mixed buckets for matched scores and lambda; none across unequal H. No numeric float arithmetic needed.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2 (outdegree vs inclusion), https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5 (hidden simplex), https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e (mandatory triangle coefficient). Peer https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50 demonstrates a different unmarked incidence collision; proper score-to-site gluing is essential here. No unrestricted Chan–Pak proof.
