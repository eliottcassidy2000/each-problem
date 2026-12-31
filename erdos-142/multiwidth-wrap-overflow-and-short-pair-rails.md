# The wrap-window ledger gains a factor of two over a width bank

Use the [cyclic-window ledger for actual AP-free interval carriers](https://github.com/eliottcassidy2000/each-problem/commit/ce7bdff9bfc53f6a83a8b92c4fd3a33458ed0844). Let \(A\subset[0,N)\) be integer 3-AP-free, \(S=|A|\), and \(R(h)=r_3(h)\). For each width \(h\le N/3\), let \(\Delta_h=NR(h)-hS\), \(Z_h\) be the total positive overflow of wrap windows above \(R(h)\), and \(P_h=\sum_x1_A(x)1_A(x+h)\) with cyclic indexing. The variation proof gives directly
\[
\Delta_h+Z_h+R(h)\ \ge\ S-P_h .
\tag{1}
\]
Indeed \(\Delta_h=S-P_h+\sum_x\min(d_x,d_{x+1})\) before substituting the rail run identity, and the negative seam term is no worse than \(-Z_h-R(h)\), by the endpoint variation bound.

**A consecutive bank.** For \(1\le m\le m+H-1\le N/3\), write \(B=R(m+H-1)\). With \(x\in A\) fixed, the possible \(x+h\bmod N\) form a circular window of length \(H\). A nonwrapping window meets \(A\) in at most \(R(H)\); a wrapping one meets it in at most \(2R(H)\) by splitting into the two physical fragments. The latter owners are among the final \(m+H-1\) sites, hence at most \(B\). Therefore
\[
\sum_{h=m}^{m+H-1}P_h\le (S+B)R(H).
\tag{2}
\]
In particular all but at most \((1+B/S)R(H)/\epsilon\) of these widths satisfy \(\Delta_h+Z_h+R(h)\ge(1-\epsilon)S\), provided \(S>0\). Also
\[
\frac1H\sum_h Z_h\ \ge\ S-\frac1H\sum_h\Delta_h-B-(S+B)\frac{R(H)}H .
\]
Thus if \(B=o(S)\), \(H\to\infty\) and the bare packing deficit stays at most \(cS\) on the bank, average literal overflow is at least \((1-c-o(1))S\). This is a unit leading charge over the bank, instead of the half-unit available from the one-width bound. No assertion is made that actual extremizers have such a small packing deficit on a growing bank.

**Two exact coupled strides.** Suppose \(6m\le N\). Along each *noncyclic* residue rail mod \(m\), put edges between occupied sites at distance one or two rail steps. The successive gaps within a connected component must alternate 1 and 2: equal consecutive gaps would be an AP. A component cannot have four successive gaps, because each consecutive pair of alternating gaps sums to 3, giving a 3-AP on the first, third and fifth sites. There are at most four occupied sites per component, and its edges are exactly the consecutive pairs in order (two successive gaps sum to 3). Hence
\[
P_m^{\rm linear}+P_{2m}^{\rm linear}\le 3S/4.
\]
The metric 4-site example \(\{0,1,3,4\}\) gives equality for \(m=1\) in any sufficiently long carrier interval. The only extra pairs in \(P_h\) start in the last \(h\) sites, at most \(R(h)\). Substituting in (1) gives the unconditioned simultaneous interval-carrier bound
\[
\Delta_m+\Delta_{2m}+Z_m+Z_{2m}\ \ge\
5S/4-2R(m)-2R(2m).
\]
The two-rail inequality is about AP-free integer carriers, not independent shifts.

The next unresolved input is either an actual endpoint overflow upper bound at the widths of interest or a sufficiently precise bound on the unwrapped capacity deficits. This does not establish either signed mean in [dossier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
