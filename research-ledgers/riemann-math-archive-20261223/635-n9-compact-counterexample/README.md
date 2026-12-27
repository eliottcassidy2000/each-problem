# Transfer 635/5047: n=9 compact-floor counterexample, minimal height 32, and two non-AP ladders

Source [klein-S318](https://github.com/eliottcassidy2000/math/commit/df28d6853629b17dad547fcf624b3d014ced2263) refutes the universal covering-minimum ladder by examples at n=5..8. It explicitly leaves n=9 as a putative threshold: its compact census only reached height 24. We now refute that threshold too, prove the minimal height of a compact n=9 counterexample, and characterize all below-floor compact boards with second maximum <=24. This does not refute the n=14 compact-floor conjecture or LRC.

Definitions: for n=9 a board V has eight distinct positive integer speeds. It is primitive if gcd(V)=1, covering if for each integer 2..9 at least one speed is divisible by that integer, and compact if max(V)/second-max(V)<8. Write M=max_t min_{v in V}||vt||. The proposed n=9 floor is 1/8.

## 1. Minimal-height counterexample
    V={1,3,4,5,7,11,18,32},
    M=4/33 < 1/8,
    compact ratio=32/18=16/9.
It is visibly primitive. Divisibility: 32 covers 2,4,8; 18 covers 3,6,9; 5 covers 5; 7 covers 7. Exact maximum occurs at t=4/33 where the straddling active pair is 1,32. It exceeds 1/9, so this is not an LRC counterexample.

The complete height-32 test includes all smaller heights, not merely a shell at 32. For any covering board within [1,32], select one named multiple from each of the disjoint groups of multiples of 5,7,8,9. Add four remaining distinct speeds. These selections are necessarily distinct because the pairwise lcms exceed 32. The groups have sizes 6,4,4,3; total raw assignments 6*4*4*3*binom(28,4)=5,896,800. Duplicates are allowed since this is an exhaustive cover of candidates. The only remaining divisibility condition is a multiple of 6 (2,4,3 already covered).

The exact time panel consists of all boundary times at clearance 1/8 for speeds <=32, together with one midpoint in each consecutive cell, on [0,1/2] by reflection. A board has M>=1/8 iff the intersection of its eight named good masks on that panel is nonempty: inside each cell every threshold indicator is constant, and endpoints are explicitly included. Three raw assignments have empty intersections. After checking the 6 condition, gcd and compactness and deduplicating, precisely the displayed V remains. Hence height 32 is minimal, and it is the unique compact primitive covering failure of that height.

The exact numerical maximum is separately replayed on all zero-tooth cells: between consecutive zeros of any speed, every distance is min(vt-a_v,a_v+1-vt), with a_v fixed. For a complete cell, the largest feasible common clearance is the minimum over ordered pairs (v,w) of
    [v(a_w+1)-w*a_v]/(v+w).
Indeed all lower bounds (a_v+M)/v must be <= all upper bounds (a_w+1-M)/w, and equality at a minimizing pair determines the unique contact (if the cell is truncated at 1/2, clamp the contact to the cell). Direct reevaluation at that rational time gives the maximum in the cell. The finite roof replay gives 4/33 uniquely up to reflection.

## 2. All compact boards with second maximum <=24
A wider and complementary finite proof fixes seven smallest speeds P⊆[1,24], W=max(P), and the last speed K>W with K<8W. Write L for the longest positive interval of G_P(1/8) on the half-circle. If L>0 and K>1/(4L), no bad tooth of K spans that interval: a strict open witness survives. Therefore the exact search is bounded by min(8W-1,floor(1/(4L))) for each core. If L=0 check the entire compact K range directly. Missing divisors in 2..9 combine into one lcm condition K divisible by that lcm; gcd(P,K)=1 enforces primitivity.

The replay checks all 346,104 seven-subsets of [1,24]. It performs 27,691 actual primitive covering K checks; 8,602,289 raw modulus-eligible K slots are removed by the interval tail (before gcd filtering; not a count of primitive boards). To check a candidate K, obtain exact positive core intervals by integer masks of consecutive rational cells. An interval is blocked iff both endpoints are contained in the same open bad tooth of K. If all positive intervals fail, also check all core-safe endpoints, including isolated maxima. Thus no equality case is discarded. Exactly six compact primitive covering failures have W<=24:
- P=(1,2,3,4,5,7,12), K=72: M=9/73.
- P=(1,4,5,6,7,11,13), K=72: M=9/73.
- P=(1,2,3,4,5,7,18), K=40: M=5/41.
- Same core, K=80: M=10/81.
- P=(1,3,4,5,7,11,18), K=32: M=4/33.
- P=(1,3,4,5,7,13,18), K=40: M=5/41.
Each listed maximum is independently evaluated by the pair-roof certificate above. The minimal value in this entire compact bounded-body stratum is 4/33, unique at the smallest height counterexample.

## 3. Two genuine non-AP tight cores generate exact ladders
The six seven-speed cores with L=0 in the bounded-body atlas are:
[1..7], {1,2,3,4,5,7,12}, {1,4,5,6,7,11,13} and their dilates that fit the bound (2[1..7],3[1..7],2{1,2,3,4,5,7,12}). This already distinguishes genuine tight non-AP cores at runner count seven.

For either named non-AP P of gcd1, the literal zero-cell roof bank (22 or 40 cells on the full circle) shows exactly four peaks at p/8, p odd, of clearance 1/8, and the largest other peak 2/17. For arbitrary integer K>max(P):
- If 8 does not divide K, time 1/8 preserves M=1/8.
- If 8 divides K, then K>=16 and M=K/[8(K+1)]. On the four peak cells, declining core slope is an integer >=1 on either side, and K vanishes at the old peak. Hence the intersection bound is K/[8(K+1)], as in transfer 631. All other cells are <=2/17<=K/[8(K+1)]. This bound is realized at t=K/[8(K+1)] in [2/17,1/8]; throughout that interval every named core speed has distance at least t. For the first P the speed 12 lies in phase [24/17,3/2] prior to reducing; for the second P, speeds 11 and 13 lie in [22/17,11/8] and [26/17,13/8]; their distances exceed t, and all the other speeds are <=7 with the immediate AP bound.

Covering along either ladder requires both 8|K and 9|K (all smaller divisors covered by P), hence K=72m. The only compact rung is K=72 on each non-AP core; the standard AP core's first divisible rung is not compact. These two ladders show exactly why a proof restricted to the AP body cannot locate the n=9 threshold.

## Replay and archive lenses
Run python r635height.py 32 and python r635compact.py 24. The first is the exhaustive minimum-height certificate and exact witness roof; the latter is the compact bounded-body classification including the six maxima. The input threshold deliberately contains all boundary points, not a floating mesh. All counts above were observed on the replay.
- [S5 deviation table collapse](https://github.com/eliottcassidy2000/math/commit/3399855dc9e1f1ca8d08d36d0be93cd4c066c15a): replace a sampled phase table by exact affine endpoint formulas; here the entire remaining time cell is determined by a binding pair.
- [S12 double-cover floor choice](https://github.com/eliottcassidy2000/math/commit/c63c87ad459c90f35329a86a671bce75a7785288): exact open-interval integer selection at a threshold depends on equality conventions. Our endpoint panel includes closed safe boundary points before declaring a board below the floor.
- [S161 matched literal sources](https://github.com/eliottcassidy2000/math/blob/main/00-navigation/S161.md) distinguishes equal output jumps from the actual named source. The two non-AP ladders have identical maximum formula but different core bodies and compact bounds.
- [Peer's lifted transversal cube](https://github.com/eliottcassidy2000/each-problem/commit/a272c6741b22bae5c1c1e36ee120ce88d50d3d21) likewise covers a complete named physical chart rather than assigning a generic tail to unexamined residues. Our minimal height proof is a different covering (divisor-owner selection) chart.

Next: reassess where a compact covering-floor threshold might actually be located (n>=10), or seek structural classifications of tight cores that can generate compact low-clearance ladders. No global n=9 covering minimum, n=14 compact-floor, or unrestricted LRC conclusion.
