# A forced growing six-coast window and its exact height

The [14-cell guarded minimum](https://github.com/eliottcassidy2000/each-problem/commit/59b8849e733f77e4b62fd1e3fef49455a07b0f9e) is not forced by aggregate traffic: short clean cells can regularly interrupt it. A different observable **is** forced and does not need stable ternary entry. Assume the [cap-30 coast grammar](https://github.com/eliottcassidy2000/each-problem/commit/46741d0e7b4fe6abbf50c4d584c3573bdce55ccb) applies to the ordinary positive shortcut orbit's coast segments.

For six consecutive segments put \(G=O\log_2 3-L\) with total odds \(O\) and length \(L\). Exactly 270 grammar words have \(G>0\). The 210 clean words have indices \(k_i=9-h_i\), \(h_i\ge0\) and \(\sum h_i\le4\). The other 60 words place one of the ten \((29,18)\) dirty words among five copies of the high \((30,19)\) word. On the complete six-segment bank, the maximum gain is \(g_+=114\log_2 3-180\), and the maximum negative gain is \(-g_-=111\log_2 3-176\).

For example, the exact bank check starts with counts \((L,O)\) of the 50,897 permitted individual words and convolves six times. The positive cells and counts are
\[
 (180,114):1,\ (177,112):6,\ (174,110):21,\ (171,108):56,\ (168,106):126,\ (179,113):60.
\]
There are 2,401 total occupied cells. The asserted word lists have those sizes and weights, so exhaust the count; all comparisons are integral comparisons of \(3^O\) and \(2^L\). Generate the individual bank with chain 0, starts A=001 and D=00011, and tokens U=01, B=011, V=0011, recursing while total length is at most 30.

## Why this window occurs

For a divergent positive orbit eventually in the grammar, the correction to log growth is \(o(J)\) over \(J\) segments, since every segment has length at most 30 and \(\log_2(1+1/(3x))\to0\). The sum of individual bare log slopes is therefore bounded below by \(-o(J)\). The sliding six-sums count each slope six times apart from \(O(1)\) at the ends. If \(p_J\) is their positive fraction, their average is at most \(p_Jg_+-(1-p_J)g_-\). This gives
\[
 \liminf p_J\ge g_-/(g_-+g_+)=0.09161950589\ldots.
\]
Here windows are indexed by coast segments, not elapsed steps. No typical-orbit assumption is used.

On a nontrivial cycle in this grammar, all values exceed 1300: direct shortcut replay of all starts at most 1300 reaches 1 (longest 115 steps, at 1161). If the six-window bare gain is negative, the actual six-window ratio is bounded above by \(3^{111}2^{-176}(3904/3903)^{180}<1\), an exact integer comparison. If all cyclic six-windows were negative, multiplying their actual ratios would give a product less than one, but that product telescopes to one. Therefore at least one of the 270 positive windows occurs on any such cycle, even without an a priori bound on its period.

## Exact physical midpoint

Do not assume \(27\mid x+10\). Use the literal \(x\)-coordinate. Split each positive word into a past \(P\) and future \(F\) of three segments. Obtain \((Ax+C)/D\) from \(A=1,C=0,D=1\) by scanning bits: multiply \(C\) by 3 and add the old \(D\), and multiply \(A\) by 3, at each odd bit; double \(D\) at every bit. The left integer input forces middle \(x\equiv C_P/D_P\bmod A_P\). Impose either legal right guard \(x_{\rm right}\equiv4\bmod16\) or \(24\bmod64\), corresponding to 0010 or 000110. For guard \((h,g)\) the right congruence is \(x\equiv(hD_F-C_F)/A_F\bmod gD_F\). The two moduli are coprime. Enumerate the 540 resulting CRT residues, replacing zero by its positive modulus. The exact minimum is
\[
 36940653537238814583028513942089668612468351434724 .
\]
The clean lengths are (27,24,30 | 30,27,30), the left seed is 41471546673077372227413310407906375626597525880804, the right value is 41645104992016430023536783130777764893136065592596, and the right guard is 0010. Forward replay has the prescribed parity at all 172 checked bits including this guard. The smallest dirty middle is 88762957424748760266511535053238396696907551015436260, realized at (30,29,30 | 30,30,30) with dirty \(DB^8\), also replayed including its right guard. Every such hypothetical cycle thus has maximum at least the displayed 50-digit clean minimum, and every such divergent orbit has at least the stated lower fraction of qualifying segment windows. This does not exclude cycles or divergence in this grammar.

Archive comparisons: [triple-overlap lower bound without a tree](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7744-L7751) parallels summing overlapping windows without claiming independence; [independent frontier-detector axes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33217-L33224) separates multiplicative growth from literal CRT height; [sector words rather than unmarked classes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48307-L48314) explains why the signed placement of the dirty cell is retained after its weight is known.
