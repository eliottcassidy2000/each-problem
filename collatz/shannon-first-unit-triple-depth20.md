# First unit triple at odd depth 20

The [complete depth-18/19 census](https://github.com/eliottcassidy2000/each-problem/commit/3f6699adaa92c57ab8c5e41afc0e9154a84fd599) excludes a triple of 3-unit roots through 19. At depth 20, already the single terminal-residue shard r=0 mod 8 contains four unit triple bins. They are non-arithmetic progressions of widths 8+4 (three q values 1,9,13, occupying mod3 classes 1,0,1). The remaining empty residue class 2 gives the terminal lift where every root is a 3-unit. Therefore depth 20 is the exact first continuing triple; a full depth-20 census is not needed for this statement.

All 84,649,176 proper prefixes were streamed, retaining 8,785,222 with C mod3^20 congruent 0 mod8. This shard has 8,657,709 singleton bins, 63,587 doubles, 113 triples and no larger bins. Exactly four triples allow three 3-unit starts. This is only one shard, not a total depth-20 histogram. P=3^20=3486784401 and actual final K=35. Physical witnesses, verified by direct BigInt iteration and all strict proper debts:
- r=2040056024: 48655179943, 48655179935, 48655179931 land at 4937468401.
- r=2202124568: 7887670375, 7887670367, 7887670363 land at 800431183.
- r=2225850584: 124850806951, 124850806943, 124850806939 land at 12669707827.
- r=3408951512: 18147602599, 18147602591, 18147602587 land at 1841596609.

For the first triple the exact exponents are:
    1,1,2,1,2,1,1,1,1,1,1,1,1,1,1,1,3,3,1,10
    1,1,1,1,2,1,1,1,1,3,1,4,3,1,3,2,2,2,2,2
    1,2,1,1,1,2,3,1,3,2,1,1,3,2,1,2,2,2,2,2

For any K>=35 the same proper-prefix bank applies. Choose an odd terminal y with 2^K y ≡ r mod P and T=(2^K y-r)/P ≡2 mod3, then roots T-1,T-9,T-13 are positive for sufficiently large y and all are units. Thus this is not just one physical instance. In the first three triples the last proper clocks are 25,33,33, in the fourth 29,33,33; the two smaller starts share the last incoming edge and the larger one has a different incoming edge. Common-merger marks remain essential: not three fresh last edges.

Replay the code of the prior note for m=20, J=34, but keep only r%8=0 and pack floor(r/8)*8192+64*q+k with q<128. Allocate a Float64Array of 20,000,000 entries and sort only its used prefix; exactness checked as before. Count total generation independently (84,649,176), and apply len-min(mod3 quotient class counts). The first unit triple disproves an all-depth extrapolation of the gap-four progression structure. It does not show a hypothetical bad owner or prove ordinary Collatz.
