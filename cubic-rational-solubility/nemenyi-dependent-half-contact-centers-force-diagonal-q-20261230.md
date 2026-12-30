# Dependent half-contact centers are independent and diagonalize the q-bank

30 Dec 2026. Strengthens [reciprocal center determinant identity](https://github.com/eliottcassidy2000/each-problem/commit/8186e690ef37051e79afee2cad952d06b016eef4). Assume actual outside-transitive three-conic branch with transverse conics g_i and invertible projected nodes, so no common q_i zero lies on a discriminant crossing, and delta budget exactly12. Use the literal three-pair Latin property of the rank-one contact grid.

In the pair normal coordinates g1=I, g2=D diagonal with distinct nonzero d_i, the normalized half-chord matrices U,V have zero diagonal, satisfying for each cyclic pair j,k complementing i,
    v_ij=c_i u_ik,     v_ik=c_i^{-1}u_ij,
    c_i²=−r_ij/r_ik, r_ij=1−d_j/d_i.
We previously derived det V=±det U. In the dependent case choose centers x in ker U, y in ker V. Their coordinatewise product w_j=x_j y_j satisfies
    w_j=c_i^{-2}w_k
**even when a coefficient vanishes**. If u_ij≠0, multiply the U-row equation by y_j and substitute the V-row equation, then cancel u_ij. If u_ij=0, its other coefficient is nonzero and the two row equations give x_k=0 and y_j=0, so both products vanish. Thus w is proportional (possibly by zero) to (d2−d3,d3−d1,d1−d2). This proves mutual polar conjugacy for BOTH g1 and g2 universally:
    x^T y=x^T D y=0.
No division by a center coordinate is required.

## Geometric independence of the three centers

If a dependent half-contact bank for g1 occurs, all three banks are dependent by determinant synchrony (also by field transitivity). Each has rank exactly two: any two of the chords distinct, or equivalently the pair normal form has a nonzero principal rank-two minor after Latin labels. A simpler general argument is that if two q_i restrictions have the same chord on a g_j, their common two zeros there would be simultaneous q_i zeros on D, which cannot occur here: if two q_i vanish on D then c=0 and dD=0, an unmarked or boundary singularity, contrary to the exact invertible-crossing property. Hence the three half-divisor lines are distinct; dependence means they form a pencil with one well-defined center P_j.

P_j does not lie on its own conic g_j: otherwise all three half-chords vanish there, forcing q_i=c=0, hence a singular point of D not among the invertible crossings. This contradicts the exact budget. For every pair i,j, the corresponding centers P_i,P_j are mutually polar-conjugate under both g_i and g_j by the calculation above. They cannot coincide, since that would force P_i on g_i. If the three distinct centers were collinear, the g_i-polar line of P_i would contain the other two centers and hence P_i itself, again impossible. Thus **the three centers form a projective basis.**

In that basis the symmetric matrix G_j of g_j maps P_j to a covector vanishing on both other centers, and its j diagonal entry is nonzero. Each rank-one relation
    q_i=λ_ij g_j+γ_ij ℓ_ij²
then gives Q_i P_j=λ_ij G_j P_j since ℓ_ij(P_j)=0. Therefore **all three q_i are simultaneously diagonal in the center basis**, and each g_j has only one possible off-diagonal pair, precisely the other two coordinates. This is a stronger structural reduction of the dependent rank-two branch: it is not necessary to assume simultaneous diagonalization of the q-bank or independent centers. The three discriminant conics need not be diagonal in these coordinates.

The center basis is equivariant under the three conic labels, so it descends projectively as the corresponding cubic étale coordinate axes. The diagonal q-bank leaves the cubic c and the three possible mixed g coefficients as a smaller explicit arithmetic problem. This proves no rational witness by itself.

## Scope and archive links

The proof uses [the reviewed outside-transitive three-conic projection](https://github.com/eliottcassidy2000/proven-conjectures/commit/8c376d77369c17a6abb288fecbe05a90a16cd54e) and the nine rank-one contact relations. It does not assume the associated critical Veronese maps for independent half-divisor columns. Three relevant archive mechanisms: [dual root registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [marked tangent rank](https://github.com/eliottcassidy2000/math/commit/3e38ac60b5960a20821b0209d91ea01b5b974c48), [literal form-dependent boundary](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The exact double polar pairing, not a numerical rank count, forces the new rational carrier.
