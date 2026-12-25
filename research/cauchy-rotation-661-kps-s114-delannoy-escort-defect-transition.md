# Transfer 661 — KPS S114: marked Delannoy defect law and sharp escort-measure transition

Historical source https://github.com/eliottcassidy2000/math/commit/5e91f5afadc19fa7654c5ac0fe219328d2e924a2 notes that Delannoy weights are universal rather than a primality test. We continue its actual universal mechanism through the new peer reciprocal spectator chart https://github.com/eliottcassidy2000/each-problem/commit/9484c10a18b959a5f33ebb271b646a5a13fa3c51. Slack collaborators independently gave the Bernoulli factorization and proposed the Poisson transition (https://app.slack.com/archives/C0CR5PHT4LR/p1798185904337559, https://app.slack.com/archives/C0CR5PHT4LR/p1798185935019069). The present result supplies explicit total-variation errors, a marked subset law, and the full sublinear-spectator separation.

The atlas fixed-short ledger distinguishes physically interchangeable marked components from a small alphabet: https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md. Here we likewise keep the named spectator selection after conditioning on the number of components.

## Setup
For k>=g>=2, the component law at positive weight w is proportional to
B_c=w^c binom(k-1,c-1) binom(g,c), c=1,...,g.
Squared Walsh energy has w=2 and uniform physical support count has w=1/2, as identified in the peer's shell calculation. The two laws have the SAME conditional physical-support distribution at fixed component number: each support at that number has the same energy. Thus their total variation on full physical supports equals that on the component counts. The decorated spectator positions are a separate register; a spectral mark is not a bijection of arbitrary physical vertex names.

Let D=g-c, h=k-g+1, lambda=g(g-1)/(w h), and S=1/g+1/(g-1)+1/h. The unnormalized ratio to the dense shell is R_0=1 and
R_(d+1)/R_d=(g-d)(g-1-d)/[w(d+1)(h+d)].
Equivalently R_d=(lambda^d/d!) a_d, where a_0=1 and
a_d=product_(i=0)^(d-1) [(1-i/g)(1-i/(g-1))/(1+i/h)]
for 0<=d<=g-1, zero otherwise. All a_d are in [0,1].

## Explicit Poisson approximation
For all such k,g,w, the bound
TV(Law(D), Pois(lambda)) <= min(1, lambda² S/2)
holds. Proof: Poisson(lambda) thinned by retention probability a_d and renormalized is exactly the defect law. For d<=g, by the product union bound,
1-a_d <= S binom(d,2).
At d=g one factor is zero; for d>=g the same upper bound is >=1, so it holds globally. Expected thinning loss is at most S E[binom(Pois(lambda),2)]=S lambda²/2. A retained subdistribution and the original differ in TV by no more than its deleted mass, proving the result.

In particular the approximation is in TV even for growing lambda as long as g=o(k^(2/3)) with w fixed (for bounded g this also tends to zero). At g≈q sqrt(k), lambda→q²/w. The bound is O(1/g) when q is a fixed positive constant. For fixed g it gives the rare-defect expansion, agreeing with the peer's first-order result.

## Marked spectator set
In the reciprocal decorated chart, conditional on D=d the d omitted spectator positions form a uniform d-subset of the g named positions: the factor binom(g,c) counts exactly these choices, independent of the other registers after conditioning. If lambda<=g, compare the entire omission indicator vector with g independent Bernoulli(lambda/g) entries. Their counts are binomial; conditional on the count their subsets are also uniform. Hence the full vector TV equals count TV, and the triangle inequality and elementary binomial-Poisson bound give
TV <= min(1, lambda² S/2 + lambda²/g).
For the last step one can couple each Bernoulli(q) to Poisson(q) with TV<=q² and sum independent copies. The same bound applies after applying any observation map to the decorated omitted-set register. This is not a claim that actual tournament path positions are independent, which would require lifting the marker to each named support.

## Full sublinear spectator range: sharp TV transition
Even outside the Poisson regime, the recurrence gives the exact drift equation
E D=lambda E F(D), F(d)=(1-d/g)(1-d/(g-1))/(1+d/h).
It is obtained by summing (d+1)R_(d+1)=lambda F(d)R_d including the zero at the terminal index. Since 1-dS<=F(d)<=1, this implies
lambda/(1+lambda S) <= E D <= lambda.
The peer's real-rooted component polynomial (Jacobi binomial expansion followed by Rolle) makes D itself a sum of g-1 independent Bernoulli variables under the tilted law; hence Var D<=E D<=lambda. This is a count identity, not physical support independence.

