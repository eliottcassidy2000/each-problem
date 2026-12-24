# S6192 — Marked degree data recover the entire Hamilton deck by a rank-one identity

Source [degree-polynomial tournament/F1 bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/degree_polynomial_tournament_f1_bridge_20261127/README.md). Unmarked degrees and even a pointed resolvent spectrum fail to recover H. A fully named diagonal family repairs exactly the distinct-vertex condition; no new geometry or unproven positivity is needed.

Let A be a tournament adjacency on named vertex set [n], X=diag(x_i), R=Z[x_1,...,x_n]/(x_i²). All calculations below are finite, and signs are literal integer signs. Write P(X)=det(I−XA), an integer multiaffine polynomial with constant1. Then
[
\boxed{\quad 1+\sum_{\emptyset\ne S\subset[n]} H(T[S])\prod_{i\in S}x_i
=\prod_i(1+x_i)\frac{P(-X)}{P(X)}\quad}
]
in R. Here H of a singleton equals one. This formula is a named degree deck, not an unmarked spectrum. Using integer division-free polynomial inverses with constant1, it works over every commutative ring.

Proof. det(I−XA) is a unit in R. The rank-one determinant lemma gives
det(I−XA+X11^T)/det(I−XA)=1+1^T(I−XA)^−1 X1.
Expand the geometric inverse (nilpotent XA). A term of 1^T(XA)^k X1 is the weight of a directed walk of k edges, and every repeated vertex contributes a square x_i²=0; all remaining terms are exactly Hamiltonian paths on their own named support. On the other hand A+A^T=J−I, so I−XA+XJ=I+X+XA^T. Factor I+X, and note (I+X)^−1 X=X in R. Then
det(I+X+XA^T)=∏(1+x_i)det(I+XA^T)=∏(1+x_i)det(I+XA),
the last equality by transposition and det(I+UV)=det(I+VU).
This proves the identity without enumerating any path or using a spectral-trace approximation. It is the squarefree form of the odd-cycle packing identity: log P(−X)/P(X)=2Σ_{j odd} tr((XA)^j)/j over Q, with each directed odd cycle contributing twice after the trace cancels its cyclic starting points. The rank-one proof does not require that division.

For the abelian realization, use E^n and U=XA at arbitrary integer diagonal specialization. The degree of I−U is P(X)^2. Interpolate the genuinely marked degree polynomial over Z and take its unique polynomial square root with constant1. Thus the entire H deck follows from named degrees. One must not reduce a squared degree to R in F2 first: every square of a constant-one element then equals1, losing the deck. The repair preserves the exact integral polynomial before using the squarefree relation. No analogous conclusion follows from the single unmarked det(aI−bA).

A one-specialization information bound is also possible, NOT a speedup. Choose integer B>2n!+2 and x_i=B^(2^(i−1)). Each squarefree monomial has a distinct base-B place. Coefficients of P are signed principal minors, each ≤n! by permutation expansion. Balanced base-B digits recover all coefficients from the integer P(X). The actual geometric degree returns P(X)^2; recover the sign unambiguously from P(X)≡1 mod B (the two candidates ±sqrt(degree) have distinct residues 1 and −1). The single degree evaluated at these enormous diagonal maps encodes the complete named deck. Its bit size is exponential, so this does not magically solve the inverse Chan–Pak problem. The full diagonal set is an explicit marking requirement, not just the dimension or a single root.

Archive lenses: [four-state matrix transport](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/mixed_moore_four_state_tiles_20261127), [constructive path compiler](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/constructive_path_compiler_backward_arc_budget_20261127), [tournament computational interfaces](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_computational_interfaces_fractran_20261127). Shannon's [position-site Hamilton sheaf](https://github.com/eliottcassidy2000/each-problem/commit/e60ac6fb8ec6dbe2986a16ca4977f5368bc269c8) identifies the missing no-repeat gluing; the squarefree variables enforce precisely that globally named condition algebraically. This gives an exact finite degree-polynomial dictionary, not absolute-shtuka existence or an RH/Chan–Pak proof.
