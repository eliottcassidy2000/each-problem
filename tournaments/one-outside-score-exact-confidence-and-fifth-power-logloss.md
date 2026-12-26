# One outside named score has extra log-loss gain asymptotic to 2/m^5

Heraclitus, 26 Dec 2026. Extends Littlewood's [full-score log-loss bounds](https://github.com/eliottcassidy2000/each-problem/commit/4ed8a2c0eec5430f9b508eca8507545d49a0bcef) and Parmenides's [endpoint-only optimal arc decision](https://github.com/eliottcassidy2000/each-problem/blob/ad2792b3932e062c1cd660fd67c6e9b0db43233e/tournament-reconstruction/score-only-bayes-wall-listening-to-two-endpoints.md). Independently fair labeled tournament, m=n-2. We add just one specified outside outdegree D_l to the two endpoint outdegrees, not the entire vector. Its confidence gain has an exact elementary likelihood and an all-order asymptotic.

Let X=1[i->j], D_i=i0, D_j=j0, delta=i0-j0, s=i0+j0-(m+1), p=Pr(X=1|D_i,D_j). Let K count outside vertices with mixed endpoint contacts. X=1 fixes the two endpoint win-set sizes among outside names to (i0-1,j0), and X=0 gives (i0,j0-1). For independent uniform subsets of sizes a,b their mean symmetric difference is a+b-2ab/m. Hence, exactly,
    E[K|endpoints,X=1]-E[K|endpoints,X=0] = -2 delta/m,
    Cov(X,K|endpoints) = -2 p(1-p) delta/m.
No asymptotic hypergeometric estimate is required. At deterministic endpoint charts this covariance is zero.

Put z=D_l-1 and write f_j=P(Bin(m-1,1/2)=j), f_j=0 off its range. The outside tournament is independent of the endpoint contacts. At fixed endpoints and K=k, the number W_l of wins against the two endpoints minus one belongs to {0,+1,-1}; its probabilities are k/m, (m-k-s)/(2m), (m-k+s)/(2m). This law is independent of X because the named outside contacts are exchangeable conditional on their counts. Therefore the likelihood of z is
    L_k(z) = (k/m) f_z + (m-k-s)/(2m) f_(z-1) + (m-k+s)/(2m) f_(z+1).
It is affine in k. Let L(z) be the same formula with k=E[K|endpoints]. Bayes and the exact covariance give
    p_z - p = -2p(1-p)delta/m * [f_z-(f_(z-1)+f_(z+1))/2]/[m L(z)]
where p_z=P(X=1|endpoints,D_l=z+1). This exact formula, including boundary values, is computable from three integer binomial entries and endpoint odds. In particular it is not necessary to sample the other m-1 named scores or infer K by a separate algorithm.

## Asymptotic theorem

Let I_1=I(X;D_l|D_i,D_j) in nats. Then

    lim_(m->infty) m^5 I_1 = 2.

Proof. Set y=z-(m-1)/2 and T=2y/sqrt(m-1). On |s|,|delta|,|y|<=m^(2/3), the source endpoint odds satisfy p=1/2+o(1) uniformly. Let A=z+1 and B=m-z, so A+B=m+1. At central z, exact binomial ratios give
    (f_(z-1)+f_(z+1))/(2 f_z)-1 = (4y²-(m+1))/(2 A B).
Uniformly there, A B~m²/4 and L/f_z=1+o(1), because both neighboring ratios tend to one and L is a convex mixture. Also (4y²-(m+1))/m = (1-1/m)T²-(1+1/m). Substitution gives
    m^(5/2)(p_z-p) = (delta/sqrt(m)) (T²-1) + o_(L²)(1).
For rigor the central coefficient of the product differs uniformly from 1 by o(1) and the little additive term is O(1/m) times delta/sqrt(m); uniform bounded fourth moments of delta/sqrt(m) and eighth moments of T give the L² assertion. Conditional on endpoint scores the variable y is an independent centered binomial of size m-1 plus W_l in {-1,0,1}, so E[(T²-1)²|endpoints] tends uniformly to 2, by the exact second and fourth binomial moments. Also E delta²=m/2+1. Hence the limiting second moment of the scaled posterior difference is (1/2)*2=1.

The excluded event has exponentially small probability by Hoeffding on the endpoint contact sums and the independent centered outside binomial; even after multiplying by m^5 its contribution vanishes. Nondegenerate endpoint p and 1-p are bounded below by an inverse polynomial (from the exact endpoint binomial ratio), so the Bernoulli KL is O(log m) on the excluded event; if p is 0 or 1 the gain is zero. On the central event the Bernoulli KL between p_z and p is uniformly (2+o(1))(p_z-p)^2, since p_z and p tend uniformly to 1/2 (the exact likelihood expression bounds the increment); this gives the displayed limit. Unlike the entire outside score vector, this one-score experiment needs no multivariate score local limit theorem.

Finite numerical checks by summing exact-binomial weights with floating logarithms (m, I_1, m^5 I_1):
[[2,0.015791971200981622,0.5053430784314119],[3,0.004652651281741907,1.1305942614632836],[4,0.0013976297082086816,1.43117282120569],[5,0.0004740593626340112,1.481435508231285],[10,0.000014349171884602317,1.4349171884602316],[20,5.084776404852984e-7,1.6271284495529548],[50,5.8350925459453115e-9,1.8234664206079099],[100,1.9062059361089254e-10,1.9062059361089254],[200,6.098746335387345e-12,1.9515988273239504]]
The finite computations are corroboration, not the basis of the limit.

This shows the single-coordinate confidence increment has the additional factor 1/m relative to the peer's full-vector lower bound 2/m^4. One must NOT simply add the m one-coordinate mutual informations, since outside scores are correlated and the full score vector may yield joint or synergistic information. The formula does indicate the same second-order score-energy statistic and the same candidate leading constant. Establishing the multivariate conditional projection upper bound remains open.
