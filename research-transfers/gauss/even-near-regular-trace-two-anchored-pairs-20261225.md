# Two anchored spectral pairs improve the quadratic fourth-trace gap

The [paired-spectrum argument](https://github.com/eliottcassidy2000/math/commit/f2cfc63dc62309fe3f922bff066ec4e56f3565cd) charges both isolated background eigenvalues. Anchor each pair using the actual shore vectors to get
\[
\operatorname{tr}S^4\ge n^3+n+(3-\sqrt5)n^2-O(n)
\]
for even near-regular order \(n=4k\). No matching upper bound is known here.

With the [named ledger](https://github.com/eliottcassidy2000/each-problem/commit/4bec9ac8fd9e4e1763f5d6fd7d42df95ae50a49f), write \(G=SS^T=B+4W\), \(B=(n-1)I-J+ss^T\), \(D=(F-n^3-n)/32\), \(\|W\|_F^2=2(D+k+c)\), \(c\le D\), and \(\|Ss\|^2=2n^2-3n-16c\).

Let \(\lambda\) denote the largest eigenvalue of \(G\), \(\mu\) the smallest. Both are repeated because \(S\) is real skew-symmetric of even order. The named vectors give
\[
\lambda\ge \frac{\|Ss\|^2}{n}=2n-3-16c/n,\qquad
0\le\mu\le \frac{\|S\mathbf1\|^2}{n}=1 .
\]
The bulk reference eigenvalues of \(B\) are \(n-1\), with outliers \(2n-1\) and \(-1\). Hoffman–Wielandt on the two disjoint extreme pairs yields
\[
32(D+k+c)=\|G-B\|_F^2
\ge \tfrac12n^2+2(\lambda-\tfrac32n+1)^2+(\mu+1)^2+(\mu-n+1)^2.
\]
The last two terms cost at least \(4+(n-2)^2\) for \(n\ge4\), since their unconstrained minimizer is \((n-2)/2\). Put \(d=D/n^2\); \(d\ge1/32\) is already more than required. Otherwise \(\lambda-\tfrac32n+1\ge n(1/2-16d)-2\), and the squared term divided by \(n^2\) is at least \((1/2-16d)^2-O(1/n)\), even when the lower endpoint is within \(O(1)\) of zero. Using \(c\le D\) on the left gives
\[
64d\ge \tfrac32+2(\tfrac12-16d)^2-O(1/n).
\]
With \(x=16d\) this reduces to \(x^2-3x+1\le O(1/n)\), hence \(x\ge(3-\sqrt5)/2-O(1/n)\). Since the trace excess is \(2xn^2\), this proves the claim.

The point is not just that eigenvalues must pair. The bottom pair cannot sit near the halfway point: the all-ones vector witnesses a Rayleigh quotient exactly 1. The score shore separately pushes the top pair up. Archive analogies: [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [named boundary contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687), and [gap versus complete diameter](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). This is spectral energy, not a Hamilton extremal result.
