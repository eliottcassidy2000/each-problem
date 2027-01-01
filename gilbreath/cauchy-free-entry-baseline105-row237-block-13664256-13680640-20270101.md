# Base-guard-only free-entry row-237 test, third contiguous block

Same weakened language as [first block](https://github.com/eliottcassidy2000/each-problem/commit/61f7e71d4cd760a5cd3665d01d12a41b7143cee7): G=105; forward phase modulo G; alert if bad||high>=237 at target; free unit entry/exit and 500-gap collars.

Arguments 13664256 13680640 yield

    PASS 13664256 13680640 155 13677521 249148 37049728 28059747

Base-only contiguous region [13631488,13680640) covers 49,152 targets, maximum nonbinary depth 172. All row237 and row238 apices binary. After completion, [Lagrange's counterword](https://github.com/eliottcassidy2000/each-problem/commit/7004b30a74a8ea41c75eb7b226f643240a99b6c7) independently settles the necessity of one additional guard somewhere in the larger free-phase region. Thus the earlier prefix passes do not imply redundancy throughout the larger region. No global conjecture claim.
