# Unconditional 13-speed tight-locus classification on a punctured 12-core (S50)

Archive https://github.com/eliottcassidy2000/math/commit/026d2d9df32057b2523b2666f375a02ad1306613 claimed completeness after restricting multiplicities/lifts. Replace that circular step by the independently established all-height classification https://github.com/eliottcassidy2000/each-problem/commit/a57139e0991ba0c2ccc7417e2c2af24e5592cf73 at the larger threshold 14/183.

Theorem: among all 13-element positive integer speed sets containing at least 9 of [1,12], the only sets with M<=1/14 are [1,13] and [1,11]∪{13,24}; both have equality. No upper bound imposed on the other speeds.

For no punctures, the remaining r>12 must be divisible by 13, since 1/13 is otherwise an actual safe witness (all distances >=1/13). The multiple ladder https://github.com/eliottcassidy2000/each-problem/commit/a70bbf812f5a41de518d67b0ec9d2bfcaac27091 has M=k/(13k+1) so k=1.

With 1,2,3 punctures, use all ten candidate boards from the earlier exact all-height proof. Their literal clearance values (K holes, R outsiders) are
```
6;13,69           3/40
10;13,20          2/27
12;13,24          1/14
12;13,36          3/41
12;13,48          4/53
4,6;17,19,104     8/105
6,10;13,20,69     3/40
10,12;13,20,24    2/27
10,12;13,20,36    2/27
10,12;13,20,48    4/53
```
(The earlier note's 2/27 for the first row was a numerical transcription error; 3/40 is exact and leaves the larger-threshold census intact.) Exact replay: for each S form D={a+b:a,b in S} union {|a-b|:a != b in S}. Evaluate max over q in D and 1<=p<=q/2 of min_v min(vp mod q,q−vp mod q)/q. This is exhaustive since a maximum of the lower tent envelope is either a single tent peak (denominator 2v) or a branch intersection (sum/difference). Compare fractions by integer cross multiplication. For instance first board witness 14/80 gives 6/80=3/40; the GW board has t=1/14. All but GW strictly exceed 1/14. The larger threshold list excludes every three-puncture board.

This finally gives an actual finite certificate for the claimed two-board conclusion on a broad all-height family, including more than bounded residue configurations. It does NOT prove the three-gap rigidity claim, the arbitrary primitive tight-locus conjecture, or LRC14. Further work: four or more punctures, or a separate structural proof that every tight set has a dense core after primitive normalization.
