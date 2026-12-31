# P5 on marked tournament banks: a monotone collision counter and regular/near-regular limits

31 December 2026. Numerical representation is assumed throughout, not derived from a qualitative section preorder. Source: [Glazer's actual P5 and P6](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L76-L113); P5 is the implication from null intersection of events on disjoint even/odd coordinates to a null factor. This note extends the [invariant-frequency observer and fair extraction](https://github.com/eliottcassidy2000/each-problem/commit/a91e41051b764f79d5de44b5ea1f8c0cc6687dcf) and [Euler's signed four-cycle estimate](https://github.com/eliottcassidy2000/each-problem/commit/ecd52a41be0afc8e23958f5a09b9cd8d513f367a). It also follows the actual [two-root rigidity](https://github.com/eliottcassidy2000/each-problem/blob/7eefa69f2797a702bc82d3f083e805bc5cc105d5/tournaments/prognostic-p5-two-root-rigidity-20261231.md) and answers the finite balanced-bank versus coherent-limit question for uniform regular boards.

## 1. Exact mixture counting with one scalar per size

Fix r shared labeled roots (r=0 allowed). Omit all root-to-root edges from the observation. The two disjoint banks of outside vertices see their own induced tournament and all their own spokes to the roots, so their observed edge sets are disjoint. Write X_k for the induced card of k outside vertices, keeping the roots named and the outside vertices unlabeled. Let I be the sigma-field invariant under finite permutations of outside vertices, and write Z_k(F)=P(X_k=F | I), p_k(F)=E Z_k(F).

Define a single weighted collision excess at each size:

    G_k = sum_{F: p_k(F)>0} P(X_k=F, X'_k=F)/p_k(F) - 1,

where X'_k is the card on a disjoint outside bank with the same roots. The sum is over genuine named-root card types. The result is

    0 <= G_k <= G_(k+1),
    lim_(k->infinity) G_k = R-1 if the invariant observer Z=(Z_k)_k has exactly R atoms in its distribution and no non-atomic part,
                         = infinity otherwise.

Here R is the number of distinct rooted dissociated component laws, not the number of sample points or labels. For r=0 it counts the number of ergodic components of the exchangeable numerical law (including infinity). For r>0 it counts the component laws of the observation with named roots and their mutual edges suppressed. Both odd and even subsequences of k have exactly the same limit. The whole mixture is a single component iff every G_k from EITHER parity is zero. A fixed finite order is not sufficient in general.

### Proof; no need for an explicit graphon parametrization

Let I_N be the invariants of the finite permutation group on the first N outside vertices. Averaging a card indicator over that group is the empirical induced-card density, and the reverse martingale theorem gives its almost-sure and L1 limit Z_k(F) conditioned on I=intersection I_N. For two disjoint cards, the corresponding orbit average samples two tuples without replacement across the two banks. Compare this to the product of the separate averages: the probability the independent tuples overlap is at most kl/N. Hence on taking limits,

    P(X_k=F, X'_l=H | I)=Z_k(F)Z_l(H),

and the same argument works for any finite number of disjoint tuples. By the monotone-class theorem the law is conditionally independent on disjoint full infinite outside banks. In particular,

    G_k = sum_F Var(Z_k(F))/p_k(F) = E chi^2(Z_k || p_k).

Nonnegativity is explicit. The conditional law vector at size k is obtained from the vector at size k+1 by the same deterministic stochastic deletion kernel (uniform deletion of an outside vertex); this uses conditional exchangeability. Weighted Cauchy-Schwarz, or data processing for chi-square divergence, gives G_k <= G_(k+1). More explicitly, write p'_y=sum_x K(y|x)p_x and z'_y=sum_x K(y|x)z_x; then (z'_y-p'_y)^2/p'_y <= sum_x K(y|x)(z_x-p_x)^2/p_x. Sum over y, and then average.

The tuple Z is a complete invariant-law observer: conditional probabilities for all cylinders, including labeled cards (by permutation invariance), are determined by Z. Conditional expectations of arbitrary observed events follow by monotone class, so every I-measurable indicator is sigma(Z)-measurable up to null sets. In addition, Z is measurable from EITHER outside half alone: take infinitely many disjoint k-blocks there and use the conditional strong law with mean Z_k(F) simultaneously for the countably many F,k. This proves the exact split-bank P5 criterion: if Z is constant, numeric bank independence follows; if Z is nonconstant, choose a coordinate and rational threshold separating two positive portions of its distribution, and take the opposite threshold events in the two halves. They have null intersection and positive marginals. The same conclusion holds for unanimous comparison over a nonempty family of numerical laws: nonnull component coordinates which differ in the family produce the threshold witness, while a common constant full observer implies the same dissociated law. This is a conditional numerical characterization, not a derivation of numerical representation from P2–P6.

For a finite component variable J with r_0 positive masses w_j, Bayes' rule yields the identity

    G_k = E sum_j P(J=j | X_k)^2 / w_j - 1.

Indeed the posterior is w_j Z_k^{(j)}(F)/p_k(F); expand the sum. The posterior conditional on the labeled observed k-prefix equals that conditional on X_k, by exchangeability over outside vertices. As k tends to infinity, the labeled prefixes generate the whole observation sigma-field, which determines J through Z. The martingale theorem gives posterior convergence to the indicator of J=j; bounded convergence gives the limit sum_j w_j/w_j -1 = r_0-1. No equal-weight assumption is needed.

For an arbitrary observer law, partition its range into q positive-mass measurable cells. Replacing Z_k by its conditional expectation given this partition only decreases each variance (law of total variance). Its corresponding chi-square excess is the same posterior expression with q cells and tends to q-1. If the observer law is not finitely atomic, such partitions exist for arbitrarily large q, so the monotone G_k diverges. This completes the theorem.

## 2. A finite numerical two-anchor certificate, quantitatively

Take r=2 and k=1, and let the one-outside-vertex spoke card be F=(A_1j,A_2j) in {+1,-1}^2, where A is the signed skew adjacency. Set L=sum_F F_1 F_2 Z_1(F); its two-bank empirical readings agree almost surely. By weighted Cauchy-Schwarz,

    Var(L) <= G_1 Var(F_1 F_2) <= G_1.

This is a literal finite four-site diagonal read (two roots and two outsiders). No Borel threshold measurement is needed if numerical probabilities are already supplied. Let c=E L and eta=E L^2. For a finite signed skew n-card, eigenvalues of AA^t occur in nonzero pairs; odd n has a forced zero. Therefore tr((AA^t)^2)>=2(u^t AA^t u)^2 for any unit u. Take u=1/sqrt(n), divide by n^4, take expectations and Jensen, then let n tend to infinity. The normalized distinct-index trace converges to eta and the normalized all-ones quadratic form has expected value tending to c. So eta>=2c^2, hence eta<=2 Var(L)<=2 G_1. Combining with Euler's marked card estimate gives for every k-site labeled card H,

    |P(T[k]=H)-2^(-binom(k,2))| <= (1/2) binom(k,2) (2 G_1)^(1/4).

Here G_1 is specifically the TWO-root one-spoke statistic, not the unrooted one (which is identically zero). In particular G_1=0 iff the entire tournament law is iid fair. The converse holds because the distinct spoke banks have independent fair edges. This strengthens the preceding P5 threshold argument by an explicit finite numeric error bound. One-root rotationally invariant circular tournaments remain a hostile control. For example, the equal mixture of fair iid and iid-rank transitive tournament laws has unrooted G_2=0 and G_3=1/7: cyclic-triple probabilities are 1/4 and 0, respectively, so the mixture's cyclic marginal is 1/8 and variance of that marginal conditional on component is 1/64. The two component laws give G_k increasing to 1.

## 3. Uniform regular and near-regular sequences have a unique fair limit

The finite balanced-bank P5 property is a support statement; it need not give exact numerical independence. But for the UNIFORM regular model on n=2m+1 and uniform near-regular model on 2m vertices, every subsequential infinite vertex-exchangeable limit is fair iid, and therefore satisfies P5. This is stronger than an informal parity comparison; no exact projective consistency is asserted.

Elementary near-full count of regular boards: under uniform independent edges let d(v) be the outdegree and S=sum_v |d(v)-m|. E S <= n sqrt(n-1)/2 by Cauchy-Schwarz on the binomial degree, so at least half the boards have S <= n sqrt(n-1). Every such board can be repaired to regularity by at most S named arc reversals. Pick a high-score u and low-score v. If u->v, reverse that arc. Otherwise there is a directed 2-path u->w->v: if not, every out-neighbor of u would also be an out-neighbor of v, and v also beats u, contradicting d(u)>d(v). Reverse the whole path. This decreases d(u) by 1, increases d(v) by 1, preserves all other scores, and decreases S by 2. Repetition terminates and uses at most S arc changes. Fix a deterministic choice rule. Each regular target has at most sum_{j<=floor(n sqrt(n-1))} binom(binomial(n,2),j) possible preimages in this repair domain. Thus

    P_iid(regular) >= exp[-O(n^(3/2) log n)].

For every fixed k>=2, define Y_H(T) as the probability a uniformly chosen ordered k-tuple of distinct labels induces the labeled H. Under iid edges E Y_H=2^(-binom(k,2)). Changing one edge affects at most k(k-1)/(n(n-1)) of its summands. The bounded differences inequality gives

    P_iid(|Y_H-E Y_H|>epsilon) <= 2 exp[-4 epsilon^2 n(n-1)/(k^2(k-1)^2)].

Conditioning on regularity divides this bound by at most exp[O(n^(3/2) log n)], which is lower order in the exponent for fixed epsilon. Hence under uniform regularity Y_H tends in probability and expectation to its fair value; indeed error O_k(n^(-1/4) sqrt(log n)) follows by taking epsilon that large with a sufficient constant. By exchangeability E Y_H is the probability of the actual first named k-card. Every fixed finite marginal therefore converges to its fair value.

For even n=2m, deleting a prescribed single vertex from a regular tournament of order 2m+1 is a bijection onto near-regular tournaments (outdegrees m or m-1); each degree uniquely prescribes the apex arc. Uniformity is preserved by the bijection, and any fixed k-card avoiding that mark has exactly the same marginal in the two finite models. Thus the same limit and rate hold at even orders. This proves convergence of both finite uniform sequences, regardless of exact finite P5 correlations. Nonuniform connected or exchangeable regular-board sequences, such as rotations of a fixed carousel, can have nonfair limits; no assertion about those follows.

Archive context: [odd/even rooted repair mechanisms](https://github.com/eliottcassidy2000/math/commit/53f3f54f98020b18fe1d6d462ac84a2445b58061), [latent pentagon correlation envelope](https://github.com/eliottcassidy2000/math/commit/1b34a90cc89357fb0dc7980aa2e3598b01144aff), and [conditional ternary Hamilton fluctuations](https://github.com/eliottcassidy2000/math/commit/faee76fbf39feb5c92d3d079e826f614501043f2) motivate retaining a marked conditional observable rather than a bare finite count. These are structural parallels, not premises of the proofs. Neither a Chan–Pak Hamilton-extremality statement nor a purely qualitative Borel representation theorem has been established here.
