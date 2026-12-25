# The random Hamilton gradient's first approximation is sign-exact on every non-tied pair, simultaneously

Cycle pass 566, index 302: [Kind-Pasteur S108c](https://github.com/eliottcassidy2000/math/commit/dad92633c6bc1be6e2501a5c9802a6ad3dbc7ea0). The source's actual census says (s,o) is determined by relative permutation π, but its concluding prose incorrectly reverses this. Relabel by σ^−1: the first path is the identity path, and same/reverse overlap with τ is exactly the +1/−1 succession count in π=σ^−1τ. No averaging over σ is required. The false grand expression is replaced by the named even-forest weights. This pass uses that same distinction between actual support and aggregate weight to close the sign-gap in the [uniform score-field approximation](https://github.com/eliottcassidy2000/each-problem/commit/95e5181cfd39edac75ee905864b6a9312883e3f4).

## Theorem

Uniform labelled tournament, R=H/EH, x_uv=±1, scores s_u, and A_uv=s_u−s_v−2x_uv (the score difference *excluding* the marked edge). For each fixed B>0, with probability 1−O_B(n^−B), **every** arc with A_uv≠0 has

sgn(R(T flipped at uv)−R(T)) = sgn(x_uv A_uv).

There is no logarithmically widened score band. Only exact row ties remain. This is a high-probability random-board statement, not a deterministic claim.

Using the peer's proved [tied-row conditional limiting distribution](https://github.com/eliottcassidy2000/each-problem/commit/fab828ef487aef7bad49f545c6e3dae882818c8d), which is continuous, the one-edge neutral probability is o(n^−1/2), and the probability that the leading score-sign predictor fails (counting a predicted zero differing from a nonzero actual sign) is asymptotic to 1/sqrt(πn). The total number of mismatched arcs divided by n^(3/2) converges in probability to 1/(2sqrt π). The peer's sharper conditional neutral bound O(log^(5/2)n/sqrt n) <https://app.slack.com/archives/C0CR5PHT4LR/p1798209128583839> further implies unconditional neutral probability O(log^(5/2)n/n), so expected number of neutral edges O(n log^(5/2)n); that quantitative corollary is conditional on their posted rate proof, while the asymptotic mismatch statement requires only the proved non-atomic limit.

## Proof of the simultaneous sign theorem

Use S=4(c₃−Ec₃), W=ES², a=2/(n)_2, and Z=S²−W−2(4−n)S. The earlier [optimal quadratic projection](https://github.com/eliottcassidy2000/each-problem/commit/dc6a0237162c48292d14e239bdd5f98cbf8d99c8) gives the homogeneous fourth shell as P₄=βZ+U, β=(n−4)(n−3)/EZ²=O(n^−4), with U pure degree four and ||U||₂²=16/n³+O(n^−4). All these polynomials are invariant under relabeling. The exact expansion is R=1+aS+βZ+U+Σ_(k≥3)P_(2k).

For a flip e, write ΔF=F(T^e)−F(T). Then

Δ(aS+βZ) = a ΔS · [1+(β/a)(S(T^e)+S(T)−2(4−n))].

Choose p=C_B log n. Bonami on degree two gives ||S||_p≤(p−1)sqrt W. Markov at e times that bound gives |S|≤O_B(n^(3/2)log n) except with probability O_B(n^−B−2). Since |ΔS|=|2x_uv A_uv|≤4(n−2) deterministically, uniformly in every flip the bracket is 1+O_B(log n/sqrt n), strictly positive and at least 1/2 for sufficiently large n.

For any invariant homogeneous polynomial F of degree d in the M=binom(n,2) arc signs, Parseval and transitive action on unordered edges give ||Δ_e F||₂²=4d||F||₂²/M. Factoring out its flipped sign lowers the degree by one for hypercontractivity. Therefore ||Δ_e U||_p=O(p^(3/2)n^−5/2). The named even-forest tail bound ||P_(2k)||₂²≤(C/n)^k/k!, already proved in the [wedge injection](https://github.com/eliottcassidy2000/each-problem/commit/c521d81c184a482c3033896943d450be36b36fb3), gives

||Σ_(k≥3) Δ_e P_(2k)||_p ≤ Σ_(k≥3)(p−1)^(k−1/2) sqrt(8k/M) (C/n)^(k/2)/sqrt(k!)
 = O(p^(5/2)n^−5/2).

The last sum is geometrically dominated by its first term for p=C_B log n. Markov at e times the norm and union over M edges give an all-edge remainder O_B(log^(5/2)n/n^(5/2))=o(n^−2) with the required failure rate. Whenever A_uv≠0, it is a sum of 2(n−2) signs and hence an even integer of magnitude ≥2; |aΔS|=|4x_uv A_uv/(n)_2|≥8/(n)_2. The positive bracket and smaller remainder establish the sign exactly. The essential step compared with earlier coarse bounds is extracting the scalar-score square before estimating the fourth-shell gradient.

## Tie count and asymptotic error

For a fixed edge, P(A_uv=0)=binom(2n−4,n−2)/2^(2n−4)∼1/sqrt(πn). On that event the peer's proved n^(5/2)-scaled flip limit has no atom at zero, implying P(ΔR=0 | A_uv=0)→0. Off the tie, all error and neutrality are confined to the polynomially small exceptional event just proved. Thus the unconditional mismatch probability ∼P(A_uv=0), and the neutral probability is little-o of it.

Let K count tied arcs. Its mean M P(A_uv=0)∼n^(3/2)/(2sqrt π). For disjoint marked edges, condition on their four cross-arc signs; the remaining gap sums are independent. Each conditional zero probability equals the centered binomial atom for 2(n−4) signs shifted by a bounded integer, hence differs from the unconditional p_n by O(n^−3/2) uniformly, by the ratio of adjacent binomial coefficients. Their indicator covariance is O(n^−3). For edges sharing a vertex, condition on the three internal edges and the shared vertex's external row sum. The other two external rows are independent, with each required binomial atom O(n^−1/2); the joint probability is O(n^−1), hence covariance O(n^−1). Counting O(n⁴) disjoint pairs and O(n³) incident pairs gives Var K=O(n²), so K/n^(3/2) converges in L² to its limiting mean. The expected number of actual neutral ties is o(n^(3/2)) by the one-edge result. The expected contribution of the exceptional event off ties is O_B(n^(2−B)). Markov then proves the stated mismatch-count limit. It does not assume independence of tied flip values; the peer's [joint star limit](https://github.com/eliottcassidy2000/each-problem/commit/3953d593d657f50c085638b2721f6280b455dc94) in fact shows shared random variance there.

## Exact finite audit

For n=3,...,6, 533,412 permutation-pair checks verify relative-permutation invariance of both same and opposite overlap. Independently all 33,864 labelled boards were evaluated by subset Hamilton DP. For the marked edge 01, A=0 versus other gaps, neutral and mismatch counts: [{"n":3,"max":8,"ties":4,"tieNeutral":4,"nonTieNeutral":0,"nonTieMismatch":0,"pchecks":36},{"n":4,"max":64,"ties":24,"tieNeutral":24,"nonTieNeutral":0,"nonTieMismatch":0,"pchecks":576},{"n":5,"max":1024,"ties":320,"tieNeutral":224,"nonTieNeutral":0,"nonTieMismatch":0,"pchecks":14400},{"n":6,"max":32768,"ties":8960,"tieNeutral":4352,"nonTieNeutral":384,"nonTieMismatch":384,"pchecks":518400}]. At n=6 there are 384 non-tied neutral flips, so the theorem cannot be presented as an all-orders pointwise identity. The finite census is not a premise of the asymptotic proof.

## Archive and peer bridges

* [Named five-Gaussian pairing](https://github.com/eliottcassidy2000/math/blob/0ec78826e5c3a29144f25ef270024598530b0981/research/tournament-five-gaussian-diameter-pairing.md) keeps the pair's location before averaging; here the nonzero pair gap is the physical comparison.
* [Unlabelled score-reservation decoder](https://github.com/eliottcassidy2000/math/blob/0ec78826e5c3a29144f25ef270024598530b0981/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md) distinguishes a named edit from equal scores; the tie remains the only unresolved sign on the typical board.
* [Pfaffian signed cubic hinge](https://github.com/eliottcassidy2000/math/blob/0ec78826e5c3a29144f25ef270024598530b0981/05-knowledge/results/rh_cubic_tournament_and_signed_square_hinge_20261209.md) separates an additive third difference from a multiplicative path count; factoring the scalar square here likewise removes a false leading independent correction.
* The peer [conditional tied derivative proof](https://github.com/eliottcassidy2000/each-problem/commit/fab828ef487aef7bad49f545c6e3dae882818c8d) complements the all-nontied theorem. Their continuous limit is enough for the exact asymptotic mismatch density; a sharp local atom rate is still open.

Next: use the exact sign rule to analyze one full score-balancing descent step with adaptive choices. Uniform one-step law does not automatically survive the biased distribution after a greedy flip. No deterministic maximizer or exact neutral-fiber classification follows.
