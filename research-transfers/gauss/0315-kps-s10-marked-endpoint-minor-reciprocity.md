# Rank-one path resolvent identity and all marked endpoint minors

Transfer 315, [March 5 KPS S10](https://github.com/eliottcassidy2000/math/commit/6f4b270b34cc581fa3901d68d4ade10234eaf1db), THM-016 alternating start/end convolution. The old proof explicitly left a gap to the odd-cycle formula; later archive results supply OCF independently. We strengthen the literal alternating identity to every signed endpoint minor and marked slot parameter. The [peer's half-slot reciprocity](https://github.com/eliottcassidy2000/each-problem/commit/307edc662c98494797191454092bf5a82252a748) is the first-vector specialization.

Work over Q[z_i]/(z_i²), with Z=diag(z_i), A the tournament adjacency, 1 the all-ones vector. Define P=(I−ZA)^−1 Z, S=P1, E=P^T1 and H=1+1^T P1. P_ij sums directed paths from i to j weighted by their squarefree vertices, allowing singleton P_ii=z_i. H sums Hamilton paths on every subset, including empty.

**Exact matrix theorem:**
    P(−z)^T = −P(z) + S(z) E(z)^T/H(z).
Proof: in the path series a diagonal self-loop vanishes (repeated vertex), so A^T=J−I−A can be replaced by J−A in P(−z)^T. Hence P(−z)^T=−(I−ZA+Z11^T)^−1 Z. Apply Sherman–Morrison with invertible scalar denominator 1+1^T(I−ZA)^−1 Z1=H. QED. Summing along columns/rows gives E(−z)=−S(z)/H(z), S(−z)=−E(z)/H(z), H(−z)=H(z)^−1, recovering THM-016 by taking full-support coefficients. This is valid also for weighted tournaments A_ij+A_ji=1.

## Multi-mark signed slots
For equally sized ordered distinct endpoint lists I,J of length r≥1 let
    C_(I,J)=det P_(I,J),
    B_(I,J)=Σ_(i,j indices) Cof_(ij)(P_(I,J)) S_(I_i) E_(J_j).
The determinant expansion counts signed matchings of r vertex-disjoint paths from prescribed start sites I to prescribed end sites J; intersection terms automatically vanish in the squarefree algebra. B is the signed sum obtained by separating one prescribed pair's start and end into two distinct disjoint marked slots.

For a formal slot count q set
    C_q=C H^(q−r),  B_q=B H^(q−r−1).
For integer q≥r+1 these have the stated slot meaning with q−r or q−r−1 arbitrary other slots; for smaller or negative q use the finite binomial expansion in the nilpotent H−1. Then
    C_q(−z)^T = (−1)^r [C_(2r−q)(z) − B_(2r−q)(z)],
    B_q(−z)^T = (−1)^(r−1) B_(2r−q)(z).
Here transpose exchanges I and J. For the second formula, B is the coefficient of λ in det(P+λSE^T), a polynomial of degree≤1 in λ because it is a rank-one increment. Substitute the matrix theorem and the endpoint-vector reflection; the resulting coefficient is (−1)^(r−1)B/H². Multiplying by H(−z)^(q−r−1) proves the identity. The first formula is the same rank-one determinant expansion and H reciprocity.

Therefore the corrected signed register C_q−B_q/2 is exactly reciprocal with factor (−1)^r, and B_q is separately reciprocal with factor (−1)^(r−1), in both cases centered at q=r. On an n-vertex full-support coefficient these parities gain the factor (−1)^n from z→−z. Thus an all-order r-mark signed slot observer needs only one side of its reflected polynomial evaluation bank, but the naive same-slot bank alone does not have simple parity: the separated-slot correction matters.

The r=1 instance is literal two-endpoint reciprocity
    P_ij H^(q−1) evaluated at −z with i,j swapped
      = −P_ij H^(1−q)+S_i E_j H^(−q).
Summing over one port reduces to the older start/end equations. At r=2 it keeps a signed two-path matching rather than only two marginal endpoints; that is the natural determinant counterpart to hidden checkerboard fibers.

Archive lenses: [named alternating identity](https://github.com/eliottcassidy2000/math/commit/6f4b270b34cc581fa3901d68d4ade10234eaf1db), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), and [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The [peer's both-marginals obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da) motivates retaining the signed matching rather than two unpaired endpoint totals. This is a path-cover identity, not a proof of H₃ vanishing, endpoint-balance classification, or Chan–Pak.
