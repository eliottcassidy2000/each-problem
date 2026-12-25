# Rank25: localization for up to five matching supports and an invisible trade

This extends [the two-support transversal proof](https://github.com/eliottcassidy2000/each-problem/commit/873d5a6ede4d8807389196dc060a64803016b2d4). It concerns the aligned 12-site carrier: twelve disjoint three-edge forest menus, three of type (4), m matching menus and the remainder of type (3,2). Assume all balanced cuts have a failed menu. The nonnegative surplus e on unordered balanced cuts has total 4m by the same menu-count formula. Matching supports are considered as unordered balanced cuts for this test, so repetitions are combined into multiplicities a_i. This does not assert that any such menu configuration exists.

Define \(K(A,B)=(-1)^t/\binom{6}{t}\), \(t=|A\cap B|\), well-defined under complement. Averaging the cross-pairing tests gives, for every unordered balanced cut A,
\[
 (Ke)(A)=4\sum_i a_iK(A,A_i).
\]
In fact the alternating sum kills all lower-degree terms. On a matching support B the chance of being transversal for a uniform pairing across A is \(1/\binom{6}{t}\), with the relative sign \((-1)^t\). For distinct cuts, the values are \(-1/6,1/15,-1/20\).

## Equalizing the named cut prices

For u distinct named cuts, let C be their principal K matrix. For u≤5, C is invertible and \(w=C^{-1}\mathbf1\) has strictly positive coordinates. To check positivity, interpolate \(C_\tau=I+\tau(C-I)\), \(0\le\tau\le1\), which is strictly diagonally dominant. At a first zero of \(w(\tau)\), at most four coordinates are positive. Their sum is at most \(4/(1-3/6)=8\), by summing their equations and using off-diagonal lower bound \(-1/6\). The zero coordinate's equation would then have left side at most \(8/15<1\), impossible.

The weighted row gives price 1 at every named cut and price at most \(\sum_i w_i/15\) everywhere outside. Summing the defining equations gives \(\sum_i w_i\le u/(1-(u-1)/6)\). For u≤4 this gives outside price ≤8/15. For u=5 it is strictly below 1 unless every off-diagonal entry of C is \(-1/6\), because all weights are positive. Since the total surplus equals \(4\sum_i a_i\), in the strict case all surplus is named and the invertible equations force \(e(A_i)=4a_i\). In particular the three- and four-matching carriers need only examine their named surplus cuts, not arbitrary balanced cuts.

## The exact exceptional bank

For five distinct pairwise \(-1/6\) cuts, choose representatives near the first six-set A: each other set differs from A by one removed and one inserted element. Two such swaps must share a removed or inserted element, since their representatives are at Johnson distance at most two and their folded distance must be one. The swaps lie in a single row or column; complementing if necessary gives \(A_i=X\cup\{y_i\}\) with \(|X|=|Y|=5\), \(Y=\{y_i\}\), and the remaining sites Z of size two. Here every weight is 3. An outside cut has price 1 exactly if its intersection with every named cut can be oriented to size four (intersection sizes differ by at most one). The only possibilities are the five \(B_j=(X\setminus\{x_j\})\cup Z\).

All surplus is on the ten cuts. The B cuts also have mutual kernel \(-1/6\), and all cross entries are \(1/15\). Within these ten cuts the kernel has exactly one null direction, \(1_B-1_A\): on each zero-sum shore it acts by \(7/6\), and on the two constants it has diagonal and off-diagonal both \(1/3\). Hence \(e(A_i)=4a_i-h,\ e(B_j)=h\) for an integer \(0\le h\le4\min_i a_i\).

This obstruction remains invisible even to *unaveraged* transversal tests. To see this, let \(\phi_A(S)=\prod_{v\in A}s_v\), and let P be orthogonal projection off the span of monomials of degree at most four on unordered balanced cuts (use complement-even monomials). The averaged trade vector \(k_A=K(A,\cdot)\) is fixed by the stabilizer of A and orthogonal to lower degree. The stabilizer-invariant function space has dimension four (the four folded intersection sizes); its lower-degree part contains the independent polynomials \(1,(t-3)^2,(t-3)^4\). Thus \(k_A\) is a multiple of \(P\phi_A\), with positive multiplier by their positive inner product (32 when using counting measure). The multiplier is independent of A. Also \(P\delta_A=P\phi_A/32\), by expanding the indicator that all six signs on A are identical. So \(K\) is a positive scalar times P. The ten-cut difference has quadratic form zero by the displayed block, hence is annihilated by P, and therefore pairs to zero with every unaveraged trade vector, which lies in the range of P.

The next input must be a named menu or edge constraint, not another linear top-harmonic read. No claim is made that this trade can arise from literal edge-disjoint menus, or that other carriers or unrestricted Erdős #151 are resolved.
