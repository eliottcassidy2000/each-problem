# Binary geometric ladder, topology lattice, and an elliptic-rank collision criterion

2027-01-01. Exact finite geometry and a conditional arithmetic criterion, not an average-rank proof.

## 1. The actual petal ladder is a random two-point topology

Context: Heraclitus's [explicit petal bank](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798823516725459), extending [Lagrange's all-rates expansion](https://github.com/eliottcassidy2000/each-problem/commit/653e078e25447296ac8c81758eed4c64b8cd0ee8). For independent fair bits a,b,z_1,...,z_m, the forms z_i+a-b all belong to {0,1} iff either a=b or every z_i=b. Set y_i=z_i XOR b. The vector y is uniform and independent of (a,b). Give the two-point space F_2 the partition topology of the kernel of the linear map u -> (y_1 u,...,y_m u). This is indiscrete iff all y_i=0, otherwise discrete. The original petal criterion is literally that the two independent points a,b are topologically indistinguishable. Thus its probability is 1/2+2^(-m-1). This is a collision probability, not the expected dimension of a rank-one space after m marks.

## 2. All-dimensional, all-finite-field identity

Take V=F_q^r and independent uniform linear functionals l_i in V*. Let K_m=intersection_{i<=m} ker(l_i), with K_0=V. Give V the topology whose opens are unions of K_m cosets. Starting indiscrete, each mark refines the partition, with discrete topology reached almost surely for finite r: P(K_m != 0) <= (q^r-1)q^(-m) by a union bound over nonzero vectors.

For independent uniform u,v in V their difference is uniform. Conditional on K_m, indistinguishability has probability |K_m|/q^r. Conditional instead on u-v nonzero, each mark vanishes on it with probability 1/q, independently. Hence the exact annealed collision probability is

    C_{q,r,m} = q^(-r) + (1-q^(-r)) q^(-m).

This includes rank zero, m=0, and the original binary ladder r=1. The ternary cousin is 1/3+(2/3)3^(-m). Conditional on K_m the *negative logarithm* of the collision probability base q is r-dim K_m, not the collision probability itself. It recovers r in the fully resolved limit.

For arbitrary subspaces K,L, the corresponding partition topologies have join tau(K intersect L) and meet tau(K+L): a common open is invariant under translations by both K and L. Thus this is the order-dual subspace lattice, not merely an arbitrary collection of intermediate topologies. Already F_2^2 has the three intermediate line-kernel partitions of the nondistributive diamond M3.

## 3. Literal tournament lift and binary obstruction

The archived [reachability lattice](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/tournament-reachability-topology-complement-star-and-refinement-lifts.md) forbids an SCC of size two and lifts consecutive component mergers by corner reversals. Its [Chan--Pak sevenfold topology](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/chan-pak-sevenfold-topology.md) uses unions of SCCs (both forward and backward reachability opens), not merely suffix opens, for the actual discrete endpoint.

For any finite chain of subspaces of V, choose a basis adapted to the chain and lexicographically order the points with coordinates varying inside each kernel last. Every coset block is consecutive. For q>=3, all block sizes q^j are 1 or >=3. Starting with the transitive tournament, run the chain backwards (fine to coarse). To merge the consecutive SCCs in any nontrivial new block, reverse the arc from its first to its last vertex. The Hamilton spine stays fixed, the new block is strong, and the other blocks remain distinct because their interblock arcs still point forward. This gives a genuine arc-flip lift of every such partition chain, allowing several flips per stage. For q=2, the codimension-of-resolution step with dim K=1 has pair-sized blocks, which no tournament can realize as SCCs on the same vertex set. A binary chain omitting those stages can be lifted by the same construction. This is a precise binary/ternary distinction from the old discrete-to-indiscrete tournament work, rather than identifying the two different lattices.

## 4. Rank collision criterion, conditional on arithmetic data

For E/Q of Mordell--Weil rank R, take the canonical finite vector space V_E=E(Q)/(2E(Q)+E(Q)_tors), of dimension R over F_2 by Mordell--Weil. Abstract uniform dual probes have per-curve collision probability C_{2,R,m}. Under *any* finite ensemble of curves, writing expectation over the curves and probes,

    C_m = 2^(-m)+(1-2^(-m)) E[2^(-R)].

So the rank-one ladder has limit 1/2, but a half rank-zero/half rank-one ensemble has limit 3/4 and exact profile 3/4+2^(-m-2). The rank distribution and a collision probability are different observables.

Let epsilon=R mod 2, a=P(R>=2), and
    Delta=E[2^(-epsilon)-2^(-R)].
Because R-epsilon is nonnegative and even, Delta>=3a/8 (the least nonzero gap occurs at R=3). In particular the collision limit reaches its parity-constrained maximum iff every rank is 0 or 1. If M=E[5^R] is bounded, conditional Jensen on {R>=2} gives

    0 <= E[R]-E[epsilon] <= a log_5(M/a).

Use 0 log(M/0)=0. For any M>=e this upper bound is increasing in 0<=a<=1, so a<=min(1,8 Delta/3) gives an explicit bound in the collision defect. A weaker but sufficient square-root bound follows from Cauchy--Schwarz. The logarithmic order is unavoidable using only a bounded exponential moment and the defect: place mass a on even rank about log_5(1/a), and the remaining mass on ranks 0,1 with equal total parity mass. Then Delta is of order a, while the excess mean is of order a log(1/a).

For all rational elliptic curves ordered by the usual naive height, the actual [Bhargava--Shankar five-Selmer mean theorem](https://arxiv.org/abs/1312.7859) gives lim E|Sel_5(E)|=6. The Kummer injection gives 5^R<=|Sel_5(E)|, so the required uniform M bound is unconditional in this ensemble. Consequently, **conditional criterion**: if actual rank parity becomes balanced and the actual rank collision statistic E[2^(-R)] tends to 3/4, then E[R] tends to 1/2, with quantitative defect control above. Conversely the average rank tending to 1/2 together with balanced parity forces Delta->0, by E[R-epsilon]->0. For any fixed m>=1 the same criterion can be stated using the target C_m=3/4+2^(-m-2). In a family where these two limits are established (and an exponential rank moment is bounded), the result follows, without a separate moment convergence assumption.

This does NOT provide a way to sample the actual dual of V_E without knowing its rank. A new arithmetic input must supply equivalent coherent rank probes, or estimate the collision statistic directly and control parity. Replacing V_E by Sel_2/E[2] can introduce Tate--Shafarevich directions and generally changes the result. The genuine [Poonen--Rains model](https://arxiv.org/abs/1009.0287) uses discrete and compact open maximal isotropic subspaces, and the [Bhargava--Kane--Lenstra--Poonen--Rains model](https://arxiv.org/abs/1304.3971) separates Mordell--Weil rank and Sha in a p-primary exact sequence. Those are the better arithmetic carriers to investigate; the finite probe identity itself does not prove their conjectural equidistribution. Nor does it advance the all-integer square-plus-twice-prime conjecture unconditionally.

## Replay

65,528 explicit binary words (m=1..13) compared original petal acceptance with indistinguishability. For q=2,3,5 and r<=3, m<=4 with q^(rm)<=250000, 753 explicit difference/functional-annihilator counts across 56 parameter triples produced the identity above by exact integer powers and sums. The tournament lift and rank-defect bounds use the proofs above; no claim of Lean verification.
