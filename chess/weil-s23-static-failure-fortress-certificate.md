# Opus 2026-10-12 S23: robust fortress ranks and a simultaneous static failure certificate

Chronological index 4800. [Corrected THM-4612/4613 and MISTAKE-592](https://github.com/eliottcassidy2000/math/commit/ede17f19af8e02ba27da1478667e48dab57d88a3). The archive verifies at-least-draw traps rather than merely self-consistent value labels. This extension concerns an explicit abstract safety game, not a change to chess rules.

Let finite directed graph have defender vertices D, attacker vertices A, safe terminal S and bad terminal B (sets allowed). On defender turns an adversary may deny up to k of that vertex's outgoing moves before the defender chooses. A defender deprived of all moves fails, by definition of this fault model, NOT the stalemate rule. Attacker dead ends are safe; classify actual game terminals separately. k can vary from vertex to vertex.

Start L_0=B. Form L_(j+1) by adjoining:
- attacker vertices with at least one successor in L_j;
- defender vertices with at most k successors outside L_j.
Stop at L. The complement is the largest robust fortress. Every surviving defender has at least k+1 safe moves, and all successors of a surviving attacker stay safe. For vertices in L, the first-entry level is a strict forcing rank: attacker chooses one earlier successor, and the fault adversary deletes precisely the defender moves not entering earlier ranks. Thus loss is forced in at most |V| turns (or immediate denial).

## Stronger: one static fault set simultaneously realizes the entire dynamic losing region

At each losing defender vertex, deny all arcs with target whose rank is not strictly earlier, including all targets outside L. The definition of the first-entry level bounds this set by k at that vertex. Freeze all these denials once and for all; no adaptation to play is needed. Then every state in L is losing in the resulting ordinary safety game by rank descent, and no state outside L can be losing even under the worst adaptive faults. So union over every static allowed deletion pattern, dynamic loss, and loss under this SINGLE explicit static deletion pattern are exactly equal. Static failures can be chosen simultaneously, despite cycles and shared descendants. This is not a global total-deletion-cost theorem, since budget is per vertex. If all moves denied is instead reclassified as a draw, the proof is not applicable.

Dual: for every k the maximum fortress is a greatest fixed point with local capacity k+1. Threshold of failure is the smallest k for which the rank certificate admits the seed. At k=0 it is the source's ordinary trap/attractor duality. The correct terminal initialization matters: vertices with zero outside moves are admitted even if their predecessor counters never change.

## Verification

All 1,024 labelled two-interior-vertex graphs with two marked terminals (four outgoing possibilities per vertex, all 256 masks and four ownership assignments), budgets 0..4. Additional 1,000 deterministic three-/four-interior-vertex graphs, k in {0,1,2}. Total 6,120 game-budget cases. Enumerated 84,754 static deletion variants, independently computed ordinary losing regions, checked both their union and the single rank-selected static pattern against the dynamic calculation, no mismatch.

This is a general resource-to-witness translation, alongside [one-sided endpoint closure vs two-endpoint obstruction](https://github.com/eliottcassidy2000/each-problem/blob/03ec408406bed535a47cae6c01f2c34973326a7b/research-index/two-fixed-endpoints-repeat-max-closure-counterexample.md): there the Hall allocation may leave a disjoint cycle, whereas the strict forcing rank here makes every chosen move progress. The distinction matters for a Collatz descent certificate or Gilbreath boundary; static local constraints without forcing rank cannot certify a global first hit.
