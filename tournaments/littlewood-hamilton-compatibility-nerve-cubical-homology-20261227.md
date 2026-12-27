# Transfer 946 — The path-compatibility nerve is a literal cubical complex, but its topology is not the OCR numerator

Source [Kind-Pasteur March 21 S16d](https://github.com/eliottcassidy2000/math/commit/e2b8f2fd09715bbb46f0fc8f9ac76a7cc23f109d) gives the correct permutation-overlap formula and speculates that its numerator might be an Euler characteristic or Betti number of a complex of compatible Hamilton orders. Here is a canonical realization of that complex, all-order connectivity and Euler identities, and exact integral homology through five sites. The numerical prime interpretation fails already on five sites.

## 1. The actual nerve

Let M=binom(n,2). In the orientation cube [0,1]^M, a permutation P of the n sites specifies the n−1 pair coordinates needed for its directed Hamilton path. Let F_P be the closed face obtained by fixing those coordinates to their required endpoints. Put X_n=union_P F_P, a cubical subcomplex of the boundary for n≥2. Thus a cubical cell belongs precisely when the directed arcs corresponding to its already-fixed coordinates contain a spanning directed path. All vertices belong by the elementary Hamilton-path property of tournaments.

A family of paths is simultaneously realizable exactly when no pair requires opposite orientations of one edge. Pairwise compatibility is sufficient (each coordinate only needs one consistent endpoint). All nonempty finite intersections of F_P are faces and contractible. The finite subcomplex nerve lemma therefore identifies X_n up to homotopy with the archive's clique complex K_n on permutations, joining two precisely when their consecutive directed requirements are compatible. It is unnecessary to build a simplex on thousands of order vertices: the cubical model has at most 3^M cells.

The reversal involution P→reverse(P) acts by the antipodal coordinate map of the cube. For n≥2 this action on X_n is free because its only ambient fixed point is the all-half center, not in X_n. Every face has at least one fixed coordinate, so no cell is stabilized. In particular χ(X_n) is even and χ(X_n/C2)=χ(X_n)/2 for every n≥2.

**Connectivity theorem:** X_n and K_n are connected for every n≥4. The compatibility graph is a Cayley graph on S_n by relabeling. From the identity list, rotation by one position is compatible for n≥3 (the new closing arc does not reverse any reference edge), and the transposition of first and last positions is compatible for n≥4: both new directed contacts span at least two reference positions. Conjugating that transposition by rotations generates every adjacent transposition, hence the whole group. In fact for n≥8 any transposition of positions at distance at least three is a legal move; if two positions are closer, choose a third position at distance at least three from both (the forbidden intervals cover at most seven positions) and use three such swaps. The compatibility graph diameter is at most 3(n−1) for n≥8, by the standard decomposition into at most n−1 transpositions. At n=2 there are two disjoint points; at n=3 there are two contractible components, each a three-edge star in the cube.

## 2. The complete pair-overlap polynomial counts weighted cubes, not their homology

For a cell C let h(C) count the full Hamilton orders using only C's fixed arcs. For r≥1 define the moment-cell polynomial J_r(z)=Σ_C h(C)^r z^dim(C), summing over X_n. Expanding h(C)^r counts ordered r-tuples of compatible orders whose common face contains C. A d-dimensional face has cubical face polynomial (2+z)^d. Hence exactly
```
J_r(z) = Σ_(compatible ordered r-tuples) (2+z)^(M−number of distinct prescribed pairs).
J_1(z) = n! (2+z)^(M−n+1)
J_2(z) = n! (2+z)^(M−2(n−1)) F_n(2+z,0)
```
where F_n(x,y) is the [bivariate agreement/conflict polynomial](https://github.com/eliottcassidy2000/each-problem/commit/5e608353e37c2e2a37b07a99c3444481d57edb2b), fixing one reference order. The potentially negative exponent at tiny n cancels because a compatible pair cannot prescribe more than M distinct pairs.

At z=0 the second moment is precisely the sum of H(T)^2 over full tournaments, and F_n(2,0) yields the archive's weighted numerator. At z=−1 the dimension weight is lost: each nonempty intersection contributes one, so J_2(−1)=n!F_n(1,0). It counts ordered compatible pairs, not the Euler characteristic of the entire nerve. The ordinary Euler characteristic depends on all higher joint intersections; in inclusion–exclusion,
```
χ(X_n) = Σ_(nonempty compatible sets S) (−1)^(|S|−1).
```
One further interpretation keeps the actual multiplicity layers: X_(n,j) is the subcomplex of faces with h(C)≥j. Summation over j gives Σ_j χ(X_(n,j))=J_1(−1)=n!, and Σ_j(2j−1)χ(X_(n,j))=J_2(−1)=n!F_n(1,0). These are exact Euler relations, but the weighted vertex variance is a different evaluation. The one-direction succession-avoidance count itself follows from selecting j reference edges and compressing them, giving F_n(1,0)=Σ_j (−1)^j binom(n−1,j)(n−j)!; this is the familiar derangement-related sequence. No irreducibility claim about probability numerators follows.

## 3. Integral topology census

The cubical cell counts by dimension and Euler characteristics are:
```
n=2: 2                                  χ=2
n=3: 8,6                                χ=2
n=4: 64,156,126,24                       χ=10
n=5: 1024,4840,9750,10160,5400,1344,120   χ=−50
n=6: 32768,242520,826800,1699350,2295600,2077068,
     1239900,472800,109440,13800,720      χ=−310
```
For n=2..5 all boundary cancellations use integral unit pivots. The cubical integral homology is therefore free, with nonzero ranks:
```
n=2: β0=2
n=3: β0=2
n=4: β0=1, β2=9
n=5: β0=1, β3=51
```
In particular at n=5 the cleared CV² numerator is 19, while χ=−50 and the only positive-degree Betti number is 51. Neither literal Euler characteristic nor Betti number equals the source's 19. This is not tournament path homology: the vertices of the nerve are spanning orders, and a face records simultaneous realizability.

The free antipodal quotient has an additional integral torsion class. Over F2 its Betti vectors are (1,1,5,0) at four sites and (1,1,1,26,0,0,0) at five sites. Over Q by finite covering transfer and Euler characteristic its positive ranks are rank H2=4 at four sites and rank H3=26 at five sites, with all others zero. Since the cover is connected and H1(X)=0 at these orders, the fundamental-group extension by C2 abelianizes to H1(X/C2)=Z/2. (The kernel's abelianization is zero, hence the commutator subgroup of the total group equals the kernel.) Any further quotient torsion must be killed by 2, by applying transfer into the torsion-free homology of X. The F2 ranks and the universal coefficient theorem therefore rule out every additional torsion group. The integral groups are
```
n=4: H0=Z, H1=Z/2, H2=Z^4
n=5: H0=Z, H1=Z/2, H3=Z^26
```
and zero otherwise. Thus quotienting by an actual converse symmetry introduces a real order-two topological line even though the covering homology has no torsion. No homology claim is made for order six beyond its exact Euler characteristic.

## 4. Reproduction certificate

Use ternary code c=Σ t_i 3^i, lexicographic unordered pairs, t=0 free, t=1 smaller→larger, t=2 larger→smaller. For each of n! paths fix its n−1 required digits; enumerate all assignments of the remaining digits and mark their union. Count by number of zero digits. The face boundary in increasing free-coordinate order is the alternating sum of replacing a zero by 2 minus replacing it by 1. For n=6 this enumerates 720·3^10 cells before deduplication, i.e. 42,515,280 marked emissions.

For integral replay, process dimensions ascending, cells in ascending ternary code. Within dimension, process columns in that same order. Restrict boundary rows to surviving names from previous chain cancellation. Repeatedly cancel the lowest nonzero row using its stored pivot column, normalizing a new pivot to +1. If the column vanishes, preserve its original cell name for the next dimension. A unit pivot contracts one generator of the domain and one of the target; because the pivot columns are independent and the remaining transformed boundaries zero, projection onto the remaining original column names identifies the kernel integrally. This justifies restricting the next boundary matrix to those names. Every lowest new pivot has absolute value one; largest intermediate coefficient is three (at n=5). The integral ranks of successive positive boundaries:
```
n=3: 6
n=4: 63,93,24
n=5: 1023,3817,5933,4176,1224,120
```
An independent binary boundary reduction agrees. For the quotient choose min(c,opposite(c)) with opposite swapping each nonzero digit 1↔2, retaining zero. For F2 simply project each boundary face to its canonical orbit representative and reduce. Positive boundary ranks of quotient:
```
n=4: 31,46,12
n=5: 511,1908,2966,2088,612,60
```
These reproduce all stated ranks by f_d−rank ∂d−rank ∂_(d+1).

## 5. Connections and remaining question

Three archived lenses: [neutral cubical topology atlas](https://github.com/eliottcassidy2000/math/commit/899b6d6cd664ec81bafc430d7263d2318e27f05b) keeps allowed cells instead of only a numerical level; [Witt support-nerve versus comparison budget](https://github.com/eliottcassidy2000/math/commit/857f6b31193ecd0b7799c7f06c89d4e250d8ecea) separates topology from information count; [signed-selection pseudoforest Euler law](https://github.com/eliottcassidy2000/math/commit/8df5577e82de2924c43e734308216679c05a111c) retains alternating weights. Hadamard's [strong score-fiber tensor transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798348141421669) counts repeated marked moments instead of multiplying separate scalar estimates; J_r has the same requirement in its literal shared-face model. The next structural question is the homotopy or homology pattern of X_n after order five, especially whether the first converse-quotient torsion remains the only torsion or new classes appear. No inference about Chan–Pak, general tournament homology, or phase variance from the topology has been made.
