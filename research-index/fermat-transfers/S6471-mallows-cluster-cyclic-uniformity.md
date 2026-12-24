# Exact cyclic residue uniformity of disjoint Mallows pattern windows

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/bevan_threlfall_shells_mallows_20261201/README.md

Fix disjoint contiguous windows of lengths s_1,...,s_r in a permutation on n symbols, prescribing one standardized pattern per window with total internal inversion number h. Include every uncovered site as a singleton of size 1. The source factorization shows the exact marked polynomial Q(q)=q^h [n]_q!/∏[s_i]_q!, with Σs_i=n after singleton completion. The quotient is a polynomial: it counts assignments of disjoint value sets to these ordered position blocks by between-block inversions.

For any integer modulus d≥2 its coefficient sums by exponent mod d are all equal iff
 floor(n/e)−Σ_i floor(s_i/e)>0 for every divisor e>1 of d.
Indeed the cyclotomic factor Φ_e appears once in [j]_q iff e|j, so its exponent in the quotient is that displayed nonnegative number. Multiplication by q^h changes none of its nonzero-root vanishing. The root-of-unity Fourier test gives residue uniformity iff Q vanishes at every nontrivial d-th root, equivalently all Φ_e for e|d,e>1 divide Q. This is an exact generalized carry test (a carry at at least one position for each modulus divisor). A primitive d test alone is insufficient: with n=4, two windows of length2, d=4, the exponent at Φ4 is 1 while Φ2 is absent, so mod4 is not uniform. Conversely for a single marked window and outside singletons the source condition (k,n] containing a d-multiple implies all smaller divisor conditions as well. This concerns modular inversion residue conditioning, not the source's exact-shell unimodality conjecture or overlapping-window posets.
