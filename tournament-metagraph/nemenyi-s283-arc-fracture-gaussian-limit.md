# S283 — Gaussian macroscopic fracture of a bounded weighted core

Source [S283 separator heat flow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session283_grammar_20261112/metagraph/PROOF.md) proves the expectation at time tau/n. This note strengthens that to a typical trajectory law and a Gaussian one-time fluctuation theorem. It does not assert a full Markov quotient or uniform isomorphism-class sampling.

Let T_n be any labelled tournament with homogeneous-pair path forest of bounded component count b_n<=B. Each arc independently flips at rate 1. Fix tau>0. At time tau/n the core rank b'_n satisfies

    b'_n/n -> 1-exp(-2tau) in probability,
    (b'_n - n(1-exp(-2tau)))/sqrt(n) -> Normal(0,sigma_tau^2),

where
    sigma_tau^2 = exp(-2tau)+2exp(-3tau)-3exp(-4tau)+4tau exp(-4tau).

This is a distributional limit, not a claim here about convergence of the actual second moment of the full rank. The variance of the isolated-edge proxy below divided by n converges to the displayed constant.

**Proof.** Let G be the graph of arcs whose orientation at time tau/n differs from its initial orientation. Its edges are independent with probability p=(1-exp(-2tau/n))/2=tau/n+O(n^-2). Write F for the original homogeneous-pair forest (n-b_n edges, maximum degree2). Let Z count edges of F both of whose vertices are isolated in G.

Every such pair remains homogeneous. For an old homogeneous pair to survive without both vertices isolated, either its mutual arc flips or both exterior arcs to at least one common vertex flip. The probability of these alternatives is bounded by p+(n-2)p^2=O(1/n). Summed over F this is O(1). The expected number of NEW homogeneous pairs is O(1): the S283 separator polynomial gives e_1=O(n) for bounded core rank and sum e_d=O(n^2); a pair of initial separation d>0 has probability q^d(1-q)^(n-2-d) to become homogeneous, with q=2p(1-p)=O(1/n). Consequently n-b'_n=Z+R where R>=0 and E R=O(1), uniformly in the allowed source. Markov's inequality makes R/sqrt(n) vanish in probability.

For any collection of marked vertices of size j the probability that all are isolated is
    P_j=(1-p)^(jn-j(j+1)/2).
Let m=|E(F)|=n-O(1) and J be the number of unordered edge pairs of F sharing a vertex; since F is a path forest with O(1) components, J=n-O(1). Direct pair covariance gives
    E Z=m P_2,
    Var Z=m(P_2-P_2^2)+2J(P_3-P_2^2)
                        +2(binomial(m,2)-J)(P_4-P_2^2).
Here P_j -> exp(-j tau) and n(P_4-P_2^2)->4tau exp(-4tau), since their exponents differ by four. This proves the variance formula for Z and E Z=n exp(-2tau)+O(1). The displayed positive term is from disjoint named edge pairs: treating their isolation events as independent would lose it.

**All higher cumulants.** Fix r>=2 and an ordered r-tuple of edges of F, allowing repetitions. Split their union into c vertex-overlap components. The joint cumulant of their isolation indicators is O_r(n^(-(c-1))). Here is an explicit connectedness proof. Give each unordered pair of distinct vertices from different overlap components its own formal parameter z_xy. For a block of a partition of the r labels, its joint isolation moment factors into the within-component moments times product(1+z_xy) over cross-component vertex pairs present in that block; at the actual value z_xy=(1-p)^(-1)-1 this is exactly P_j above (the within-component factors counted that absent graph edge twice). The cumulant is the finite partition sum with coefficients (|partition|-1)!(-1)^(|partition|-1), hence a polynomial of bounded degree in these parameters with coefficients bounded solely by r. If all parameters crossing any fixed component bipartition are set to zero, every moment factors across that cut, so the joint cumulant vanishes, by the cumulant identity for independent families (equivalently expand the logarithm of the joint moment-generating series). Therefore every nonzero monomial must use cross pairs joining the c components into a connected graph. Its degree is at least c-1. Substitution z_xy=O(1/n) proves the stated estimate, including repeated marks.

For fixed r,c there are O_r(n^c) choices of edge tuple with c overlap components, since a connected set of at most r edges in a path forest is determined by one anchor and a bounded local pattern. Summing the joint cumulants gives cumulant_r(Z)=O_r(n). After centering and dividing by sqrt(n), all cumulants of order r>=3 tend to zero, the variance tends to sigma_tau^2>0, and the first cumulant is zero. Via moment-cumulant inversion every fixed moment converges to the Gaussian moment; the Gaussian law is moment-determinate, so these normalized variables converge in distribution. Tightness follows from the bounded variance. Finally subtract n-b'_n=Z+R and apply the probability error estimate; the sign does not change the centered Gaussian law. This proves both statements.

Roots: the archival Krawtchouk separator cube, the one-step four-vertex arc fracture, and the Rule90 sparse defect light-cone view. The recent fixed-Hamilton-frame triangle Gaussian similarly requires overlap terms; our O(n) additional variance specifically comes from disjoint old edges coupled by a shared possible flip. The exact difference between labelled Poissonized dynamics and uniform classes is retained.
