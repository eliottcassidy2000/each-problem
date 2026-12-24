# S315 transfer — minimum absolute height law for modular selectors

Source [DYADIC_SPECTRUM](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session315_dyadic_pairing_20261113/DYADIC_SPECTRUM.md), four literal strong rooted twin charts H_i(L)=A_i+B_i 2^L+C_i 3^L, coefficient triples (-5,4,2),(-13,10,6),(-11,4,6),(-11,11,10). Source covers every odd residue modulo 2^k and gives a worst-length bound. Here minimum absolute count has a sharp distribution.

Put P=2^(k−3), k>=4. For odd residue c let h_k(c) be minimum actual positive count in these four banks giving c. For U_k uniform among 4P odd residues,
log_3 h_k(U_k)/P -> Uniform[0,1]
with Kolmogorov distance O(k/P). Mean log_3 h_k(U_k)=P/2+O(k); maximum log_3 h_k(c)=P+O(k).

Proof: at L>=k each chart runs injectively through P residues in one period P, by order of 3 modulo 2^(k−1) and C_i twice an odd number. Four blocks disjoint modulo16. First large length L_0(c) is exactly uniform on k..k+P−1, every length occurs four times. Counts strictly increase with L, so higher-period repetitions only increase height. Small lengths L<k across all charts hit at most 4(k−1) exceptional residues; no other chart at L>=k hits the same residue. For all but a proportion (k−1)/P, h_k(c)=H_i(L_0(c)) exactly.

Uniformly in chart and L>=1, 3^L<=H_i(L)<=24*3^L from coefficient table. Thus log_3 H_i(L)=L+O(1). Coupling minimum log-height with discrete uniform variable L_0/P proves CDF bound: exception event costs <=(k−1)/P and shifting by O(1/P) plus displacement k/P costs O(k/P). Max log-height <=k+P−1+log_3 24; at least one of last k lengths is unaffected, since they contain 4k residues, more than number of exceptions. That length >=P for P>=k, proving maximum estimate. Mean follows: exceptional log-heights differ by at most P+O(k), making average error O(k).

Finite quantile certificate: at threshold u between k and k+P−1, number of residues whose minimum length <=u lies between 4(u−k+1) and 4(u−k+1)+4(k−1). Thus typical modular target height cannot be compressed in this particular bank.

Finite replay: enumerate four sequences modulo 2^k through L=k+P−1 for k=4..16. k16: 32768 residues; maximum minimum length 8207, mean4103.113464355469, 59 residues require length<16. k12 maximum523, mean261.0654296875, early exceptions43. All inventories have size 2^(k−1). Code: initialize u=2,v=3 mod2^k, compute A+B*u+C*v each step, update per-residue minimum L, then multiply u by2,v by3.

Roots: half-cut nontransversal terms, mirrored-return norm x²+2y², active twin-site exponential lower bound. S313 simultaneous real/11-adic coverage distinguishes a different product resource from the single dyadic target. Littlewood's [two-endpoint product limit](https://github.com/eliottcassidy2000/each-problem/commit/e1d0a6eba48b8deb8f14c204c0ef834966751ea4) distinguishes distributions inside a fixed structural stratum; here target distribution is uniform on residues, not tournaments. No absolute Chan–Pak coverage follows.
