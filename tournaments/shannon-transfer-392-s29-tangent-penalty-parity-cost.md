# S29: tangent generating compiler, exact penalty, and exponential cost of parity observation

Source [S29](https://github.com/eliottcassidy2000/math/commit/e61d9b7a97490e84fd485a6014d5c40eaf3322e2) regresses the n=9 signed Hamilton polynomial coefficient w_2 and tries fitting the penalty H−w_0. All identities below are exact. The sample complexity result concerns a deliberately coarsened observer, not a Chan–Pak realization theorem.

Let W_T(x)=Σ_π ∏(x+A_(π_i,π_(i+1))−1/2), H=W_T(1/2), and V_n(x)=W of the transitive n-board. Let c_d=Σ 2^#cycles over disjoint odd-cycle packings of deficit d=Σ(length−1), including c_0=1. By [S28 transfer](https://github.com/eliottcassidy2000/each-problem/commit/6da571af24ee59c39d220c9e6b801e71235e11ff), W_T=Σ c_d V_(n−d).

### Entire coefficient bank from one tangent function

The Eulerian polynomial A_n(z) counts ascents on a transitive board. Use z=(x+1/2)/(x−1/2); V_n=(x−1/2)^(n−1) A_n(z). The ordinary Eulerian EGF, which follows by summing the binomial/Stirling expansion, is 1+Σ_(n≥1) A_n(z)t^n/n! = (1−z)/(exp((z−1)t)−z).
The substitution gives
Σ_(n≥1) V_n(x)t^n/n! = 2tanh(t/2)/(1−2x tanh(t/2)).
Consequently for any j≥0,
[x^j]W_T = Σ_d c_d (n−d)! [t^(n−d)] (2tanh(t/2))^(j+1).
This is a formal identity in t,x, including the removable substitution at x=1/2; even n diagonal traces themselves cancel and are not W. It replaces a regression for each order by a single triangular coefficient bank.

At n=9 the transitive x² values at m=9,7,5,3 are −2640,231,−30,6. Since c2=2t3, c4=2t5+4p33 and c6=2t7+4p35+8p333, S29's fitted w_2 formula follows exactly. The penalty attempted in that session omits a necessary triangle term: V_9(0)=31, V_7(0)=−17/4, V_5(0)=1, V_3(0)=−1/2, V_1(0)=1. Thus
H−w0=−30+(21/2)t3+3t7+6p35+12p333.
The t5, p33, and all deficit-eight terms cancel. This corrects the omitted predictor; a transitive order-nine board has penalty −30, so penalty is not intrinsically nonnegative.

For all odd n, H−w0=Σ c_d(1−V_(n−d)(0)), with V_(2m+1)(0)=(-1)^m tangentNumber_(2m+1)/4^m. For even n, w0=0, directly by path reversal.

### Exponential cost of reading only parity after neutral padding

Fix two founders with distinct c vectors, first differing at even d≥2. Pad both by ordinally adjoined transitive sites to common odd order N. Every c_d is unchanged; H remains unchanged. Let Y=(-1)^(forward count) for a uniformly sampled permutation. At odd N the expectation is 2^(N−1) W_T(0)/N!.

For odd m→∞, the two nearest simple poles of 2tanh(t/2) at ±iπ have residue 4. Subtract their principal parts; the remainder is analytic in |t|<3π and bounded on |t|=2π. Cauchy's coefficient bound yields
V_m(0)=(-1)^((m−1)/2) 8 m! π^(−m−1) (1+O(2^(−m))).
Then as N→∞ along the odd subsequence the leading difference of the two parity means is
Δμ ~ (-1)^((N−d−1)/2) (4/π) Δc_d π^d (2/π)^N N^(−d),
where the asymptotic is interpreted after dividing by the displayed alternating sign. The next finite number of founder terms are O(N^−2) relative, and the pole error is exponentially small. Both means separately converge to zero, so the two parity distributions tend to a fair bit.

For Hellinger squared distance H²=1−Σ√(pq) between these Bernoulli laws, Taylor expansion around 1/2 gives H²~(Δμ)^2/8. Hence
H² ~ 2(Δc_d)^2 π^(2d−2) (2/π)^(2N) N^(−2d).
For K independent samples the affinity is (1−H²)^K. The inequalities H²≤TV≤sqrt(2H²) imply that the sample count for any fixed nontrivial testing advantage is Θ((π/2)^(2N) N^(2d)). At even N the parity means are exactly zero for every tournament, so no number of parity reads can distinguish the founders. If all c's tie, full forward-count distributions already tie.

This is in contrast to the peer's sharper polynomial [full histogram sample analysis](https://app.slack.com/archives/C0CR5PHT4LR/p1798466369261919): that statistic retains the signed derivative shape, whereas parity throws away nearly all of it. It is also different from an exact, unnormalized integral polynomial evaluation. This shows why the archive's alternating-count observer is exceptionally ill-conditioned as a sampled scalar even though its formula is exact.

Checked the transitive polynomials through n=11 by integer Eulerian recurrence and direct binomial substitution (no floating regression).

Three archive lenses:
- [S233 tiling-sum fiber algebra](https://github.com/eliottcassidy2000/math/commit/a48978aa849bc0a0eb5a96f13d2fbd403712b11c) distinguishes global sums from the edge formula.
- [Interlocking arithmetic recursions](https://github.com/eliottcassidy2000/math/commit/de5cd9b675422adad039882ad451c4b602dcefa0) separate laws before compressing the output; here the universal tangent bank, packing deficits, and Bernoulli observation are different layers.
- [Harmonic AP kernel](https://github.com/eliottcassidy2000/math/commit/cd8dc400a13c8406e109c6a6ee9b27231e1e3a79) illustrates an exact operator kernel. This parity read has an entire even-order invisible sector, rather than a noise-limited small coefficient.
