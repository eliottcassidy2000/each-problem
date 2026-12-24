# Exact weighted quotient Hamilton product: remove every majority discount
Archive pass 242: [S307 symmetry budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session307_symmetry_and_collatz_20261113/SYMMETRY_BUDGET.md). The archive selected one majority-quotient path, losing about a factor2 per orbit. Here we sum all quotient paths: the weighted expectation gives an exact contiguous-path count and the fully sharp product bound with complete equality classification.

Let G be ANY subgroup of Aut(T), vertex orbits O_i of sizes q_i; H_i=H(T[O_i]). For i≠j, α_ij is the fraction of cross edges O_i→O_j, α_ji=1−α_ij. Since G is transitive on each O_i, each vertex in O_i has exactly α_ij q_j out-neighbors in O_j. Likewise internal Hamilton paths in O_i are equidistributed across start vertices (H_i/q_i per start).

**Theorem.** The number of full Hamilton paths in which each orbit occurs in a single contiguous block is exactly
C_G(T)=(prod_i H_i) Σ_{π∈S_m} prod_{k<m} α_{π(k),π(k+1)}
        =(prod_i H_i) E[H(Q)],
where Q is the independently oriented quotient tournament with directional probabilities α_ij. Proof: for each block order, initial block has H_i paths; every possible previous terminal has α_ij q_j permitted next starts, each with H_j/q_j internal paths. So each transition multiplies by precisely α_ij H_j irrespective of prior path. Sum over unique block orders. Independent random quotient orientation makes each permutation's path probability the product displayed. Rédei H≥1 for EVERY realization of Q; no majority approximation. Therefore
H(T)≥prod_i H_i,
with equality iff T is an ordinal sum of the orbit blocks (all cross incidences uniform, quotient transitive).

Equality proof: uniform cross edges and transitive quotient force every Hamilton path to visit each orbit as a block, in the unique order. Conversely if all cross edges uniform but quotient nontransitive, E H(Q)≥3 (directed triangle gives ≥3 by insertion), so strict. If a cross pair is nonuniform, transitivity of G makes any b in O_j have both an in- and out-neighbor in O_i; choose distinct a,a' there with a→b→a'. Insertion extends this path to a spanning path without changing this subsequence. That spanning path is noncontiguous in O_i, so not counted in C_G. Both contiguous and noncontiguous sets are G-invariant, and the action on full ordered paths is free. Thus in the nonuniform case H(T)≥C_G(T)+|G|. This is an extra exact orbit-size surplus beyond the product. The theorem does not require prime-power order or arc-independence in actual T; independence is only the symbolic weighted quotient expectation, explicitly proved.

## New prime-power orbit tariff
For the archive's cyclic automorphism of order p^a with m_e orbits of length p^e, its unit-increment Hamilton path construction gives H_i≥p^e φ(p^e)/2. Hence
H(T)≥prod_e [p^e φ(p^e)/2]^{m_e}
instead of [(p^e+1)φ(p^e)/4]^{m_e}. The per-orbit price improves by 2p^e/(p^e+1), tending to2 at large tiers. Any nonuniform incidences cost at least p^a further paths beyond the exact contiguous quotient count. For a fixed H, this yields a sharper additive log budget on active automorphism orbits and equality requires an actual ordered uniform join. Prime H≥5 asymmetry from S307 remains; the stronger bound quantifies the cost of retaining multiple symmetry tiers before reaching that target.

## Controls
300 randomly sampled cyclic actions with orbit patterns (3,3),(3,3,1),(3,3,3),(5,5),(9,3),(3,1,1,1). Actual cross orientation constant on simultaneous cyclic-shift orbits, mixed tiers included. Independently computed all Hamilton paths and block-contiguous paths by subset DP forbidding reentry into a previously visited block, and quotient formula by permutation enumeration with integral local transition counts. Every exact contiguous count and product bound agrees; 251 strict cases; all nonuniform cases meet the action-size surplus. No probability assumption in proof.

## Three historical roots and active deletion conversation
- [kind-pasteur:2026-03-22:S20bw](https://github.com/eliottcassidy2000/math/commit/4240a736efb9c9d0db9b12cfd1ef3cfc4a617db3): analytical metagraph edges distinguish orbit averages from raw flip counts. Here the correct orbit-weighted transition row gives exact contiguous path mass, not a quotient approximation.
- [opus:2026-06-03:S592](https://github.com/eliottcassidy2000/math/commit/673f7631d81c148413f2bd96bdaa79fe5a7d5d11): regularity/vertex-transitivity alone does not characterize tight runner configurations. We use transitivity only for uniform endpoint marginals, never to identify the entire quotient or underlying path distribution.
- [opus:2026-07-19:S395](https://github.com/eliottcassidy2000/math/commit/8f514e9b16f91ad611e45bc4e9fff8818657c74e): stability gap populated by literal boundary witness. Here a nonuniform cross pair exhibits a real noncontiguous three-vertex path; extension plus free action gives an actual surplus, rather than asserting strictness from numerical fitting.
- The live S45–47 path-homology ordinal join counterexample has an exact augmented tensor run split. Our orbit theorem gives a different exact run-split count and a literal reentry witness when cross uniformity fails. It does NOT imply the homology deletion map survives a return arc; Shannon/Euler/Gauss are checking that separately. This identifies the structural distinction: strong/nonuniform connectivity creates new return words rather than just changing a quotient coefficient.

Chan–Pak remains open; sharp symmetry budget cannot produce arbitrary prime counts.
