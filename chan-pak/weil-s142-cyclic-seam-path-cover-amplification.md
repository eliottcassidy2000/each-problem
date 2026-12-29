# S142: exact cyclic-seam refinement of homogeneous module amplification

Chronological index 5158. Source [S142](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S142.md), specifically its [path-cut incidence theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session142_tournament_odd_spectrum_20261102/path_cover_amplification/PROOF.md). Its all-order inequality is k! p_k >= H binom(n-1,k-1). The new decomposition identifies precisely the slack.

## The marked cyclic-seam law
Let T be an n-site tournament, n>=2. Let H count Hamilton paths as directed vertex words; Z count those whose final vertex beats their first (so Z=n c_n, where c_n counts Hamilton cycles up to cyclic rotation and is zero for n=2). Put O=H-Z. Let p_k be the number of unordered covers by k nonempty directed paths, retaining each internal vertex order. For each such cover, give its k blocks a cyclic ordering (modulo rotation but not reversal). Each directed cyclic seam joins the terminal vertex of one block to the initial vertex of the next. Call it bad if that joining arc is not allowed. Let D_k count the cyclic orders of covers with at least two bad seams.

For 1<=k<=n, exactly
[
k!p_k=\binom{n-1}{k-1}(Z+kO)+kD_k.
]
Proof: a cyclic order with zero bad seams has k valid linear orderings, each producing a Hamilton word with closing arc. A cyclic order with precisely one bad seam has one valid linear ordering, starting just after that seam; the Hamilton word is nonclosing. At least two bad seams produce none. A Hamilton word cut at k-1 gaps is in bijection with a cyclically ordered cover and a choice of cut seam. Thus the zero-bad sector has Z binom(n-1,k-1)/k cyclic orders, the one-bad sector O binom(n-1,k-1) cyclic orders. Add D_k and multiply by k. For k=1, D_1=0 and the expression is H.

This proves the stronger whole-bank bound
[
k!p_k\ge \binom{n-1}{k-1}[H+(k-1)O].
]
It also gives integrality of the zero-bad sector independently: the expression is c_n binom(n,k).

For k=2, D_2 counts two-path covers with neither cross seam directed as required. The exact identity becomes
[
2p_2=(n-1)(2H-nc_n)+2D_2.
]
One may alternatively prove it by pairing each two-run Hamilton cut with its reverse block order; the latter is valid precisely when the original Hamilton word closes.

## Active homogeneous ports
Use the inherited nonnegative quotient-word weights W_k(Q,v), with W_1=H(Q) and
H(Q[T])=sum_k k! W_k p_k. Whenever the port is cyclic, W_1>=3 and W_2>=1. The new exact kernel is
[
H(Q[T])=A H+B O+\sum_k kW_kD_k,
]
where A=sum_k W_k binom(n-1,k-1), B=sum_k(k-1)W_k binom(n-1,k-1).
Consequently, every active homogeneous port obeys
[
H(Q[T])\ge(n+2)H+(n-1)O.
]
The directed triangle context realizes exactly
[
H(C_3[T,1,1])=(2n+1)H-n(n-1)c_n+2D_2.
]
The earlier lower bound is recovered when forgetting the closing-word mark. For odd H prime greater than n, O>=H mod n unless n=1, since Z is a multiple of n. More generally O>=H mod n always. This is a named missing-seam penalty, not an assumption on the proportion of closing words. In a count range where c_n/H is known, it immediately prices the active port. The exact defect D_k is additional information: it is a count of cyclic seam configurations, not merely the total overlap or the spectrum. Lower bounds for O and D_k across all possible prime-count cores would sharpen the no-go for fixed bounded-radix homogeneous moves; this is not a claim that such bounds already prove Chan–Pak.

## Review and tests
All labelled tournaments of orders 2..5 (1098 tournaments), each k, were counted directly. Enumeration of Hamilton words obtained H and Z; disjoint path-cover recursion generated every retained path order, then enumerated cyclic permutations with the first block fixed to count D_k. All 5,404 identities matched, and 4,304 had strict improvement over the original incidence bound when counting D_k and O. No extrapolation is required for the identity. The cyclic seam count is a local analogue of the [overlap logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117): named connectivity determines which configurations survive, not an unmarked average. The new [period-swap joint bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798509902743489) shows that H and C_2 need not be locked together modulo m; here C_2=2H+2p_2, so the same bank adjusts a weighted combination of the closing and double-bad seam sectors. The scalar modular and exact-height problems remain distinct.
