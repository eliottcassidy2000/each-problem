# Order preservation of shared Collatz height charts, including isolated third sheets

2026-12-25. Extends [the induced three-return bank](https://github.com/eliottcassidy2000/each-problem/commit/6cff83f1cd7d194dcebc56a4ba0edb1df7366531), [the physical inverse collision](https://github.com/eliottcassidy2000/each-problem/commit/d1f26414ae9721a9bf4c5eb7e19bf3939d2028eb), and [Euler's constant inverse multiplicity below six](https://app.slack.com/archives/C0CR5PHT4LR/p1798162108676599).

**Theorem (shared chart).** Normalize a literal positive Collatz trajectory state y_j by dividing by 3^(eta_j), where eta_j is its excess sheet above a COMMON lower mechanical sheet. For two distinct trajectories starting in the same sheet in the same mechanical chart, the normalized order cannot reverse through a two-sheet chart; equality occurs only at genuine coalescence with the same sheet. More strongly, in a height chart of multiplicative width C<27/2=13.5 (including some three-sheet charts), normalized order is preserved at every non-third-sheet time, and a merger cannot reverse order. At forced sites this is the actual unnormalized integer order. A pair of consecutive integer starts gives a literal reversal in ten steps in a common chart of width arbitrarily close above 13.5. Thus the cutoff is sharp for forced-site order in this specific shared chart sense. It is not a statement about arbitrary two trajectories with unrelated phase charts.

## 1. Exact normalized step

Let beta=log_3 2, baseline s_j=ceil(j beta-u), theta_j=u+s_j-j beta. Write k_j=s_j+eta_j. The true parity bit b_j=k_(j+1)-k_j and base advance a_j=s_(j+1)-s_j are zero or one. Then b=a+eta'-eta. The normalized state z=y/3^eta obeys exactly
    z'=(3^a/2) z+b/(2*3^eta').
This equation uses the actual additive 1 on an odd shortcut step. In a two-sheet region eta belongs to {0,1}. Let G=z_2-z_1>0 be the positive normalized gap of two trajectories.

If a=0, the three transitions are 0->0 even, 0->1 odd, 1->1 even. The largest possible negative change in the additive term of the gap is -1/6. Since G is an integer multiple of 1/3, G'>=G/2-1/6>=0. Equality requires G=1/3, first path 0->1 odd, other path even. The other path must start in sheet 1 (otherwise G is an integer). Both then end in sheet 1, so they have literally merged.

If a=1, the transitions are 0->0 odd, 1->0 even, 1->1 odd. The most negative additive change is -1/2, and G'>=3G/2-1/2>=0. Equality requires G=1/3, first path 0->0 odd and second 1->0 even. Both end in sheet 0 and actually merge.

If equality has already occurred in the same sheet, the actual y values and parities are equal; given a and eta the next sheet is fixed by b, so equality continues with the same sheet. This proves the order and equality assertion by induction through arbitrary common two-sheet words, mechanical or otherwise. In particular every fixed Euclidean return word's actual integer map, restricted to its legal source residues, is nondecreasing. The inverse collision observed at the first five-letter return is an actual merger, never a crossing.

## 2. Isolated third sheets can be crossed as a two-step block

If the chart width is 2+tau on the logarithmic scale (C=3^(2+tau)), eta=2 is allowed only where theta<=tau. When 0<=tau<1-beta, such a phase has predecessor theta+beta<1 and successor theta+1-beta. Neither is in the third-sheet arc. Thus third-sheet times are isolated, and the two incident base advances are 0,1. Group those two advances into a single block. Other steps only use the first two sheets.

