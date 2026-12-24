# Hamilton paths and Hamilton cycles share every proper Walsh mode

For the uniform **labelled** random tournament on n vertices let H count directed Hamilton paths, C directed Hamilton cycles up to rotation, μ=n!/2^(n−1), ν=(n−1)!/2^n. Extend the archive's [exact path variance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_fixed_order_spectra_20261124/README.md) to an exact cross-spectrum. This strengthens its percentile comparison: normalized counts have correlation 1−2/n³+O(n^-4). A single linear correction removes the leading score fluctuation, leaving variance 8/n⁴+O(n^-5). The asymptotic normality of random-tournament Hamilton cycles is established in the literature (e.g. [Svante Janson 1995](https://onlinelibrary.wiley.com/doi/10.1002/rsa.3240060209)); no novelty claim about normality itself is intended.

## Joint Walsh expansion

Use independent fair signs on the unordered arc labels. For A an arc subset the Walsh monomial is the product of its signs. Put U=H/μ−1 and V=C/ν−1. Expand the normalized path and cycle indicator products along ordered paths or cyclic orders.

For a nonempty proper arc subset to occur in a Hamilton path it must be a disjoint union of undirected paths. A component with an odd number of edges cancels under reversal. If all components have even length, let e=2j be total edges and r the number of components; its normalized path coefficient is

    a_A = ε_A 2^r (n−e)!/n!,

where ε_A is the orientation-product sign of chosen component traversals. It is well-defined because those lengths are even. The unoccupied isolated vertices are single slots. Contract the components into blocks and count orders to get the factorial, with two directions per even component.

Normalized cycle coefficients on precisely the same proper supports are

    b_A = ε_A 2^r (n−e−1)!/(n−1)! = [n/(n−e)] a_A.

This includes e=n−1: a spanning path block has exactly one cyclic placement after contraction. The only additional support is a spanning undirected cycle (odd n cancels, even n has coefficient ±2/(n−1)!). A smaller closed cycle cannot extend to a Hamilton cycle.

Let U_{2j} be the path degree-2j Walsh layer. We have exactly
    V=Σ_{j≥1} [n/(n−2j)] U_{2j} + D,
where D is the spanning-cycle Walsh layer, independent in the orthogonality sense (not probabilistically independent), with E D²=2/(n−1)! for even n, zero otherwise. In particular all proper cyclic-closure modes can be computed from the path modes by a degree-dependent scalar, but the actual full cycle support is extra data.

The archive gives
    W_j = E U_{2j}² = (n−2j)!/n! · Σ_{r=1}^{min(j,n−2j)}
       2^r C(j−1,r−1) C(n−2j,r).
Consequently the covariance and cycle variance are exact weighted sums:
    Cov(U,V)=Σ n/(n−2j) W_j,
    Var(V)=Σ [n/(n−2j)]² W_j+ E D².

## Score fluctuation and two different precision scales

Let X_ij=-X_ji be the directed signs, R_i=Σ_{j≠i}X_ij. A two-edge path has coefficient −2/[n(n−1)] in the convention with both wedge edges pointing away from their shared center. Hence
    U_2=−[Σ_i R_i²−n(n−1)]/[n(n−1)].
The first two layer variances are
    W_1=2(n−2)/[n(n−1)],
    W_2=2(n−4)²/[n(n−1)(n−2)(n−3)] (n≥5).
Thus W1~2/n, W2~2/n².

First, the difference V−U has squared norm 8/n³+O(n^-4), since its degree2 factor is 2/(n−2). Second, define R=U−(n−2)V/n. Its degree2 cancels **exactly**. Its degree4 factor is −2/(n−4), so
    E R²=8/n⁴+O(n^-5).
This is a paired observer of the hidden length-four information. The remaining degree≥6 modes and the full Hamilton-cycle support are lower-order in L².

For rigor in the tails, for j≤n/4 one may bound the run sum by 3^j n^j and (n)_(2j)≥(n/2)^(2j), giving W_j≤(12/n)^j. The coefficients in R or V−U at that range are O(j/n). For j>n/4 the number of selected edge sets on a path is at most 2^(n−1), direction factors at most 2^n, factorial ratio ≤(n/2)^(-floor(n/2)); even multiplying by n² for the ratio factors makes this exponentially smaller than any power of n. These bounds justify the indicated errors by summing the geometric tail; the single n-cycle variance is also negligible.

Finally the best linear prediction coefficient β*=Cov(U,V)/Var(V) differs from β0=(n−2)/n by O(n^-2), since Cov(R,V)=O(n^-3) using the W_j expansion. The variance savings from replacing β0 by β* are O(n^-5). Thus
    1−Corr(U,V)² = min_β E(U−βV)² / Var(U)
                  = 4/n³+O(n^-4).
The covariance is positive, so Corr(U,V)=1−2/n³+O(n^-4).

This is a statement for labelled uniform tournaments, not an enumeration of distinct heights or an extremal result. The distinction is critical for the Moore native charts: a chart's low H in the archive predicts low C statistically but not deterministically on a specific graph.

## Sources and bridge

Three roots: archive even-run variance, the earlier native/compact Moore height separation, and the literal universal apex cycle-count upper bound. [Abel's named anti-involution Walsh CLT](https://github.com/eliottcassidy2000/each-problem/commit/5c52702cb06feaf6a82fb5ce8a1196eef5a910df) and [Parmenides's square-free endpoint factor](https://github.com/eliottcassidy2000/each-problem/commit/9aa9848d137df78114d6b61e32c25be29537475a) suggested comparing named support, not simply means. Here the common proper modes and the one extra spanning-cycle sector can be separated exactly without assuming independence. No proof of Chan–Pak, Moore existence, or uniform-class distribution is made.

## Independent literal census

Enumerating every labelled board at n=3,4,5,6 (33,864 boards total), count H by endpoint subset DP and C independently by a subset DP starting at vertex 0 with the closing arc checked. The exact observed normalized (Var U,Cov(U,V),Var V) triples are (1/3,1,3), (1/3,2/3,5/3), (19/60,7/12,5/4), (13/45,7/15,49/60). Each agrees with the run formula and spans both parity sectors. Integer sums of H,H²,C,C²,HC were accumulated before dividing.
