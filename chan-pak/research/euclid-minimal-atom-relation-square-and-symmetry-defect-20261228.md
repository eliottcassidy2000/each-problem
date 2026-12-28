# Minimal Chan–Pak atom relations form a square, but not a natural grid

Conversation pass 32, chunk 108. The archive already classifies the numerical candidate monoid atoms and ten rewriting schemas, catenary degree 5, delta set {1,2,3}, and elasticity 5/2. This note does NOT claim these prior results as new. The contribution is the exact indispensability/minimal presentation theorem for every finite prime bank, and its permutation-character obstruction to a natural blue-square identification.

Let P be a finite set of t primes ≥5 distinct from 7. In the abstract candidate monoid of odd positive integers except 7,21, restricted to prime support {3,7}∪P, put A=3, C=49, D=343, E=63, B_p=7p, with each p as its own ordinary atom. There are 2t+4 atoms. This is an abstract numerical monoid; no assumption of complete Chan–Pak realization is being used.

## 1. Every prior rewrite instance is indispensable

The inherited ten schemas form the following eleven rows when the unordered double-pair case is split into its diagonal/off-diagonal parts:

| Relation | Multiplicity | Distance (cancel common atoms, max remaining length) |
|---|---:|---:|
| E² = C A⁴ | 1 | 5 |
| EC = D A² | 1 | 3 |
| ED = C² A² | 1 | 4 |
| D² = C³ | 1 | 3 |
| B_p C = D p | t | 2 |
| B_p D = C² p | t | 3 |
| B_p E = C A² p | t | 4 |
| B_p A² = E p | t | 3 |
| B_p² = C p² | t | 3 |
| B_p B_q = C p q, p<q | binom(t,2) | 3 |
| B_p q = B_q p, p<q | binom(t,2) | 2 |

For each displayed value there are exactly the two displayed factorizations, and they have no common atom. This can be checked algebraically uniformly: the only atoms involving 7 are C,D,E,B_p, consuming respectively 2,3,1,1 copies. At any one of these target values, write the usual prime exponents. The exponents of 3 and of each p bound E and B_p separately, and the remaining 7 exponent must be 2x+3y, with x,y nonnegative. Substitution in each of the eleven rows leaves exactly the two written choices. For instance E² has target exponents (v3,v7)=(4,2), so E can occur either 2 or 0 times: one remaining 7 could not be consumed by C,D or a B_p. For B_p E, the 7 exponent is 2, the 3 exponent is 2 and the p exponent is 1, so the only ways consume either C or both singles. For D² the 7 exponent six has exactly the solutions (x,y)=(3,0),(0,2). All other rows follow by the same constraints.

In any relation presentation generating the full equality congruence, the two factorizations at each such value must be connected by a sequence of rewrites. There are only two vertices in their fiber, so some step must connect them directly. Such a step cannot use nonempty common context, because they are disjoint atom multisets. Therefore the literal relation itself is necessary. Distinct rows/indices yield distinct target values by prime exponent comparison. Conversely the inherited rewriting system is complete: pair singles are absorbed into C; C plus one single into D; D plus one single into C²; two D into C³. For a lone 7 choose E whenever two threes exist, otherwise the least p available, via the prime exchange rules. This reaches a unique canonical factorization.

It follows that every minimal presentation has precisely these binomials, up to side exchange. The number is
4+4t+t+2binom(t,2)=(t+2)².
The distance profile is
d=2: t(t+1)/2;
d=3: 2+2t+t(t+1)/2;
d=4: t+1;
d=5: 1.
These are counts of indispensable relations, NOT counts of arbitrary relations or catenary paths. The global lattice rank of the relation space is merely t+2 (number of atoms minus rank t+2 of prime exponent coordinates); the minimal congruence presentation is quadratic in that rank.

At t=3, the inherited ten-atom prime bank thus has exactly 25 necessary relation types, not just ten schemas. The numbers of atoms and relations echo n=2t+5's half-blue dimension (n−1)/2=t+2 and blue square ((n−1)/2)². This is cardinality only, with the following exact obstruction to equivariance.

