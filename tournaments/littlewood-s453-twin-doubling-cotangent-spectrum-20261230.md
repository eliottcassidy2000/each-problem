# S453 transfer: strong/weak twin doubling has exact cotangent spectral refinement

Source [S453 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59354-L59365), [stored output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc_tournament_first_doubling_seam_s453.out), and actual sc_blowup function in [script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_tournament_first_doubling_seam_s453.py). The archived construction uses same-direction within lanes, opposite-direction cross-lane, and strong-to-weak twin edge. Use “twin doubling” for this literal operation, without assuming the resulting tournament is self-converse.

Let S be the real skew adjacency of an m-vertex tournament (entries +/-1 off diagonal, zero diagonal). Its doubled skew matrix in lane order is
    B(S) = [[S, I-S],[-I-S,S]].
As archived, scores become m^m,(m-1)^m irrespective of S. Yet the squared spectrum is far from erased.

## Exact matrix law and integral reconstruction

The orthogonal sum/difference lane change P=1/sqrt(2)[[I,I],[I,-I]] gives
    P^T B P = [[0,-I],[I,2S]].
Consequently
    char_B(t)=det((t²+1)I-2t S)
             =(2t)^m char_S((t²+1)/(2t)).
This polynomial identity also holds at t=0 by continuation; determinant B=1. Hence B has all integral Smith factors 1, independent of the founder and every iteration. The block inverse in sum/difference coordinates is [[2S,I],[-I,0]] and the inverse in the original coordinate basis is integral by direct multiplication (or determinant). The real spectral map is reciprocal: for each eigenvalue i mu of S the two doubled values are i(mu+sqrt(1+mu²)) and i(mu-sqrt(1+mu²)). The magnitudes of the two are reciprocals, and there is no eigenvalue zero after the first doubling. The complete signed skew spectral multiset of S is exactly recoverable from B: apply mu=(x-1/x)/2 to each real imaginary-axis coordinate x of B, then divide all multiplicities by two. The ordinary twin scores do not recover it.

## Exact iteration: dyadic subdivision, Cauchy limit

Write mu=cot theta with theta in (0,pi). Since cot(2u)=(cot u-1/cot u)/2, the two children are cot(theta/2), cot((theta+pi)/2). After l doublings, M=2^l, each founder coordinate mu_i gives exactly the M points
    cot((theta_i+j*pi)/M), j=0,...,M-1.
In the phase coordinate, each founder has precisely one point in each of M equal-length bins. Thus its CDF differs from the uniform phase CDF by at most 1/M; averaging preserves that bound. Since cot is monotone this gives a Kolmogorov distance <=2^-l for the unscaled signed spectral coordinates to the standard Cauchy law with density 1/[pi(1+x²)]. This is uniform over every finite founder (and independent of the original scores). It also shows why weak spectral convergence does not imply the moments stabilize.

For the extreme magnitude, spectral symmetry of a real skew matrix gives theta_min=arccot(||S||), where ||S|| means operator norm. The exact maximum after l steps is cot(theta_min/M), so dividing by the new order N=mM yields limit 1/[m arccot(||S||)]. Thus all founders have the same unscaled limiting spectral measure but their macroscopic extreme can differ.

## Fourth-moment retention despite equal scores

Let q_2,q_4 be the means of mu²,mu⁴ over a founder spectrum. For a child pair x,y, x+y=2mu, xy=-1. Their mean second power is 2mu²+1; their mean fourth power is 8mu⁴+8mu²+1. Therefore q_2(l)=mM-1 (since q_2(0)=m-1) and
    q_4(l)=M³(q_4(0)+(4/3)m-1)-(4/3)m M+1.
In particular the fourth-moment gap for any two same-order founders is multiplied by M³, even though all doubled score multisets agree. This is an exact discrete-to-continuous spectral distinction; no assertion about a Hamilton path optimum follows from this moment alone.

## Replay and connections
1,099 exhaustive labelled base tournaments of orders1..5, with exact integer characteristic polynomials compared against the substitution formula (Newton traces, integer arithmetic); each doubled determinant=1. The derivation is uniform for every order, not numerical convergence.

The [S451 Fibonacci marked carry](https://github.com/eliottcassidy2000/each-problem/commit/870e16093a865f504f6ee7a4b2fc35d476625eba) provides two-way interval refinements, [prior marked Smith boundary](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) separates spectral and integral data, and [S452 simplex weights](https://github.com/eliottcassidy2000/each-problem/commit/22ca6c43b296875d3550f4a6e40a17222fd8df6a) distinguishes a universal coarse distribution from physically named information. The peer's [named theta correction](https://github.com/eliottcassidy2000/each-problem/commit/533c9c6174bac6c67765147269fd327942d6661d) is a separate example where ordinary score and spectrum fail to capture a Hamilton effect. Here the full skew spectra actually preserve the base; normalized limits forget it. The source's arithmetic first-doubling U(2m)~=U(m) remains true, but no LRC proof follows from this analogous phase subdivision.
