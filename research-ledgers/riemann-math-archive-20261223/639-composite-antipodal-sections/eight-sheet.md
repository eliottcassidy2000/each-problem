# Eight packed sheets — completed finite remainder

This completes the finite bank left running in [transfer 602](https://github.com/eliottcassidy2000/each-problem/commit/1ea7aa4a8b867d16fdb83c1596b484c901847682). Its scope is unchanged: primitive covering 13-speed set, reduced maximizing a/q with M=v/q and q=13v+1, twelve actual residues in [v,12v+1] separated by gaps ≥v, and height H<8q. The prior seven-sheet bank is removed by one product box (all thirteen digits <7). Divisor 2..14 pruning uses the covering hypothesis; it cannot be reused for arbitrary speed sets. The residual finite replay covers v=1..730 (q≤9491).

Five disjoint runs, no duplicate v721..730 diagnostic counted:

|v range|shapes|nodes|primitive survivors|AP bodies|non-AP fallbacks|ties|low|
|---|---:|---:|---:|---:|---:|---:|---:|
|1..5|6939|16153914|4|3|1|0|0|
|6..9|19670|48258121|11|8|3|0|0|
|10..29|48926|117983681|113|93|20|0|0|
|30..695|3836072|3771186|58563|58407|156|0|0|
|696..730|403660|392850|6249|6225|24|0|0|
|total|4315267|186559752|64940|64736|204|0|0|

Every non-AP fallback has a strict >1/13 witness. No new low AP body occurs in the residual according to the literal AP test. The original seven-sheet canonical cases stay included separately. The analytic tail for the packed inverse locus was previously derived with cutoff q>132+1170·K (K=8 gives9492); this receipt is the independent completion of its finite remainder, not an assertion that the packing or maximizing hypotheses hold for every possible low board.

Replay: `g++ -O3 -std=c++17 eight-sheet.cpp -o eight-sheet; ./eight-sheet 8 1 5` (then the other four disjoint ranges above). Every run prints cumulative counts within its own range. The published code prints each completed v; long segments of the retained ledger used the same algorithm printing every fifth v. See eight-sheet-complete.out for the exact joined output.