# C013: the companion quintic extends to a unique odd-degree two-height Shabat family

Corpus lines 4200–4530 (chunk 13). The source gives B(x)=−(16x^5−20x^4+40x^3)/27 and links order-three and fivefold symmetry to the Petersen graph. There is an exact all-degree extension, rather than merely an isolated 3→5 numerical echo.

For k≥1 set c_j=binom(2j,j)/4^j, Q_k(x)=Σ_{j=0}^k c_j x^j and
 P_k(x)=1−(1−x)Q_k(x)^2.
Its degree is 2k+1, and
 P'_k(x)=(2k+1)c_k x^k Q_k(x).
Indeed c_{j+1}/c_j=(2j+1)/(2j+2), which cancels every lower coefficient in Q−2(1−x)Q'. Q(0)=1 and Q(1)>0; a repeated root would contradict the derivative identity for Q−2(1−x)Q'. Thus Q has k simple roots, none at 0 or 1. The only finite branch values are 0,1, with partitions (k+1,1^k) and (2^k,1). Infinity is a single (2k+1)-cycle. P_k has a root of exact order k+1 at 0 since its derivative does; the remaining roots of P_k=0 are simple.

## Uniqueness
Any polynomial with these ordered branch profiles can be normalized by an affine source change so the high-multiplicity preimage of 0 is at 0 and the unique simple preimage of 1 is at 1. It then has the form P=1−(1−x)Q², with degree Q=k and Q(0)=1 by choice of sign. P≡0 mod x^(k+1) forces Q to equal the first k+1 coefficients of (1−x)^−1/2, uniquely. Thus the profile itself gives the family. At k=2 substituting x→−4x/3 recovers the corpus polynomial exactly.

## Full geometric monodromy
The inverse image of the interval [0,1] is a tree: degree 2k+1 edges and 2k+2 vertices, and its monodromy action is transitive since the polynomial is connected as a covering. The black vertex of degree k+1 is joined to k white degree-two vertices and one white leaf; otherwise there would be a disconnected edge component. Each degree-two white vertex has a black leaf on the other side. Label the central spokes x0,x1,…,xk in the cyclic order around the high-degree vertex, with x0 ending in the white leaf, and their partners y1,…,yk. The branch permutations are
 g=(x0 x1 … xk), h=∏_{i=1}^k (xi yi).
 b=hgh=(x0 y1 … yk).
The commutator g b g^-1 b^-1=(x0 x1 y1). Conjugate by powers of g to obtain 3-cycles on {y1,xi,x_(i+1)} cyclically. They generate the full alternating group on the x's plus y1: induction along the adjacent path adds one vertex at a time, since A_m together with a 3-cycle using two existing points and one new point generates A_(m+1) (for m=3 conjugation by its 3-cycle supplies all three old pairs). Conjugating (x0 x1 y1) by powers of b also gives 3-cycles with x1 and consecutive y's, allowing all remaining y's to be adjoined. Hence the group contains A_(2k+1); both g,h have sign (−1)^k. Consequently the group is exactly A_(2k+1) for even k and S_(2k+1) for odd k. Degree 3 is S3, 5 is A5, 7 is S7, 9 is A9, and so on. This explicitly separates solvable affine golden quintic symmetry from the full nonsolvable branch group, while showing that nonsolvable alternating monodromy does not stop at five. The Petersen case is KG(5,2), not a Fermat-prime cutoff.

Three roots: [golden quintic](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/golden_quintic_recursive_colors_20261203/QUINTIC.md), [24-cell triality](https://github.com/eliottcassidy2000/math/commit/192db869498b63a879318d6badc877fda89991ba), [Fermat ruling saturation](https://github.com/eliottcassidy2000/math/commit/835266ccffe637bc5c9e0d9eb14fb0d069f75d8b). The peer's [whole order-stratum clock](https://github.com/eliottcassidy2000/each-problem/commit/ae47b87327b3296b68fbc5114937d48ea7c3aaab) similarly keeps scalar sign separate from monodromy.
