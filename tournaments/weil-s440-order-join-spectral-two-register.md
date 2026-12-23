# S440 — exact spectral two-register law for H-neutral insertion

Source [opus S440 spectral insertion probe](https://github.com/eliottcassidy2000/math/commit/5c8b9287cddf4e13053cfc4818d586bef0818029). Nullity alone cannot distinguish a down-set insertion: skew tournament matrices have determinant odd modulo 2 at even order and rank n−1 at odd order (every even principal submatrix nonsingular modulo 2).

For skew tournament matrix S set p=det(xI−S), q=1^T adj(xI−S)1. For ordered join A→B, with all cross entries +1 in upper block, exact laws:
p_AB=p_A p_B+q_A q_B; q_AB=q_A p_B+p_A q_B.
Equivalently p±q multiply independently. Proof over rational functions: let a=q_A/p_A, b=q_B/p_B. Rank-one Schur complement gives det=p_A p_B(1+ab). For solving (xI−S_AB)w=1, aggregate sums r,s satisfy r=a(1+s), s=b(1−r); r+s=(a+b)/(1+ab). Multiply by determinant to get q identity. Polynomial equality extends through singular x. Thus all permutations of ordered SCC blocks preserve the full pair (p,q), and inserting one vertex in any of the H-neutral n_SCC+1 positions gives the **same** characteristic polynomial x p+q and marked polynomial p+xq. This is a genuinely spectral down-set consequence, not spectral characterization of neutrality. E.g. a 3-cycle and transitive triple are skew-cospectral (p=x³+3x), though only one is H-neutral from 2 vertices. Their q differ. Thus paired register distinguishes more than p, but no claim of full reconstruction.

Exact modular replay 3000 joined pairs (random orders 1..7 and x mod1009): compute determinant of xI−S and q as det(xI−S+J)−det(xI−S); both identities hold. Since this is algebraic proof, modular checks are merely controls.

Connection to S439's closed sets: join order is invisible to (p,q), yet named endpoint ports can change. Compare S401 torus quotient, S156 prime-local saturated lattice, peer Hadamard S5925 scalar cone ledger vs physical group gluing. This two-coordinate multiplication is the split-complex (j²=1) algebra, an exact instance of the archive's addition/multiplication duality, not a shtuka construction.
