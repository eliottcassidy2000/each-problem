# S312 transfer — sharp schedule-uniform mod-three mixing

Source [S312](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/README.md): determinant memory, cluster address chart and legal AL=C shortcut. The dyadic precision depends on how many Price levels there are. The mod-three projective state has a different sharp, schedule-independent mixing law.

Let A=(1,0), B=(0,1), C=(1,1), D=(1,-1) over F3. Choose one of three children uniformly at each step, for any deterministic global schedule of Berggren and Price levels. Directly using the six source spinor maps gives unnormalized row transition matrices
```
G = [[0,2,0,1],[0,1,0,2],[2,0,1,0],[1,0,2,0]]
P = [[2,0,0,1],[0,1,0,2],[0,1,2,0],[1,1,1,0]]
```
Both have row and column sums three. Uniform distribution is invariant.

**Theorem.** For every schedule of d levels with b Berggren letters, every initial distribution mu has distance to uniform at most C*(2/3)^d*(sqrt(79/80))^b in total variation, for an absolute constant C. The exponent 2/3 is optimal over schedules and seeds: it is attained in asymptotic exponential rate by pure Price. In fact a single fixed positive definite form proves uniform contraction under arbitrary switching, without treating observed residues as independent.

Proof: take the unnormalized Walsh matrix H with rows (++ ++), (++ --), (+- +-), (+- -+), using +/-1. For a centered row probability vector its first transformed coordinate vanishes. The remaining row coordinates evolve by 1/3 times the following blocks of H G H/4 and H P H/4:
```
g = [[0,-3,0],[1,0,0],[0,0,-1]]
p = [[0,-1,2],[0,1,0],[1,1,1]]
Q = [[11,0,-1],[0,4,-2],[-1,-2,6]]
4Q-gQg^T = [[8,0,2],[0,5,-9],[2,-9,18]]
4Q-pQp^T = [[8,8,-8],[8,12,-10],[-8,-10,9]]
```
Q is positive definite (leading minors 11,44,216). The first difference is positive definite (leading minors 8,40,52); the second positive semidefinite (principal 2-minors 32,8,8 and determinant zero). More strongly 20*(4Q-gQg^T)-Q is positive definite, with leading minors 149,14304,181324. Thus in the row norm sqrt(u Q u^T), Price contracts by at most 2/3 and Berggren by sqrt(79/20)/3=(2/3)*sqrt(79/80). Norm equivalence gives the TV assertion. The row (1,1,2) is a left eigenvector of p with eigenvalue 2; a sufficiently small perturbation of the uniform distribution in that centered direction gives equality in exponential rate. Since this perturbation is a linear combination of seed point masses, at least one seed cannot mix uniformly faster. This proves the exact joint spectral radius 2 for the unnormalized centered blocks.

As a finite independent check, enumerate all 8190 nonempty schedules of length <=12 and compute half the maximum row L1 difference of the unnormalized four-state products. The maxima by length are 3,5,11,21,43,85,171,341,683,1365,2731,5461. For length 2 and above the unique maximizing word is all Price in this finite range; the theorem proves the asymptotic rate, not the exact finite extremizer at all depths.

## Translation
Dyadic determinant memory, the leading-unit cluster orientation and AL=C preserve different data. This new common quadratic norm says mod-three memory decays even when the dyadic palette can stay permanently distinct (pure Berggren). The isolated root-state recurrence in S312 misses the other two Walsh modes. Compare Fermat's Moore signed rectangle energy (https://github.com/eliottcassidy2000/each-problem/commit/1c8f4b2bee9428e323d75fbd0a446809f2bf3ee3): a quadratic invariant with signed named coordinates controls every local choice, rather than just the mean. No Gilbreath, Collatz or Chan–Pak proof is implied.
