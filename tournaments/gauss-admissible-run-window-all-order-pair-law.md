# All-order admissible word spectrum: explicit black words and finite-base palindrome induction

Transfer Opus S88, [HYP-9590(A)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-9590-run-window-gap-law-and-residual-pairs.md) and [HYP-9540(B)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-9540-packing-number-line-laws-tight-words-allowed-pairs.md). The source has finite-exact admissible word realizations through n=40. We prove all-order realization within its predicted word spectrum, including every allowed blue tight boundary split. The remaining both-odd non-tight blue *tournament lines* at even n are not words and are not addressed here.

Write n=3k+r, r=0,1,2, k>=2, L=n-2. For a binary word w, P_1,P_0 are the largest 3-separated subsets of positions of each symbol (greedy from the left is exact). By THM-5020, avoiding 11011 or 00100 suffices for run-window realization, with palindrome exactly the blue condition. We use the source's proven exclusions for words; show sufficiency.

## 1. Black word constructions

For 1<=i<=j<=k, i+j>=k, put e=i+j-k. We want nonpalindromic admissible w with P_1=i,P_0=j, except i=j=k,r=0.

If j<k, use
    w=(100)^e 1^(3(k-j)) 0^(3(k-i)+r-2).
The suffix starts with at least three 1s, ends with at least one 0. Each prefix triple supplies one unit of both P's; seam additivity holds by choosing the leading 1 and first 0 of each triple (the last 0 selected is two before the seam, and the suffix's first 0 is at least one after). The suffix contributes k-j,k-i. Thus lengths and counts are exactly L,i,j. It avoids 11011 (isolated prefix ones separated by two zeros, then a single run of ones), and starts1 ends0.

If j=k and i<k, write t=k-i>0. At r=0 use (001)^i 0^(3t-2). The ones have i separated positions; zeros have i in the prefix plus t in the tail because the final prefix zero is followed by a 1 before the tail (choose the first 0 in each block). This word starts with a run of two zeros and ends with a run 3t-2, never two, so is nonpalindromic. It avoids 11011. At r=1,2 use (100)^i 0^(3t+r-2); the greedy first available zero in the tail is one after the seam, leaving k-i further selections; starts1 ends0 and admissible.
If i=j=k, the r=1 word (100)^(k-1)10 and r=2 word (100)^k have the two required packings of size k, admissible, nonpalindromic. r=0 is excluded by the source. This covers all black word pairs at every n>=6; together with the source's actual nested-mirror-plus-flip line for black(k,k) at r=0, it establishes the black part of HYP-9540(B).

## 2. Blue induction in three coordinates

Use ordered i,j in this paragraph; eventually the pair is unordered. Set a=k-i,b=k-j,e=i+j-k; then k=a+b+e, i=b+e, j=a+e. Want a palindrome for all nonnegative triples with n>=6, i,j>=1, excluding:
- a=b=0 and r!=2;
- i,j both odd with n even or e=0.
(The transitive pair (0,k) is separately all-one/all-zero.) These are exactly the source's allowed nontrivial blue *word* pairs, including its tight boundary rule.

Maintain the stronger invariant that w is palindrome, avoids 11011, and begins with 00,11, or 100 (all seed lengths >=4). Three operations preserve it:
1. 111 w 111 increases P_1 by 2, keeps P_0 unchanged.
2. 000 w 000 increases P_0 by 2, keeps P_1 unchanged.
3. If w begins1 use 100 w 001; if w begins0 use 001 w 100. This increases both P's by 2.

All operations add six positions (k grows by 2). For 1/2 pick the outermost position in both new triples and an optimal old packing shifted by three; they are 3-separated, and no triple allows more than one selection. For operation 3 choose the lone bit as needed and the first/last of the repeated bits on each outer side: if w starts1 and ends1, the new 0 positions can use the farthest from w, so they have distance >=3 from the first/last possible old zero, while the new 1s are on the extremes. If w starts00 and ends00, the prefix 001's lone 1 is distance >=3 from the first old 1, and the outer zeros can be at the extremes. Upper bound is the same one unit per triple. Palindromicity is immediate; 000 and 111 create no forbidden 11011 by the boundary invariant (two initial zeros, an existing pair of adjacent ones, or an initial single one followed by two zeros). The third operation has a two-zero buffer between any new isolated one and the old first pair; the old word's invariant excludes new junctions. The three new prefixes are again 111,000,100,or 001.

