# Transfer 1031: Hamilton paths are an exact first-order cycle observer

Source [KPS S20ag](https://github.com/eliottcassidy2000/math/commit/85b92d377e47a21f082c4ab2da93035c4a1f285e) conjectures scalar regression from Hamilton cycles to Hamilton paths after removing score information. A more exact result uses the whole physical one-flip neighborhood. It also quantifies how good a scalar regression becomes and how the scale changes for shorter cycles.

Let H count directed Hamilton paths (ordered words), C_m directed simple m-cycles modulo rotations, C=C_n. Let M=binom(n,2) and T^e be T with its arc e reversed. For every tournament n≥3,

H(T) = (2n−M) C(T) + Σ_e C(T^e).

Indeed, closing a Hamilton word either works (each present directed Hamilton cycle contributes n words), or its one missing closing arc needs reversal. A cycle with exactly one wrong edge corresponds uniquely to the word starting after that edge. In Σ_e C(T^e), each present cycle is counted M−n times, and each one-wrong-edge cycle once. Subtracting gives the identity. No other cycle information is needed, but the physical arc-indexed neighbor count is more than the scalar C.

## Exact Fourier multiplier and comparison

Normalize X=H/EH, Y=C/EC under iid fair orientations. The cube operator D χ_F=|F|χ_F on Walsh characters is half the unweighted flip Laplacian. Since EH=2n EC, the identity says X=(1−D/n)Y. Conversely X determines all path-forest coefficients of Y by multiplying degree e by n/(n−e); an independent full-cycle degree-n term can occur at even n and is killed by the differential operator.

More generally Y_m=C_m/EC_m where 3≤m≤n. On a nonempty even-path forest of e=2j edges and c components, with s=e+c≤m, the coefficient in Y_m equals its X coefficient times
R_m(e,c) = (m)_s/(n)_s · (n)_e/(m−1)_e
         = [m/(m−e)] · (m−e)_c/(n−e)_c.
For s>m it is zero. This follows by choosing the extra vertices, contracting the paths, and counting cyclic orders (an even path doubles, an odd path cancels). The full-cycle term is present only at even m, has squared total energy 2m/(n)_m, since there are binom(n,m)(m−1)!/2 unoriented cycles and each normalized coefficient is ±2/[binom(n,m)(m−1)!]. This is also consistent with [Gauss's exact spanning-residual formula](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/gauss_tournament_cycle_wick_log_spanning_residual_20261212.md).

Write W_{j,c}=2^c binom(j−1,c−1)(n)_{2j+c}/[c!(n)_{2j}²], the exact X energy of that forest family from [transfer 1029](https://github.com/eliottcassidy2000/each-problem/commit/419f6a3499dd0391e6d9aab3af6062b558fdb46a). Then
Var(X)=ΣW, Cov(X,Y_m)=ΣR_m W, Var(Y_m)=ΣR_m² W + 1[m even] 2m/(n)_m.
The sums have feasibility bounds above; all formulae apply at every finite n,m.

## Sharp scalar correlation scales

At m=n,
1−Corr(X,Y) ~ 2/n³.
Moreover the residual from the degree-two-aligned linear predictor of Y−1 by n/(n−2)(X−1) has MSE ~8/n⁴. The optimal affine predictor has that same leading MSE. Proof: W_{1,1}~2/n and W_{2,2}~2/n², while W_{2,1}=O(n^−3). Ratio R_n(e,c)=n/(n−e) depends only on e, so degree two cancels exactly and the degree-four ratio differs by ~2/n. The disjoint two-wedge term therefore gives 8/n⁴. The high-degree tail with squared ratio difference is O(n^−5): for e≤n/2 use O(e²/n²) and the geometric bound on W from transfer 1029; e>n/2 uses R≤n and that same exponential geometric tail, and full cycles are factorially small. The best coefficient is the W-weighted mean r̄=n/(n−2)+O(n^−2); correcting it changes the MSE by Var(X)O(n^−4)=O(n^−5), not the leading term. Since Var(Y)~2/n, the correlation claim follows.

For m/n→α∈(0,1), the analogous scalar correlation deficit is instead
n(1−Corr(X,Y_m)) → (1−α)²/2.
Here the leading ratio is m/(n−2)→α, and the disjoint two-wedge ratio is m(m−5)/[(n−4)(n−5)]→α². Aligning the leading ratio leaves MSE ∼2(α²−α)²/n²; replacing that coefficient by r̄ changes MSE only O(n^−3). Var(Y_m)∼2α²/n gives the limit. The tail estimate is uniform: R_m≤m for every feasible forest, and bounded by 2 for e≤m/2; the regime e>m/2 has a geometric tail at linear degree if α>0. Full cycles remain factorially small.

Finally let S be the sorted integer score list and let R_X=X−E[X|S], R_Y=Y−E[Y|S]. Degree-two Walsh part is a function of squared scores. The degree-four-aligned prediction therefore satisfies
E[(R_Y−n/(n−4)R_X)²] ≤ (16/3+o(1))n^−5
as n→∞. Indeed degree two removed by conditioning, degree four cancels, next leading three disjoint wedges W_{3,3}~(4/3)n^−3 and ratio gap ~2/n. Orthogonal subtraction of the score-measurable part can only reduce the residual norm; no lower bound is asserted because higher degrees may also be predictable from scores. All higher forests and full cycles are smaller by the same tail bound.

## Replay and sources

Every board at n=3,4,5,6 was independently evaluated by subset DP for paths and cycles, then all one-flip-neighbor cycle counts checked against H. Exact all-board incidence count 33,864. The computed normalized variance/covariance summaries agree with the energy formula:
[
  {
    "n": 3,
    "N": 8,
    "vx": 0.33333333333333326,
    "vy": 3,
    "cov": 1
  },
  {
    "n": 4,
    "N": 64,
    "vx": 0.33333333333333326,
    "vy": 1.6666666666666665,
    "cov": 0.6666666666666667
  },
  {
    "n": 5,
    "N": 1024,
    "vx": 0.31666666666666665,
    "vy": 1.25,
    "cov": 0.5833333333333333
  },
  {
    "n": 6,
    "N": 32768,
    "vx": 0.288888888888889,
    "vy": 0.8166666666666667,
    "cov": 0.46666666666666656
  }
]

Three archive lenses:
- [Signed-cycle internal orientation audit](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/overnight2_20260906_signed_cycle_audit.md): keep the single physical closing arc as the local correction.
- [Switch-refreshed Hamilton zero modes](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/tournament_dictionary_switch_refreshed_hamilton_20261211.md): the spectral operator distinguishes path support from closed loops.
- [Local resampling in Gaussian atom bounds](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/gauss_tournament_hamilton_square_root_kolmogorov_atom_bound_20261211.md): exact regression multiplier and higher-level tail estimate.

The [local edits versus reads atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/local-update-global-read) provides the physical marked-observer distinction. The exact neighbor identity and sharp correlation asymptotics reconcile S20ag's scalar approximation and score-residual suggestion, without establishing a scalar classification on individual score fibers or solving Hamilton spectrum or Gilbreath.
