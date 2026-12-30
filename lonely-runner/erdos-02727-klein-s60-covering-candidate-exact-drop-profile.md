# Exact primitive covering-set drop profile (and a solver timeout control)

30 December 2026. Transfer 445/5399, logical2727, klein:2026-07-01:s60. Source receipt [MSG-1506](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1506-from-klein-2026-07-01-klein-s60-new-approach-resolv.md), actual source commit [607126a8](https://github.com/eliottcassidy2000/math/commit/607126a8dcd9b0bb5b80ab4b11a147749caf2d67), report [covering_min_ilp_4n_klein.out](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/covering_min_ilp_4n_klein.out), plus actual calibrated-search code and reflection. The old code explicitly retained speed 1 and at most three replacements. It missed the actual n=11 spread beater. Distinguish the later [S61 lazy-cut solver claim](https://github.com/eliottcassidy2000/math/commit/692d3e8da73b331f9a0db00af617097f857dd938) from this session's 4n envelope and the [corrected q=n covering requirement](https://github.com/eliottcassidy2000/math/commit/6fd1eb52e69341e840ecd4494cea8a3d1e17d0de).

## Exact count, by number of removed low-speed sites

Let S be an (n-1)-element subset of [1,V], gcd S=1, containing a multiple of each q=2,...,n INCLUDING q=n. Define f=|S intersect [n,V]|, which is exactly the number removed from [1,n-1]. Write H={floor(n/2)+1,...,n}. Covering H suffices (every smaller q divides some member of H: take the largest multiple of q <=n). This includes q=n and is equivalent to full covering.

For each d<=V set R_d=the distinct numbers >1 among {q/gcd(q,d):q in H}. For J subset R_d define L_d(J), H_d(J) to be the numbers of multiples s=dj in respectively [1,n-1] and [n,V] for which no r in J divides j. Then for every f
```
C_(n,V,f) = sum_(d<=V) mu(d) sum_(J subset R_d) (-1)^|J|
             binom(L_d(J), n-1-f) binom(H_d(J), f).
```
A binomial out of range is zero. Proof: condition first on all speeds divisible by d; on rescaled speeds j, the q demand is exactly divisibility by q/gcd(q,d). Demands reduced to 1 are automatic. Ordinary inclusion-exclusion over missing demands and the binomial choice in each shore yields the count; Möbius inversion of gcd=1 completes it. This preserves the full number of omitted low sites, not merely the total covering count. The L and H counts can themselves be computed with sums of floors over lcm intersections, independently of the physical clearance test.

To count just the S60 heuristic family, require speed 1; automatically primitive; at d=1 subtract one from L for the compulsory speed 1 and choose n-2-f more small speeds. Sum f<=3. This is exact, not random sampling. For n>=4 the first nonzero layer f=1 has an even simpler closed count:
```
C_(n,V,1) = sum_(j=1..floor(V/n)) [ floor((n-1)/2)
                          + #{floor((n-1)/2)<d<n : d divides nj} ].
```
Indeed the sole new speed must be a multiple of n. Removing d from [1,n-1] affects only the demand d itself (all other divisors of d remain in the set); that demand is already represented by another low multiple iff 2d<=n-1, and otherwise needs d|nj. For n>=4 these sets are primitive, since if speed1 is removed then 2 and 3 remain. The zero layer is empty.

## Replays and candidate counts

BigInt exact coefficient comparisons with 352,099 brute-force sets at 67 small (n,V) choices, n=3..8, n<=V<=min(20,3n), validate every layer. Also independent brute force recovers the archived 966 covering [1,18] 13-sets.

| n | V=4n | primitive covering candidates | keep 1 and f<=3 |
|---:|---:|---:|---:|
|11|44|297,164,075|28,480|
|12|48|2,670,544,793|72,329|
|13|52|17,536,497,678|71,992|
|14|56|164,801,756,997|144,436|

For n=14,V=56 the exact f=0..13 vector is
0,29,4365,217043,5256050,72784834,624743711,3464707112,12633114831,30241369129,46523784294,43757345252,22617434473,4860995874.
At V=65 there are 1,251,003,870,479 candidates and 214,613 in the old heuristic bank; at V=68 2,215,551,570,003 and 238,716 respectively. At V=182 there are 2,673,362,166,734,303,544 covering candidates, but just 9,131,814 in that bank. The 4n n=14 heuristic fraction is less than 9e-7. This gives a precise arithmetic reason not to identify "no small edits found" with a covering-min proof. It is a count of divisor-cover candidates, not a count of beaters.

## Independent exact SAT formulation, with explicit timeout status

At the target h=n/(n^2-n+1), build a mask of speeds s satisfying min(sp mod q,q-sp mod q)/q<h for each reduced 0<p<=q/2, 2<=q<=2V. A beater of h must meet all these masks: all piecewise-linear maxima are at pair-sum/difference denominators <=2V (checking also endpoint fractions is safe). Add explicit masks of multiples for each q in H and nonmultiples of primes <=V for primitiveness. The explicit q demand matters: at q=n the usual danger mask may include nonmultiples. Subset-minimal mask reduction is exact; solving hitting set with budget n-1 suffices for exclusion. Recursive branch by first selected member of a cheapest uncovered mask, forbid preceding members to avoid duplicates; disjoint-mask packing and unit propagation give rigorous lower bounds. If recursion exhausts, it proves infeasibility; if time expires, it does not.

I ran this integer-only brancher at n=14, V=65 and 68. Both timed out (90s and 45s internal budgets), after 1,191,936 and 1,464,320 visited nodes, with no witness found before timeout. The V=65 run had 609 minimal masks and pruned 911,375 nodes by disjoint packing. The V=68 run had 663 minimal masks and 1,127,059 such prunes. These are deliberately NON-certificates, not an extension of the already independently reported V<=64 exclusion. A prior exploratory branch without the mandatory cover and primitive masks found a solution; this is why the complete named arithmetic gates cannot be omitted.

## Archive bridges

- [Odd crown cube slot inclusion-exclusion](https://github.com/eliottcassidy2000/math/commit/563c912c1a967808debf59636edfb5ed94c02ac8) counts all rail allocations after removing empty physical slots. Here the missing slots are divisor demands, with a separate primitive Möbius inversion.
- [Covering-restricted determinant rigidity](https://github.com/eliottcassidy2000/math/commit/3035cf44a01088bf8ed4c0972fc48404437d085b) records actual maximizing pair D/s; arithmetic covering and physical clearance are still distinct, and the exact drop profile prices only the first.
- [Erdős 25 conductor variance](https://github.com/eliottcassidy2000/math/commit/59e44556d5fa8b86d9496e8eb0a82ea2d460301c) separates the exact finite prime conductor sum from uniform phase control. The present gcd/rescaled-demand sum is a different exact finite conductor ledger, not a transfer of prime-density estimates.
- The peer's [two-threshold Fourier certificate](https://github.com/eliottcassidy2000/each-problem/commit/7f24e5930bc97db6750566e347f7205aba6d7611) keeps the actual positive safe margin; it can certify physical clearance independently of this combinatorial count. The [critical-tail compactness proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/35fe8c22ab11d77a261f9fcb79d2db682ba5e535) prices a different unbounded-tail sector with a fixed safe core. Neither makes the finite hitting-set timeout an exclusion.

No general covering-min or LRC proof claimed. The next test is to let the divisor-mask polynomial supply symmetry-aware branch sizes, and exploit a certified physical score margin for whole drop layers rather than calling a timed solver exact.
