# Cell splitting: sharp marked Shapley law for every cut

Source pass: personally reread [Cells.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/HadamardValuedLattices/Cells.lean) (290 lines, EOF, including KeepsSub, exact joint measure and box law, mapHom/comap) and [ValuedLattice.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/HadamardValuedLattices/ValuedLattice.lean) (fully). This is independent finite-partition mathematics, not a Lean replay or a replacement of the exact source's full box theorem.

## Sharp uniform-order refinement

Continue [Shannon's simultaneous greedy joint law](https://github.com/eliottcassidy2000/each-problem/commit/87de1d3459b4fb21d268a6e2bc23d47dccb2492f). Let the finite partition have m labeled cells; fix a level S of the filtration and write f(U)=val(S meet cell(U)), where U is a union of cells. This normalized monotone set function is supermodular by modular valuation and monotonicity. For any permutation pi of the cells, assign to cell i the greedy tail increment f(P_i union {i})-f(P_i), with P_i its predecessors. As Shannon proved, these increments across actual filtration levels form nonnegative antitone closed tails of masses nu(cell i), and their sum is the filtration law. Average the resulting joint measures uniformly over all m! permutations. The single joint measure still has both marginals exactly, simultaneously at every threshold; write its tail allocation on E as x(E).

For a nontrivial cut E with a cells, F=E^c with b=m-a, put delta=f(all)-f(E)-f(F). Then the exact two-sided universal tariff for this uniform-order joint law is

    delta / binom(m,a) <= x(E)-f(E) <= (1-1/binom(m,a)) delta.

In particular both sides of every cut get a strictly positive fraction of its defect whenever delta>0. The factor 1/2 for two cells is Shannon's sharp binary result. For m>2 the uniform mixture is not in general a simultaneous midpoint. These are sharp constants for the UNIFORM mixture, not an asserted minimax optimum among all tailored laws.

Simple proof: supermodularity gives 0<=x_pi(E)-f(E)<=delta in each order. Exactly a!b! orders put E entirely before F, forcing error zero; exactly a!b! put F entirely before E, forcing error delta. Divide by m!. Complementarity yields the lower bound as well.

## Every mixed rank cell has a named hypergeometric weight

Let g(i,j) average f(U union V) over all i-subsets U of E and j-subsets V of F. Define the mixed grid charge

    D_ij = g(i,j)-g(i-1,j)-g(i,j-1)+g(i-1,j-1), 1<=i<=a,1<=j<=b.

Sampling independent nested random orders on E,F shows D_ij>=0 by the two-coordinate supermodular inequality. Telescoping gives sum D_ij=delta. A full random order is the independent pair of within-shore orders followed by a uniform interleaving of a E steps and b F steps. The expected contribution of the i-th E step at height j0 in the grid is g(i,j0)-g(i-1,j0); subtract its j0=0 value and telescope. Thus the exact formula is

    x(E)-f(E) = sum_{i,j} D_ij P(j-th F precedes i-th E),
    P = [sum_{h=j}^b binom(i+h-1,h) binom(m-i-h,a-i)] / binom(m,a).

The smallest probability is 1/binom(m,a) at (1,b), largest 1-1/binom(m,a) at (a,1). Every intermediate value is a literal marked interleaving probability, not a scalar pairwise independence approximation. The formula holds for each real threshold with the same global averaging law, including jumps and atoms of the filtration. If desired a factorial enumeration is unnecessary: Shapley predecessor subsets have probabilities |P|!(m-|P|-1)!/m!, so the m2^(m-1) tail differences suffice.

## Exact sharpness in an actual coordinate lattice

Over any field let the cells be individual coordinates in V=K^(a+b); let e be the sum of the a E basis vectors and f_1,...,f_b the F coordinate basis. Take S=span(e+f_1,...,e+f_b). For a subset U union V with i E and j F coordinates, a vector in S supported there has coefficients on the omitted F coordinates zero. If i<a the sum of its remaining coefficients must vanish; if i=a there is no restriction. Consequently g(i,j)=max(j-1,0) for i<a and g(a,j)=j. Delta=1, D_(a,1)=1 and all other D=0. Hence the upper bound is attained exactly, in every characteristic, for every cut size a,b. Interchange E and F to attain the lower bound. Embed the level S in the two-height filtration with step=top for t<=0, S for 0<t<=1, bottom for t>1; this is an actual simultaneous tail sharpness example.

A different obstruction applies even to NONuniform tailored laws: for S the codimension-one checksum kernel on m one-dimensional cells, f({i})=0, delta({i})=1 and sum_i x({i})=m-1, so some singleton error >=(m-1)/m. Uniform averaging attains that singleton bound. This does not identify the optimal all-cut constant for arbitrary large partitions.

## Independent replay

Exact fractions for every binary subspace of dimensions of ambient space 2,3,4 and every proper nonempty cut: 1,044 checks of both inequalities, nonnegative grid charges and the exact probability identity. Separately 870 grid cells in the entire sharp family m<=10 checked by literal GF(2) support enumeration. To reproduce: generate subspaces by adjoining each possible vector with XOR; f(U)=log2 of the count of supported vectors. Enumerate permutations for the greedy x, all named subset pairs for g, and evaluate the displayed binomial sum. No statistical sampling or use of the full GLn conjectures.

## Three fresh archive lenses

- [S24 cooperative tournament games](https://github.com/eliottcassidy2000/math/commit/95716c461268250532b77d445255fd98ac6c785b) already uses Shapley marginal averages of the Hamilton path observer. Our supermodularity is a proved property of valuation cells; the Hamilton game in that note is a different function and cannot inherit that property without proof.
- [K5 fixed-panel guarantees](https://github.com/eliottcassidy2000/math/commit/42dd846fc5a2d365d9da92ae5fd26e00f39c5fd6) retains sampling without replacement; the present interleaving grid is likewise exact rather than an independent Bernoulli approximation.
- [Gilbreath joint checksum](https://github.com/eliottcassidy2000/math/commit/befd7ddb563841151bc5e94202782440bdb7c854) isolates the hidden multiway information register. The sharp rank example shows all defect can live in one mixed grid corner; this is a different, linear lattice realization.

Open: determine the optimal universal simultaneous all-cut tariff when mixtures may depend on the whole filtration; level-dependent minimax allocations need not have antitone tails. This is the same coherence issue in stopped Collatz branch laws, not a proof of actual Collatz convergence or global abc/Langlands.
