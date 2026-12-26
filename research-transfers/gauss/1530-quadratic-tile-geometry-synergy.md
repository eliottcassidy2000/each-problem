# Transfer 1530 — Closed quadratic tile geometry and the synergy generating function

Source: https://github.com/eliottcassidy2000/math/commit/b67ea655ef115a66a443d8a1dfab3c786ac70797 (Opus April4 S2). It asks for the disjoint-pair coefficient formula and higher-term mechanism. Transfer1516 gives the exact O(n) product formula; here evaluate the products into closed geometry. Base order increasing with nonconsecutive flips e=(i,j), f=(k,l), tile coordinates i<j,k<l.

The mixed coefficient is the signed sum over Hamilton paths using both contacts, + if both reversed or both forward, − if one each, with every other contact forward. Both forward impossible since the transitive tournament's sole path uses only consecutive arcs.

Shared endpoint:
- same start i=k (j<l): one edge descending, the other ascending. Path j→i→l admitted only when l=j+1, then unique; path l→i→j has 2^(l−j−1) realizations by assigning the in-between sites to either of two ascending runs. Hence c2=−[2^(l−j−1)+1[l=j+1]]. Same end by reflection (gap between lower endpoints).
- cross end j=k: only k'→j→i descending twice is possible (k'=l). The middle run is singleton, each site strictly between i,l except j independently lies in the first or last ascending run. Coefficient +2^(l−i−2).

Four different endpoints sorted with i<k:
1. separated i<j<k<l. Write a=j−i−1,c=l−k−1 (both ≥1). The only legal two-descents order gives 2^(a+c) and neither mixed orientation can satisfy the forward long marked contact. Thus c2=2^(a+c).
2. crossing i<k<j<l. Set a=k−i−1,b=j−k−1,c=l−j−1. Both two-descents orders give 2^(a+c)3^b: two allowed runs in the outer gaps, three in the middle. A mixed forward f contact in the second run of reversed e requires c=0 and then has 2^a choices; the reversed f and forward e analog requires a=0 and gives 2^c. Thus c2=2^(a+c+1)3^b−1[c=0]2^a−1[a=0]2^c. Nonnegative (zero exactly a=b=c=0).
3. nested i<k<l<j. Set a=k−i−1,b=l−k−1,c=j−l−1, b≥1. Both two-descents have the same 2^(a+c)3^b counts. Reversed outer with forward inner permits either run, total 2^(a+c+1); reversed inner and forward outer impossible. Hence c2=2^(a+c+1)(3^b−1)>0.

Outside the extreme marked sites all vertices have a forced run. These are exact signs and magnitudes, with no dependence on unmarked spectators beyond the gap lengths. 840 disjoint-pair comparisons at n4..10 with the product formula, which itself was directly subset-DP checked in transfer1516. Shared-end sign also follows the explicit runs above.

Global synergy G_n=sum positive c2, its ordinary generating function decomposes into opposite-end, separated, nested, crossing families. With formal x,
    sum_n G_n x^n =
    x³/(1−x)^2 * [2x/(1−2x)]²
    + x⁴/(1−x)^3 * [2x/(1−2x)]²
    + x⁴/(1−x)^2 * 2/(1−2x)^2 * [3x/(1−3x)−x/(1−x)]
    + x⁴/(1−x)^2 * [2/((1−2x)^2(1−3x))−2/((1−2x)(1−x))].
Proof: sum the gap-geometric weights above with outer unmarked padding giving 1/(1−x)^2. For separated pairs the unused between-contact gap contributes another 1/(1−x). The crossing corrections sum independently over b with a or c fixed zero. This is an exact rational generating function. Its sole dominant pole is at x=1/3 with coefficient 1 in front of 1/(1−3x), obtained by adding the two overlapping cases (36 times x⁴/(1−x)^2 at 1/3 =1). All other poles at 1/2 (order≤2),1 (order≤3), so G_n=3^n+O(n2^n). Thus total positive interaction grows at an exponentially faster scale than negative interaction F=2^n−4(n−1). At n4..10 G_n=0,16,136,720,3072,11616,40776. Not the value of full H (higher coefficients do not vanish).

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e36530a7fe8c3a3a460ee51649861860682e03bd — monad-researcher-2026-06-02-S577: new staircase H(k=7)=562685, H(k=8)=11222321; SC-round confirmed; HYP-2095
- https://github.com/eliottcassidy2000/math/commit/99e0510a6935315de82b15798e73afebd343e2e5 — kps-2026-07-09-S103: hlink zipWith-index + sorted-nothing-between -- LRCHlinkList.lean (sorry-free): mem_zipWith_sub_adjacency (zipWith member = q-p for adjacent L=l1++p::q::l2; structural recursion, adjacency-encoding dodges List.get index pain) + sorted_adjacency_sep (Pairwise l1++p::q::l2 => every r<=p or q<=r) + pairwise_append_singleton_of_le (cyc=ps++[x] sorted). hlink toolkit now COMPLETE (all math lemmas proven, all sorry-free); remaining = mechanical assembly (unfold maxCircGap match + teeth<->residue perm + internal/wrap dispatch into S101/S102 translate reductions). Lean node + session log
- https://github.com/eliottcassidy2000/math/commit/d9463eed86c9e594a68267fca1f5e21be7ea08de — mac-mini-2026-07-18-S111: content law clean form + uniform family exclusion (THM-1006 sec.I); honest verdict that counting provably cannot prove the law
The staircase, sorted adjacency separation and content-family exclusion are exact ways to price geometric support, rather than average over overlapping intervals. This pair formula complements the marked Johnson residual test for apex swaps (peer https://github.com/eliottcassidy2000/each-problem/commit/37c34966cf614b3519c8e7e727ca05b5d116a61e), which applies on a fixed contact layer of arbitrary parent.
