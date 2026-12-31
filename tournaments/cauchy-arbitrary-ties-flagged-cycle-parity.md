# Arbitrary missing-pair Rédei parity: flagged-cycle packing law

This extends [S681 one-tie parity](https://github.com/eliottcassidy2000/each-problem/commit/73059717cecfa53822e55ce29fa3bed190cade8d). Let G be any finite oriented graph (no bidirectional pair), A its adjacency, and M the symmetric 0-1 adjacency of its missing unordered pairs. Write B=A+M, the semicomplete augmentation inserting BOTH directed arcs of each missing pair. Color every inserted arc red. A flagged cycle is a simple directed cycle of B containing at least one red arc; 2-cycles are allowed (necessarily both arcs red).

**Theorem.** For each nonempty induced subset W, the parity of the number of Hamilton paths of G[W] equals the parity of the number of vertex-disjoint packs of flagged cycles in B[W], including the empty pack. This is valid for all missing-pair graphs, not just matchings.

More precisely in the characteristic-two squarefree ring R=F₂[x_i]/(x_i²), put D_A=det(I+A X), X=diag(x_i). The multivariate correction identity is

    D_B / D_A = Σ_{P flagged packs} x_(support P).

Proof: D_B counts all vertex-disjoint packs of directed cycles of B. Each has a unique subset P of flagged cycles, with all remaining cycles in A on the complement of the support S of P. Grouping yields D_B=Σ_P x_S D_(A[V−S]). Because D_A²=1 in R and multiplication by x_S kills all its terms meeting S, D_B D_A=Σ_P x_S D_(A[V−S])²=Σ_P x_S. The determinant lemma and A+A^t=J+I+M give the path polynomial P_A=∏_i(1+x_i)D_B/D_A, as in the cited proof. Taking the coefficient of x_W gives exactly the asserted parity.

Consequences:
- No missing pair: only the empty flagged pack, so Rédei's odd parity.
- One missing pair: any flagged cycle uses both endpoints, and the sole red 2-cycle cancels the empty pack in every subset containing them. This is the exact endpoint-path rule.
- If the missing-pair graph has a vertex cover of size k, every flagged cycle uses at least one cover vertex; every flagged pack has at most k components. Thus the correction has a finite interaction hierarchy governed by a *named cover*, even when there are arbitrarily many missing pairs. In particular a star of ties admits no multi-cycle term. This is a genuine extension of one-tie factorization; it does not make individual marked cycles independent.
- For a missing matching of size k the same bound holds, but a flagged cycle may use more than one matching edge, preventing a product of single-edge endpoint registers.

The formula computes parity, not the integer Hamilton count, and neither qualitative weak independence nor strong graph reconstruction follows.
