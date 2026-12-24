# Rooted odd-cycle packing by a rank-one determinant
Archive pass opus:2026-03-07:S36. [Historical Claim A and specialization](https://github.com/eliottcassidy2000/math/commit/73fa09fb1ec603230163d6b511be2f53e6f684e1). This is a direct matrix proof of the classical identity, and an explicit marked extension.

Let A be the 0/1 adjacency matrix of a tournament, X=diag(x_v), and work over Q[x_v]/(x_v²). Write x_S for the product on a subset and P=1+Σ_{S≠∅} H(T[S])x_S. Then
`P = det(I+XA) / det(I−XA) · ∏_v(1+x_v)`.
Indeed A+Aᵀ=J−I, so I+XA=(I−X)(I−XAᵀ)+XJ. Apply the rank-one determinant lemma with XJ=x·1ᵀ. The scalar correction is 1+1ᵀ(I−XAᵀ)⁻¹x=P by expanding as walks; repeated vertices vanish. Also det(I−XAᵀ)=det(I−XA) by transposition and det(I−UV)=det(I−VU).

Logarithms are finite in this ring. The log determinant ratio is 2 Σ_{k odd} tr((XA)^k)/k, so only directed simple odd cycles survive; each is counted k times. As A has zero diagonal, k=1 contributes zero. Therefore
`log P = Σ_v x_v + 2 Σ_{C odd} x_{V(C)}`.
Exponentiation gives 2 per disjoint odd cycle and 1 per unused singleton. In particular the squarefree logarithm is an exact triangular inverse: the data H(T[S]) for all induced vertex sets determines the multiplicity of odd cycles on each exact support by a signed set-partition sum. It neither distinguishes multiple circular orders on a support nor records even cycles.

## The rooted decoder
Extract the coefficient of x_v while keeping all other variables formal, writing P=P₀+x_v P₁. Since x_v²=0, the ratio is
`P₁/P₀ = 1 + 2 Σ_{C odd, v∈C} x_{V(C)−{v}}`.
This quotients out the complete unmarked exterior path count, rather than just deleting it. The identity on a target vertex set X gives
`H(T[X∪{v}])−H(T[X]) = 2 Σ_{C∋v, V(C)⊆X∪{v}} H(T[(X∪{v})−V(C)])`.
It is also a practical support certificate for abstract candidate tables: all coefficients in log P on non-singleton even supports must vanish, and on nonsingleton odd supports must be nonnegative even integers. These are necessary consistency tests, not sufficient tournament realizability conditions. Marked derivatives recover the incidence lost in the total deficit count; e.g. a 5-cycle vs two triangles is no longer the same degree-four budget.

Connections: this factors the through-v clique argument into a marked quotient, uses the earlier subset deletion inversion without enumerating typed cycle packs, and contrasts with S35c11's consecutive-position marks, which keep location on a path rather than the names of underlying vertices.
