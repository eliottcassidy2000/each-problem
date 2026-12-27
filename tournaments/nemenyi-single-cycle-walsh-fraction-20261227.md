# Single-cycle mass vanishes at a fixed nonempty even Walsh forest

Source: [Opus S35c9](https://github.com/eliottcassidy2000/math/commit/bc7339090e0b262353b42e004ecd7f5477ea7db5), which compares the single odd-cycle signed sum to the full Hamilton Walsh coefficient. The previous odd-cycle packing identity includes multiple disjoint cycles; here is the exact scale of the missing contribution.

Fix an even-length linear forest S with e>0 edges, c>=1 paths, m=n-e-c, b=n-e=m+c. The full Hamilton coefficient is epsilon 2^c b!/2^(n-1). By the single-cycle contraction formula (companion note), the fraction R of this coefficient supplied by the single odd-cycle part 2 sum_{k odd} c_k is exactly

    R = sum_{0<=r<=m, r congruent b-1 mod 2} (2^r/r!) (m)_r/(b)_{r+1},

where (x)_j denotes the falling factorial. Indeed k=n-r, so the ratio of the k coefficient is 2^r binom(m,r)(b-r-1)!/b!. Every term is nonnegative; the sign factors cancel. For c>=1 the factor b (m)_r/(b)_{r+1} is <=1 (and equals 1 for c=1). Thus R<=e^2/b. For fixed c and e as n grows, each fixed-r factor tends to 1; summable domination by 2^r/r! implies

    b R -> cosh(2) along odd b,
    b R -> sinh(2) along even b.

For c=1 there is the exact truncated cosh/sinh formula. Consequently almost all the coefficient is carried by multi-cycle packings, even for a single selected wedge. The contribution is a signed Walsh coefficient ratio, not an assertion about the probability of a random tournament having just one directed cycle. The sign-normalized residual is determined by the proven odd-cycle packing identity. The asymptotic separates a fixed marked low-degree read from the unmarked single-cycle counting identity and explains why checking n=5 (no two disjoint odd cycles possible) hides the problem. The new DRT pair example likewise requires distinguishing a full statistic from one low-degree projection.