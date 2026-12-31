# Three jets remove the logarithmic collision term in Wang's centered small-cap window

Sources: [Wang, arXiv:2611.41762v2, Lemmas 2.2–2.3](https://arxiv.org/html/2611.41762v2); Ramanujan's fixed-gap extension in [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798684012596359); Parmenides's [centered slab across a zero](https://github.com/eliottcassidy2000/each-problem/commit/718a378efd1409f33d3c1c5cdae450512b10caa3). This note answers the third-jet question, giving a uniform geometric collision bound, not a new global lattice discrepancy exponent.

**Theorem.** Let d≥4, J≥2 an integer, I a real interval of length M≥J, and f of class C^{d+1} on I with c J^{−d−1}≤|f^{(d+1)}|≤C J^{−d−1}. Define A_i=f^(i)/i!. Let B count ordered close pairs of integer arguments as in Wang Lemma 2.2: the dth coordinate is compared on the real line at precision J^{−d}, and the lower ones modulo 1 at precision J^{−i}. Then

B ≪_{c,C,d} M + J²,

even without a nonzero dth derivative. The earlier two-jet centered bound has J² log(2J).

Proof. The highest derivative has fixed sign, so the top real coordinate forces any positive gap h≤C_0 J. Define g_i(x)=A_i(x+h)−A_i(x), along the interval where both arguments lie in I. Write δ=J^{−(d−1)}, δ'=J^{−(d−2)}, λ=J^{−(d+1)}. The function g_{d−1} is strictly monotone with |g'_{d−1}|≍hλ by integration of f^{(d+1)}. Thus its whole range meets O(1+hλ M) windows [k−δ,k+δ] about integers k. Each preimage interval U has length O(δ/(hλ))=O(J²/h).

Now use the third coordinate. On U the function q(x)=g_{d−2}(x)−(d−1)kx satisfies |q'|≤(d−1)δ, because A'_{d−2}=(d−1)A_{d−1}. Its second derivative has fixed sign and |q''|≍hλ. Since x is integral, subtracting (d−1)kx leaves its fractional part unchanged. Moreover the oscillation of q on U is O(δ²/(hλ))=O(J^{3−d}/h)=O(1). The third-coordinate condition consequently asks for q to lie in only O(1) slabs of vertical width 2δ' about integers. For a function with |q''|≥a and fixed sign, a vertical band of width 2δ' has at most two interval components, each of length O(sqrt(δ'/a)). Indeed on any segment in the band, the midpoint second difference has absolute value at least a times the squared segment length divided by 4, and at most 4δ'. Applying this with a≍hλ gives O(1+sqrt(δ'/(hλ)))=O(1+J^{3/2}/sqrt(h)) integer candidates per window.

Summing over positive h≤C_0 J,
Σ (1+hλM)(1+J^{3/2}/sqrt(h))
 ≪ J² + λ M J³ ≪ J² + M J^{2−d}.

Add diagonal M+1 and negative gaps. This proves the result including across zeros of f^(d). It only uses the three highest coordinates. All constants are uniform in the location of the slab.

**Centered short-window sum.** Suppose also λ M≪1 with a sufficiently small constant depending on C,d. Set
 Dcap=max(J^{−(d−1)}, C_1 M J^{−(d+1)}).
Choose C_1 sufficiently large and assume Dcap≤1/4. Subtract A_d(x_0) in the top coordinate (absorbing its phase into the coefficients b_r), with x_0 any point in I. Lemma 2.3 has endpoint error O(J). Lemma 2.2 now gives, writing A=d(d+1), μ=μ_d,
 |Σ_{n∈I} e(f(n))| ≪ J + J^ε M[(Dcap (M+J²)/M²)^{1/A} + ((M+J²)/M²)^{1/μ}].
Here the actual shifted set L≤M+1, positive powers of L may be bounded by M+1. In particular M≥J² gives relative terms J^{−1/d}, M^{−1/μ}. More generally M=J^α, 1<α<2, gives relative terms J^{−(d−3+2α)/A} and J^{−2(α−1)/μ}, plus J^{1−α}. This is a uniform power saving on every fixed α>1, modulo J^ε. The same exponent with a log loss follows from Parmenides's two-jet estimate; the new point is the log-free bound. It applies to translated/centered geometry even when f^(d) vanishes, without an f^(d+2) hypothesis. No claim of optimal J² or full circle/divisor error bound.

**Physical circle and hyperbola transfer.** On u∈[N,2N], R≫N, put F_R(u)=sqrt(2Ru−u²). Its derivatives at orders 4 and 5 have magnitudes ≍sqrt(R) N^{1/2−i}, from F''''(u)=−3R²(R²+4(R−u)²)/(2Ru−u²)^(7/2), with derivative of magnitude 15R²(R−u)(3R²+4(R−u)²)/(2Ru−u²)^(9/2). For G_X(u)=X/u the derivatives have magnitudes i! X u^{−i−1}. Thus in dyadic bands R≍N^6 and X≍N^{9/2} the harmonic h times either phase has t=7/2+log_N h+O(1/log N). Wang (1.2) at d=4, h≤N^{1/14}, gives S_h≪N^{13/14+ε}, since t≤25/7+O(1/log N)<15/4; Erdős–Turán yields uniform fractional-part discrepancy O(N^{13/14+ε}) for all intervals and therefore count N_J |K|+O(N^{13/14+ε}) for any marked arc K⊂R/Z. Here N_J is the actual integer count in the band/subinterval. At R≍N^{34/5}, X≍N^{49/10}, Ramanujan's verified aggregate extension permits t=39/10+log_N h, h≤N^{11/210}, so both contributions and truncation give O(N^{199/210+ε}), beyond the original fourth-jet range and slightly sharper than its fifth-order classical N^{19/20+ε} plateau in this narrow regime. This is a local count of thin boundary strips and not an improvement to the best known global Gauss/Dirichlet discrepancy exponents. Geometric analogy: tangent-jet cells retain physical gap and shift, not just a frequency-bin histogram. The attached power-system PDF is a separate numerical study of dynamic assessment, not a source of the number-theory lemma.

Archive anchors: [Erdős 935 dual hyperbola slicing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/erdos935-localizing-large-fraction-exceptions-without-log-loss.md); [Cassidy's finite-height interpolant and discrepancy separation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/cassidy_tournament_20261229/SPHERE.md); [Golay winding and diagonal extension](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b). The last illustrates why modulo translation and actual lifted gap are distinct. None proves the global asymptotic.
