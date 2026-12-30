# The row bound is strict for r>2

Follow-up to [1afa7b](https://github.com/eliottcassidy2000/each-problem/commit/1afa7bfc15becf136858451785fad08ec6b503f9). Consider linear profile codes K⊂C⊂Mat_{r×n}(F3) with dim(C/K)=2 and every nonzero coset consisting entirely of rank-r matrices. The previous row argument gave dim K≤r(n−2). I now show equality is impossible for r>2, . This is about the sufficient full-rank condition, not all norm-gate subgroups.

For every nonzero row functional α on F3^r we have

    dim αK ≤ n−2,
    ker(α:C→F3^n) ⊂ K.

## Equality classification

If dim K=r(n−2), take the standard row-coordinate projections K_i. Each has dimension ≤n−2. The injection from K into the product of its row projections must therefore be onto and each projection must have dimension exactly n−2. For α=e_i+e_j, αK=K_i+K_j has dimension ≤n−2; hence all K_i agree with one subspace L⊂F3^n of dimension n−2. Thus K=P⊗L is exactly the product of a common row space.

Reduce matrices modulo L in every row. The quotient has just two columns (after choosing a basis of F3^n/L). For any A in any nonzero coset, choose row corrections in K independently to replace every row by a representative in a fixed two-dimensional complement of L. That produces an element of A+K of rank ≤2. Consequently no full-rank quotient exists at equality for r>2.

The exact maximum for r≥3 remains between r(n−r) from the field-multiplication construction and r(n−2)−1. The equality mechanism is a concrete projective phenomenon: saturating every row observer forces a common two-dimensional quotient, which cannot carry a genuinely higher-rank mark.
