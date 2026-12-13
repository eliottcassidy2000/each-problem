# Erdős #902: Schütte’s tournament minimum

**Open.** [Problem statement](https://www.erdosproblems.com/902). If every k-set in a tournament has a common external beater, its ordinary domination number is at least k+1. The task is to estimate the smallest order f(k); even the first unknown case f(4) is not decided here.

## Marked-module reduction

[Exact theorem and replay on math main](https://github.com/eliottcassidy2000/math/blob/f2e7dfc22fa48cdb32fb36dd75949e88333b41cc/research/erdos902_vertex_transitive_quotient_substitution_obstruction_20261213.md). A domination support of a quotient either has no source, in which case it lifts for free, or has one, in which case only that module pays its internal domination cost. In a minimum S₄ witness, every proper nonsingleton module is a directed triangle. A proper quotient must have ordinary/total domination numbers 4/5 and exactly the potential sources of its dominating four-sets are inflated. The vertex-transitive cases at orders 19 and 21 are excluded, and above 21 a vertex-transitive inflation costs more than the 67-vertex Paley upper bound.

This leaves two explicit lanes: prime tournaments, and non-vertex-transitive quotients Q with γ(Q)=4 and γₜ(Q)=5, whose minimum substituted order is |Q|+2|L(Q)| for the marked source set L. The reduction is reversible for these quotients and does not certify any missing orders. [November preprint on lower bounds](https://github.com/Vittal-Mukunda/erdos-902-schutte/blob/schutte-paper-v1/paper/schutte_lower_bounds.tex) is a separate part of the frontier.

## Tight triangle-module branch excluded

[Weighted four-set cover and replay](https://github.com/eliottcassidy2000/math/blob/debbf1b619ca5d38dde298979df038e44bfb178c/research/erdos902_weighted_four_set_cover_tight_triangle_20261213.md). A directed-triangle module with exactly 23 common beaters forces order at least **70**, so this branch cannot occur in any minimum S4 tournament (Paley 67 is a witness). The remaining decomposable case has at least 24 common beaters for every directed-triangle module; the prime lane and unrestricted problem remain open.
