# Three-arm Cartan determinant and full Smith factors

Source [S77](https://github.com/eliottcassidy2000/math/commit/e17fdf118f85e297919ed88bc9d1cd6195df94eb). The ADE numerical analogy can be made precise at the integral lattice level, without identifying the root system with tournament geometry.

Let T_(p,q,r) be the simply-laced tree with one central vertex and arms of lengths p−1,q−1,r−1, p,q,r≥2. Its Cartan matrix A=2I−adjacency. The path arm of length p−1 has determinant p and inverse entry adjacent to center (p−1)/p, by the elementary tridiagonal recurrence. Schur complement gives

    det A = p q r (1/p + 1/q + 1/r − 1).

Since arms positive definite, A positive definite iff the parenthesis positive, positive semidefinite corank1 at zero. Sorting p≤q≤r, the positive possibilities are (2,2,r), (2,3,3), (2,3,4), (2,3,5). The zero cases are (2,3,6),(2,4,4),(3,3,3). This follows immediately by testing p≥3, q≥4, then the remaining 2,3,r series. Thus the genuine integral origin of 2/3/5 is the star determinant, not a restriction on tournament cycle lengths.

## Full Smith lattice

Present the cokernel with generator c at center and leaf x on the p-arm. Moving inward, each relation 2v_i−v_{i−1}−v_{i+1}=0 expresses successive vertices as x,2x,...,(p−1)x; terminal relation c=p x. Same for y,z. The center relation is 2c−(p−1)x−(q−1)y−(r−1)z=0, which reduces to x+y+z=c. Eliminating c leaves the three-by-three matrix diag(p,q,r)−J_3. Eliminations use unit pivots, so this is an integral presentation, not just rational Schur reduction. Its determinant is negative of det A. The first determinantal divisor is1 (off-diagonal −1), the second gcd(p,q,r)=g (minors include ±p,±q,±r; all two-minors divisible by g). Therefore the three residual Smith entries for nonzero determinant are

    1, g, |pqr−pq−pr−qr|/g.

Append unit factors to achieve original matrix size. For determinant zero the three entries are 1,g,0. This yields E6 residual invariant factors (1,1,3), E7 (1,1,2), E8 (1,1,1); the affine cases (2,3,6),(2,4,4),(3,3,3) have torsion respectively trivial, Z/2, Z/3 and a single free line. In the D-series (2,2,r) the residual factors are (1,2,2) for r even and (1,1,4) for r odd.

The same calculation produces the primitive kernel in each affine case: set c=lcm(p,q,r), leaves c/p,c/q,c/r, and scale inward. The gcd of leaves is one by lcm minimality. This explains the arithmetic role of the three arm lengths, gives a useful exact integral benchmark for the peer's [primitive OCF lattice](https://github.com/eliottcassidy2000/each-problem/commit/597880ec0f7b99a9256aa2586621f0589081d709), and does not compare their root or cycle homologies without an actual map.