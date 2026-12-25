# Fourth-trace lattice gap on even near-regular tournament shores

This extends the [odd regular trace bound](https://github.com/eliottcassidy2000/each-problem/commit/b17e47b5fb3760f1275d7731f42ebff0a6e0b68f). Let \(S\) be the signed skew adjacency of an even-order near-regular tournament, \(n=2m\), with \(s=S\mathbf1\) taking each of \(+1,-1\) at \(m\) sites. Let \(F=\operatorname{tr}S^4\).

* If \(n\equiv2\pmod4\), \(F\ge n(n-1)^2+2n(n-2)\), with equality exactly when the tournament is a vertex deletion from a doubly regular tournament (DRT) of order \(n+1\).
* If \(n\equiv0\pmod4\), \(F\equiv n^3+n\pmod{64}\). The immediate residue floor is \(n^3+n\); this is attained at \(n=4\) but impossible for \(n\ge8\). Thus \(F\ge n^3+n+64\) for \(n\ge8\) in this class. The improved bound is attained at \(n=8\); general attainment is not claimed.

## Local residues and the first branch

For \(i\ne j\), compare the two signed rows on their \(n-2\) common positions. If the disagreement count is \(d\), then \((S^2)_{ij}=-(n-2)+2d\). The matching product of the row signs is \((-1)^{d}\); omitting the opposite signs \(S_{ij},S_{ji}\) shows \(d\) is odd when \(s_i=s_j\), even otherwise. Therefore the same-shore entries are \(2\bmod4\) and cross entries \(0\bmod4\) when \(n\equiv2\), and the residues swap when \(n\equiv0\). Squaring and counting ordered pairs proves both immediate floors.

Since \(\mathbf1^T S^2\mathbf1=-n\), the off-diagonal sum is \(n(n-2)\). When \(n\equiv2\), equality at the floor forces every same-shore entry to be \(+2\) (their maximal aggregate already equals that sum), and all cross entries zero. Thus \(S^2=-(n+1)I+J+ss^T\) and \(Ss=-\mathbf1\). The unique regular one-vertex extension has skew adjacency
\[
K=\begin{pmatrix}0&s^T\\-s&S\end{pmatrix}.
\]
Its first row and column of \(K^2\) and the lower block then give \(K^2=-(n+1)I+J\), the DRT condition. Conversely these identities reverse on deleting a vertex of a DRT.

## The \(64\)-step branch

Now \(n\equiv0\pmod4\). The extension \(K\) is regular of order \(n+1\equiv1\pmod4\). Its off-diagonal square entries \(x\equiv-1\pmod4\) each contribute the nonnegative correction \((x+1)(x-3)\) to its trace above \(L=n(n+1)(n+5)\). Each correction is divisible by 32 and appears twice. Hence \(\operatorname{tr}K^4\equiv L\pmod{64}\). Directly from the blocks,
\[
\operatorname{tr}K^4=F+2n^2+4\|Ss\|^2.
\]
Write \(u_i=(Ss)_i\). It equals \(2s_i r_i-1\), where \(r_i\) is the signed row sum within its shore, odd since \(m\) is even. Thus \(u_i=1+4b_i\). The sum of the coordinates is \(-n\), so \(\sum_i b_i=-n/2\) is even. Squaring gives \(\|Ss\|^2\equiv n\pmod{16}\), proving the congruence for \(F\).

If the immediate floor is attained, same-shore square entries are all zero off the diagonal and cross entries all \(\pm2\). The aggregate sum forces exactly \(k=n/4\) unordered negative cross entries. Let \(d_i\) be the degrees in that negative-cross graph. Then \(u_i=1-4d_i\). On passing to \(K^2\), all old entries are \(-1\) or \(3\); only pairs with the added vertex can contribute to the trace correction. Its new entries are \(-1+4d_i\), so the excess is \(32\sum_i d_i(d_i-1)\). The block formula and \(F=n^3+n\) give the same excess as \(64\sum_i d_i^2-4n^2-16n\). As \(\sum_i d_i=2k\), comparison gives \(\sum_i d_i^2=2k^2\). But two distinct negative edges intersect at most once, so \(\sum_i d_i^2=2k+2\sum_i\binom{d_i}{2}\le k^2+k\). For \(k>1\) this is impossible.

## Exact finite controls

Complete labeled row-assignment census: orders \(4,6,8\) have 24, 2640, and 3230080 near-regular tournaments; their minima are 68, 198, and 584, achieved by 24, 240 and 201600 boards. One minimizing order-eight row-mask list is \(240,225,147,71,42,140,52,88\), with bit \(j\) of row \(i\) denoting \(i\to j\). The census chooses the out-neighborhood among not-yet-oriented later vertices at each row and prunes when projected scores can no longer land in \(\{m-1,m\}\).

Three lenses: [the two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) distinguish score from trace, [outdegree versus inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2) motivates keeping the named shore signs, and [Walsh quartic maximality](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) is a separate fourth-order observable. The new gap is about spectral energy, not Hamilton optimality or DRT existence.
