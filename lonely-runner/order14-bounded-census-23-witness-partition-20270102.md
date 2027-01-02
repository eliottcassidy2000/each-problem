# A 23-clock certificate for the complete [1,24] census

Source: [S126 bounded-search shrink](https://github.com/eliottcassidy2000/math/commit/cd254d6b0dd0f1c0521f44f46d638dca2dfd4667), [actual hypothesis](https://github.com/eliottcassidy2000/math/blob/cd254d6b0dd0f1c0521f44f46d638dca2dfd4667/05-knowledge/hypotheses/HYP-2920-lrc14-ap-gw-common-condition-stack.md). The bounded result AP/GW was already reported by KPS S39. The new result is a small directly readable certificate, with no assumptions on divisibility, the unit shell, or the number of swaps.

**Theorem.** Every 13-element subset S of {1,...,24} has M(S)>=1/14. Equality occurs exactly for AP={1,...,13} and GW={1,...,11,13,24}.

At a named clock t=a/q, write B(t)={1<=s<=24:14 min(as mod q,q-(as mod q))<=q}. If S avoids B(t), all its runners are strictly safe, so M(S)>1/14. Therefore any S with M(S)<=1/14 is a hitting set for the following 23 literal bad masks. All entries verified by 552 integer comparisons.

## Thirteen disjoint masks partition the entire universe

|t|B(t)|
|---|---|
|1/26|{1}|
|13/27|{2}|
|8/25|{3,22}|
|6/25|{4,21}|
|9/23|{5,18,23}|
|4/25|{6,19}|
|11/39|{7,14}|
|3/25|{8,17}|
|11/25|{9,16}|
|1/10|{10,20}|
|7/26|{11,15}|
|1/12|{12,24}|
|1/13|{13}|

Every such S chooses exactly one element from each of these 13 blocks. In particular 1,2,13 are already forced. There are only 1536 ways (nine binary choices and one ternary choice).

## Ten further masks force the literal AP core

|t|B(t)|
|---|---|
|1/9|{9,18}|
|5/26|{5,21}|
|7/27|{4,23}|
|7/25|{7,18}|
|9/25|{11,14}|
|5/41|{8,16}|
|8/27|{10,17}|
|11/31|{3,14,17}|
|11/27|{5,22}|
|4/23|{6,17,23}|

Here is a direct proof without enumeration. If 5 is absent, {5,21} forces 21, excluding 4 by its partition block. Then {4,23} forces 23, excluding 18 by the 5-block. Consequently {9,18} forces 9 and {7,18} forces 7; their alternatives 16 and 14 are absent. Meanwhile {5,22} forces 22, excluding 3. The triple {3,14,17} now forces 17, excluding 8. The pair {8,16} then forces 16, contradiction. Hence 5 is present.

With 5 present, 18 and 23 are absent. Then {9,18}, {4,23}, {7,18} force 9,4,7. Their alternatives 16,21,14 are absent. Next {11,14} forces 11 and {8,16} forces 8, excluding 15,17. Now {10,17}, {3,14,17}, {6,17,23} force 10,3,6. Only the choice 12 versus 24 remains. Those two rows really have M=1/14 (Dirichlet for AP; the [exact single-doubling gate](https://github.com/eliottcassidy2000/each-problem/commit/3ca51cb121004f5e696e18ff90b3c185acc2fb2a) with v=12,d=2 for GW). This completes the proof.

The 23 clocks have denominator at most 41 and require neither an exhaustive 2,496,144-board search nor any breakpoint-completeness argument. The first thirteen masks are a literal partition; the ten remaining masks read cross-block compatibility. Finding the smallest such bank is open here. The pair/triple implications are also stronger than a purely modular unit-coverage test: they force actual named speeds. This is a bounded census, not an all-height LRC14 proof.

Connections: [marked gap-jet fibers](https://github.com/eliottcassidy2000/each-problem/commit/853c53c4e5c1a205399e80c4eea0783215ca4d25), [nonminimal-petal infinite obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9b1bde3209d05fb68271282134c1f140aee7cf2b), [joint divisor-unit transversal](https://github.com/eliottcassidy2000/each-problem/commit/dbacbb13bd6d417e9f8f2ddbcbef94f63f6836b7). For larger height the critical first-partition mask structure must be redesigned, not merely extrapolated.