In (a,b,e), operations 1,2,3 increment b,a,e respectively by 2, keeping the others fixed. Thus reduce any coordinate by 2 as long as the target remains allowed. This terminates at a minimal triple. Every minimal coordinate <=4: if a coordinate >=5, decreasing it by two preserves k>=2, positivity (any affected i/j remains >=3), parity, and does not introduce the zero conditions. The array below lists every minimal triple among the finite cube 0..4 by precisely the stated test. A witness for each starts in the invariant. The two cells marked swap use the mirrored parameter order (a,b) interchanged, and their entire increment sequence is interchanged; since the target pair is unordered this is sufficient.

```
r a b e : word
0 0 1 1 : 1001
0 0 1 2 : 1001001
0 0 2 1 : 1101011
0 0 2 2 : 1001111001
0 1 0 1 : swap a,b
0 1 0 2 : swap a,b
0 1 1 1 : 1000001
0 1 2 0 : 1100011
0 2 0 1 : 0010100
0 2 0 2 : 0010000100
0 2 1 0 : 0001000
0 2 2 0 : 0001111000
1 0 1 1 : 10001
1 0 1 2 : 10011001
1 0 2 2 : 10011111001
1 1 0 1 : 00100
1 1 0 2 : 00100100
1 1 1 1 : 00111100
1 1 1 2 : 00110101100
1 1 2 0 : 11100111
1 2 0 2 : 00100000100
1 2 1 0 : 00011000
1 2 2 0 : 00011111000
2 0 0 2 : 100001
2 0 0 3 : 100101001
2 0 1 1 : 110011
2 0 1 2 : 100010001
2 0 2 1 : 111010111
2 1 0 1 : 001100
2 1 0 2 : 001000100
2 1 1 1 : 001111100
2 1 2 0 : 111000111
2 2 0 1 : 000010000
2 2 1 0 : 000111000
2 2 2 0 : 000111111000
```
The table is independently reproducible by enumerating a,b,e in 0..4, discarding disallowed triples and those with a permissible coordinate-minus-two, then enumerating palindromes by their first ceil(L/2) bits and verifying greedy P_1,P_0 and the invariant. It contains 35 minima; 33 direct words and two swapped copies. This finite base plus the three explicit inductive increments proves the full blue word spectrum for all n>=6. In particular all allowed blue tight splits exist at n=3k and 3k+1, not only 3k+2.

## Consequence and remaining problem

HYP-9590(A)'s realization half is now proved, combined with the source's exclusion half. All black pairs and all blue pairs except the genuine residual both-odd, non-tight pair i,j<k at even n are covered (source's nested mirror lines supply (i,k) and blue(k,k)). The remaining exceptional blue lines need more than a palindromic consecutive-triple word; our induction does not address their existence. No sign law for blue H mod4 follows.

## Archive bridges
- [Five-state tight-colouring automaton](https://github.com/eliottcassidy2000/math/commit/2719ece851ee3d89a3f018b43d7b43ba1fe5a578), now extended to non-tight word support by coordinate increments.
- [Parity-safe nested buckets](https://github.com/eliottcassidy2000/math/commit/2f558a21b9534c69772b239ab3033d97995bf6be), keep the boundary padding exact.
- [Physical prefix/suffix geometry](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), seam separation matters before counting.
- [Shannon's priced retention cut](https://github.com/eliottcassidy2000/each-problem/commit/ba0514ca8a11dc7340279b115bf2cb465480b8db) also retains named feasibility rather than only a scalar size. Here the three increments preserve exact physical packing sizes.
