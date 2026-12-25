# The shore cap improves the linear fourth-trace gap

For even near-regular tournament order \(n=4k\), the [baseline exclusion](https://github.com/eliottcassidy2000/each-problem/commit/cd46172dc23a65fb16311969e73eef8086190344) and [Lagrange's signed-degree identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798242206393309) give the setting. We use the shore cap at the leading-order level, not just on the first defect rung. The result is
\[
\operatorname{tr}S^4\ \ge\ n^3+n+4\sqrt2\,n-O(n^{3/4}).
\]
The coefficient improves \(4(\sqrt3-1)\) in the earlier unsigned bound. No matching upper bound is claimed.

## Weighted ledger and cap

Write the same-shore entries of \(S^2\) as \(4a\), cross-shore entries as \(2+4b\), and give the corresponding unordered pairs weights \(a,b\). Put \(D=\sum a^2+\sum b(b+1)\), \(H=\sum a\), and let \(z\) be the vector of signed weighted degrees. The off-diagonal sum forces total signed edge weight \(-k\). If \(P\) is the total positive weight, then the total negative magnitude is \(k+P\), and \(P\le D\) since positive integral \(a\le a^2\) and positive \(b\le b(b+1)\). Also \(\sum w_e^2=D+k+H\le k+2D\) and \(|H|\le D\).

The exact trace is \(n^3+n+32D\), and the row identity is \((Ss)_i=1+4z_i\) with \(s=S\mathbf1\). Matching the regular-extension trace correction on all pairs gives \(\|z\|^2+H=2k^2\): each old same-shore pair contributes \(32a(a-1)\) to the extension gap, each old cross-shore pair \(32b(b+1)\), and each pair involving the new vertex \(32z_i(z_i+1)\). Combine this with the block trace formula and \(\sum_i z_i=-2k\).

Writing \(r_i\) for the signed row sum of \(i\) inside its score shore, \((Ss)_i=2s_i r_i-1\). Since \(|r_i|\le2k-1\), it follows that \(-k\le z_i\le k-1\). This last restriction is decisive.

## Split the few heavy degrees before applying the cap

If \(D\ge0.9k\) the claim is already true, so suppose \(D<0.9k\). Then \(\sum |z_i|\le2(k+2P)=O(k)\), and the sum of squares on vertices with \(|z_i|<k^{3/4}\) is \(O(k^{7/4})\). Let \(V_*\) be the remaining vertices; \(|V_*|=O(k^{1/4})\). The total absolute weight of edges with both endpoints in \(V_*\) is \(O(k^{3/4})\) by Cauchy–Schwarz, using \(\sum w_e^2=O(k)\) and only \(O(k^{1/2})\) eligible pairs.

Sum positive \(z_i\) over positive vertices in \(V_*\), and sum \(-z_i\) over negative vertices in \(V_*\). Dropping canceling edges and charging any double-counted weight to the preceding bound gives respectively at most \(P+O(k^{3/4})\) and \(k+P+O(k^{3/4})\). The positive squares therefore cost at most \(P^2+O(k^{7/4})\). For the negative squares, every entry is at most \(k\). At total at most \(k+P+O(k^{3/4})<2k\) for large \(k\), concentrating mass subject to the cap costs at most \(k^2+P^2+O(k^{7/4})\). Hence
\[
2k^2=\|z\|^2+H\le k^2+2P^2+O(k^{7/4}),
\quad D\ge P\ge k/\sqrt2-O(k^{3/4}).
\]
Multiply by 32 to obtain the stated trace gap. Notice that one must cap the **signed** degrees, not the separate negative degrees before cancellations.

Three lenses: [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) motivates separating the two scales, [named Pascal basis covers](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) suggests charging a shared contribution only once, and [score shadow compression](https://github.com/eliottcassidy2000/math/commit/da4d879982d23f166506cae6f7f88526f8784d21) warns that losing the shore label loses the cap itself. This is spectral energy only.
