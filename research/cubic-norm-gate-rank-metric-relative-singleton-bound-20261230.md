# The row bound is strict for r>2

Follow-up to [1afa7b](https://github.com/eliottcassidy2000/each-problem/commit/1afa7bfc15becf136858451785fad08ec6b503f9). Consider linear profile codes K⊂C⊂Mat_{r×n}(F3) with dim(C/K)=2 and every nonzero coset consisting entirely of rank-r matrices. The previous row argument gave dim K≤r(n−2). I now show equality is impossible for r>2, and prove the stronger universal bound dim K≤r(n−2)−(r−2). This is about the sufficient full-rank condition, not all norm-gate subgroups.

For every nonzero row functional α on F3^r we have

    dim αK ≤ n−2,
    ker(α:C→F3^n) ⊂ K.

## Equality classification

If dim K=r(n−2), take the standard row-coordinate projections K_i. Each has dimension ≤n−2. The injection from K into the product of its row projections must therefore be onto and each projection must have dimension exactly n−2. For α=e_i+e_j, αK=K_i+K_j has dimension ≤n−2; hence all K_i agree with one subspace L⊂F3^n of dimension n−2. Thus K=P⊗L is exactly the product of a common row space.

Reduce matrices modulo L in every row. The quotient has just two columns (after choosing a basis of F3^n/L). For any A in any nonzero coset, choose row corrections in K independently to replace every row by a representative in a fixed two-dimensional complement of L. That produces an element of A+K of rank ≤2. Consequently no full-rank quotient exists at equality for r>2.

## Stronger defect bound

Write c=r(n−2)−dim K≥0. For a nonzero coset choose one invertible rank-r matrix A∈C\K. For each row coordinate i choose a subspace R_i⊂F3^n complementary to K_i. By the projection condition, the image of αC for α=e_i has dimension dim K_i+2; in particular A_i modulo K_i is nonzero. We can independently reduce rows using the *product* Kprod=⊕K_i, but the actual K has codimension e=dim Kprod−dim K≤c. Thus the possible corrections to A in Kprod form a coset modulo K of dimension e.

Choose any rowwise correction to replace A by a matrix with every row in its respective R_i. This need not have rank≤2 because the R_i may differ. Instead for a chosen subset S of rows with identical K_i one can reduce their rows together into one complement, giving rank≤2 on that subset up to e residual constraints. Without a further estimate on the variation of K_i, this does not prove the claimed stronger general defect bound. **Only strictness of the row bound is established here.**

The exact maximum for r≥3 remains between r(n−r) from the field-multiplication construction and r(n−2)−1. The equality mechanism is a concrete projective phenomenon: saturating every row observer forces a common two-dimensional quotient, which cannot carry a genuinely higher-rank mark.
