# The all-zero staircase's logarithmic correction

Let H_k be the Hamilton path count of the staircase T_k, all arcs forward in rank order a_1,...,a_k,b_1,...,b_k except b_i→a_i. The [reviewed first growth exponent](https://github.com/eliottcassidy2000/proven-conjectures/commit/b7d8b5cef2fd7d99b634633d47277b06a904f04e) sharpens to
\[
\log H_k=2k\log k-2k\log\log k+O(k).
\]
Here log is natural; no claimed limiting linear coefficient.

Lower bound: choose s=⌊k/log k⌋. The prior reviewed slot construction gives H≥(s!)²s^{2k−4s}. Already the slot factor gives 2k log s−4s log s=2k log k−2k log log k−O(k).

Upper bound: partition by the exact number r of backward matching edges used. For specified ordered backward edges, a Hamilton path consists of r+1 increasing runs between them, with at most one order for any assignment of the other 2(k−r) vertices to runs. Thus H_{k,r} ≤ binom(k,r)r!(r+1)^{2(k−r)} ≤ k^r(r+1)^{2(k−r)}. This may count impermissible assignments but is an upper bound. Let L=log k. If r+1≤k/L, then the logarithm of this bound is ≤2k log(k/L)+rL≤2k log(k/L)+k. Otherwise set t=(r+1)L/k>1. For sufficiently large k, L−2log(r+1)≤−L/2. Then
\[
\log H_{k,r} \le 2k\log(k/L) + 2k\log t-rL/2
=2k\log(k/L)+k(2\log t-t/2)+L/2.
\]
The continuous function 2log t−t/2 has finite maximum (at t=4). Summing k+1 bounds adds only log(k+1). This proves the formula.

This is the precise logarithmic correction to the initial S577 transfer. It uses the two-shore Ferrers packing and named reverse-pair run bank, not a fitted recurrence. The optimal linear O(k) coefficient still requires the actual run restrictions rather than this relaxation.
