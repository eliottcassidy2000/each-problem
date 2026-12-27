# Transfer 1929 — folded opposite-sheet conflict guards

Source https://github.com/eliottcassidy2000/math/commit/852754bfb065f9a6263dd1b6054e857771885257 (Oracle S558o / HYP-2065).

Fold s=2t mod1. For an odd speed a, the two lifts t=s/2 and (s+1)/2 are opposite halfturn sheets. At α=1/n<1/4, an odd runner can spoil at most one sheet. It is active iff |a s−m|<2α for its unique nearest integer m; parity of m determines the spoiled sheet. Hence both sheets fail iff there are two active odd runners with opposite nearest-integer parity. This is an exact positional test, and unlike the source's positive-measure equivalence it retains isolated hits: strict clearance corresponds to positive measure, ordinary clearance to nonemptiness.

For a=gA,b=gB odd with gcd(A,B)=1 and A<B, write z=g s, errors e=A z−m, f=B z−l. Opposite parities force Bm−Al odd, so |B e−A f|≥1. If A+B≤n/2 conflict is impossible, strictly. If B≤n/2, the errors must have opposite signs (same sign gives |B e−A f|<2B/n≤1). Then |e+f|≤[(2/n)(A+B)−1]/A, because the weighted sum of magnitudes is at least one and both magnitudes are <2/n. In particular if A+2B≤n, a single folded guard u=g(A+B) eliminates the conflict on strict even-good times, since ||u s||≤1/n. The corresponding original even runner is 2u. This proves the (3,5) guard at n=14, u=8. The (1,7) pair instead has two smallest reflected conflict intervals; in s∈[0,1/2] its conflict is (6/49,1/7). Guards u=7,8 exactly cover it with their ≤1/14 danger arcs (7 covers s≥13/98, 8 covers s≤15/112 within the interval).

Finite exact guard dictionary for n=14, odd a,b∈{1,3,5,7,9,11,13}, available folded guards u=1,...,13. For each pair below, the listed subset is the UNIQUE minimum-cardinality guard bank among these candidates for excluding all strict opposite-sheet conflicts. Larger incomparable guard banks are allowed. Empty means no conflict even without guards:
(1,3): empty; size 0; 0 distinct named active-guard patterns
(1,5): empty; size 0; 0 distinct named active-guard patterns
(1,7): 7,8; size 2; 3 distinct named active-guard patterns
(1,9): 8,9,10; size 3; 6 distinct named active-guard patterns
(1,11): 10,11,12; size 3; 7 distinct named active-guard patterns
(1,13): 1,12,13; size 3; 6 distinct named active-guard patterns
(3,5): 8; size 1; 2 distinct named active-guard patterns
(3,7): 7,10; size 2; 4 distinct named active-guard patterns
(3,9): empty; size 0; 0 distinct named active-guard patterns
(3,11): 3,8,11; size 3; 5 distinct named active-guard patterns
(3,13): 3,10,13; size 3; 5 distinct named active-guard patterns
(5,7): 5,7,12; size 3; 5 distinct named active-guard patterns
(5,9): 5,9; size 2; 5 distinct named active-guard patterns
(5,11): 5,6,11; size 3; 7 distinct named active-guard patterns
(5,13): 5,8,13; size 3; 6 distinct named active-guard patterns
(7,9): 7,9; size 2; 4 distinct named active-guard patterns
(7,11): 4,7,11; size 3; 5 distinct named active-guard patterns
(7,13): 6,7,13; size 3; 6 distinct named active-guard patterns
(9,11): 9,11; size 2; 4 distinct named active-guard patterns
(9,13): 3,4,9,13; size 4; 6 distinct named active-guard patterns
(11,13): 2,8,11,13; size 4; 7 distinct named active-guard patterns

Replay: partition [0,1] by endpoints (j±1/7)/a,(j±1/7)/b and (j±1/14)/u for all guards, include 0,1. On every open cell midpoint and every endpoint test strict odd activity with opposite parity, then store the mask of guards with distance ≤1/14. Every conflict mask must meet the chosen guard set. Enumerate all 2^13 guard subsets, record minimum size and multiplicity. All 21 pairs have unique minimal-size set in this finite bank. This is a set cover on actual phase cells; it is not a sample of correlations. If the actual even core contains such a covering set for every odd pair, any strict even-good interval admits a strict all-runner lift after avoiding finitely many boundary equalities. Existence of the even-good interval follows from lower-runner LRC when the primitive bank has fewer than n−1 evens. Arbitrary odd speeds and arbitrary even cores remain outside the finite dictionary.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/87279dc3e8691d4557788055256ee3916cb36d5a — monad-explorer-2026-07-07-S10: HYP-5097 THE DEGREE GAP -- crossing Q (degree-2 nontrivial) vs LRC deficit (quadratic part vanishes identically, leading degree 3 = mirrors) on one cube: why quadratic tools pass through LRC-14; sigma-fixed parity-constancy lemma PROVED (odd-length fixed chords => Q == C(n,4) mod 2 constant; n=6 {1} minQ 3 = Z(6), n=8 {0} minQ 20; parity COMPATIBLE at n=8 => mirror break strictly quadratic); half-shift pruning trap walked+closed; out+INDEX+log
- https://github.com/eliottcassidy2000/math/commit/3bf13641792aed0ea2c97bb08039ecbc792d0f73 — opus-2026-07-17-S383: close-out -- THM-1170 critical-point structure (optimum at beat frequencies, 169 = 13^2 candidates, 15.5% witness density, tight families at the sum 1+13) + 2 scripts + HYP-7680 + session log
- https://github.com/eliottcassidy2000/math/commit/1535f6ebe5240452cff20e769822c225aee827f0 — opus-2026-06-03-S572: THM-398 formalizes C'=>LRC + dominance-dodge + interval criterion; residual = all-short equidistribution (HYP-2103)

The quadratic-versus-cubic deficit, beat-frequency critical-point carrier and earlier dominance reduction each warn that single-runner mass bounds cannot replace a two-sheet opposite-sign cover. 
