# Transfer 259/5415 — S67: random weighted-core profile, Poisson clone thresholds and lattice extreme law

**PROVED, conditional on fixed core order as the sampling stratum (not a conjectural hypothesis).** S67's canonical weighted-core classification and uniform rigid-core count imply a stronger *distributional approximation*, uniform over all n≥q: a uniformly chosen ordinary tournament class of order n with core order q has, up to total variation O(q³2^(−q)), the same transitive-module size multiset as a uniform weak composition of d=n−q into q excess coordinates. The same conclusion holds for uniformly labelled tournaments conditioned on core order q.

In particular for fixed integer j≥2 and d∼c q^(1−1/j), c>0, the number of canonical modules of size at least j+1 converges to Poisson(c^j). Every such module has size exactly j+1 with probability tending to one. This exhibits the sharp square-root onset for triples (j=2), q^(2/3) onset for four-vertex modules, and all higher finite thresholds. Dense surplus instead gives a lattice extreme-value law. These are distributions within a specified family stratum, not a scalar recurrence for all tournament counts.

## 1. Inherited exact source and uniform TV refinement

The [S67 audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session67_metagraph_enumeration_information_20261026/session67-cycle-audit/CORE_TRIANGLE_AUDIT.md) proves that if a_q is the ordinary class count and R_q the rigid pair-free core count then
δ_q=1−R_q/a_q=O(q³2^(−q)).
Every rigid q-core has exactly C=binom(n−1,q−1) distinct weighted classes; arbitrary cores have at most C. Thus the fraction of the fixed-q ordinary stratum whose core is not rigid is at most
(a_q−R_q)C/(R_q C)=δ_q/(1−δ_q).
Conditional on a rigid core the weights are uniform positive compositions and the core is uniform rigid pair-free, independent of that composition. Choose a fixed labelled representative for each such core so the named size coordinates make sense. For the size multiset no representative convention is needed. By conditioning, the TV distance from the composition model is at most δ_q/(1−δ_q), uniformly in d.

For labelled sampling, the number of labelings of each weighted class is n!/|Aut(T)|. A rigid core yields a rigid tournament (transitive blocks are rigid and parent action is trivial). Hence every class in the good stratum has exactly n! labelings, and all bad classes have at most n! each. The same bound and conditional distribution apply. We do not assert that the unconditioned class and labelled measures coincide.

## 2. Exact composition law and sparse threshold

For a uniform weak composition e_1+...+e_q=d, let X_j=# {i:e_i≥j}. For a named set of r distinct nodes, subtract j from each of those r coordinates; the remaining compositions have total d−rj. Thus factorial moments are exactly
E[(X_j)_r] = (q)_r * binom(q+d−rj−1,q−1)/binom(q+d−1,q−1)
             = (q)_r (d)_(rj)/(q+d−1)_(rj),
where (x)_a denotes the falling factorial and negative surplus or r>q gives zero.

For fixed j≥2:
- If d=o(q^(1−1/j)), E X_j→0 by the displayed formula, so no such module with high probability.
- If d∼c q^(1−1/j), every fixed factorial moment tends to c^(jr). The factorial-moment characterization of the Poisson law gives X_j⇒Pois(c^j). Also E X_(j+1)→0, so the new size appears with no larger modules in the limit.
- If q^(1−1/j)=o(d) and d=o(q), the mean grows like d^j/q^(j−1); E[(X_j)_2]/(E X_j)^2→1. Hence X_j/(E X_j)→1 in probability.
- If d/q is bounded below by a positive constant, for fixed j the mean is Θ(q), and the same second moment ratio tends to one (including d/q→∞); the missing-size event again tends to zero.

The TV theorem transfers the distribution statements, including the probability that no larger module occurs, to each actual tournament sampling stratum. It does not transfer unbounded raw moments by TV alone, so the moment identities are stated for the composition model.

For d=o(√q), all nonzero excesses are exactly 1 with high probability. The exact composition probability is binom(q,d)/binom(q+d−1,d) when d≤q. At d∼c√q this tends to exp(−c²), agreeing with the zero-mass of Pois(c²).

## 3. Dense surplus and the largest block

If d/q→λ∈(0,∞), put ρ_q=d/(q+d−1), ρ=λ/(1+λ). A fixed finite set of named excess coordinates converges jointly to independent geometric variables with tail Pr(e≥j)=ρ^j: the same subtraction bijection gives every joint upper-tail probability with distinct coordinates and possibly unequal thresholds. From the one- and two-coordinate limits, the empirical module-size frequencies converge in probability to Pr(e=j)=(1−ρ)ρ^j.

For a threshold j=j(q)=O(log q) with qρ_q^j→τ∈(0,∞), the exact factorial moment expression gives for fixed r
E[(X_j)_r] = (q)_r ρ_q^(rj) (1+O((rj)^2/q)) → τ^r.
Thus X_j⇒Pois(τ), and for maximum module size M=1+max e_i,
Pr(M≤j)=Pr(X_j=0)→exp(−τ).
This is a lattice extreme-value statement along threshold subsequences, not a continuous Gumbel limit without phase. The full marked composition and these probability limits retain the size profile; neither Hamilton-count correlations nor perfection of the carrier can be inferred from the profile.

## 4. Finite exact controls

Enumerated every weak composition for 1≤q≤7, 0≤d≤9: 70 cases and 19,447 vectors. For each, checked j=1,...,5 and r=1,...,4 against the factorial moment numerator above, 1,400 exact integer identities. The asymptotic transfer rests on the inherited uniform rigid-core estimate and the explicit TV argument, not these finite checks.

## Three archive lenses and an actual peer contrast

- [Canonical weighted core and core-deficit law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session67_metagraph_enumeration_information_20261026/session67-metagraph/REPORT.md): rigid core mass upgrades an enumeration to sampling.
- [Future-symmetry alignment](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session67_metagraph_enumeration_information_20261026/session67-recursion/REPORT.md): uniform weight vectors still carry named future alignment, so sizes must not be averaged away before an extension operator.
- [Relation-first entropy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session67_metagraph_enumeration_information_20261026/session67-information/INFORMATION_INTRANSITIVITY_RECOVERY.md): source distribution is explicit; class and labelled sampling require separate proof.
- Peer [marked deletion-deck obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8484a8ff02622448af131fbc7a378ec8be1518c2) is a useful contrast: even at fixed named scores and total H, local properties survive as physically marked data. Our asymptotic is only on clone sizes and cannot recover that deck.

No uniform theorem about Gilbreath, Collatz, or A000568 computation time follows.