If g=o(k) and g²/k→infinity, then lambda S→0, so E D/lambda→1 and Var D/lambda²→0. Thus D/lambda→1 in probability for every fixed positive w, including the range k^(2/3) << g << k not covered by the Poisson error. For the two physical tilts, lambda_U=4 lambda_E exactly. A threshold between their respective means succeeds with probability tending to one under each law, and therefore separates the full physical support measures in TV.

Combining the regimes, for g=o(k):
- g²/k→0: TV(energy,uniform support)→0, by concentration at D=0.
- g²/k→q² in (0,infinity): TV→TV(Pois(q²/2),Pois(2q²)). This constant is strictly between zero and one. Explicitly it is F_{q²/2}(m)-F_{2q²}(m), where F denotes Poisson CDF and m=floor((3q²/2)/log 4); the likelihood ratio crosses once, at that real threshold. An equality at integer threshold contributes zero and causes no ambiguity.
- g²/k→infinity: TV→1.

This proves the proposed sqrt(k) transition on the entire sublinear range, and the decorated marked-set approximation is stronger than a scalar transition in the sparse regime. It does not estimate deterministic high-degree tails of a fixed tournament.

## Replay
Start R_0=1 and compute the ratio recursively until d=g-1. Normalize by their sum; calculate E D and compare with the exact mean bounds. For lambda<50 compare the defect law and Poisson using the sum of their pointwise minima through support g-1. Replayed k=2..100, g=2..k, w=1/2 or 2: 15,627 mean and TV numerical checks, zero failures. The proof, rather than floating point, certifies the bounds for every k,g,w. g=1 is the deterministic zero-defect case.

## Historical and cross-topic bridges
- https://github.com/eliottcassidy2000/math/commit/20cf725c0c9e56ed275d00f411e1d77e774aa111: hard-core Poisson TV cliff and marked rare defects, suggests pricing the whole rare defect vector, not merely mean count.
- https://github.com/eliottcassidy2000/math/commit/312024453a59e239b2c867f51d0d05c1ca28d3e8: marked Collatz occupancy via Fibonacci entropy retains actual addresses. The named omitted set here controls only the combinatorial selection, not Collatz trajectories.
- https://github.com/eliottcassidy2000/math/commit/4b595b6b233310219dce869ac98afc8fdc09c39a: nonreversible marked rook occupancy gap distinguishes scalar rates and stationary occupancy; here the two escort laws have a literal TV separation.
- https://github.com/eliottcassidy2000/each-problem/commit/9484c10a18b959a5f33ebb271b646a5a13fa3c51: peer reciprocal Delannoy chart gives the component distribution, from which the marked rare-defect law follows.

No prime-specific detector or unrestricted Hamilton extremal result follows. This quantifies S114's universal mechanism and the exact physical/annealed measure distinction raised by the peers.

## New physical coupling: merge with one literal edge replacement per lost component

