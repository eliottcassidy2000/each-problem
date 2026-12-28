# Transfer 2509 — raised-pair reciprocal gauge has a five-kernel limit

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49461, pinned reciprocal shell source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_support6_residue_cusp_codex_s12.py and lift probe https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_packet_balance_lift_probe_codex_s102.py. The reported finite lift defects are accepted. The infinite translation-gauge limit can actually be exchanged with the full reciprocal sum.

Fix c=(1,8,15,22). For physical pair x,y>0 (x≠y) and integer k≥0 consider supports (c,x+7k,y+7k). Use the source's unweighted signed reciprocal sum F_k=Σ C(n mod7)/∏n_i over exact nonzero frequencies 7∤n_i satisfying the support relation. Let A bound the finite residue coefficient table in modulus. Uniformly over every positive support, group frequencies by H≤max|n_i|<2H, choose a maximal coordinate i, and fix the other five. The relation solves n_i uniquely because its physical speed is nonzero. Thus absolute contribution of the shell is at most (6A/H)(2Harmonic_{2H})^5. Summing dyadic shells proves a uniform O_A((1+log H)^5/H) absolute tail. No dependence on the physical lift height occurs here.

On every fixed truncated box |n_i|≤H, if 7k>H(46+x+y), then the relation
c·n_core + x n5+y n6+7k(n5+n6)=0
forces n5+n6=0, since the rest has absolute size at most H(46+x+y). Conversely with n5+n6=0 it is independent of k. Therefore F_k converges to the full hyperplane sum on n6=−n5, c·n_core+(x−y)n5=0, with uniform rate O_A((1+log k)^5/k) for fixed base support. To see the rate choose H=floor(7k/(2(46+x+y))) and bound both tails as above; the restricted limiting shell satisfies the same bound because it is a subset of the fixed original relation. In particular limit is even function F(|x−y|), independent of residue-shift gauge and depending only on the pair difference (the coefficient C is indexed by frequencies, not speeds). Its last denominator pair is -n5².

Apply to the actual S102 probe, which adds raw lifted sums, not finite edge weights. All loops have pair difference 7. For a residue 0 set its base lift x=7, all others x=a. From the 12 nonzero edges the incident pair-difference multisets are:
0,2: {1,2,3,4}; 3,6: {1,1,2,4}; 4,5: {1,2,2,3}.
Thus the six limiting divergences reduce to just three paired values
F7+F1+F2+F3+F4;
F7+2F1+F2+F4;
F7+F1+2F2+F3.
Global limit is 6F7+8F1+8F2+4F3+4F4. The exact tail bound proves convergence but not that these combinations vanish or meet the LRC cap. Large gauge does not imply arbitrary cancellation: the opposite-frequency slice survives permanently. This separates a uniform tail theorem from the needed sign estimate. The weighted analogue simply multiplies by the archived loop/edge weights before summing; do not substitute that weighted projection for the raw probe.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c7913abd0a966defd7f69119c847e34a212d7329 — bounded base reciprocal zeta tail: absolute convergence requires explicit truncation control
- https://github.com/eliottcassidy2000/math/commit/93f2e066028c2975c918a67c570ffa0d6c91cb93 — divisor-complete hard core: a rigorous reduction is not the global conjecture
- https://github.com/eliottcassidy2000/math/commit/0b5692a0f412a4f75e2951e6a131c4a757be5ff2 — dual code lens: surviving opposite-coordinate relation is a kernel, not an error term
