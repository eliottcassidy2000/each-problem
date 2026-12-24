# S6 extension: transfer matrix is an exact signed Hamilton-path mixture

Source [opus Mar6 S6](https://github.com/eliottcassidy2000/math/commit/530404982e62dff84566efeaf7a3a1ba4cbb2ba1), THM-027 trace and open off-diagonal sum. Use the [S5 all-order polynomial symmetry](https://github.com/eliottcassidy2000/each-problem/commit/82ed75cc784bb00f3dc6a60e1ce6b3f7bd81aeeb), not an assumed symmetry. Let H be the number of directed Hamilton paths of an n-vertex tournament (n>=2).

For a directed Hamilton path P=(v_0,...,v_(n-1)), define J(P) by diagonal J(v_i,v_i)=(-1)^i, symmetric nearest-path-neighbor entries J(v_i,v_(i+1))=(-1)^i, all other entries zero. Then the complete transfer matrix satisfies
M(T)=sum_{P} J(P).
The diagonal is the historical trace bijection. For distinct a,b, multiplying M_ab by T_ab inserts the missing a->b edge into every signed two-root path-forest term, producing exactly the Hamilton paths with consecutive a,b, sign (-1)^position(a). In the opposite orientation multiply M_ba by T_ba. Since M_ab=M_ba and T_ab+T_ba=1 their sum equals M_ab. This proves the entire matrix formula; it also holds for nonnegative weighted tournaments by weighting each entire path by its arc product.

## Exact row and global identities

Each row of the off-diagonal part of J(P) sums to zero at interior path vertices, +1 at the first and (-1)^(n-2) at the last. Thus if L_a,R_a count starts and finishes at a respectively,
sum_{b!=a} M_ab = L_a + (-1)^n R_a.
Summing yields the archived open formula, exactly 2H for even n and 0 for odd n. The diagonal sum is H for odd n and 0 for even n, independently. For every named cut A, the cross-cut sum is the signed number of path-edge crossings, summed over actual paths. This keeps actual path positions, not just parity of the cut size.

## Sharp universal spectral radius

All J(P) are permutation conjugate to the same real symmetric tridiagonal J. J² has diagonal 2 at endpoints, 3 at interior sites, entries -1 at distance2, zero elsewhere. Split odd and even sites. For n=2r, each r-site block has diagonal 2 at one end and 3 elsewhere, constant off-diagonal -1. The elementary sine recurrence with a reflected endpoint gives eigenvalues 3-2cos((2j-1)pi/(2r+1)), j=1..r. For n=2r+1, the r+1-site block has 2 at both ends, the r-site block has 3 everywhere, with respective eigenvalues 3-2cos(j pi/(r+1)), j=0..r and j=1..r. These formulas follow by extending a vector u over a tridiagonal chain with ghost boundary values u_0=u_1 for endpoint diagonal2 and u_0=0 for diagonal3 (similarly at the right end), then solving the second-order recurrence. Consequently
||M(T)||_op <= H sqrt(3+2cos(2pi/(n+1))).
This is sharp at each n, attained by the transitive tournament (one path); same bound holds after replacing H by weighted path mass. More generally every convex unitarily invariant norm of M/H is at most the corresponding norm of J, by the matrix mixture. This lifts the prior transitive spectral calculation to every tournament, without claiming those spectra are all attained.

## Exact separation of distinct path matrices and a strict Frobenius refinement

Let delta_n=min ||J(P)-J(Q)||_F² over distinct labelled permutations. For n>=4 even, delta_n=4; for n>=5 odd, delta_n=8; n=2 gives8 and n=3 gives12. The two small values can be checked on the 2 and 6 permutations, respectively.

Proof at larger orders: a differing diagonal costs at least8 because counts of each sign are fixed. If diagonal agrees, a differing shared edge sign costs8 (two matrix entries differing by2), and an edge removed/added costs at least4 total. If the underlying undirected path is unchanged, Q is reversal of P, which changes diagonal for even n and all edge signs for odd n. Thus the universal lower bound is4. Equality4 requires same diagonal, no shared-edge sign flips, and precisely one edge removed and one added. Given its endpoint signs and its edge sign, a shared edge has a unique direction in the permutation: it runs from the endpoint whose diagonal sign equals edge sign to the other. Removing one directed edge leaves two directed runs. Rejoining to a different directed Hamilton path while keeping both run directions means swapping these runs, i.e. cyclic rotation. Keeping all position parities would require both lengths even, impossible at odd n. Hence odd n has lower bound8 (every cost is a multiple of4). Sharp examples, using the standard P=(0,1,...,n-1): at even n>=4 take Q=(2,3,...,n-1,0,1), giving distance4. At odd n>=5 take Q=(2,3,0,1,4,5,...,n-1), giving8. These two paths can coexist in one tournament (they never request opposing orientations of a common edge).

Each J has squared Frobenius norm 3n-2. Expanding the squared norm of the mixture over H distinct paths gives the exact identity
||M||_F² = H²(3n-2) - sum_{unordered distinct path pairs P,Q} ||J(P)-J(Q)||_F².
Therefore
||M/H||_F² <= 3n-2 - (delta_n/2)(1-1/H).
Equality in the simpler norm bound ||M/H||_F²<=3n-2 occurs iff H=1, which iff the tournament is transitive. Indeed a nontransitive tournament has a directed triangle, whose three Hamilton path orders can each be extended one vertex at a time to full Hamilton paths preserving relative order on the triangle. For each insert, take the first existing vertex beaten by the new vertex; if none exists append, and otherwise predecessor beats the new vertex (or prepend). The three full paths remain distinct. The refined bound is a guaranteed separation, not a claim that equality in it is achievable for every H,n.

## Replay and connections

Enumerate each labelled orientation at n=2..6 and each permutation; include P exactly if all its directed edges exist. Sum J(P), compare named row sums to start/end counts, and check the refined Frobenius inequality. 33866 tournaments, zero failures. Compare standard path to all other permutations: delta_2..6=8,12,4,8,4. The analytic argument covers all n.
Roots: S6 trace formula; S287 transitive tridiagonal Smith/Fibonacci transfer; S299 Walsh symmetry; S277 endpoint deletion. Peer [rooted return hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/39dcf912d614abd6aba286e7e8b55d9f1da497bf) also retains named endpoints before aggregate inversion. Here path order enables a sharp operator bound; converting Hamilton-count gaps into a useful spectral certificate remains open. No claim to solve Chan–Pak.
