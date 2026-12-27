# Quenched forbidden-position Hamilton fractions via rook polynomials

Source [S71p](https://github.com/eliottcassidy2000/math/commit/7e36b87805d272539295ced1b968394616f41eac). The archived aggregate derangement identity extends to exact expectations of the *ratio*, and to a quenched concentration theorem for tournaments with sufficiently many Hamilton paths.

Let a fixed tournament T have H=h>0. Apply a uniformly random relabeling sigma. Its Hamilton paths are sigma∘pi for the h original Hamilton permutations pi. For any permutation event A, the ratio R_A=#(Hamilton paths satisfying A)/h obeys E_sigma R_A=|A|/n!, exactly and independently of the isomorphism class. Thus derangements give D_n/n!, and the same holds for the ménage avoidance of identity and cyclic shift. This stronger conditional ratio statement does not follow merely from the ratio of annealed counts.

## Exact derangement second moment

For two original permutations pi,rho, both relabeled paths are derangements iff sigma avoids the union of two permutation matrices: sigma(pi(i))≠i, sigma(rho(i))≠i. The bipartite forbidden-cell graph is a disjoint union of one edge per fixed point of their relative permutation, plus even cycles C_(2l) for its nontrivial cycles of length l. Its rook polynomial is therefore a product of 1+z factors and factors

    M_l(z)=sum_{j=0..l} [2l/(2l−j)] binom(2l−j,j) z^j.

The coefficient counts j-matchings on a cycle (split according to whether one specified cycle edge is selected, or use the path matching recurrence). If the product is R(z)=sum r_j z^j, the joint probability is sum (-1)^j r_j/(n)_j by inclusion-exclusion over compatible forbidden cells. Averaging this probability over all h² ordered Hamilton path pairs gives E_sigma R_der² exactly. The relative cycle types, not H alone, are sufficient data for this second moment.

## High-count concentration, including fixed finite forbidden banks

More generally take a bank of d fixed target permutations (d independent of n), with distinct forbidden label values in each position. Every path's forbidden-cell graph contains dn cells, bounded row/column degree d. For any fixed j its j-matching count is (dn)^j/j!+O_{d,j}(n^(j−1)); repeated cells or a pair sharing row/column account for O(n^(j−1)). Divide by (n)_j and use Bonferroni truncations before sending j→∞: the avoidance probability is e^(−d)+o(1), uniformly over these banks.

A pair of paths has union cell count 2dn minus number of duplicate cells, row/column degree≤2d. Duplicates are bounded by the sum of d² fixed-coordinate alignments between pi and rho: for each pair of target permutations, equality of forbidden cells prescribes rho at a known permutation of each position in pi. For any fixed pi and any such positional alignment, at most binom(n,k)(n−k)!=n!/k! permutations rho match on at least k positions. Thus the fraction of pairs with ≥epsilon*n duplicate cells is at most d² n!/[ceil(epsilon*n/d²)! h], tending to zero whenever log(n!/h)=o(n log n). For all remaining pairs, joint avoidance probability is e^(−2d)+O_d(epsilon)+o(1) by the same uniform rook calculation. Taking epsilon→0 gives

    Var_sigma R_A → 0,   R_A → e^(−d) in probability

for any sequence of tournaments satisfying that high-count condition. This covers derangements and the cyclic shift ménage condition (d=1 or2), on arbitrary fixed unlabeled high-count tournaments under random labels. Under the uniform tournament law it also applies in probability: the known concentration H/EH→1 with EH=n!/2^(n−1) implies the high-count condition with probability→1, and uniform labeling is built into the law. For a transitive tournament H=1 the ratio is a Bernoulli indicator under relabeling, so there is no uniform-in-all-T concentration.

This does not rely on any Vitali nonmeasurability analogy (the finite cube is atomic and all subsets are measurable), nor on Bott periodicity. The [peer's planted endpoint queries](https://github.com/eliottcassidy2000/each-problem/commit/39bf05fbccfc03d44a8da688c5de6088ce003ee4) similarly distinguish positional marks from uniform Hamilton observations; the present criterion bounds their relative-permutation collision probability.