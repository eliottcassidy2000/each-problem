# Marked reciprocal resolvent: the precise two-port transfer defect

Transfer 327: [Opus March S5](https://github.com/eliottcassidy2000/math/commit/3c8057bd2a987c9ec902a4a4c3373a50cd25ba71). The archive proposes a determinant/reciprocity route to the alternating transfer identity. Transfer 326 supplied a [balanced multiport combinatorial proof](https://github.com/eliottcassidy2000/each-problem/commit/3c1908150adf82d31a89c98b2e43868f8798aa5b). Here the rank-one determinant route gives a strictly more local identity, and identifies exactly when the two-port law fails for arbitrary digraphs.

Primary literature checked: [Irving–Omar, v3, Lemma 1 and Proposition 2](https://arxiv.org/html/2412.10572v3) gives the unmarked determinant ratio and determinant-permanent formula; their Corollary 20 gives the odd-cycle packing formula. [Grujić–Stojadinović, v2, §3](https://arxiv.org/html/2402.07606v2) has the literal subset coproduct. The following is our marked extension and direct calculation, not a claim to originate the unmarked identity.

## Definitions and marked reciprocity

Use the commutative squarefree algebra in variables z_i on a core of m vertices: z_i²=0, Z=diag(z_i). A is its zero-diagonal arc weight matrix; allow arbitrary weights, including bidirectional/missing arcs. Let A*=J−I−A^T be complement-converse. Write
  K_A=(I−ZA)^{-1} Z,  h_A=1^T K_A 1,  H_A=1+h_A.
H_A is the generating polynomial of directed Hamilton paths on each subset, with empty subset coefficient 1. Nilpotence makes the inverse finite; repeats vanish.

For a distinct named external port r let alpha_r be its row of exit weights to core vertices and beta_r its row of entrance weights from them. The rooted start and finish generating polynomials are
  B_r(z)=1+alpha_r K_A 1,
  E_r(z)=1+beta_r K_A^T 1.
Complement-converse changes the exit row to 1^T−beta_r. Define B_r^*(z)=1+(1^T−beta_r) K_{A*}1. Then the exact marked reciprocity is

  E_r(−z) H_{A*}(z)=B_r^*(z).

Proof: E_r(−z)=1−beta_r (I+ZA^T)^{-1}Z1. Since A^T=J−I−A*, and Z²=0,
  (I+ZA^T)^{-1}Z = (I−ZA*+Z11^T)^{-1}Z.
The rank-one inverse formula gives K_{A*}−K_{A*}1 1^T K_{A*}/(1+h_{A*}). Multiply by 1, substitute, and simplify. All denominators have unit constant coefficient.

When the core and the port are tournament-compliant, A*=A and alpha_r+beta_r=1^T. The identity becomes E_r(−z)=B_r(z)/H_A(z), on ALL subsets simultaneously, not merely the coefficient of the full spare vertex set. Thus for two named compliant ports a,b the literal signed transfer is the coefficient bank of B_a B_b/H_A; symmetry is automatic. More generally k outgoing or signed incoming ports with q signed incoming root-finish factors have generating polynomial ∏_r B_r/H_A^q (assuming all roots distinct, core excludes all roots and every root is compliant). This is a determinant-level formula for all disjoint assignments.

The unmarked determinant ratio is H_A=det(I−ZA+ZJ)/det(I−ZA). For a tournament the numerator simplifies to det(I+ZA^T)=det(I+ZA) in the squarefree ring: factor out I−Z as above, det(I−Z) cancels because det(I−Z) is not generally 1, but the numerator of the correct rank-one formula includes the loop correction. More explicitly:
  I+ZA^T = (I−Z)(I−ZA+ZJ),
  det(I−ZA+ZJ)=det(I+ZA^T)/det(I−Z).
Therefore H_A=∏_i(1+z_i) det(I+ZA)/det(I−ZA).
The singleton factor is essential. Taking formal logarithms in characteristic zero yields the singleton terms plus 2 tr((ZA)^ell)/ell for odd ell≥3, recovering the known odd-cycle packing specialization (each simple cycle occurs ell times). The marked formula is independent of this unmarked recovery.

## Exact defect formula and converse characterization

Let C=A+A^T−J+I (symmetric, zero diagonal), delta_r=alpha_r+beta_r−1^T. Then A*=A−C and
  K_C:=K_{A*}=(I+K_A C)^{-1}K_A.
Consequently
  E_r(−z)= [1+(alpha_r−delta_r)K_C1]/[1+1^T K_C1].
For two ports Q_ab=E_a(−z)B_b(z), Q_ba similarly. Their exact difference is obtained by antisymmetrizing the product in this displayed identity. If the core is a tournament (C=0), it reduces to
  Q_ab−Q_ba = [(delta_b K_A1) B_a−(delta_a K_A1) B_b]/H_A.
So the two distinct kinds of deviations are separately observable.

For an arbitrary core with compliant ports, take a with zero outgoing row (sink), b with all-one outgoing row (source). Then
  Q_ab−Q_ba = (h_A−h_{A*})/(1+h_{A*}).
The coefficient on {i,j} is exactly 2 C_ij: since the numerator has no terms of degree ≤1, the denominator cannot hide this first defect. Thus over integers or characteristic not two, these two universal ports and their two-site coefficients detect every missing/bidirectional pair in the core; symmetry for all such subset reads is equivalent to the tournament condition. With b instead having only its i-th exit equal to 1 and a still a sink, the two-site coefficient on {i,j} is C_ij, so the bank also works in characteristic two. This is a genuinely converse theorem, not merely sufficiency.

If C=U V^T has rank r over the coefficient field, the same defect register uses only an r×r inverse:
  K_C=K_A−K_A U(I+V^T K_A U)^{-1}V^T K_A.
A single missing/bidirectional core pair needs rank two, irrespective of the core order. All matrices are over the nilpotent algebra and all inverses used have identity constant term. This gives exact defect transport, not a scalar approximate detailed-balance argument.

## Replay
For 100 deterministic pseudorandom loopless digraphs at every m=1,...,8, compute all subset path counts by endpoint DP on A, A^T, and A*. Choose arbitrary binary beta. Form E(−z) by subset-size signs and compare its subset convolution with H_{A*} to B^*. Checked 51,000 exact coefficients. Then set compliant sink/source ports and check degree-two defect reads; 8,400 exact comparisons. Zero failures. This includes genuinely non-tournament cores and arbitrary port weights.

## Archive cross-links
- [Finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114): logarithm selects the odd cycles only after the singleton correction.
- [Shadow-or-loose correction](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83): actual defect matrix rather than nominal tournament class.
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): a named low-degree bank detects exactly the discrepancy.
- [Peer long-cycle endpoint kernel](https://github.com/eliottcassidy2000/each-problem/commit/eab7fbd14a9a59e7cf72ba33ec1a1640757215ea): an endpoint matrix is the right correction, not an unweighted cycle census.

This addresses the archived INV-046 route and supplies a marked version of reciprocity. It does not identify Feng's detailed-balance hypotheses with the tournament condition, imply different endpoint-count symmetries, establish a per-path Claim A or prove Paley global extremality.
