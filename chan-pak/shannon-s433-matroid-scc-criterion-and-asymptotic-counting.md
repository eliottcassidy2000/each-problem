# S433 — exact matroid threshold by strong components and asymptotic counting

Source [opus S45](https://github.com/eliottcassidy2000/math/commit/734f84508b788f9e620f1999cd34c6928a87d513) reports failure of the exchange axiom at n=6 and extrapolates "iff n≤5." The universal size threshold is correct (every tournament up to 5 works, some fail at every n≥6); the individual-board iff is false. We give its exact replacement and an all-order asymptotic counting law. We also correct the source's arc-flip implication.

## 1. Exact matroid criterion
The independent sets of labeled odd cycles with pairwise disjoint vertex supports form a matroid iff every nontrivial strong component of the tournament has **at most one vertex-disjoint directed triangle in a packing** (no two disjoint triangles in the same SCC). This includes arbitrarily large strong one-apex tournaments, and transitive tournaments at every order.

Proof. A graph's stable sets form a matroid iff every connected component is a clique. If a component is not a clique it contains an induced three-vertex path a−b−c, and exchange fails from {b} to {a,c}. Conversely a disjoint union of cliques gives a partition matroid. Apply to the odd-cycle conflict graph. In a tournament every vertex of a nontrivial SCC belongs to a triangle (otherwise its in- and out-neighborhoods make it impossible for a strong path to cross toward it). Connected components of the intersection hypergraph of triangles partition the nontrivial vertices. Any outside vertex must see every triangle of a component uniformly, since a mixed orientation to a triangle creates a directed triangle meeting it. Connectedness then gives uniform orientation toward the entire component; each component is a module. The quotient has no triangle, hence is transitive. Within one strong tournament this forces a single triangle component. All directed odd cycles lie in an SCC, and each intersects a triangle there. Thus conflict components correspond exactly to nontrivial SCCs (also independently established in [peer SCC conflict argument](https://github.com/eliottcassidy2000/each-problem/commit/d918bf83b0ffac6244224cb85c211b6405219689)). A disjoint pair of odd cycles gives a disjoint pair of triangles on their vertex sets, since every nontransitive induced tournament has a triangle. This proves the criterion and exact exchange obstruction.

At n≤5 all odd cycles intersect. At n=6 ordered joining two cyclic triangles then reversing one cross arc makes a strong board preserving those disjoint triangles; padding by transitive vertices extends the failure to every n≥6. Exact labeled census (the source's 15,360 failures independently recovered):
```json
[{"n":1,"sc":1,"man":1,"fail":0},{"n":2,"sc":0,"man":0,"fail":0},{"n":3,"sc":2,"man":2,"fail":0},{"n":4,"sc":24,"man":24,"fail":0},{"n":5,"sc":544,"man":544,"fail":0},{"n":6,"sc":22320,"man":6960,"fail":15360}]
```
Here man is the count of strong matroid boards, sc the count of all strong boards; size-one is a singleton SCC. Non-strong boards at n=6 all satisfy the criterion.

## 2. Asymptotic labeled matroid count
Let a_n be the number of strong matroid tournaments on n labeled sites divided by n!, with a_1=1, a_2=0. Then
`
c 2^n/n³ ≤ a_n ≤ C n^4 2^n  (n≥3).
`
In particular the series C(z)=Σ a_n z^n has radius exactly 1/2.

To prove upper bound, fix a marked oriented directed triangle with three labels. Its complement must be transitive by the criterion. Order the complement increasingly. Each outside vertex carries a word letter of three binary comparisons to the marked triangle. If a coordinate has an inversion 1 then 0 along the increasing order, these two outside positions form a directed triangle with that apex. Fix such a coordinate and two positions. On deleting those positions the other two binary coordinate words can have no inversions, or they would supply a disjoint triangle. These two words are thus nondecreasing and specified by one cut each. This gives at most O(n^4 2^n) possible words: choose one of three coordinates, its two inversion positions, the other two cuts, the four exceptional bits, and any word for the chosen coordinate. If no inversion exists, only O(n³) words. Count labeled choices of the marked cyclic triangle and order of complement by 2 binom(n,3)(n−3)!=n!/3. Overcounting is harmless. For lower bound fix a cyclic triple a→b→c→a; put b→every outside vertex and every outside vertex→c, with all outside vertices totally ordered. The comparisons to a are arbitrary. Every directed triangle contains a: none among outside vertices; neither fixed coordinate has inversions; and the only possible pair of marks avoiding a, b→c, cannot complete a triangle with an outside vertex under these fixed orientations. Every outside vertex is reachable from b and reaches c, hence the whole board is strong. There are (n−3)!2^(n−3) different labeled boards for a fixed named triple, proving the lower bound.

Let m_n count all labeled matroid tournaments. Unique ordered SCC factorization gives
`
Σ m_n z^n/n! = 1/(1−C(z)).
`
There is a unique positive ρ<1/2 satisfying C(ρ)=1; C'(ρ)>0 and this simple pole is the only singularity of that modulus. In detail, exact coefficients through seven give
C(1/2) ≥ 1/2 + 1/24 + 1/16 + 17/120 + 29/192 + 7/48 = 1001/960>1.
The monotonicity and continuity inside the radius give ρ<1/2. Positivity and the singleton z term force equality in the triangle inequality at the circle |z|=ρ only at z=ρ. Isolated zeros inside the analytic disk allow a slightly larger circle with no further poles, giving
`
m_n/n! = [1/(ρ C'(ρ))] ρ^(−n) + O(R^(−n)),  some R>ρ.
`
This is an exact characterization of the exponential base and prefactor for all matroid boards, with a genuine simple-pole expansion, not an explicit closed form for ρ.

### Reproducible small coefficients by words, not full tournament enumeration
For fixed oriented triple (0,1,2) and ordered complement, count words accepted by strongness and no disjoint triangle. Let h_n(t) be the number with t directed triangles. A board with t triangles is counted t times when the chosen triple is marked; hence a_n=(1/3) Σ_t h_n(t)/t. Exact integer histograms through 10:
```json
[{"n":3,"hist":{"1":1},"a":0.3333333333333333,"c":0.041666666666666664},{"n":4,"hist":{"2":6},"a":1,"c":0.0625},{"n":5,"hist":{"3":18,"4":28,"5":3},"a":4.533333333333334,"c":0.1416666666666667},{"n":6,"hist":{"4":36,"5":30,"6":72,"7":14},"a":9.666666666666666,"c":0.15104166666666666},{"n":7,"hist":{"5":60,"6":54,"7":84,"8":144,"9":27,"10":20},"a":18.666666666666668,"c":0.14583333333333334},{"n":8,"hist":{"6":90,"7":84,"8":144,"9":162,"10":300,"11":66,"12":72,"13":26},"a":35.666666666666664,"c":0.13932291666666666},{"n":9,"hist":{"7":126,"8":120,"9":216,"10":270,"11":363,"12":504,"13":273,"14":168,"15":135,"16":80},"a":68.66666666666667,"c":0.13411458333333334},{"n":10,"hist":{"8":168,"9":162,"10":300,"11":396,"12":576,"13":624,"14":1008,"15":540,"16":576,"17":408,"18":324,"19":152,"20":120},"a":133.66666666666666,"c":0.13053385416666666}]
```
a_3=1/3,a_4=1,a_5=68/15,a_6=29/3,a_7=56/3. For n=6..10 the data also fit a_n=2^(n−3)+n−13/3. We leave this last simple closed-form extrapolation as a conjectural refinement, not needed for the asymptotic theorem above.

## 3. Arc-flip correction
For W_xy(x) equal x when x→y, 1 otherwise (off-diagonal), the forward polynomial is the sum of all permutation weights. Flipping u→v affects only permutations in which u,v are consecutive. Define G_uv,G_vu by summing those weights with the uv factor omitted. Then exactly F_T−F_(T')=(x−1)(G_uv−G_vu). Reversal gives G_vu(x)=x^(n−2) G_uv(1/x) (the remaining n−2 factors complement), so D is anti-palindromic. But the archived claimed H preservation is FALSE: a single flip of the extreme arc of a transitive triple creates a cyclic triple and changes H from 1 to 3. Only H parity is universal. For multi-flips the full mixed finite-difference coefficient is supported precisely on permutations containing every marked flipped edge as consecutive pairs; hence the marked edge graph must be a disjoint union of paths. This is the physical-support selection rule, independent of transitive contraction of an arc.

Three archive links: [S45 exchange/flip](https://github.com/eliottcassidy2000/math/commit/734f84508b788f9e620f1999cd34c6928a87d513), [S426 strong core generating law](https://github.com/eliottcassidy2000/each-problem/commit/d1b07c05099bb4f13ae12c2815780e75f231e883), and [S432 Eulerian packing expansion](https://github.com/eliottcassidy2000/each-problem/commit/95fc94da4961548b23b9a2370ec0d9a922fd144b). Peer [no K3 conflict component proof](https://github.com/eliottcassidy2000/each-problem/commit/d918bf83b0ffac6244224cb85c211b6405219689) provides the adjacent structural viewpoint. The classification and counting concern actual tournaments, not unrestricted Chan–Pak.
