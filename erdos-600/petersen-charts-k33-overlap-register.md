# The Petersen charts have a K3,3 overlap register

Start from the [six Petersen charts on the ten balanced binary splits](https://github.com/eliottcassidy2000/math/commit/74c920b2f1801d693a867241c47e8cacf561946). For each edge of the ambient K10, label it by the unordered pair of chart marks containing it. At a split A|B the nine incident edges have the nine distinct labels {a,b} with a∈A and b∈B. Thus the local label graph at **every** vertex of the merged chart is K3,3, on the six physical route marks. The K10 has Petersen charts and K3,3 local overlap labels at the same time; these track different adjacency relations.

Proof: choose a∈A as marked chart. A neighbor in that Petersen chart is a triple containing a whose companion pair lies in B. Its omitted point b of B is exactly the second chart mark: on taking complements, the complementary triples meet at b. Conversely each (a,b) constructs a unique neighbor. This also recovers the three-edge matching shared by any two charts.

## Exact decoding from pair-of-chart totals

Assign a weight x_v to each of the ten balanced splits (e.g. a multiplicity across local return instances). For each of the fifteen pairs of marks ab, record y_ab as the sum of weights of splits separating a,b. This is the natural sum at the endpoints of the three edges in the shared chart matching; each of the six vertices incident to that matching is counted once. In contrast one-mark total weights cannot separate splits: every split belongs to every chart.

Let M be the 10×15 cut incidence matrix, so y=Mᵀx. Distinct 3+3 splits have refinement cell sizes 1,2,2,1 up to ordering. They share 1·1+2·2=5 cut edges; each cut has size 9. Consequently MMᵀ=4I+5J. With T=Σ_v x_v, exact reconstruction is

    T=(Σ_ab y_ab)/9,
    x_v=(Σ_(ab separated by v) y_ab − 5T)/4.

In particular centered differences have squared norm multiplied by exactly four. This is a tight-frame decoding on centered weights, not merely an injectivity or generic-rank argument.

The characteristic behavior makes the choice of register matter. For odd primes other than 3, the Gram matrix is invertible (eigenvalues 4 and 54). In characteristic 3 its only possible kernel is the constant vector, which actually vanishes under Mᵀ because each edge occurs in six splits. Keeping T restores full rank there because 10=1 mod 3. In characteristic 2 every row is the binary cut vector of its triple. The rows span the full five-dimensional cut space of K6: differences of triple cuts sharing two marks yield every duad cut, spanning the four-dimensional even-side subspace, and one odd-side cut supplies the fifth. Thus the fifteen totals lose exactly five directions modulo two. The orthogonal projection is an integer/rational statement and cannot simply be read mod two.

This decodes histograms of the local balanced traps, not the positions of those traps across the affine-polar host. It provides a cross-chart register with an exact small-prime defect to combine with the global transport equations.