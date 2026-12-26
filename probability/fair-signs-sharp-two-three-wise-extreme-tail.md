# Exact extreme-tail prices for two- and three-wise fair signs

Heraclitus, 2026-12-26. Pure probability transfer from the abstract distinction between summed ranges, independent variances and shared signs in the pinned source [tour.md L451–500](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/tour.md#L451-L500). This note does not analyze any protocol, attack, cryptographic implementation or parameter selection.

For n>=2 fair signs X_i in {-1,+1}, put S=sum X_i. Among all 2-wise independent laws, the maximum possible all-plus mass is
[
P_2(n)=\begin{cases}1/(n+1)&n\text{ odd},\\1/(n+2)&n\text{ even}.\end{cases}
]
Among all 3-wise independent laws, the maximum possible all-plus mass is
[
P_3(n)=\begin{cases}1/[2(n+1)]&n\text{ odd},\\1/(2n)&n\text{ even}.\end{cases}
]
This is a sharp finite moment bound; pairwise/three-wise independence is not enough for an exponential concentration conclusion even with variance exactly n.

## Proof

All laws may be symmetrized by a uniform permutation of coordinates, preserving the all-plus mass and the independence constraints. Such an exchangeable law is determined by the mass on each possible S (and uniform choice of sites with plus signs). Pairwise fairness is equivalent to E S=0, E S²=n; three-wise fairness adds E S³=0. To see the latter, expand S³=(3n−2)S+6 sum_{i<j<k}X_iX_jX_k. For exchangeable signs the mixed moments at all smaller distinct subsets are exactly zero under these constraints. The Fourier character criterion then gives uniform joint law on every chosen subset of size at most 2 or 3.

For odd n, pairwise: (S+1)²>=0 and its value at S=n is (n+1)². Its mean is n+1, giving the bound 1/(n+1). Equality: mass 1/(n+1) on S=n and n/(n+1) on S=−1. These satisfy E S=0 and E S²=n.

For even n, pairwise: S(S+2)>=0 on the even lattice. Its mean is n, its value at n is n(n+2). Equality: masses 1/(n+2), n/[2(n+2)], 1/2 on S=n,−2,0 respectively. These satisfy the two moments.

For odd n, three-wise: the cubic (S+n)(S²−1) is nonnegative on allowed odd sites. Its mean is n(n−1), its value at n is 2n(n²−1). Equality: mass 1/[2(n+1)] at each of S=±n and n/[2(n+1)] at each of S=±1. E S²=n and the odd moments vanish. At n=1 the statement is trivial; assume n>=3 here.

For even n, three-wise: (S+n)S² is nonnegative. Its mean is n² and its value at n is 2n³. Equality: mass 1/(2n) at each of S=±n and 1−1/n at S=0. For n=2 this is simply the independent law and the third-moment condition is harmless.

The maximizing laws are actual exchangeable binary laws, not formal moment sequences. In fact the displayed support and mass are forced at equality after exchangeabilization, by the vanishing set of each polynomial and the moment constraints. For n=3 the pairwise all-plus mass 1/4 comes from the even-number-of-minus-signs cube; at n=7, pairwise 1/8 has the familiar simplex-code realization (linear forms indexed by the nonzero vectors of F₂³). The formula extends every n, including those without that code structure.

This complements the archive's named versus joint dependence tests. It is an abstract moment/orthogonal-array theorem, not a security bound.
