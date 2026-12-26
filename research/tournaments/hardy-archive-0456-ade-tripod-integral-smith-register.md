# ADE tripods: determinant is a coarse shadow of the integral register

Source [S101](https://github.com/eliottcassidy2000/math/commit/4c85a4648f2ae1451b41bea81fef531fde81e584) juxtaposes E6,E7,E8 and {2,3,5}. Here is a literal integral calculation and its limit as a tournament analogy.

Take a tree with central vertex and three arms of a−1,b−1,c−1 edges, a,b,c>=2. Let C=2I−adjacency. On an arm, the path Cartan matrix has determinant a (by the tridiagonal recurrence) and its inverse entry at the center-facing endpoint is (a−1)/a. Eliminating the positive-definite arm blocks by Schur complement gives central residual 2−Σ(a−1)/a = 1/a+1/b+1/c−1. Therefore

det C=ab+ac+bc−abc,
C positive definite iff 1/a+1/b+1/c>1.

Sorting a<=b<=c, the positive-definite triples are (2,2,c) for any c>=2, or (2,3,3),(2,3,4),(2,3,5). If a>=3 the sum is <=1; if a=2,b>=4 it is <=1; b=3 forces c<6. Equality triples are (3,3,3),(2,4,4),(2,3,6). Thus the familiar E6,E7,E8 determinants 3,2,1 come from a complete reciprocal inequality, not an independent coincidence of small numbers.

## Integral cokernel: exact Smith law

Use a generator at every vertex with relations given by C. Let x,y,z be the outermost arm generators and t the center. Starting at a leaf, its relation gives the next generator as twice the leaf, the next as three times, and so on. All internal relations eliminate with unit pivots. Thus t=a x=b y=c z. The central relation becomes x+y+z−t=0. Eliminate t with that unit coefficient. The group is now presented by diag(a,b,c)−J on x,y,z, a 3×3 integer matrix with entries −1 off diagonal.

Its first Smith invariant is 1. The gcd of its 2×2 minors is precisely g=gcd(a,b,c): some off-principal minors equal ±a,±b,±c, while every minor is divisible by g (mod g the matrix is −J of rank one). Its determinant is abc−ab−ac−bc, opposite in sign to det C. Consequently when det C≠0 the cokernel is

Z/g ⊕ Z/(|ab+ac+bc−abc|/g),

with trivial factors understood; when det C=0 it is Z ⊕ Z/g, since at least one 2×2 minor is nonzero. This includes all finite, affine and indefinite tripods, not just the exceptional ones. For D-type (2,2,c) determinant always4 but the group is Z/4 if c is odd and (Z/2)^2 if c is even: a concrete scalar-norm ambiguity. For the affine triples the finite torsion is respectively Z/3, Z/2, and Z/1. For E6,E7,E8 it is Z/3,Z/2,Z/1.

This is the same resource distinction as [the Eisenstein Smith collision](https://github.com/eliottcassidy2000/each-problem/commit/4b849354deb563555a20f259c6322bedfc5bf571) and [the integral multinacci seam](https://github.com/eliottcassidy2000/each-problem/commit/2347cd4c83d46a838bb55975fa71892da229c981). A tripod is subcubic and hence can be realized as a selected triangle-conflict graph by [the edge-site construction](https://github.com/eliottcassidy2000/each-problem/commit/e09da36045a32676274eee57031e691764fd35f6); its Cartan positivity classification then concerns that selected carrier, not the full packing polynomial. The whole tournament conflict component has additional cycles and a universal vertex, so the ADE classification cannot be imported as a restriction on all H values.
