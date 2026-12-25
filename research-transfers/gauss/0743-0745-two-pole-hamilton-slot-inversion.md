# Transfers 743–745: exact two-pole Hamilton slot comparison

Pinned archive: [S108 conditional OCR variance](https://github.com/eliottcassidy2000/math/commit/01368629c3b79d1730f5a1ec5d010dcd28ae3e2e), [S109 overlap and flip escape](https://github.com/eliottcassidy2000/math/commit/dd91da9e12f93ac54388131d2664c88f65c90887), [S110 recursive score-pole nesting](https://github.com/eliottcassidy2000/math/commit/12565e4a6f488183d101dd0c7ad0a937fa6d943c). The order-five nesting formula replays on all 280 boards in the score class \((1,2,2,2,3)\), with counts 120,120,40 at H=11,13,15. In ordinary outdegree language the score-one pole is the **low** pole and the score-three pole the **high** pole; the archived almost-source/sink labels ran in the opposite direction. The all-order extension below is for a marked same-inner-vertex shell, not a universal formula from inner H alone.

## Exact slot polynomials

Let \(M\) be an inner tournament, \(a\in M\), \(R=M-a\), \(|M|\ge2\). Write \(H(S)\) for Hamilton paths on the induced set, with \(H(\varnothing)=1\). Let \(e_a(S+a)\) denote the sum of counts starting or ending at \(a\), counting the singleton twice. Put \(W(S)=\sum_{B\subseteq S}H(B)H(S-B)\), the ordered two-slot read.

In the cyclic shell \(T_+\), \(M\to L\to U\to M\). In \(T_-\) reverse the three edges of the triangle \(a,L,U\), leaving all other arcs fixed. Thus \(L\to a\to U\to L\). Direct path splitting gives
\[
\begin{aligned}
H(T_+)&=H(M)+W(M),\\
H(T_-)&=H(M)+W(R)+\sum_{S\subsetneq R}e_a(S+a)H(R-S).
\end{aligned}
\]

For \(T_+\), either \(L,U\) are consecutive or the entire core is between \(U,L\). In \(T_-\), paths with \(L\) first must have the segment \(L,a,U\), leaving the two slots in \(R\). For paths with \(U\) first, any nonempty initial run must end at \(a\) and any nonempty final run must start at \(a\). If \(a\) is in either exterior run, the other exterior run is empty, producing the two endpoint reads. If \(a\) is between the poles, the entire inner path lies there and \(a\) is internal. This contributes \(H(M)-e_a(M)\), canceling the full-set endpoint term. The order-five board with two *distinct* exception sites is not part of \(T_-\); the finite replay includes it separately.

## Nonnegative decomposition and sharp equality test

Expanding \(W(M)\) by the slot containing \(a\) gives the exact difference
\[
H(T_+)-H(T_-)=2(H(M)-H(R))+
\sum_{\varnothing\ne S\subsetneq R}
[2H(S+a)-e_a(S+a)-H(S)] H(R-S).
\]
Every term is nonnegative. Any Hamilton path on \(S\) admits at least one insertion of \(a\): insert before the first vertex or after the last if legal, or at the first crossing from a vertex beating \(a\) to one beaten by \(a\). Distinct paths stay distinct after insertion. For nonempty \(S\), a path on \(S+a\) cannot be both starting and ending at \(a\), so \(e_a\le H(S+a)\).

If \(|M|\ge4\), each pair containing one in-neighbor and one out-neighbor of \(a\) appears as a proper two-element \(S\). Its bracket is 1 for the transitive mixed triple and 3 for the directed triangle. Consequently
\[
H(T_+)-H(T_-)\ge 2(H(M)-H(R))+d^+(a)d^-(a)+2\,c_3(a).
\]
In particular equality \(H(T_+)=H(T_-)\) holds iff \(a\) is a source or sink in \(M\): necessity follows from the bound, and sufficiency follows because every insertion then occurs at the same forced endpoint. The restriction \(|M|\ge4\) matters: the middle of a transitive triple can tie. For a directed-triangle inner \(M\), these two shells give 15 and 11, as in the old score-class comparison. The two shells have identical named scores because the modification is a directed triangle reversal.

Independent exact subset-DP checks: all 1,024 labeled order-five tournaments for the finite S110 formula, plus 375 paired marked shells of inner orders 3–7 for the general identities and equality condition. The proof is independent of replay. The [peer's full named cycle-support collision](https://github.com/eliottcassidy2000/each-problem/commit/86738e88e02033da4761a9d2164255f7200f1a37) is the complementary phenomenon: an internal module reversal may leave every support fixed, whereas here a directed seam reversal preserves every score but exposes the in/out split at the particular marked vertex. No new odd Hamilton count is excluded.
