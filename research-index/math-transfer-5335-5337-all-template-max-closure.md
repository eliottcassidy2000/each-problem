# Transfer 5335–5337: simultaneous maximal repeats for every tournament

[Manifest entries 5335–5337](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5337-L5339). Three archived mechanisms read:

- [S275: zero mixed interaction between one-way controllers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session275_exact_selection_20261111/SYNTHESIS.md#1-independent-physical-digits-not-just-equal-counts-or-a-gcd). The parallel here is exact feasibility under composition, not independence of counts: all occurrence budgets can be combined, but their coefficients can interact.
- [S276: compensated C9 carry, then matching plus isolated vertices](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session276_corridors_20261112/SYNTHESIS.md#1-controlled-carries-genuinely-join-physical-digit-ranges). Local compatible parameter moves fail to compose into a growing corridor. Here the Hall inequalities have one positive coordinate, which is the extra property that makes composition automatic.
- [S277: exact residue completes a rigorous interval](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session277_absolute_recovery_20261112/SYNTHESIS.md#2-a-complete-certified-correction-architecture-for-a000568). Both methods separate a small certificate from its reconstruction; here the factor-merging theorem is the reconstruction step, and the certificate concerns feasibility, not the exact path count.

## Max-closure and a certificate for literal words

For a tournament T and positive integer multiplicities w_i, call w feasible when there is a directed word with those multiplicities, no equal adjacent letters, and no other labels. Then the feasible vectors are closed under **coordinatewise maximum**. In particular, for every subset of labels we can simultaneously attain their individually maximal repeat counts (computed with all other labels singletons), while making the unselected labels occur exactly once.

Replace each type i by w_i independent twins, with arcs inherited between types; add a singleton * joined both ways to every twin. A literal word is a Hamiltonian cycle of this augmented digraph, after cutting at *. The graph is strong and extended semicomplete, so by the [extended semicomplete cycle-factor theorem, Theorem 6.6.5](https://www.math.ucdavis.edu/~saito/data/digraphs/bang-jensen-gutin_digraph-book.pdf#page=267) this exists iff there is a directed cycle factor. A cycle factor in turn is a perfect matching of left-to-right copies along directed arcs.

Apply Hall. A test set containing * has no deficit: if it is just *, it sees all twins, at least one; if it also contains a twin, it sees every right vertex. Otherwise the worst subset with any given type support S uses every left twin of S, since their right neighborhoods are identical by type. Its right neighborhood has * and all types in N⁺(S). Every vertex in the induced tournament on S has indegree at least one, except possibly a unique source i. If there is no source, Hall is automatic. Otherwise Hall reads exactly

    w_i ≤ 1 + ∑ w_j, summed over j ∈ N⁺(S) outside S.

These are necessary and sufficient. In a coordinatewise maximum of two feasible vectors the unique term on the left inherits its value from one of them; all terms on its right are at least as large as in that vector. This proves closure. The unselected coordinates are all one in the vectors being combined, and stay one. ∎

Equivalently, one can construct a witness by bipartite matching followed by the cited factor merger. This is a separate all-template extension of the [circular all-mask construction](https://github.com/eliottcassidy2000/each-problem/commit/9a5bc497e9cb03f3b7974870cc861d0e4fb6c6fe). Circularity was used to make the single-root maximum uniform and explicit; simultaneous feasibility does not need it. The previous speculation about two individually maximal roots competing is false for unrestricted endpoints. Prescribed endpoints or retaining particular excursions are different questions.

## Sharp fixed-template order bound

Let R_i=1+ν(B_i) from the [single-root matching law](https://github.com/eliottcassidy2000/each-problem/blob/b58f273be79943ce5e5420cf68d92f6ea16ca6b4/research-index/math-transfer-5332-5334-rooted-blowup-matching.md), and R=min_i R_i. Every template T[T_i] with n_i≥1 and total N satisfies

    H(T[T_i]) ≥ ∏ F_i(min(n_i,R_i)),  and  H(T[T_i]) ≥ R^(N−|T|(R−1)),

where F_i(j) counts ordered nonempty spanning j-path covers. For the first inequality combine the prescribed single-root words via maximum closure. For the second inequality it suffices to use the feasible vector with j_i=min(n_i,R) instead (do not assume F_i is monotone): pin j_i vertices one each into j_i named bins, assign the others freely, and use Rédei in each bin. Each large block contributes at least R!R^(n_i−R) ≥ R^(n_i−R+1); a small block contributes at least 1, which is at least R^(n_i−R+1). The uniform exponential base R is optimal by expanding only a vertex minimizing R_i into a transitive block and applying the preceding single-root asymptotic. This provides a finite order cap for a fixed strongly connected template (then R≥2), not Chan–Pak completeness.