## 2. Prime-label symmetry and the largest natural partial identification

The prime renaming group S_t acts on the relation set R and on the square grid G=(P∪{x,y})² with x,y fixed. This is the natural formal renaming of prime coordinates, not an assertion about exchanging physical prime values in tournaments.

A prime permutation π with f fixed primes and c2 2-cycles fixes exactly
|Fix_R(π)|=(f+2)²+2 c2,
whereas |Fix_G(π)|=(f+2)².
Indeed R consists of four fixed smooth relations, four copies of the t-point prime set (the four per-prime rows), one more t-point copy (the diagonals), and two copies of the unordered distinct-pair set (double products and exchange). A fixed unordered pair is either two fixed primes or the support of a 2-cycle. Thus the two counts differ exactly by the reported term.

Consequently a subgroup H≤S_t allows a full equivariant identification R≅G iff H has odd order. Necessity: if its order is even it contains an involution, which has a nonzero number of 2-cycles and hence different fixed counts. Sufficiency: under an odd-order group, no element can swap the two members of an unordered pair. The two-fold cover from ordered distinct pairs to unordered pairs therefore splits over every H orbit into two equivariantly isomorphic copies; choose one orientation of a representative and transport it through the group. All remaining orbits of R and G already match literally.

For the full S_t, the largest equivariant partial bijection for t≥2 has size exactly 5t+4. The common carriers are four fixed items and five t-point copies (grid: four special/prime rows or columns plus diagonal; relations: four per-prime rows plus diagonal). The unmatched carrier on G is the single transitive orbit of ordered distinct prime pairs of size t(t−1), while R has two transitive unordered-pair orbits of size t(t−1)/2. For t≥4 these orbit sizes cannot match any other orbit on the opposite side. At t=2 the latter are fixed singletons and at t=3 they are extra three-point orbits; they still do not create a matching for the ordered-pair orbit, and all the common carriers fit. Since invariant subsets are unions of full orbits, the bound is sharp. Thus the 25-element square at t=3 supports an 19-item full-S3 partial matching or a complete C3 matching; the six omitted elements are precisely the ordered-pair sector. This is a structural contrast to the actual tournament blue-reflection coordinates, which have their own action.

## Replay

Enumerated every candidate relation fiber for 0≤t≤7 (284 fibers) by nonnegative atom exponent recursion. Every one contains exactly two factorizations with disjoint supports. Checked the full prime-permutation character for all permutations up to t=7 (5914 checks). Counts:
| t | minimal relations | distance 2 | distance 3 | distance 4 | distance 5 |
|---:|---:|---:|---:|---:|---:|
|0|4|0|2|1|1|
|1|9|1|5|2|1|
|2|16|3|9|3|1|
|3|25|6|14|4|1|
|4|36|10|20|5|1|
|5|49|15|27|6|1|
|6|64|21|35|7|1|
|7|81|28|44|8|1|

## Prior and peer bridges

- [Ten rewrite schemas and normal forms](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/ordered_response_ten_20261103/NORMAL_FORMS.md): prior completeness, catenary and length set results. This note adds the indispensability of ALL literal instances and named permutation-character test.
- [Prime atoms and paired septuples](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/chanpak_prime_atoms_paired_septuples_20261202/README.md): gives the actual finite exceptions and separates the unproved prime and seven-times-prime lanes.
- [Session241 factorization provenance](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session241_prime_relations_20261110/provenance/README.md): ordered join preserves multiplication but not an arbitrary arithmetic factorization of a supplied tournament.
- Peer [120 tree-pair versus nonstar-tree symmetry defect](https://github.com/eliottcassidy2000/each-problem/commit/ae0e857358b7447d8ffa3fa019e3ed9ff13a4af9): same exact phenomenon of equal cardinality and a lost involution, here with all-size formula and a sharp odd-order criterion. No implication between the two carriers is assumed.

The open transfer is a physical tournament operation realizing these indispensable numerical relation types while retaining literal vertices and strong components. The result does not settle either infinite Chan–Pak atom lane or prove that the blue coordinate geometry is equivalent to numerical factoring.
