# S316: the correct PSD Delsarte bank and surviving high-frequency chart rank

Source: [March 24 S316](https://github.com/eliottcassidy2000/math/commit/32396d625e70cee32e583b180fff0910d54af05a), file hoffman_metagraph_s316.py. The code uses a histogram of weights from the all-zero chart for Delsarte inequalities that actually require *pair distances within a fiber*. It also treats the weighted matrix including physical self-loops as if it were a zero-diagonal Hoffman matrix. The corrections below retain the marked Fourier bank and give a positive high-frequency rank lower bound incompatible with the proposed bandlimit of the class partition.

## The actual Delsarte PSD bank

Let M=binom(n−1,2), the pinned chart cube {0,1}^M, and let C,D range over its fibers (ordinary or converse-merged). Use characters χ_S(x)=(-1)^Σ_{i∈S}x_i and Krawtchouk K_j(d)=Σ_{|S|=j}χ_S(x)χ_S(y) for d=d_H(x,y). Define

G_j(C,D)=Σ_{x∈C,y∈D}K_j(d_H(x,y)).

Then G_j=F_j F_jᵀ is positive semidefinite, where F_j(C,S)=Σ_{x∈C}χ_S(x), |S|=j. For the Delsarte inner distribution A_i(C)=#{(x,y)∈C²:d(x,y)=i}/|C|,

Σ_i A_i(C) K_j(i)=G_j(C,C)/|C|≥0, and A_0=1.

The radial weight profile from the single origin is a different object. A singleton at weight one already has K_M(1)=−1, despite trivially satisfying all genuine code inequalities. The archive's observed negative values are therefore a diagnostic of the wrong observer, not a failure of Delsarte positivity.

## Bandlimiting produces a radical, not a zero class bank

Let h_C=H(T) be constant on C. Then (F_jᵀ h)_S=Σ_x H(x)χ_S(x). The [exact pinned degree result](https://github.com/eliottcassidy2000/each-problem/commit/2654c3bf4315f3df3628ccc4875c2a97c85d95a5) implies G_j h=0 for j>2 floor((n−1)/2), n≥4. Likewise G_j 1=0 for j>0 because the fibers partition the cube. This is a meaningful exact nullspace relation. It is neither G_j=0 nor vanishing of each fiber's individual Fourier energy. In fact the transitive chart fiber is the singleton {0}, and G_j(C_0,C_0)=binom(M,j)>0 at every shell. The exact scalar cancellation involves cross-fiber terms in hᵀG_jh; a sum of nonnegative individual fiber energies could not vanish when this transitive contribution survives.

## A surviving rank at every nontrivial shell

Place a directed triangle among the chain of singleton SCCs, at any consecutive three-site position. There are q=n−2 such ordinary classes; the ordered SCC positions make them distinct. Each has H=3 and automorphism order3, hence exactly one pinned word. These words are the unit vectors e_i in the q consecutive span-two free coordinates; all cross contacts are fixed forward by the ordered join. Include the transitive singleton. For each 1≤j≤M−1, the degree-j feature rows of these q+1 fibers are linearly independent over R.

Indeed suppose a_0+Σ_i a_i χ_S(e_i)=0 for every |S|=j. Fix a marked coordinate i and an unmarked free coordinate u (exists since q<M for n≥4). There exist j-subsets obtained by swapping i and u while keeping the other j−1 sites fixed. Subtract the two identities: only χ_S(e_i) changes, forcing a_i=0. Repeat for every i, then a_0=0. Therefore rank G_j≥q+1=n−1 for ordinary classes at every 1≤j≤M−1.

Converse merging identifies mirror positions of the triangle. Each resulting row is the sum of one or two corresponding unit-vector feature rows. The same swap proves independence of all these grouped rows together with the origin row: each comparison changes only the coefficient belonging to that group. Hence rank G_j≥1+ceil((n−2)/2) for merged classes, in the same shell range. At j=M the rank is exactly one (only one character, nonzero transitive feature). Thus even the highest nontrivial shells retain a growing marked rank. The [full chart weight collision theorem](https://github.com/eliottcassidy2000/each-problem/commit/99269acfd3201c4f956f182743391b18e227999f) explains why these rows cannot in general be replaced by their radial weight summaries.

## Hoffman scope

For a real symmetric matrix A supported on graph edges with zero diagonal, the eigenvalue ratio bound χ≥1−λ_max(A)/λ_min(A) is valid (λ_min<0). To see this, for a proper r-coloring set U diagonal with the r-th roots of unity assigned to colors. Sum U^(-l) A U^l over l=0,…,r−1: each off-diagonal edge joins different colors and cancels, so the sum is zero. Evaluate on a top unit eigenvector of A: 0≥λ_max+(r−1)λ_min, giving the result. Regularity is not needed for this chromatic bound.

The unweighted independence-number formula α≤K(−λ_min)/(λ_max−λ_min) in the archive, however, is the standard regular-graph form and is not generally valid for an irregular graph (a star is a counterexample: its eigenvalues ±sqrt(K−1) give K/2, but α=K−1). Also the weighted metagraph W in the code retains diagonal physical self-loop counts. Applying the unshifted chromatic ratio to W is invalid: arbitrary diagonal additions leave proper colorings unchanged while changing the ratio, even for a graph with two vertices. Remove diag(W) first to apply the stated spectral argument to weighted off-diagonal edge support.

These corrections explain why radial weight histograms and scalar H bandlimiting cannot force the conjectured χ=n−1 by the proposed LP. Genuine pair-centered Delsarte PSD constraints are available, with exact known radical and surviving shell rank; whether they suffice for a stronger chromatic bound remains open. The [seven-site certificates](https://github.com/eliottcassidy2000/each-problem/commit/a2b8d0f43c8a5010d2da074200f48139e9e37162) establish only 5≤χ≤6, not a general coloring theorem.

Independent review: PASS (pair-distance normalization, shell Gram, radical, rank bound, and Hoffman qualifications).