# Sharp blueself Hamilton-maximizer disproof, and all-order signed permutation compiler

Transfer 807/5415, frozen chronological index 39, kind-pasteur S18d [actual source](https://github.com/eliottcassidy2000/math/commit/65cb0b2a40a4255c8d2f02ae8ca1f4b9f9d1c09e) T094 claims an even-order BLUESELF class always includes a global maximizer. It is false at the first possible even order 8, and also at 10 and 12. We prove an exact all-order reduction giving the entire blueself menu through order12 without enumerating 2^30 grids.

## Definitions and necessary score gate
Use [actual archived THM-022 definitions](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-022-tiling-indpoly-structure.md): fixed Hamilton spine 0→1→...→n−1; bit x_ij (i<j, j−i≥2) 0 means i→j and 1 reverse; spine bits zero. Grid reflection identifies x_ij=x_(n−1−j,n−1−i). Flip F complements only nonspine arcs. A blueself mask is grid-symmetric and its flip is isomorphic as an *unmarked tournament*. A blueself class has at least one such mask.

For grid-symmetric T, R(i)=n−1−i is a reversing involution on EVERY arc, including spine. Thus s_i+s_R(i)=n−1. Flip maps internal scores to n−1−s_i (the one in and one out spine arc cancel), and exchanges the entire internal score multiset. The endpoints map to n−s_0 and n−2−s_(n−1), so equality of the sorted TOTAL score decks iff the two endpoint multisets agree (subtract the identical interior multisets). As s_(n−1)=n−1−s_0, this requires s_0=n/2, s_(n−1)=n/2−1; swapping the two would require 1=0. No odd order satisfies it. This explicitly justifies the endpoint cancellation missing from the shorthand in THM-022.

At n=2m there are m(m−1) grid-orbit bits (nonspine pair count plus fixed-reflection pairs divided by two). The n−2 nonspine arcs at vertex0 correspond to n−2 DISTINCT grid orbit bits. Therefore the exact score-gate count is
    binom(2m−2,m−1) · 2^((m−1)(m−2)),
and its fraction of the grid chart is asymptotic to 1/sqrt(π(m−1)). Matching scores is only a necessary gate, not sufficient for self-flip.

## All-order signed-permutation compiler
Let G be the group of automorphisms and anti-automorphisms of a tournament with anti-involution R. The automorphism subgroup has odd order (otherwise Cauchy's theorem produces a nonidentity involution, which would exchange a pair and reverse its own arc). The extended group has twice that odd order; all its order-two subgroups are Sylow 2 and conjugate. Moreover a conjugating anti-automorphism can be multiplied by the involution being conjugated to get an automorphism with the same conjugation result.

If p maps T to F(T), then pRp^(-1) and R are anti-involutions of F(T). Compose p with a suitable automorphism of F(T) conjugating the former to R. Thus a self-flip isomorphism exists iff one exists COMMUTING with the named R. At n=2m its centralizer consists exactly of the 2^m m! permutations of the pair slots with an independent swap in each pair.

For each such p make one binary variable per grid-tile orbit and a single constant variable 0 for all spine edges. For every i<j, let a=min(p(i),p(j)), b=max(p(i),p(j)). The condition that p maps T to F(T) is exactly the signed equality
    x_ij XOR x_ab = [b−a>1] XOR [p(i)>p(j)].
This includes literal spine edges on both sides. Proof: on an ascending pair, forward iff its bit is zero; flipping reverses exactly the nonspine arcs and permuting the endpoints reverses orientation iff their order swaps. Hence each constraint is an affine F2 relation between only two variables. Connect variable nodes with labeled parity edges, pin node0 to value0. It is consistent iff every signed cycle has even XOR sum. On success propagate the unique relative assignments in each component; each unpinned component contributes one free bit. Take the union of these solution masks over centralizer permutations (duplicates allowed before taking union). This computes exactly every blueself grid, at any even order, with polynomial work per p plus output. It does NOT assert that all successful p have unique completions in general.

## Exact census and sharp disproof
Independent all-grid test for n=4,6,8,10 used score gate, isomorphism backtracking respecting literal out- and in-neighbor score histograms, then Hamilton subset DP. Cross-check the compiler via parity union-find for all n=4,6,8,10,12; at every tested order every consistent p has just one signed component and gives a distinct mask. At n12 an independent signed graph BFS scans all 46,080 centralizer permutations and reproduces exactly the 176 masks (identical sorted lists).
| n | grid orbit bits | full GS count | score-gate count | commuting p | consistent p = blueself masks | max H among blue |
|---:|---:|---:|---:|---:|---:|---:|
| 4 | 2 | 4 | 2 | 8 | 2 | 5 |
| 6 | 6 | 64 | 24 | 48 | 4 | 45 |
| 8 | 12 | 4096 | 1280 | 384 | 8 | 657 |
| 10 | 20 | 1048576 | 286720 | 3840 | 48 | 15565 |
| 12 | 30 | 1073741824 | 264241152 | 46080 | 176 | 530293 |
For n4,6,8,10 respectively the numbers of isomorphism classes represented by those masks are 1,2,4,24; each contains exactly two self-flip grid masks. All blue boards through n12 are near regular: m scores m and m scores m−1. No all-order assertion about either pattern. Class counts at 12 were not required for maxima; only mask count is asserted.

Direct all-spine scans give global maxima 1,5,45 at n=2,4,6, all attained by blue, and n=2 has vacuous flip. n8 gives sharp first disproof: H=661 for rows [30,60,88,240,224,197,131,7] by direct DFS, greater than blue max657. The six global-maximizer classes are independently known from [Littlewood's census](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b); no one is blue by this enumeration. The four blue H values at n8 are 621,637,653,657, each two masks.

At order10 the Paley11 deletion (steps 1,3,4,5,9 mod11, delete vertex10) has H=15745, exceeding 15565. Outneighbor masks [570,116,233,466,932,840,657,291,583,142]. At order12 blue maximizer rows [1638,2460,2456,1649,1633,2502,2438,1817,1561,3174,2150,409], H530293, has directed triangle on vertices 3,5,8. Reversing it preserves EVERY named score and gives rows [1638,2460,2456,1873,1633,2254,2438,1817,1585,3174,2150,409], H=530563, exceeding the blue bound by 270. Direct literal DFS also returns 530563. Thus the best blue at 12 is not even locally optimal under a score-preserving triangle reversal. This is not a determination of total global H maximum at 10 or12.

## Replay recipe (only signed graph constraints, all integers)
```
n=2m
id(i,j)=0 if j=i+1
otherwise assign a variable in lexicographic order i increasing, j increasing,
   to each as-yet-unassigned orbit {(i,j),(n-1-j,n-1-i)}
for every permutation q of 0,...,m-1 and swap bit vector b:
   p(i)=q(i) if b_i=0 else n-1-q(i)
   p(n-1-i)=n-1-p(i)
   graph on 0 and all grid-orbit variable indices
   for i<j:
       a,b=sorted(p(i),p(j))
       add parity edge id(i,j) -- id(a,b),
           label (b-a>1) XOR (p(i)>p(j))
   BFS components, reject inconsistent parities
   pin variable0=0; generate both absolute offsets for each remaining component
   mark solution mask (variable i>=1 is bit i-1)
for every distinct mask:
   construct tournament; h[{i},i]=1
   h[S union {j},j]+=h[S,i] when i->j and j not in S
   H=sum h[all,i]; keep maxima
```
This is exhaustive even where no source code is used. At n12, successful mask list (decimal, variable order as above):
13824714, 20427363, 24759089, 44856164, 49385755, 66477667, 71787401, 72565208, 77840597, 81113147, 97628963, 97859171, 105337235, 107438190, 111206104, 111434648, 111529547, 112448015, 119125657, 120790648, 124211766, 131151161, 144876456, 182509219, 182515339, 186213164, 188339859, 190010150, 208678252, 212192963, 213111431, 213301866, 219789010, 237706992, 241243478, 243886310, 275960156, 276007145, 289883601, 297939936, 299152611, 300725843, 314619338, 316773721, 317857129, 324981306, 325373337, 325505206, 337320401, 337845188, 342685276, 345215430, 357715398, 361351988, 363972893, 389968525, 397872459, 401095989, 407479736, 416855491, 417897298, 427609427, 428034744, 443208086, 447354712, 448402789, 454608780, 455918997, 466830670, 468852131, 472761686, 474561778, 476397162, 477666707, 479925861, 487442069, 489514780, 491155146, 502412319, 513508399, 513742169, 513904011, 513906055, 516380827, 516905511, 517626142, 520971463, 530548491, 543193332, 552770360, 556115681, 556836312, 557360996, 559835768, 559837812, 559999654, 560233424, 571329504, 582586677, 584227043, 586299754, 593815962, 596075116, 597344661, 599180045, 600980137, 604889692, 606911153, 617822826, 619133043, 625339034, 626387111, 630533737, 645707079, 646132396, 655844525, 656886332, 666262087, 672645834, 675869364, 683773298, 709768930, 712389835, 716026425, 728526393, 731056547, 735896635, 736421422, 748236617, 748368486, 748760517, 755884694, 756968102, 759122485, 773015980, 774589212, 775801887, 783858222, 797734678, 797781667, 829855513, 832498345, 836034831, 853952813, 860439957, 860630392, 861548860, 865063571, 883731673, 885401964, 887528659, 891226484, 891232604, 928865367, 942590662, 949530057, 952951175, 954616166, 961293808, 962212276, 962307175, 962535719, 966303633, 968404588, 975882652, 976112860, 992628676, 995901226, 1001176615, 1001954422, 1007264156, 1024356068, 1028885659, 1048982734, 1053314460, 1059917109.

Archive connections: [flip-rank criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76), [anti-Burnside](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738), [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95). The marked reflection compiler complements Shannon's [named deletion-profile tomography](https://github.com/eliottcassidy2000/each-problem/commit/d63bdbbd0ff8431511c0e263c347c8ff00ed6ea3): exact affine constraints retain the actual edge positions instead of just score equivalence. This closes T094 negatively, not the SC-only maximizer conjecture or Chan–Pak.