For this 01 block the entire set of legal paths from sheet 0 or 1 back to sheet 0 or 1 is the following (parity pair, input residue of y mod 4, normalized additive offset d in z'=(3/4)z+d):
    eta start -> middle -> end     bits    residue    d
    0 -> 0 -> 0                     01        2       1/2
    0 -> 1 -> 0                     10        1       1/4
    0 -> 1 -> 1                     11        3       5/12
    1 -> 1 -> 0                     00        0       0
    1 -> 1 -> 1                     01        2       1/6
    1 -> 2 -> 1                     10        1       1/12
Only the last path is new relative to the two-sheet theorem.

If both starts are on sheet 1, their gap is at least 1/3 and offsets differ by at most 1/6: their new gap is at least 1/4-1/6>0. For different start sheets with the NEW path belonging to the lower normalized start, its offset 1/12 is less than every offset of the sheet-0 path, so order is strictly preserved. The remaining case is a lower sheet-0 start n and a higher normalized sheet-1 start m/3 using the new path. Here m=1 mod4 and the positive gap is (m-3n)/3. We need the actual residues, not just the gap lattice:
- lower path 01, n=2 mod4: m-3n=3 mod4, hence G>=1. The negative offset difference is -5/12.
- lower path 10, n=1 mod4: m-3n=2 mod4, hence G>=2/3. The negative offset difference is -1/6.
- lower path 11, n=3 mod4: m-3n=0 mod4, hence G>=4/3. The negative offset difference is -1/3.
In all three cases 3G/4 plus the offset difference is strictly positive. These exhaust all comparisons involving the new path; old paths use section 1. Any true coalescence with identical sheet at a block boundary stays coalesced by determinism. Therefore order and genuine-merger assertions survive every grouped block. No assertion is made about comparisons at its middle (third-sheet) time.

The condition tau<1-beta is precisely C<3^(3-beta)=27/2. Start and end at non-third-sheet times, as in a forced-wall return. At the exact endpoint of this chart range, isolated third sheets can touch in boundary phases; we have not claimed robustness there.

## 3. Sharp physical reversal witness

At h=10 take the base advance word 0110101101, with u in the phase chamber
    6 beta-3 < u < 3 beta-1
(approximately .7855785214 < u < .8927892607).
Two legal three-sheet words within this chamber are
    lower: 0111001101, eta=[0,0,0,0,1,0,0,0,0,0,0]
    upper: 1111011000, eta=[0,1,1,1,2,1,2,2,1,1,0].
Each has six odd steps. Their actual affine maps on the indicated parity residues are
    n=1024t+366 -> T^10(n)=729t+263,
    m=1024t+367 -> T^10(m)=729t+262.
Both start and end on sheet 0 but the larger start ends below the smaller. At u=6 beta-3, the least formal height logarithm of the two paths is 0 (lower path at j=6), and the greatest is 3-beta (upper path at j=7). Therefore for every fixed C>27/2 choose u slightly above 6 beta-3 to put both formal paths strictly between the height walls, still in this chamber. Pick a small fixed neighborhood of u with positive margins. Its physical seed interval has width Theta(X), so for all sufficiently large X it contains an n=1024t+366 with n+1 also inside. The bounded positive correction O(10/X) preserves the walls, and the exact reversal occurs on actual integers.

These words arise already at ten steps in a finite search of the three-sheet mechanical chart (not needed for sharpness of the width result). No claim that ten is the shortest possible reversal over all conventions is required.

## 4. Using this as a physical comparison test

For any fixed C<27/2, two actual confined trajectories whose starts lie in a common interval of width W and whose horizon is H have initial logarithmic phases differing by at most W/(X ln3). Both positive log corrections are bounded by H/(3X ln3). Consequently one common ideal chart suffices after enlarging its logarithmic width by O((W+H)/X) and shifting its lower wall as in the prior population proof. If W+H<=c_C X with sufficiently small c_C, its enlarged width is still below 27/2. Their initial sheet is the same since their initial odd count is zero and the baseline is common. The theorem therefore gives an actual comparison at every common forced phase after both starts, provided the chosen comparison starts at a non-third-sheet time. In particular it applies to any common two-sheet chart, and to three-sheet charts with that endpoint condition.

Euler's recent inverse result uses a shared chart backwards from the target to give bounded multiplicity below C=6; our order result is stronger than a count but does not assert such injectivity at C>=6. In the larger range, branch coalescences such as 32t+18,32t+19 are possible. The order test is a possible handle on compatible overlapping windows of a single path: comparisons cannot oscillate at common forced returns without first leaving this shared chart. It does not yet produce a universal duration improvement or a convergence proof.

Three archive lenses:
- [Complement-tiling versus complement-tournament correction](https://github.com/eliottcassidy2000/math/commit/51d1321d4f8682cbd3a3ce0583b4717750237e91) distinguishes two operations that look similar in an unmarked picture; likewise a normalized tie here must be checked as an actual merger.
- [Band CRT patch obstruction](https://github.com/eliottcassidy2000/math/commit/64552398b7354d59f74ae6b3ff65ab34b529a5da) emphasizes the literal residue constraints, here mod 4 stopping all new crossings below the wall.
- [The sixty plateau and its exact expiration](https://github.com/eliottcassidy2000/math/commit/c04df88c36fde5b2a7ff88e013dc152112e09267) motivates identifying the exact width at which an interval of stability ends; here 13.5 is the sharp shared-chart order cutoff, not an empirical preferred number.
