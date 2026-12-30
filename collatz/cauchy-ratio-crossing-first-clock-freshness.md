# The first three ratio-crossing clock collisions are all fresh

**Independent finite replay and a necessary all-depth fresh-crossing height guard.** The [ratio-crossing compiler](https://github.com/eliottcassidy2000/each-problem/commit/9d201b57ea90770192fa7c8ae912b5d1c6912cca) stops at first descent or first y≤3^m. [Lagrange's collision census](https://github.com/eliottcassidy2000/each-problem/commit/48559db9c79cf5793dd0649b9bff915b81d2fa4f) finds 3 pairs at clock (N,m)=(34,22). His large-N pumped family is inherited, but the base pairs themselves are fresh: every pair of complete orbit prefixes up to the crossing shares precisely one integer, the terminal, with equal indices 34. At the three collisions:
| smaller root | larger root | odd predecessor of final y | even predecessor | y |
|---:|---:|---:|---:|---:|
|11843133435|11843133439|14421921085|43265763256|21632881628|
|15231450875|15231450879|18548029009|55644087028|27822043514|
|15257926651|15257926655|18580269763|55740809290|27870404645|

Compute both actual shortcut orbit lists, assert both no-drop phases first cross at 34 with odd count 22, and compare every ordered index pair (i,j)∈{0,...,34}². Each shared-site list is exactly {(34,34,y)}. Thus the first existence cutoff also holds for fresh common-endpoint collisions once the prior all-clock exclusion through 33 is used. Pumping a common tail cannot preserve freshness; no unbounded fresh family is asserted.

## A genuine all-depth necessary height inequality

A first meeting at the common last shortcut must have different immediate predecessors, otherwise the meeting is inherited. The only two possible predecessors of y are 2y and (2y−1)/3 (the latter must be integral and odd). Hence y≡2 mod3 and (2y−1)/3 is at least the smaller start x_min, by the physical minimum-phase condition. The exact inverse decoder puts both roots in
    [ (2^N/3^m)y − m/2, (2^N/3^m)y ].
It follows that
    2^N/3^m ≤ 2/3+(3m−2)/(6y).
In particular a fresh identical-clock meeting at the *crossing* is impossible in the asymptotically near-neutral sector with log₂(3^m/2^N)≤log₂(3/2)−epsilon for any fixed epsilon>0 and sufficiently large source. This is a necessary cut independent of probability and does not assert that the complementary high-gain sector is free of collisions.

## Independent exact replay before carry pruning

Enumerate the prefix guard 191·2^t≤192·3^j. The parity cylinders can be generated without iterating all starting integers. For a partial length-t word with start residue x∈[0,2^t) and endpoint z, selecting parity b∈{0,1} sets the next input bit d=(z mod2) xor b and replaces (x,z) by (x+d·2^t, z+d·3^j), then applies the shortcut with parity b. Every N-letter word yields exactly one residue in [0,2^N). A crossing root is necessarily <2^N: the ratio 3^m/y≤2^N/x, and equality at x=2^N would require no odd letters (impossible for a no-drop crossing). Test each guard word's residue by actual phase simulation and group by y; y itself fixes m=ceil(log3 y).

| N | guarded words | actual crossings | distinct y |
|---:|---:|---:|---:|
|23|168807|84403|84403|
|24|286581|143201|143201|
|25|573162|286581|286581|
|26|1037374|518849|518849|
|27|1762293|881334|881334|
|28|3524586|1762293|1762293|
|29|6385637|3192950|3192950|
|30|12771274|6385637|6385637|

For N=31..34 replay Lagrange's exact BigInt carry ceiling instead, and recover candidate leaves 0,12,79,525, with respectively 0,0,0,3 pairs. The BigInt replay used the sharper spacing candidate cap d≤m/2 (rather than N/2). The carry ceiling is the maximum contribution allowed by each odd's latest position, and a collision requires normalized carry ≥5−(2/3)^m. The independent short exhaustive scan complements the pruned proof rather than extending its already established N=34 cutoff.

Three source lenses: [actual two-table rails and long joins](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md), [odd position ceiling](https://github.com/eliottcassidy2000/math/commit/f6e27d6cbcd910a6f104fd2e2fdcfd77360efb9b), [interior least representatives](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz_first_hit_full_ballot_order_interior_least_representatives_20261225.md). No convergence conclusion.