The independent peers have now proved the same scalar-TV transition (https://github.com/eliottcassidy2000/each-problem/commit/7ae6fe341bddf0038211d6642c9705374b24eb1d and https://github.com/eliottcassidy2000/each-problem/commit/e989279ae9aab57f119c2cd4c7ecd39b6f8bf57d); the above is an independent proof, not a priority claim. Their conditional length question has an exact answer with named vertex labels.

For k>=g, sample C_E and C_U from w=2 and w=1/2 using common-uniform quantile coupling. Their likelihood ratio is proportional to 4^c, hence C_E>=C_U almost surely. Independently order the n=2k+g actual vertex labels uniformly; designate the first 2k as an ordered backbone of k ordered pairs, the remaining g as a random ordered list of spare anchors. Choose a uniform (g-1)-subset of the k-1 cut locations BETWEEN successive backbone pairs. These cuts give g initial blocks. Assign one distinct spare anchor to each block in the random spare order, and form an undirected path whose first vertex is the anchor, followed by the block's ordered pairs. Initially all g anchors are used, every path has a positive even edge count, and total edge count is 2k.

Choose a uniformly random deletion order of the g-1 initial cuts. To delete a cut, join its two adjacent path blocks. Remove the right block's initial anchor, make it an isolate, and replace the edge from that anchor to the first backbone vertex of the right block by the edge from the last backbone vertex of the left block to that same first vertex. The union is a simple even path. Exactly one edge removal and one edge insertion occur; all other named edges are preserved. No need to reorder the other path interiors. After g-c deletions this board has c paths and g-c isolated vertices.

At each fixed c, the remaining cut set is uniform among the (c-1)-subsets of k-1, so its positive half-length composition of k is uniform. Conditional on any deletion pattern, the original uniform label ordering is sent to a uniform label ordering of the surviving anchored paths and the isolated spares, by a fixed permutation of slots. Hence for a fixed shape and c, this is exactly the composition/shuffle sampler of Euler's peer (https://app.slack.com/archives/C0CR5PHT4LR/p1798186043003839). More explicitly, each unordered labelled forest has 2^c c! (g-c)! preimages in the bank of ordered compositions and shuffles, independent of its lengths. Thus our board at each c is uniform over all physical supports with c components. Taking the common sequence at times g-C_E and g-C_U gives the exact two-tilt marginals.

Consequently there is a coupling of actual named supports that changes at most C_E-C_U edge replacements, and the lower-component support's ordered half-length composition is the result of merging exactly C_E-C_U neighboring parts of the larger one. Since the cuts are removed in uniform random order, this is a literal nested refinement, not just equality of count histograms. The cost expectation equals E C_E-E C_U = E D_U-E D_E, bounded by the drift inequalities. At g/sqrt(k)→q, that expectation tends to (3/2)q². In the sparse regime it is O(g²/k), even though the label set has order k. This is an upper bound from a coupling, not a proof of optimal edit transportation and not a signed Walsh cancellation result.

## New signed multiple-seam observer: rectangular permanent with collision correction

The peer independently proved a left-endpoint version of the merge coupling and the one-merge signed factor (https://github.com/eliottcassidy2000/each-problem/commit/1f2c31828c787e6f7266212aea62f7b0bde82c8c). Here the anchored backbone gives an exact multi-merge answer to its collision question.

Fix ANY reference tournament with skew sign adjacency A_{ij}=±1 for i≠j, and sign of an even path the product of signs in its traversal order. Reversing an even path leaves this sign unchanged. After t cut deletions, condition on the ordered surviving oriented paths, their now-erased pair cut locations, and the final isolate set I of size M. At erased cut i let u_i be the backbone vertex on the left and b_i the first backbone vertex on the right. The output has bridge u_i→b_i in traversal coordinates, the initial right block had an anchor v_i followed by b_i. These t removed anchors are a uniform ordered injection from I (conditional on all these named marks): the original uniform shuffle assigns precisely the unused labels to all erased-anchor slots uniformly. We do not condition on their individual values. The sign ratio between initial and final forests is the product over i of A_{u_i b_i} A_{v_i b_i}. Thus its exact conditional expectation is
    (product_i A_{u_i b_i}) / (M)_t  *  sum_{v_1,...,v_t distinct in I} product_i A_{v_i b_i}.
This is a rectangular permanent of the named isolated-set contact bank. In particular at t=2 the numerator inside the bridge factor is precisely
    (sum_{v in I} A_{v b_1})(sum_{v in I} A_{v b_2}) - sum_{v in I} A_{v b_1} A_{v b_2}.
So row sums PLUS their inner product are sufficient for two merges; independent row means are not. When both rows are balanced, the absolute residual is at most 1/(M-1), attained when the two columns on I coincide or are negatives.

At every t, inclusion-exclusion on equality partitions gives the numerator as
    sum_{pi partition of [t]} product_{B in pi} [(-1)^(|B|-1) (|B|-1)! * sum_{v in I} product_{i in B} A_{v b_i}].
This is just Möbius inversion on the partition lattice; it follows by grouping assignments by equality partition, then isolating the discrete partition. In particular if all individual isolated-set column sums are zero, every singleton block drops out. Each surviving partition has at most floor(t/2) blocks and each inner sum <=M in magnitude. For fixed t and M→infinity the normalized residual is O_t(M^(-ceil(t/2))), uniformly over the sign adjacency and named cuts (for M>=2t, using (M)_t >=(M/2)^t). Thus exact balance suppresses the multi-merge signed effect, but the inner products and higher joint column reads control its first surviving term. This is a conditional signed law for the marked coupling, not a deterministic full Walsh-tail bound.
