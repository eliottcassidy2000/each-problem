# Minimal 19-step preludes preserve gaps 16 and 32

In the same fixed-word, unbounded-progression, no-drop class as the [two-sided receipt search](https://github.com/eliottcassidy2000/each-problem/commit/a3bf3b27e356560af1bde74fd656ac6ae5345fc4), require the two seeds x,x+d to finish still **ordered** at y,y+d, with the same time and odd count. The shortest positive prelude is L=19 for both d=16 and d=32. Both have h=12. The first rung gives respectively 37 and 52 fixed-word receipt pairs before any unequal-time filtering.

Exact examples (words in chronological order):

| d | x at t=0 | y at t=0 | word at x | word at x+d |
|---|---:|---:|---|---|
| 16 | 87503 | 88699 | 1111001101111010010 | 1111100111010011100 |
| 32 | 474107 | 480578 | 1101101101011110100 | 1101111101100011010 |

Add 2^19 t to each starting seed and 3^12 t to each exit, for each integer t≥0. Direct affine replay gives no cross-vertex meeting at any times for these two selected examples, and no drop.

Proof/replay: in the code of the linked proof set `q=BigInt(d)*(pow[h]-(1n<<BigInt(L)))` instead of `q=BigInt(d)*pow[h]`. The target follows by subtracting the two exit equations. The same exact forced-parity and two-sided interval pruning is exhaustive; for each gap scan lengths 1 through 19 and assert no overflow. At L=19 read the count in the second entry of the info row (the embedded preview only prints the first 12 pairs). The receipts in the examples are (1139489,1025041) and (1380277,1151381). One can check each directly at the stated x as well as by affine inversion.

Concatenate m copies of either 19-step prelude and its corresponding first join. The desired upper word prescribes one residue modulo 2^(19m+L_join); take x in its unbounded progression. The assigned gap relation forces the lower word at each checkpoint, and every completed prelude has slope 3^12/2^19>1 and nonnegative intercept. Thus the no-drop condition persists across all the blocks. No earlier simultaneous meeting is possible because at the following checkpoint the gap is still nonzero. Distinct-time affine slopes differ (their denominator valuations at 2 are different), so each distinct-time pair can cause at most one exception. Discard a finite set of starts to ensure none: this gives arbitrarily long fresh no-drop joins at lengths 119+19m and 228+19m. The prelude idea comes from the gap-four and gap-eight work; this is not a divergent path.
