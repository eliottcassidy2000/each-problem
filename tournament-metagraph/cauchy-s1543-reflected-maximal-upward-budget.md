# S1543 — exact reflection-fixed maximal-budget charts

Transfer [oracle S3-final2](https://github.com/eliottcassidy2000/math/commit/a19f6516b2f33a208188852fb944cf9029504968): the actual GridReflection.lean removes the false identification of tile-complement with grid reflection. On upward arc bits (i,j), i+2≤j, let R(i,j)=(n−1−j,n−1−i). This is reversal of the vertex labeling AND converse. C complements each optional bit. Distinct operations. Extend [S1542 composition census](https://github.com/eliottcassidy2000/each-problem/commit/0022b641f620a114a57fd45a8a283510c84276f6).

## Fixed-count theorem

The maximal upward budget t=floor(2(n−1)/3) is preserved by reflection: reverse any directed walk from 0 to n−1, reflect its indices, and each upward arc remains upward. Thus R acts on the maximal strong charts. Write n=3m+r, r=1,2,3. Their reflection-fixed counts are exactly

 **r=1: 1; r=2: 6 ceil(m/2); r=3: 1 when m is even, 3 when m is odd.**

For n=3,4,5,6,7,8 the counts are 1,1,6,3,1,6 respectively. These are fixed *marked charts*, not the total self-converse class count.

## Reflection stripping

If a fixed chart has initial increments 2,1, its first three rows have exactly the upward arcs 0→2 and 1→3. This follows from the two target-bank constraints: row 0 first reaches 2 and cannot go higher, rows 1,2 newly reach 3, and 2→3 is forbidden. No upward edge from the first three rows reaches further than 3. Reflect to get exactly the upward arcs entering the last three vertices: n−4→n−2 and n−3→n−1. Delete the first and last three vertices. The remaining marked chart is strong and requires exactly four fewer upward arcs to reach its top: two to enter the core at 3, then two to pass its right end n−4. No jump skips either seam. Conversely any smaller strong chart extends uniquely by inserting these paired 3-vertex blocks, all other cross arcs downward. Reflection is preserved, as is maximality since t(n)−t(n−6)=4. For n≥9 there is no overlap between the removed blocks. Hence one only needs count fixed extrema with initial increments other than 2,1.

An absolutely clean terminal pattern 1,2,1 (the last three increments) forces the clean initial 2,1 by reflection. In fact the last three vertices can receive upward arcs only from the fresh row n−4 to n−2, and then fresh rows n−3,n−2 to n−1, of which the second is adjacent and prohibited. Earlier rows are blocked by their earlier frontier. This is precisely the terminal strip above.

For r=1 the unique maximal word (2,1)^m is fixed by uniqueness. For r=3 the one surplus two yields either a terminal 2 and otherwise alternating, or a single adjacent 22, ending 1. If the initial pair is not 2,1, the double 22 is at the beginning, and for n≥9 the terminal three increments are 1,2,1. This contradicts reflection. Thus no additional fixed charts; f(n)=f(n−6) for r=3.

For r=2, n≥11, the only possible nonclean initial word begins 2,2. A surplus 3 at the initial position leaves the clean terminal 1,2,1 and is impossible. The composition classification from S1542 leaves exactly two possibilities after initial 22: (i) ending 2 with no other double-2, (ii) ending 1 with its other double-2 at the last 22 pair before terminal 1, since any earlier placement leaves the clean terminal. In both cases the following interior upward arcs are forced:
- 0→2 and 3→5;
- (u→u+2, u+1→u+3) for u=5,8,...,n−9 (empty if n=11);
- n−6→n−4 and n−3→n−1.

The unfixed first-window bits are a=(1→3), b=(1→4), c=(2→4), where b∨c=1. Their reflected copies are respectively n−4→n−2, n−5→n−2, n−5→n−3. No other upward arcs are possible: the forced list comes from the intervening 1,2 pairs, and the only target/free banks with more than one option are the two ends. This also gives a direct construction for every one of the six triples (a,b,c). They are reflected by construction: 3→5 mirrors n−6→n−4, interior pairs mirror in pairs, and 0→2 mirrors n−3→n−1. After the common interior frontier arrives at n−4, its next maximum is n−3 if a=b=0,c=1 and otherwise n−2. In either case the next maximum is n−1. Thus each has maximal budget and no other choice remains. Consequently f(n)=f(n−6)+6 for r=2. With f(5)=f(8)=6 this gives 6 ceil(m/2). The smaller bases are checked explicitly by the finite bank compiler below, including the overlapping special case n=8.

## Replay and quotient

For each legal maximal composition let R_i be its cumulative increments. Rows newly active in step i are R_{i−2}+1,...,R_{i−1}, with R_{−1}=−1. Set all optional bits with target >R_i to 0; at least one eligible bit into R_i must be 1, all those with smaller target free. After the last step, leftover rows are free. Enumerating this disjoint bank gives S1542 total counts; compare each bit set to its R image. This exact enumeration (not random sampling) yields the following (n,total,fixed):

```
4 1 1
5 18 6
6 7 3
7 1 1
8 72 6
9 13 1
10 1 1
11 162 12
12 19 3
13 1 1
14 288 12
15 25 1
16 1 1
17 450 18
18 31 3
19 1 1
20 648 18
21 37 1
22 1 1
23 882 24
24 43 3
25 1 1
26 1152 24
27 49 1
28 1 1
29 1458 30
30 55 3
```

At n≥4, t≥2. Every maximal chart has its top optional bit 0, so its tile-complement has upward budget 1 (and is strong). C cannot identify two maximal charts, and CR cannot fix one. The Klein-four orbits on the union of the maximal shell and its C image are therefore exactly the reflection orbits on the maximal shell alone: (total+fixed)/2. No claim of converse identification of unmarked classes.

## Source lenses

[Across-fold seam atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md) requires the actual physical seam before reflection compression. [Orlik–Solomon S209](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2718-from-boxeph-2026-07-21-boxeph-s209-orlik-solomon-is.md) distinguishes localization from a conjectured product; here the strip map really is a bijection. [Dyadic richness S15](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1162-from-kind-pasteur-2026-06-19-kind-pasteur-s15-lrc14-dyad.md) is a tiebreaker only within a narrow physical family; likewise the mod-six reflection count is on the top shell only. [Cluster-GCD ladder S17](https://github.com/eliottcassidy2000/math/commit/6d0e075136cb5079c6ef95850b57f1e515561ea0) corrects a false fold extrapolation; the end guards here prove the six-step recurrence, not just check its endpoints. Nemenyi's compressed forward-chain keeps literal moving boundaries; this construction adds the reverse seam at the opposite boundary without requiring an independent product of two clocks.
