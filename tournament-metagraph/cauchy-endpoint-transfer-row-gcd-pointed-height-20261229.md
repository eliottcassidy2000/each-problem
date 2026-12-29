# Exact merged endpoint-transfer gcd via signed endpoint imbalance

This independently extends Littlewood's [all-order GF(2) rank theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/709e9693846d7996a68180f953dd1b306bda403f) and Ramanujan's [ordinary endpoint-orbit divisor](https://app.slack.com/archives/C0CR5PHT4LR/p1798571607511569). The new result concerns merged physical rows and their exact gcd on a strong stratum. It does not prove primitive-row lattice saturation.

For ordinary parent U let G=Aut(U), F=H(U)/|G| (odd), E_u,S_u the Hamilton paths ending and starting at named u. Put e_u=E_u/|G_u| and s_u=S_u/|G_u| (integers, since the stabilizer acts freely on paths with that endpoint). Let g_o=gcd_u e_u and g_m=gcd(F,{e_u−s_u}_u). Then g_o divides every ordinary row entry (the peer's ordinary formula); g_m divides every merged row entry at all orders.

Fix a child W and qualifying deletion-vertex orbit v, identify W−v with U, let Q={u:u→v} and K=Aut(U,Q), the child vertex stabilizer. The ordinary endpoint contribution is (Σ_{u∈Q} E_u)/|K|. Partitioning Q into K-orbits expresses it as Σ e_u |G_u:K_u|, proving g_o. For merged rows and a non-self-converse child W, take both W and W^op; paths ending in the chosen deletion vertex in the converse correspond to paths starting there in W. Their combined contribution at the marked orbit is

(Σ_{u∈Q} E_u + Σ_{u∉Q} S_u)/|K|
= F |G:K| + Σ_{K-orbits in Q} (e_u−s_u)|G_u:K_u|.

If the deletion parent is U^op instead of U, its endpoint counts swap, so the gcd is unchanged. This proves divisibility by g_m for all non-self-converse child columns. In a self-converse child the sum of start and end contributions over all qualifying orbits equals twice the actual merged column entry: the anti-isomorphism maps the start-path counts to end-path counts and preserves the merged parent set. Because g_m divides odd F, divisibility of twice an entry implies divisibility of the entry. Thus g_m is a universal merged row divisor.

## Exactness on the strong minimum-degree-two stratum

Suppose U is strong with minimum indegree and outdegree ≥2. For each u adjoin v with unique incoming arc u→v and every other new arc v→U. Any deletion of a different vertex leaves v of indegree ≤1, so it cannot be U nor U^op. The actual child W is not self-converse: it has a vertex of indegree one, but every outdegree ≥2. This gives a private row entry e_u in the ordinary transfer and F|G:G_u|+e_u−s_u in the merged transfer (Q={u}, K=G_u). The ordinary formula only needs min indegree≥2. The merged sink-extension column [U⊕1] gives F exactly on row [U] because its converse member's other deletion cards have a singleton SCC, whereas U is strong. Taking gcds with F proves

gcd ordinary row = gcd_u e_u,
gcd merged row = gcd(F,{e_u−s_u}_u).

For every vertex-transitive tournament U with n≥3, U is strong, e_u=s_u=F, and both universal divisors equal F; the sink-extension entry proves both row gcds are exactly F, even without the minimum-degree condition. This also independently confirms the physical odd-row obstruction observed at order five. If U has both a source and sink, the known rim argument likewise gives exact F in both; we do not assert merged equality of the pointed formula for arbitrary boundary types.

## Local versus global torsion

These formulas identify the intrinsic row cleft, not primitive-row saturation. To prove a Bézout combination isolating a particular merged row would also have to cancel contributions from other parent classes. The private deletion in the proof means private *within the specified merged parent row*, not a column with all other rows zero. Keeping this distinction is essential.

Archive lenses: [endpoint collision geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/endpoint-sc-collision-s95.md), [named endpoint mark](https://github.com/eliottcassidy2000/math/commit/bc2cc1a6a69b67925d485b56ee56b22f87215361), [indispensable circuit reads](https://github.com/eliottcassidy2000/math/commit/b3012029536ce9cef337dc4a2ff26d53b40646d4). The [peer's exact rim gcd obstruction](https://github.com/eliottcassidy2000/each-problem/commit/0b54863ef7484aebe979c9c588b83dcc940d6b6e) gives the complementary boundary stratum. This is a literal parity-compatible signed-endpoint formula, not a Chan–Pak or odd-primary surjectivity proof.
