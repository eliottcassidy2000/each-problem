# S532: complete chord-channel matching law

Source [S532 independent-pair audit](https://github.com/eliottcassidy2000/math/commit/befb0bfe9c9248bdd391d428ed42b20325c83b2f). It computed all channels of the clasp-deleted 14-gon. Here is the all-order arithmetic classification.

Let N=2m≥4, remove site 0 from Z/N, and join sites at circular distance d. For 1≤d<m put g=gcd(N,d), L=N/g. Before removal, the graph is g disjoint L-cycles; after removal, it is one path of L−1 sites and g−1 cycles of L sites. The edge count is N−2.

If L is even, each cycle has two perfect matchings, and the odd path has L/2 maximum matchings (the sole unmatched site can be any odd-indexed vertex, after which both sides are forced). Thus maximum size m−1, count (L/2)·2^(g−1).
If L is odd, each cycle has L maximum matchings (choose unmatched vertex), and the even path has a unique perfect matching. Thus maximum size (N−g)/2, count L^(g−1).
The diameter d=m is m−1 independent edges, with unique maximum matching. These formulas also give the whole matching polynomial by taking the product of the standard path and cycle matching polynomials: P_{L−1}(z) C_L(z)^(g−1), where P_0=P_1=1, P_j=P_{j−1}+zP_{j−2}, and C_L=P_L+zP_{L−2}.

## Exact uniform-inventory characterization
The non-diameter channels all have maximum size m−1 and count m iff m is prime or m=4. For m=p prime, d<p has g=1 or 2 (for p=2 only g=1); both formulas give m−1 and m. For m=4, d=1,2,3 give g=1,2,1 and even L. Conversely for composite m≥6 select a proper divisor g of N with 3≤g<m: if m has an odd prime divisor p<m use p, otherwise m is a power of two ≥8 and use 4. Set d=g. Odd L yields size (N−g)/2<m−1, while even L gives count m·2^(g−1)/g>m. This characterizes the archive's uniform non-diameter behavior at N=14, not a general independent-phase or resonance-decoupling theorem.

## Replay
Exhaustively enumerate all edge subsets for each channel of N=4,6,...,20; accept sets with disjoint endpoints and tally their maximum cardinality and multiplicity. The two formula checks pass on all 54 channels. This structural graph decomposition is independent of the geometric perturbation and of the actual runner clock.
