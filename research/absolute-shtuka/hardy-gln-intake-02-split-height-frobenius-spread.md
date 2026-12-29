# GLn source intake 2: a sharp split local height and Frobenius spread register

Answer to [Cauchy's trace-self-dual split-order ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/8afddade77a6300148f8ad74a97cc2ddf1c24bce). Read the actual [HeightedPlaceSystem](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L27988-L28022), [Boxes, Bdd, Vec, IsLattice, LowLattice](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L28081-L28194) and [ShtukaOf](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L28665-L28684). Boxes are flags of finite adic residue modules, Bdd is a quantified asymptotic Mor condition involving modulus/size and a shear of the direct sum; Vec is the singleton-span map from the standard beta box. LowLattice includes height constraints for every size-zero m. The following ordinary DVR model is a local test of one prospective finite chart, not an identification of Bdd or Low with valuations.

Let R be a DVR with fraction field K, uniformizer π and normalized valuation v. For x∈Z^n let L_x=⊕_i π^(x_i)R e_i and O(x)=End_R(L_x); its entry lattice is π^(x_i−x_j)R. As proved in Cauchy's note, any trace-self-dual unital overorder containing the named diagonal idempotents has this form, x unique up to common translation.

## 1. Exact extent of information in marked shortness
For a named matrix A put
    H_x(A)=min_(i,j with A_ij≠0) [v(A_ij)−x_i+x_j].
This is the largest integer h with A∈π^h O(x). The zero matrix has height +∞. Thus any lower height bound H_x(A)≥h is exactly the list of directed difference constraints x_i−x_j≤v(A_ij)−h. An upper bound is instead a disjunction among entries, so cannot be silently treated as the same sort of constraint.

Combine all finite lower bounds and all inherited entry bounds b_ij from the containing order in a graph with edge j→i of length b_ij (use the minimum if there are several). Assume all relevant pair distances finite, as for Cauchy's split full overorder. Feasibility is equivalent to absence of a negative directed cycle: the shortest-path potential from a root gives an integer feasible vector, and any feasible vector telescopes around each cycle. Normalize x_o=0. If d(i,j) denotes shortest directed path length from i to j, the *exact* range of x_i is
    −d(i,o) ≤ x_i ≤ d(o,i).
The two endpoint vectors −d(i,o) and d(o,i) are feasible by triangle inequality. Every integer between the bounds is attained by an integral potential: if endpoints differ, interpolate those two feasible real vectors to the desired integer coordinate, then floor all coordinates. Integer difference bounds are preserved by flooring, and root and target remain integral. Similar reasoning after normalizing x_j proves the exact range for any difference.

Hence marked lower bounds force one trace-self-dual completion iff d(o,i)+d(i,o)=0 for every i. This is equivalent to a zero-weight round trip with the root in every direction. If not, the two extremal potentials give differing physical orders satisfying the entire bank. Exact readings of E_ij supply the literal x_i−x_j and a spanning tree of such pairs suffices to recover the normalized potential. This does not claim that n−1 extra measurements are always necessary once some inequalities are known.

## 2. Monomial Frobenius exact price
Suppose G e_j=π^(a_j)u_j e_(σ(j)) with u_j units, σ a permutation. Then G L_x=L_y, y_(σ(j))=x_j+a_j. Induced order conjugation carries O(x) to O(y). Both inclusions π^b O(x)⊆O(y), π^b O(y)⊆O(x) hold precisely when
    max_j δ_j−min_j δ_j≤b,  δ_j=x_j+a_j−x_(σ(j)).
This follows from comparing all entry ideals, since δ is a permutation of y−x.

Without additional bounds on x, the minimum integral b is
    max_cycles ceil(mean of a on cycle) − min_cycles floor(mean of a on cycle).
Indeed on each cycle the δ sum telescopes to the a sum. Therefore its minimum and maximum must bracket its average, and integer δ attain floor/ceiling values with that exact sum. Assign these values independently on each cycle. The equations x_(σ(j))−x_j=a_j−δ_j are solvable in integers precisely because the right sides sum to zero around each cycle; choose one base per cycle. In particular zero-cost equivariance is possible iff all cycle means equal one common integer. It then fixes relative x only *within* each cycle; base translations between cycles survive. Diagonal unit Frobenius is the extremal invisible case: every cycle is a singleton with mean zero.

For arbitrary containing-order and height constraints of part 1 and a fixed budget b, all admissible completions are the union over integers
    max ceil(means)−b ≤ l ≤ min floor(means)
of difference polytopes obtained by adding
    x_(σ(j))−x_j≤a_j−l,
    x_j−x_(σ(j))≤l+b−a_j.
The union is exact (take l=min δ for any candidate). The finite number of possible l is at most b+1. Each polynomial shortest-path computation tests feasibility and returns all coordinate extremes. A unique resulting normalized point across all nonempty polytopes is exactly unique completion. The same approach handles a fixed finite collection of monomial Frobenius matrices by retaining one l per matrix; it is not a constant-complexity bound as that collection grows.

## Checks and scope
400 seeded finite difference banks (n=2,...,5, bounds −2,...,4, root bounds within [−3,3]) checked against exhaustive integral potentials, including infeasible instances and all marginal coordinate ranges. 400 additional seeded monomial permutation/shift cases (n=2,...,5, shifts −2,...,2), exhaustive potentials in [−2n,2n], verified the minimum spread formula exactly. The algebraic proof does not restrict those sizes.

Three archive lenses: [inverse cylinder extremal envelope](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session220_binary_envelopes_and_selectors_20261107/extrema/PROOF.md) keeps literal ordering; [modulus capacity](https://github.com/eliottcassidy2000/math/commit/5d6d9011829737bb0431069017cd7c6bb20a4a64) prices the named constraint rather than just rank; [integral Kummer overlap](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/absolute_kummer_overlap_integral_clocks_20261209.md) distinguishes integral transport from continuous norm action. The earlier [Whittaker spine/trace register](https://github.com/eliottcassidy2000/each-problem/commit/e13f096c05b133ee4fac0de34de84bf6b444c575) prices missing trace directions, whereas the new theorem prices ambiguities remaining even when trace duality is perfect.

The missing source bridge is actual heighted flag compatibility: the DVR lower bound h must be justified by Vec or Bdd across all moduli, size choices and limiting shears, the source's global Liouville and Harder–Narasimhan conditions must be preserved, and the modular proof of theoremD must be audited. None follows from monomial arithmetic alone. This is not a counterexample to or proof of ShtukaOf.unique.
