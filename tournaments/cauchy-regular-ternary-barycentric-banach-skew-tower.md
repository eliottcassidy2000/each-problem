# Weighted tournament substitution gives a sharp Banach contraction, including the regular stratum

Sources consulted: [ordered tournament source contraction](https://github.com/eliottcassidy2000/each-problem/commit/d8f7926203c799caa19327ff2722bf106035df6a); [CliffordNet §3.3 and §3.5, equations 2,3,9,11](https://arxiv.org/pdf/2601.06793) (inner and antisymmetric exterior channels, sparse selected shifts); [DPIT audit](https://www.alphaxiv.org/abs/2612.dpit-tensor-theorem-riemann-bsd) (a dependency audit, not a new proof of the claimed downstream results). We give an elementary independent metric and skew-operator result. It does not require any asserted tensor spectral-point theorem or neural-network performance claim.

## 1. Barycentric metric

A finite weighted tournament X has atom weights w_i>0 summing to 1, kernel A_X(i,j) in {0,1} for i!=j with A(i,j)+A(j,i)=1, and diagonal A(i,i)=1/2. Its weighted regularity is sum_j w_j A(i,j)=1/2 at every atom. The one-atom tournament is regular under this convention.

For a coupling pi of the probability weights of X and Y let its distortion be the expected value of |A_X(i,i')-A_Y(j,j')| when (i,j),(i',j') are independent samples from pi. Define d(X,Y) to be the infimum of this distortion over couplings. It is a pseudometric: glue two couplings through their common middle marginal, then take independent samples of the glued coupling and apply the scalar triangle inequality. Work in its zero-distance quotient and metric completion, so a contraction theorem has a complete domain. Use the closure of finite weighted regular tournaments for the regular stratum.

For 0<lambda<1, insert a new source of weight 1-lambda, multiply all previous weights by lambda. Couple the two new sources exactly and couple the residuals by any old coupling. New-new and new-old comparisons agree, and old-old pairs have probability lambda². Therefore

    d(F_lambda X,F_lambda Y) <= lambda² d(X,Y).

This is a genuinely contracting operator in a stated metric, not merely a continuous homotopy. Its constant is sharp: use a one-atom tournament and a two-atom equally weighted tournament. The functional J(X)=E|A_X-1/2|=(1-sum_i w_i²)/2 is 1-Lipschitz for d by the reverse triangle inequality under any coupling. Distance to the one-atom tournament equals J(X). The difference of J after source insertion scales exactly by lambda², giving equality in the metric Lipschitz bound for this pair. The unique fixed point of the extension to the completion is the countable transitive tower with atoms (1-lambda)lambda^i, i>=0, arcs i->j for i<j. Match common added atoms and couple the remaining mass arbitrarily to obtain error at most lambda^(2k) after k steps. Thus the fixed point is not the single vertex used in the earlier topological homotopy.

## 2. A regular ternary substitute

A source insertion does not preserve regularity. Instead take an oriented 3-cycle X->b->c->X. Each of its three blocks receives weight 1/3; b,c are singleton atoms and X is an arbitrary weighted regular tournament scaled into its block. Call this map R. Every weighted row remains exactly 1/2: the internal contribution is 1/6 and the single outgoing external block supplies 1/3. This is the same for b and c with the diagonal-half convention.

The same coupling argument yields d(RX,RY)<=d(X,Y)/9, sharp even on regular inputs, taking the singleton and the uniformly weighted 3-cycle. J is again the sharp witness, since fixed exterior contributions cancel and internal differences scale by 1/9. Consequently R extends to the complete regular closure and has a unique fixed point there. It is the countable first-exit tournament: at level j>=1 the two new atoms each have mass 3^-j, with orientation prescribed by the 3-cycle at their first level of separation, and the residual branch recurses. This is a literal weighted ternary-state construction with two exits and one continuation. Truncations with an arbitrary final regular atom block converge at error <=9^-k. It is not an actual Collatz integer tree, nor a proof about the deletion homology of unweighted regular tournaments.

The same result holds for insertion into one distinguished vertex of any uniformly weighted regular template of odd order m>=3, other vertices kept singleton. The rate is m^-2.

## 3. Exact skew-tensor split

Use the full orientation channel S=A-A^T=2A-1, a skew kernel with zero diagonal; the weighted two-form matrix is

    M_X = diag(sqrt(w)) S_X diag(sqrt(w)).

Weighted regularity implies M_X sqrt(w)=0. In the regular template substitution, decompose the new Euclidean coordinate space into (i) template block constants, each normalized, and (ii) vectors supported within the substituted block perpendicular to sqrt(w). Every cross-block matrix is constant on the block, and vanishes on (ii). Internal M_X kills the constant direction. Hence, by an actual orthogonal similarity,

    M_R = M_template direct_sum (lambda M_X restricted to sqrt(w)^perp),

where lambda is the marked block's template weight. For the 3-cycle lambda=1/3, M_template has eigenvalues 0, +i/sqrt(3), -i/sqrt(3). Thus iterating k times introduces one pair of nonzero skew eigenvalues at each scale 3^-j/sqrt(3), j=0,...,k-1, and scales the remaining nonzero input spectrum by 3^-k.

In the countable fixed point the full skew operator is Hilbert-Schmidt, and the same recursive orthogonal decomposition gives all nonzero eigenvalues +/- i 3^-j/sqrt(3), j>=0. No residual part remains: the nested tail subspaces shrink in support and their intersection is zero. For positive integer h,

    tr(M_*^(2h)) = 2(-1)^h 3^-h/(1-3^-2h).

In particular the Hilbert-Schmidt energy is 3/4; directly, the atom square-mass is 2 sum_{j>=1} 9^-j=1/4, and the energy is 1 minus square-mass. This is an exact spectral tensor register. It distinguishes orientation geometry from a scalar vertex count and supplies a concrete sharp Banach contraction for the otherwise source-forbidden regular stratum.

## 4. Scope

The source insertion of the cited semisimplicial proof is a global topological contracting homotopy; our weighted metric completion and regular substitution are different objects. The latter is a contraction of weighted kernels, not an inferred collapse of a regular-tournament deletion complex. CliffordNet's use of the exterior channel motivates retaining a skew two-form, but the construction here uses the complete marked kernel, not sampled rolling offsets. It is not a claim about model training or the DPIT proof chain.

Archive lenses: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). The key register is closure under a genuinely weighted regular substitution; neither an unweighted source nor an arbitrary metric identification is allowed.
