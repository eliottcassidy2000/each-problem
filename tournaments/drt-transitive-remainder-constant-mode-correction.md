# A marked transitive remainder sees the missing constant mode

The [DRT triangle-packing bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798310851341009) uses the global skew norm to bound the size R of the transitive remainder of a maximal triangle packing. The exact identity S* S = nI−J gives a strictly stronger finite bound:
[
\cot^2(\pi/(2R)) + R^{-1}\csc^2(\pi/(2R))\le n .
]
Order the transitive remainder so its skew matrix has +1 above the diagonal. Put w=exp(iπ/R) and v_j=w^j, 0<=j<R. Summing the geometric series above and below each row gives S_R v=(1+w)/(1−w) v, with imaginary eigenvalue of modulus cot(π/(2R)). Also ||v||²=R and |1*v|²=|2/(1−w)|²=csc²(π/(2R)). Extend v by zero to the original board. The squared norm cannot decrease when the outside output coordinates are included. The exact global norm identity gives ||Sv||²=nR−|1*v|², proving the inequality. The improvement is an additive half-site asymptotically: using cot x=1/x−x/3+O(x³) and csc² x=1/x²+1/3+O(x²), the permitted R is at most (π/2)√n−1/2+O(n^(-1/2)). The old scalar bound is (π/2)√n+O(n^(-1/2)).

For a sparse repair S+E, the same marked vector gives
[
\cot(\pi/(2R))\le \sqrt{n-R^{-1}\csc^2(\pi/(2R))}+||E||.
]
If the reversed-arc graph has maximum degree Δ, ||E||<=2Δ by the row and column absolute-sum bound. This does not require that the repaired tournament stay regular. It bounds every maximal triangle packing's remainder, not the distribution of packing sizes.