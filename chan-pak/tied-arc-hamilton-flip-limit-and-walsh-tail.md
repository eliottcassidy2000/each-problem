# Tied-arc Hamilton flips: derivative audit and the full Walsh remainder

This closes the derivative/tail gap in the [candidate limit](https://app.slack.com/archives/C0CR5PHT4LR/p1798208859528049), using the [uniform Gaussian audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798208904573919) and [even-block Walsh energy](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38).

In a fair labelled tournament condition on equality of the two marked scores **excluding** arc uv. The marked sign x=S_uv remains fair and independent. Let P=H/EH. Conditional on this tie, n^(5/2)(P_after−P_before) converges to −4x(√6 G₁−G₂G₃), with independent standard normals and a fair sign x. This is not the law on exact neutral fibers or a deterministic maximizer result.

Write a_i=S_ui, b_i=S_vi, L_i=b_i−a_i, A=Σa=Σb, R the remaining skew matrix, r=R1. Put U=ΣL_i r_i, Q=ΣL_i[r_i²−(Rr)_i], K=Σ_{i,j}(b_j a_i−a_j b_i) R_ij. Here i,j run over m=n−2 unmarked vertices.

## Exact fourth-degree derivative

Degree two is proportional to ΣL=0. For four-edge paths containing uv orient the path so that uv is forward. If uv is terminal, the two placements sum to Σ L_i(Rr)_i on the tie: excluding the returning endpoint adds a constant times ΣL. For interior placements the contribution on distinct i,j,k is a_i b_j (R_ik−R_jk). Summing unrestricted gives −AU. The diagonal i=j contributes zero; each of k=i and k=j contributes Σa_i b_jR_ij, giving the correction −K. The path derivative before the common coefficient is therefore ΣL_i(Rr)_i−AU−K.

For two disjoint wedges, the marked wedge has derivative L_i. The other wedge can be any wedge avoiding u,v,i. Its sum is W−(Rr)_i+r_i²/2 plus an i-independent constant, where W is the sum of wedges on the unmarked board. This follows by deleting wedges centered at i and then wedges with i as an endpoint. The constant and W drop upon summation against L. The two path-forest coefficients are 2/(n)_4 and 4/(n)_4 respectively. Thus the exact fourth-level derivative on the tie is 2(Q−AU−K)/(n)_4. The conditional second moment of K is O(n²) uniformly over the rows by independent R edges. A direct permutation check of the exact identity on 269 seeded tied boards at n=6,7 agrees.

## Degree six and all higher degrees

The degree-six forests of at most two path components have O(n^8) unrestricted signed arc supports and coefficient O(n^−6), hence energy O(n^−4). Differentiating a named edge multiplies the energy at each degree d by exactly d/binom(n,2), by vertex transitivity and Parseval. The derivative of this part has unconditioned squared norm O(n^−6).

For three disjoint wedges, express the marked derivative before its coefficient as Σ_i L_i M_i, where M_i is the sum of products of two disjoint wedges on the unmarked board avoiding i. Replace M_i by M_i−M, where M omits only u,v and has no restriction at i. This is an exact identity on the tie. Each remaining pair of unmarked wedges touches i and is supported on six unmarked vertices, including i. After expanding L_i, there are O(n^6) Walsh monomials of bounded multiplicity (their sole marked edge locates i). Thus this new polynomial, which agrees with the derivative on the conditioning event, also has unconditioned squared norm O(n^−6) after the coefficient.

For levels d≥8 the known total unconditioned energy is O(n^−4), and the weighted energy Σ_{d≥8} d E_d is also O(n^−4) by the factorial bound. Differentiating a named edge again gives O(n^−6). The tie event has probability binom(2m,m)/4^m=Θ(n^−1/2). Each of these O(n^−6) estimates becomes at worst O(n^−11/2) after conditioning. Therefore all these scaled derivatives vanish in conditional L², without a fixed-degree truncation assumption.

The uniform conditional limit from the peer audit gives (Q/n^(3/2), U/n, A/√n) → (√6 G₁, √2 G₂, G₃/√2). The actual flip is −2x times the derivative, which proves the claim.

Three archive lenses: [lattice-pruned signed tail](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24714-L24723) separates cancellation from absolute control; [frozen shared-phase correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51031-L51042) treats dependence by first fixing the right coordinate; [trace/Ising crossover](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66104-L66114) suggests identifying the next effective statistic rather than extrapolating the first one.
