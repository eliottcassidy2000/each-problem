# Guards 17 and 53: a contiguous 3·2^20-site certificate at depth 238

**Finite statement.** Start at 3 on the tape of the first 2^24 consecutive odd-prime half-gaps, indexed from 0. At each position one is told only the parity and least power-of-two ceiling of the positive half-gap. For a candidate completion add twice each chosen half-gap to the endpoint and exclude endpoints divisible by 3,5,7,17,53 unless the endpoint equals the divisor. In **every** such completion, the 238th adjacent absolute-difference row of half-gaps takes only values 0 and 1 at every right index in

    [10485760,13631488)    (3,145,728 indices).

This triples the [central certificate](https://github.com/eliottcassidy2000/each-problem/commit/fb9165ea5735ebff4ba00ec7b8532b25fa14f5c5), including the neighbourhood of the [fifth splice](https://github.com/eliottcassidy2000/each-problem/commit/2700c7a49129558a9bad6feb2e27c03f59ac864a) that excluded 17,43.

## Reproduction and endpoints

Use the [exact suffix implementation](https://github.com/eliottcassidy2000/each-problem/commit/dff216540f9d9473ed107869e63025f5cba735f2) with G=94605=3·5·7·17·53, as in the central certificate. The early endpoint exceptions in the implementation are unreachable here. Compile as C++17 with -O3 -march=native and assertions enabled. For the two runs marked BIG only, change (1<<23)-1 to (1<<25)-1 in M and 5900000 to 21800000 in the node cap. These are capacity changes only.

For a block [R,E), the wheel accepts **all** starting unit phases 500 steps before R−238, and requires continuation to E+500, with no pinned terminal phase. The menus include every positive half-gap compatible with each observed pair. A global path restricts to a path of this wheel. After trimming, propagate the union of all right difference diagonals at each phase. Parity is deterministic by XOR; tails already binary are therefore unique at a given depth and date. This is why suffix sharing is exact. After 239 inputs the depth-238 entry depends on no earlier value, including at the very first tested right index R. A failed alert test is checked before each completed progress line; thus an interrupted run certifies only through its last completed line. Independent overlapping restarts do not have to agree on a phase: each test allows the restriction of every global completion.

Output columns after PASS are R, E, largest depth with a nonbinary entry in the relaxation, one attaining site, peak trie size, cumulative size, visits. PARTIAL reproduces the command arguments and last used progress line, not an assertion of PASS. The previous four PASS runs supply [11534336,12582912).

~~~
PASS 10485760 10747904 237 10655497 2639364 396779923 298857000
PASS 10747904 11010048 207 10828527 550709 262254501 211319016
PASS 11010048 11272192 192 11233376 1126143 304806731 237614243
PARTIAL 11272192 11534336
through 11336546 size 4360752 max 199 at 11289197 peak 4360752 total 125482967 visits 93071338
limit 64594 depth 24
BIG PASS 11336000 11344000 118 11337936 11445094 120663102 59888941
PASS 11344000 11534336 205 11386677 2217826 256107895 189398240

PARTIAL 12582912 12845056
through 12839829 size 3634164 max 194 at 12660281 peak 3829319 total 376745795 visits 269434125
limit 257157 depth 13
BIG PASS 12838000 12845056 149 12839804 14579272 193535677 102871724
PASS 12845056 13107200 197 12851271 1831920 335399219 260087223
PASS 13107200 13369344 186 13342032 855711 346978179 271137361
PASS 13369344 13631488 198 13616010 1443397 392487640 302188728
~~~

Indeed 11336000 ≤ 11336546 and 12838000 ≤ 12839829. Thus neither cap leaves a missing index. A depth-237 witness in a relaxed run need not extend to a global path. No claim is made for the rest of this tape, optimality of the guard set, or the infinite conjecture.
