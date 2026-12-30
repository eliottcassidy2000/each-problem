# Exact rank-four quadratic gate quotient, all widths

2026-12-30. Resolves the one-dimensional gap left by [rank-three result](https://github.com/eliottcassidy2000/each-problem/commit/6801a05bd7bf1fb7e8cc201ef2a08eda96a27173), using [Euler's rank-one slice viewpoint](https://github.com/eliottcassidy2000/each-problem/commit/f7dbea2a7e1ed84c7392a2cdc1013161468a5b84) on the **primal** kernel. Over F3, let K≤Mat_(4,n), T:F3²→Mat_(4,n) linear, every T(w)+K full row rank for nonzero core w. Then the sharp maximum is
    dim K = 4n−12    (n≥4).
The existing two F9 blocks (arbitrary strict upper block and all trailing columns) attain this, since 4(n−4)+4=4n−12. Actual s=21,a=7,r=4 gate order 3^61 is therefore optimal in the full-rank zero-anchor architecture.

## Proof of upper bound

Rank-three projection theorem and the chain rule already gave dim K≤4n−11. Suppose equality. For every nonzero output column u∈F3⁴ define the rank-one slice
    V_u={v∈F3^n : u v^t∈K}.
Project the output F3⁴ to its quotient by the line F3u. The projected cosets are all full rank 3, and the kernel of this projection restricted to K is literally V_u. Hence
    dim V_u ≥ (4n−11)−(3n−8)=n−3 = d.
This uses the rank-three theorem on arbitrary linear quotient, not just coordinate triples.

Fix an output basis e_1,...,e_4 and write V_i=V_(e_i). K contains the direct sum L=Σ e_i⊗V_i of dimension at least 4d. Since dim K=4d+1 exactly, there are two cases.

If L=K, exactly one V_i has dimension d+1, the other three dimension d. For u=e_1+e_2+e_3+e_4, the slice V_u is the intersection of the four V_i. Its dimension is at least d. Thus all three d-spaces equal a common S of dimension d and the fourth contains S.

If L has codimension one in K, each V_i has dimension d. Choose B∈K\L. At least two rows of B are nonzero modulo their V_i: if only row i were nonzero modulo V_i, subtract an element of L to make B supported on row i, contradicting the definition of the FULL slice V_i. Let J be this row support. For u=e_i+e_j, if J is not contained in {i,j}, a rank-one matrix u v^t in K cannot have nonzero coefficient on B modulo L, so V_u=V_i∩V_j. Its dimension is at least d, hence V_i=V_j. Since |J|≥2 there is at most one exceptional pair. The other pairs connect all four rows, forcing all V_i=S of dimension d.

In BOTH cases K contains the full U⊗S, a common row space. Decompose F3^n=S⊕S' with dim S'=3. For any nonzero w, subtract the S components of every row of T(w) using U⊗S⊂K. The resulting member of the coset has rank ≤3, contradiction. Thus dim K≤4n−12.

The result is exact at every width, not just 4×4. The same projection/entropy argument applied to this new rank-four bound gives dim K≤rn−3r at all r≥4. At r=5 the block lower bound is 5n−18, so three dimensions remain open.

## Archive lenses
- [Projective rank-one adaptive budget](https://github.com/eliottcassidy2000/math/commit/67aa8e03de361554affa32180c05e1b65eab9198): disjoint residue output lines charge separate measurements. Here every named output line has its own large primal kernel slice.
- [Common binary subspace of odd-clock reads](https://github.com/eliottcassidy2000/math/commit/225d10e97c5b664a59e5c4d44d2da234f45c1ed1): intersect separately marked images before interpreting a global register. Here the sufficiently large common slice annihilates a rank direction in every coset.
- [Joint actual-prime divisibility pivot](https://github.com/eliottcassidy2000/math/commit/89125c95949668af60084c870aca7a1992f313dc): overlap need not obscure a unique remaining pivot. Here the one-dimensional defect above the independent row slices cannot corrupt more than one pair.

These are exact linear-algebra results. They imply neither full Selmer neutrality nor a rational seed nor the unrestricted primitive-recursive cubic algorithm.
