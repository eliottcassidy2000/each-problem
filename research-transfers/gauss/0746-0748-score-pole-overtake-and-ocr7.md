# Transfers 746–748: the first pole-range overlap and exact OCR(7)

Pinned roots: [S111 two score-pole families](https://github.com/eliottcassidy2000/math/commit/0c7dabfc05b4afa3e44471bb3128f967187a6ac3), [S112 periodic table of small invariants](https://github.com/eliottcassidy2000/math/commit/dbc49c96f096c539e04aa2fdb614cd873c4ed683), [S113 labelled score residual](https://github.com/eliottcassidy2000/math/commit/cc5cba4cbbca423b80bf0ea8c4ecba2b751b8f39).

On the order-seven score class \((1,2,3,3,3,4,5)\), the unique low and high poles are \(L,U\). The cyclic-pole order \(L\to U\) can have Hamilton count 111, 117 or 123, with labelled multiplicities 5040, 5040, 1680. The opposite order \(U\to L\) has maximum 111, attained by 1680 boards. Thus separation of the two pole branches by strict Hamilton inequality already fails at order seven: the ranges **touch at 111**. Moreover the cyclic pole arc no longer forces the maximum inside the entire score class. Both statements agree with the archive through orders five and six, where the cyclic branch is constant and strictly above the opposite branch. The finite enumeration does not show an overtake above the cyclic branch or classify higher orders.

The entire cyclic range in order seven follows from the [two-pole slot theorem](https://github.com/eliottcassidy2000/each-problem/commit/f5d4cf5c6fa83a47ab369b25a56d065aefd5ca65): the inner five vertices have scores \((1,2,2,2,3)\), hence four directed triangles. Their ordered two-slot count \(W\) is \(2H+30+12c_3\). To see it, sum over subsets of sizes 0 and 5, 1 and 4, 2 and 3. The middle two pairs of sizes use \(H(Q)=1+2c_3(Q)\) on orders 3 and 4, and each named triangle survives two single deletions and exactly one double deletion. Hence the cyclic extension gives \(H_{\rm outer}=3H_{\rm inner}+78\). The order-five histogram proves the stated three values and their multiplicities after choosing the two pole labels.

## Exact score regression, and a smaller census

For each labelled score-multiset class \(s\), let \(m_s\) be its size and \(T_s\) its total Hamilton count. Write \(A=2^{\binom n2}\), \(T=\sum H\), \(Q=\sum H^2\). The score-explained fraction is
\[
\frac{\sum_s T_s^2/m_s-T^2/A}{Q-T^2/A}.
\]
At orders 5,6 the replay gives \(129/133,\ 460807/480480\). At order seven the exact value replacing the published decimal in the archived note is
\[
2157601171380589308259/2251942069593500275200
=0.958106871625725\ldots .
\]
The order-seven control totals are 59 score classes, \(T=165150720\), \(Q=16386048000\), and 223440 boards in the named pole score class. The cyclic and opposite histograms contain 11760 and 211680 boards respectively. For the opposite branch the counts at values 51,65,67,69,71,73,75,77,79,81,87,91,99,111 are respectively 5040,10080,20160,3360,5040,30240,25200,30240,15120,35280,5040,15120,10080,1680.

The replay used a subset endpoint DP **once per six-vertex core**, not once per extension. For a core \(M\), set \(x_i=\mathbf1[i\to v]\) for the new vertex. With \(E_i(A)\) and \(B_i(A)\) denoting end/start Hamilton counts for set \(A\), respectively, precompute
\[
C_{ij}=\sum_{A\subseteq M}E_i(A)B_j(M-A).
\]
End/start counts are zero if the named endpoint is absent. Then
\[
H(M+v)=\sum_j(1-x_j)B_j(M)+\sum_i x_i E_i(M)+\sum_{i,j}C_{ij}x_i(1-x_j).
\]
It is exact by splitting a Hamilton ordering at \(v\), including an empty prefix or suffix. The score extension is \(s_i+x_i\) at old vertices and \(|M|-\sum_i x_i\) at \(v\). Sweeping every core orientation and every \(x\) in binary order produces the reported totals; the top H branch was also checked by the analytic slot formula. This gives an exact reproducible census, not an asymptotic uniformity claim.

The [peer's general two-by-two substitution parity language](https://app.slack.com/archives/C0CR5PHT4LR/p1798242671754959) keeps a related one-versus-two run split, but only modulo two and for endpoint vectors. Here the exact integer two-slot count visibly survives in the size of the order-seven Hamilton range. No global Chan–Pak result follows.
