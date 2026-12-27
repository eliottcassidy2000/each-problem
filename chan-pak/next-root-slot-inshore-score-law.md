# The next root-slot coefficient reads only the inshore scores

In a strong root component, let the root's outshore O be transitive (order 1,…,m), let the inshore I have r vertices, assume m≥r≥1 and that the O→I crossing graph has a matching saturating I. Let a_k be the root-slot coefficients in the [S299 convention](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session299_three_and_two_holes_20261113/README.md) and let P be the independent Hamilton product of the other components. For each w∈I define the crossing-only integer
\[
 B_w=\sum_{M:\,\operatorname{image}M=I\setminus\{w\}}\ \prod_{\substack{u\in O\\u\ {\rm unmatched}}}(1+\#\{\text{matched outshore endpoints larger than }u\}).
\]
Then
\[
 a_r=P(r-1)!\Bigl(C_X+\sum_{w\in I}B_w\,d^-_I(w)\Bigr),
\]
where C_X depends only on the named crossing board and the transitive order, and \(d^-_I\) is the inshore indegree. In particular reversing a directed triangle anywhere within I leaves the top **two** coefficients fixed, for every crossing board (no Ferrers assumption). The next one can change even with ordered nested crossings.

## Proof and orientation extrema

A word with r slots has r−1 excursions, each using at least one I. Its one spare I is in the prefix, suffix, or the unique two-I excursion. The only way an actual I→I arc is tested is if the two I in that excursion are consecutive. Fix this last I as w and let u∈I be immediately before it. Strip w from the excursion. The remaining arm ending at u, and each other excursion, is an increasing O run followed by its I endpoint. Its last O vertex matches that I. The unused O may independently choose any later arm endpoint, or the unrestricted suffix. Thus for every possible u→w the contribution is exactly P(r−1)! B_w, **independent of u**, since u is already included in every matching onto I\{w}. All other words test only crossing arcs and O order. This yields the formula, and the top coefficient tests no I→I arc at all.

If the crossing board is fixed, the weight contribution from each unordered pair {u,w} is either B_u or B_w. The exact weighted values are therefore the constant plus a subset sum of the differences \(|B_u-B_w|\), starting from the sum of pairwise minima. To minimize choose a transitive orientation pointing into the smaller B on each pair, and to maximize point into the larger B. These orientations keep the root component strong: the saturation lets the root reach every I via O; I returns to the root; and the last O vertex must have a crossing, for otherwise it is a sink of the original root component. Every O reaches that last vertex. Thus no inshore-orientation constraint prevents simultaneous optimization. With ordered nested rows, each B_w uses the same weighted matching recurrence as the top coefficient with column w removed, so all orientation weights cost O(mr²) arithmetic operations, not a separate one-fault computation per orientation.

## A strictly positive adjacent-coefficient gap

If the prefix begins with a nonempty O-run then its unique I vertex, prepend a root slot to that prefix. This bijects that sector of the r-slot count with every (r+1)-slot word: the new prefix becomes the first excursion, and in a maximally saturated word the old prefix is empty. The separate prefix consisting of w alone contributes another P(r−1)! B_w. Both the consecutive-I sector above and this singleton prefix are therefore *extra*, giving
\[
 a_r-a_{r+1}\ge P(r-1)!\sum_w B_w(1+d^-_I(w))
 \ge P(r-1)!\left(r+\binom r2 2^{m-r+1}\right).
\]
For the last inequality, choose a saturated crossing matching containing the last O (replace the matching edge at a neighbor of that row if needed). Omit any column w except the image of the last row; all m−r+1 unmatched O then precede a matched endpoint and each has at least two independent choices. Thus all but one B_w are at least \(2^{m-r+1}\), and the last is at least one. For each pair add the smaller B when estimating the weighted indegree sum. This is a lower bound, not an assertion that the whole gap is sharp.

## First failure at two faults

Take m=r=3 with crossings 100,110,111 in transitive outshore order. On the three inshore vertices use either orientation of a directed triangle. The literal slot vectors \((a_1,a_2,a_3,a_4)\) are respectively (151,202,86,6) and (159,205,86,6), with the same inshore score sequence. One way to replay is to append the exterior vertices in all orders and either insert a legal root slot at each boundary (at most once) or skip it. Hence the two-fault coefficient depends on more than inshore scores, even on a nested board. More generally, with s spare I sites the orientation polynomial has degree at most s in the inshore adjacency bits: each tested I→I arc uses a successive inshore adjacency, and an I group in an interior excursion can use at most its size minus one of those arcs, while all exterior labels are charged to the spare budget.

The [contextual excursion factorial atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/4df2276ba20e4111f4358eb3b10835b33588681a) accounts for the factor (r−1)!. This calculation extends the three-fault-location split and is compatible with peers' fixed-defect nested-row compiler. Archive links: [27/127's shared terminal endpoint](https://github.com/eliottcassidy2000/math/commit/bc4488bca5dcd14490db86ef8b665c02e91dfc65) suggests fixing the terminal w not the preceding name; [the paired-star four-endpoint compiler](https://github.com/eliottcassidy2000/math/commit/fb0e929318782d2b5aade77989840b88450864c6) replaces full histories by boundary states; [positive transitive endpoint stars](https://github.com/eliottcassidy2000/math/commit/bcd74d23fbbd664798b1e787cb4dd927441df635) separates the weight of the marked endpoint from the middle vertex. No exact positive Chan–Pak target follows.
