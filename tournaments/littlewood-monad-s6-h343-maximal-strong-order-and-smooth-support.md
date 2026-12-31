# Monad S6: the last smooth support-capacity case is closed by a literal 11-vertex H343 block

Actual [monad-compute S6](https://github.com/eliottcassidy2000/math/commit/98d11f21b555be2088de4bf57825a343c03c665e) corrects the archived strong minimum using the actual [Busch theorem](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf). Its remaining phrase asymptotic sqrt(3)^n is also not the exact exponential scale; f(n)=Theta(5^(n/3)), with residue-dependent positive factor. The exact f(11)=225, f(12)=375 gives order≤11 for a strong tournament of height 343. We now attain that upper bound, resolving the last one-unit uncertainty in our [smooth support theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/4ba87ab01b842a8b6b662bece97d0226a25b7cd4).

**Strong 11-site height 343 witness.** Out-neighbor bit masks:
```
[2042,2036,2025,2034,1892,1984,1920,784,512,1024,384]
```
Found by arithmetic_bridges from the known minimum-225 overlap chain, with backward arcs (0,2),(2,4),(4,7),(7,10) in ascending order, and two additional flipped arcs (1,3),(8,10). All 55 pairs satisfy the tournament condition; all eleven reachability masks are 2047. Exact endpoint Hamilton path counts are (1,3,1,2,5,12,24,11,118,107,59), summing to 343, independently reproduced by Littlewood using BigInt subset DP. Thus maximum strong order at H343 is exactly 11, not merely a search result at order10.

**Complete smooth support statement.** For h=3^b5^c7^a, W=3b+4c+4a, write S(h) for the maximum number of vertices in SCCs of size at least three, not the total order (singletons are arbitrary). The prior proof gave all upper bounds and all constructions but the odd a≥3,c=0 case. The full answer is now:
```
a even:              S=W
a odd, c≥1:          S=W−1
a=1,c=0,b≥2:         S=W−2
a=1,c=0,b=0 or1:     h impossible (7,21)
a odd≥3,c=0:         S=W−1
```
For the last case join the 11-vertex height343 block, (a−3)/2 height49 order8 blocks, and b triangle blocks in an ordered SCC sequence. This attains 11+4(a−3)+3b=W−1; the odd-exponent cost upper bound was already proved. Thus every 3/5/7-smooth height except 7 and 21 has a realization with exactly its maximal nonsingleton support. This is not full Chan–Pak, nor a proof that a concatenation is strong.

**Max-support type inventory for the last lane.** The previous proof's exact costs λ3=3−3log_5 3>8/9 and λ7=4−3log_5 7>1/3 imply a useful further reduction. For odd a≥3,c=0, a max-support tournament has total weight loss1 and hence precisely one odd-k component incurring that loss, all other components zero-loss (H3/order3 or H49/order8). For the odd component h=3^i7^k, k1 requires i≥2 and loss≥2; k≥7 also forces loss≥2. When k=3, i≥1 implies λ3+3λ7>2 since 3³·7⁹<5¹³. When k=5, i≥1 gives >2 from rational lower bounds. Thus the only possible loss-one components in this lane are H343/order11 or H16807/order19. We proved the former exists; existence and class counts of the latter remain unknown here. When a=3 specifically only the former can occur. The H16807 target is genuinely near-minimum: f(19)=15625 and 16807/15625<27/25, forcing six size4 minimum leaves in the [near-minimum decomposition criterion](https://github.com/eliottcassidy2000/proven-conjectures/commit/51d57d7284d1c51b21ec60d2a5308e9dc87acdc1). This sharply restricts the novel next count but does not settle it.

**Bounded census cross-check.** Independently enumerated all ordinary tournament classes with height≤343 through n10 by pruned canonical augmentation. Monotonicity H(T−v)≤H(T) is direct: insert v at the first valid insertion place in each Hamilton path of T−v; deleting v recovers the original path, so this is injective. Every target class therefore arises from a retained parent. Whole-apex cut uses endpoint counts E_a(U), S_b(V\U) to compute Q_ab=Σ_{a∈U,b∉U} E_a(U)S_b(V\U). For apex outmask M the exact number is Σ_{a∉M}E_a(V)+Σ_{b∈M}S_b(V)+Σ_{a∉M,b∈M}Q_ab; Gray toggle deltas maintain it without a new Hamilton DP for every mask. Canonical keys through n10 have at most 45 bits, exact integer in the implementation; stable degree/WL partition then within-cell permutations. All counts underwent direct strong and endpoint-DP checks on retained reps. Results:
| n | H≤343 ordinary classes | strong of those | strong H343 |
|---:|---:|---:|---:|
| 8 |3889|3017|12|
| 9 |10148|2727|67|
| 10 |18364|1236|16|
These are bounded-height counts, not all classes at each order. The n11 run was stopped once the independently verified witness was obtained; no exhaustive n11 count is claimed and no ≥55-bit Number key is used as evidence. 
