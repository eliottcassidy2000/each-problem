# GLN Rewriting: nonuniform geometric rank tariff

Pinned source 9924a353b78b2920c20fdf585ae0e302d6206451. Read complete Rewriting.lean and Rewriting/{Flags,Pushforward,TransferMatrices}.lean in AbcConjecture/Foundations/DiagonalArgument. This is a source-level semantic refinement, not a Lean kernel replay or proof of abc.

The local RewritesAtCenter uses rho(h,i)=2(2Dh+1)^i. Its Near witness charges rank at endpoint epoch, entry magnitude <= k 2^(h+1), and residual congruence tolerance 2k/2^s. Near.trans adds the three budgets. In chain_near, the final use of rho_mono replaces all preceding epochs by the terminal one. That loss is unnecessary.

## 1. Exact nonuniform rank tariff

Let a_0=i and a_{j+1}=a_j+k_j for a sequence of B actual local center replacements. Supposing the same source-local context hypotheses hold at each step with factors-through-width n_j and face alphabet T_j (the cellContext construction has n_j=|Gamma| |O_j| and |O_j||T_j|=|Sg|), the telescoped near witness has
rank <= sum_{j=0}^{B-1} k_j rho(h,a_{j+1}) n_j |T_j| / 2^Delta,
entry magnitude <= (sum k_j) 2^(h+1),
and congruence error <= 2 sum k_j / 2^s.
Proof: take the actual successive matrices on the common external label sets, summing their local residual matrices, and use ordinary rank subadditivity, triangle inequality, and the exact source Near.trans congruence argument. At each intermediate step the partially rewritten product is precisely the transfer-matrix product of the replaced prefix and unreplaced suffix, as in source sum_mul_chain_succ. Nothing assumes independence of the controls.

In the source uniform k case put A=2Dh+1 and q=A^k. For q>1, the new rank budget is the old terminal-scale single-cell budget multiplied by (1−q^(−B))/(1−1/q), rather than B. In particular if D,h,k>=1 it is <=(3/2) times that single-cell budget, independently of B. The norm and congruence tariffs are still linear Bk. If q=1 use B; if k=0 the contribution is zero. The actual cap must also be min(|Xl|,|Xr|,floor(sum budgets)). This is a sharper consequence of the same source local hypotheses, not a statement that all ranks are attained simultaneously or that the full diagonal argument has been verified.

## 2. Sharper context availability check from transfer matrices

For each Gamma label, form the nonnegative matrix M_j^gamma with entries nrm_D of the actual cell currently used. Write l_j^gamma(xl) and r_j^gamma(xr) for nonnegative prefix and suffix envelopes obtained by multiplying the endpoint norm vectors by these matrices, using replaced prefix and original suffix. From nrm_sum_le and nrm_mul_le, these bound the true partial word norm entrywise. Therefore the exact bound on the local context's norm sum at cell j is
sum_gamma ||l_j^gamma(xl)||_1 ||r_j^gamma(xr)||_1,
not a uniform power of |Sg|. This follows by summing over the two independently indexed state endpoints; the face bijection used by cellContext preserves the sum. If its supremum over external labels is <=2^c, the local Cx.norm requirement follows. The same factor-through-width proof remains unchanged. Consequently sparse rows, zero fibers and normalized stochastic transfer tables can permit substantially longer rewrite windows under the same norm budget. For example if all matrices have row and column sums <=1 and both endpoint norms have l1<=2^m uniformly, the context norm bound is |Gamma| 2^{2m}, independent of B; source's uniform entry bound price (B+2)(g+m) is not needed in this special case. This is a sufficient actual local check, not a converse (signed cancellations can lower true norms further). It is compatible with the Flags actual two disjoint indicator resources: no joint flag is silently added.

Archive roots: [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033); [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1); [local boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). The peer's exact critical collector overlap law likewise keeps individual clock costs before collapsing them; the present chain is a deterministic signed algebraic model, not a Collatz orbit.
