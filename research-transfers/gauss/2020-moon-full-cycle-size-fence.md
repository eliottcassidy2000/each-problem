# Transfer 2020 — a quadratic strong-component size fence from the full Moon ladder

Archive: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69004 (S617). The old reduction used only c_3≥n−2; the source explicitly corrects the preceding deduplication error. The established H=21 exclusion is not reopened.

## General theorem

For every strongly connected n-tournament (n≥3) and every k in [3,n],

    c_k(T) ≥ n−k+1.

Use Moon's vertex-pancyclic theorem (J. W. Moon, On subtournaments of a tournament, Canad. Math. Bull. 9 (1966), 297–301; also explicitly stated by Alspach, https://doi.org/10.4153/CMB-1967-028-6). For n=k, a Hamilton cycle exists. For n>k choose a directed (n−1)-cycle, whose induced tournament is strong. Induction supplies n−k k-cycles there; vertex-pancyclicity supplies a k-cycle through the omitted vertex. The new cycle is distinct, even if other cycles share a vertex set. This completes the induction.

The Rédei–Berge identity (Grinberg–Stanley, https://arxiv.org/abs/2307.05569) gives H=Σ_{disjoint odd-cycle packs}2^{#cycles}, including the empty pack. Keep all one-cycle packs of all odd lengths, not just triangles. Writing n=2m+1 or 2m, respectively, their lower bounds sum to m² or m(m−1), so

    H(T) ≥ 1+2 floor((n−1)^2/4).

The full OCF polynomial has coefficient of x at least floor((n−1)^2/4); any disjoint pair contributes separately, and the same inequality P_T(x)≥1+x floor((n−1)^2/4) holds for real x≥0.

This sharpens the archived finite reduction for any fixed Hamilton target from O(h) vertices to O(√h), independent of its arithmetic factorization. E.g. H=21 implies every nontrivial strong component has at most seven vertices; order eight already costs at least 25 even before disjoint packs. H=9 has strong order at most five, giving the small exact fixed-H polynomial in transfer 2019. In general one may compute the maximum allowed n by testing 1+2 floor((n−1)^2/4)≤d separately for each d|h admitting a nontrivial component.

This is a bound, not an assertion of attainability for every n or of Chan–Pak coverage; Moon's theorem and the OCF identity are established external inputs. The deck of actual directed cycles is essential: replacing it by a mere support indicator is not justified in the OCF formula.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/e6f24757cd18f1040ca4fec861c9ae83816d721a — oracle-2026-06-01-S533c: mod-6 three-channel parity law for n=6 inside debt (generalizes a+b+c odd); HYP-2015
- https://github.com/eliottcassidy2000/math/commit/511fad2a8a0ec01860284a00fc9daaf8da7be733 — klein-2026-07-02-S107: session letter (full-corpus verification certificate)
- https://github.com/eliottcassidy2000/math/commit/303f338609508d21c1f0327eb1c15b394a124306 — kind-pasteur-2026-03-16-S116n28: how it sounds — the sieve is crystallization made audible, 42 is resolution
