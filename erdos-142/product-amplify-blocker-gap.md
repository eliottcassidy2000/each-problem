# Product-amplified blocker gaps at a fixed fraction of extremal size

The [sparse bounded-degree realization](https://github.com/eliottcassidy2000/math/commit/cee11434cbfe4b57738f75561bce90bfe728fbc0) lets an odd-lane LP gap approach its full tariff but supplies no ambient height bound. A carry-free product removes the extreme sparsity. In particular for every integer \(X\ge1\) there is a physical one-sided 3-AP-free blocker board with old ambient length \(N=16(7X-6)\), odd modulus 7, new batch also AP-free, and
\[
|A|\ge \frac5{112}r_3(N),\qquad
\tau-\tau^*\ge \frac1{224}r_3(N).
\]
The gap equals the entire lightest-lane charge. This is a constant fraction of the *true* interval maximum, not a near-extremizer of relative size \(1-o(1)\). The components of the amplified blocker graph are disconnected copies, not one connected degree-bounded expander.

## Exact 5-cycle seed and product
Use the old set \(A_0=\{0,8,12,14,15\}\), seam 16, and new set \(B_0=\{16,30\}\). Its blockers are the cycle along \(0,8,12,14,15,0\), with labels 16 on the four consecutive edges and 30 on the closing edge. Both sets are 3-AP-free and a pair of new points forces no old deletion (\(2\cdot16-30=2\notin A_0\)). The old deficits from 16 are \(16,8,4,2,1\); modulo 7 they lie in the three-cycle of doubling with counts \(2,2,1\).

Choose an actual maximum 3-AP-free \(C\subset[0,X)\), and put \(\ell=7(X-1)+1\). Take
\[
A=\ell A_0+7C,\qquad B=\ell B_0+7C,\qquad N=16\ell.
\]
The seam is genuine: \(\max A\le 15\ell+7(X-1)=16\ell-1\), and \(\min B\ge16\ell\). Every candidate three-term relation is \(\ell u+7v=0\), where \(u\) is its seed defect and \(|v|\le2(X-1)<\ell\) is its digit defect. Since \(\ell\equiv1\bmod7\), first \(7\mid u\), and then \(u=v=0\). The same argument gives unique representation by a seed site and a digit. Since \(C\) is AP-free, a zero digit defect forces all three digits equal. Thus the two lifted sets are AP-free, there are no forced old deletions, and the old-pair blockers are exactly the disjoint seed cycles indexed by \(C\). Because \(\ell\equiv1\bmod7\), the translated batch lies in a single residue class modulo 7, with lane counts \(2|C|,2|C|,|C|\) for the old set.

Each cycle has \(\tau=3,\tau^*=5/2\); consequently the full gap is \(|C|/2\), exactly half the lightest lane. Now \(N\le112X\), so partition into at most 112 intervals of length at most \(X\) to get \(r_3(N)\le112r_3(X)=112|C|\). This proves both comparisons without any regular variation input. An exact independent replay over all 252 nonempty AP-free digit choices for \(X\le8\) checked every old and new three-term relation and every crossed blocker.

The same product works for any fixed one-sided seed with no forced deletion: replace 7 by a chosen residue modulus \(m\), and use \(\ell=m(X-1)+1\). It preserves a seed’s weighted LP ratio under replicated weights, including any fixed finite sparsified seed; its relative-size constant depends on the seed width and the modulus. A new argument is still needed to raise the relative-size constant to one, find a beneficial batch for prescribed actual extremizers, or bound either signed mean in the [dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
