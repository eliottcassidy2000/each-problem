# S18e transfer: exact mirror-transversal triangle law and sharp external stabilizer tail

Historical source [kind-pasteur S18e](https://github.com/eliottcassidy2000/math/commit/a0d23080d44c9118924cf599b7853e7f02d9bbc0) made an overstrong identification of all eight mirror-pair transversals with directed triangles in a six-site maximizing tournament. The full disjoint-pair count can be four, but the number of *mirror-transversal pairs* is more tightly constrained. We derive its complete formula and exact moments, then use the same dominant-endpoint chart to finish the tail estimate prompted by [Euler](https://app.slack.com/archives/C0CR5PHT4LR/p1798471304735519).

Fix an anti-involution J with r mirror pairs on 2r vertices. Ignore the internal pair arcs first. As in [Gauss's external chart](https://github.com/eliottcassidy2000/each-problem/commit/6cf160695c55619ab463c2c2c842fb6b3a49de23), between any two pairs exactly one pair possesses an endpoint beating both vertices of the other; the mate loses to both. Encode this by a directed quotient edge i→j in a tournament B plus a bit σ_ij indicating the dominant endpoint at the source. This data and the r internal arcs recover the full SC board. Under uniform compatible labeling the B arcs and the marks are independent fair bits. The results below concern this fixed-labeled involution model, not an unweighted isomorphism-class distribution.

## 1. Mirror-transversal triangles

Given three different mirror pairs, a transversal picks one endpoint of each. Its mirror complement is another transversal, and if one is cyclic the other is cyclic with reversed directed order. Let X be the number of these unordered mirror-complement cyclic pairs on the chosen three pairs.

* If the quotient triple is cyclic, each of its three edges is controlled by a different source endpoint. There are exactly two cyclic transversals: either all three chosen endpoints induce the quotient edge directions or all three reverse them. Hence X=1.
* If the quotient triple is transitive, its source has two outgoing dominant marks. When these agree the same source endpoint either beats both or loses to both, giving X=0. If they disagree, either choice of source endpoint determines the needed direction of the middle-to-last edge, hence fixes the middle endpoint while the last endpoint is free. There are four cyclic transversals, X=2.

Consequently at r=3 there can never be eight cyclic transversals: their maximum is four. The extra disjoint pairs in a six-site Hamilton maximizer must be counted as actual directed cycle pairs, not automatically mirror-transversal pairs.

Let d_i=outdeg_B(i), a_i count outgoing edges marked by the first endpoint and b_i=d_i−a_i by the other. The total mirror-transversal pairs across all triples satisfy the all-order identity

D=c₃(B)+2 Σ_i a_i b_i.

Here c₃(B) counts directed triangles. A transitive triple has a unique source, so each opposite-mark outgoing pair at that source is counted once. This proves the formula without any assumption of random orientations.

For a fixed B, the maximum over marks is attained precisely by splitting each row as evenly as possible. Using c₃(B)=binom(r,3)−Σ_i binom(d_i,2), we get

D_max(B)=binom(r,3)+Σ_i floor(d_i/2).

The global maximum is therefore

**binom(r,3)+floor(binom(r,2)/2).**

Indeed Σ_i floor(d_i/2)=[binom(r,2)−#{odd d_i}]/2. The smallest possible number of odd scores is 0 or 1 according to the parity of binom(r,2); every parity vector with the correct total parity is feasible, since reversing one edge toggles both its endpoint parities, so pair up the mismatch sites from an arbitrary tournament and reverse those disjoint edges. Choose balanced marks on the resulting B. Equality requires just these two conditions (balanced outgoing marks and minimum odd-score count). A transitive quotient and uniform outgoing marks give D=0.

For a random external chart the local X has law Pr(X=0,1,2)=(3/8,1/4,3/8). Its mean is 1 and variance 3/4. Distinct triples with disjoint edge sets are independent; triples sharing one edge have constant conditional mean 1 given that edge's orientation and mark, by vertex permutations and endpoint swaps of the fixed pair (which act transitively on the four possibilities for the shared marked edge and preserve X). Their remaining edge data are disjoint, so their covariance is zero too. Thus the **exact mean and variance** are

E D=binom(r,3), Var D=(3/4)binom(r,3).

These statements price only mirror-transversal triangles. General disjoint cycle pairs and total H involve additional supports.

## 2. Exact leading nontrivial projected stabilizer probability

Let the external chart group be the centralizer of J, acting on pair labels by a permutation π and on endpoints by swaps τ_i∈F₂. Write E_r for the event that the external stabilizer projects nontrivially to a permutation of B. Then

**Pr(E_r) ∼ binom(r,3) 2^(−4r+10).**

The exponent is the *marked* rate, not the earlier unmarked rate of −3r. This completes the remainder estimate from the peer's single-triple correction.

For any fixed nonidentity π projecting from a stabilizer, π is an automorphism of B, and its order is odd because a tournament has no nontrivial involutory automorphism. Let k be its moved support, c the number of nontrivial permutation cycles. Thus k=3 or k≥5 (4 cannot occur). All those cycles have odd length ≥3. Let M=k(r−k)+binom(k,2) be the number of unordered edges touching its moved support, and O the number of π-orbits of these edges. None of these edges is fixed by π: the only way to fix an unordered pair with moved sites is to swap the pair, impossible for odd order. Hence O≤M/3.

The probability that π preserves the quotient orientations is exactly 2^(−(M−O)): one arbitrary orientation per orbit determines the rest, with no endpoint swap inconsistencies because the order is odd.

Conditional on orientation preservation, the mark equalities for a lift are
σ_(πi,πj)=σ_ij+τ_i for each directed quotient edge i→j.
A fixed source with any outgoing edge must have τ_i=0: iterate around the odd orbit of that edge. A fixed sink permits either τ with no constraints, so it can be set to zero for the projection-event count. On each moved source cycle C the sum of its τ_i must be zero: an internal outgoing edge exists (the restriction to C is vertex-transitive under the cycle, nontrivial), and iterating on its orbit forces precisely the parity sum on C. Thus there are at most 2^(k−c) relevant lift swap vectors. For each such vector, the mark equations leave at most one mark choice per moved edge orbit, probability at most 2^(−(M−O)). Therefore

Pr(π lifts) ≤ 2^(k−c) 2^(−2(M−O)) ≤ 2^k 2^(−4M/3).

This bound includes the mark loss omitted from an orientation-only union bound. For k=5,6, M=kr−k(k+1)/2 and there are at most r^k candidate permutations, so their total is O(r^6 2^(−20r/3+O(1))), negligible relative to r³ 2^(−4r). For k≥7, M≥k(r−1)/2. Sum over all supports and permutations using ≤r^k choices: the geometric tail is O((2r)^7 2^(−14(r−1)/3)), also negligible. These estimates handle every higher support, even supports growing with r.

## 3. Exact rotating-triple event and overlap control

For a named triple of moved pairs, the quotient must be a directed three-cycle, probability 1/4. A specified three-cycle permutation and its inverse have the same lift-existence event.

The internal cycle marks determine the three source swap bits uniquely up to the irrelevant fixed sink flip: each source has one internal outgoing edge, which determines the difference to the next source mark under rotation, and the sum around the triple vanishes. No further cost for internal marks.

For each outside vertex, its three incident orientations must all be equal relative to the triple, probability 1/4. If it beats the triple, its τ is zero and all three outgoing marks must agree (probability 1/4). If it loses to the triple, the three source swaps are already determined by the internal cycle, and two relative mark equalities are imposed (probability 1/4). These independent edge packs give the exact event probability

p₃=(1/4)16^(−(r−3))=2^(−4r+10).

Distinct rotating triple supports cannot overlap. Each is a cyclic three-vertex module in the quotient (all exterior vertices see it uniformly). If they overlap in two points, the third point of one sees those two shared points in opposite directions, contradicting the other module. If they meet in one point, the two other vertices of one cyclic triple see the shared point oppositely; module uniformity forces any outside vertex in the other triple to see those two vertices oppositely, contradicting uniformity to that triple. Thus concurrent triple events are disjoint in vertex support; multiplying their lifts yields a stabilizer element moving six quotient sites. The probability of all such multiple events is negligible, even after correcting multiplicities: a chart can have at most floor(r/3) disjoint rotating triples, so the expected overcount in summing named triple events is bounded by r times the already negligible k=6 union bound.

It follows that the union of the named triple events has probability asymptotic to binom(r,3)p₃ and all other projected stabilizer events are negligible. This proves the stated asymptotic.

## 4. Full external stabilizer, unconditioned

The kernel consists exactly of independent swaps at sinks of B, hence at most one nonidentity swap, since there is at most one sink. Its nontriviality probability is exactly r·2^(−(r−1)). The intersection with the leading rotating event is negligible: any sink in a rotating triple is impossible (cyclic triple), and for an outside sink the edges to the r−4 other exterior pairs must all point into it. These edges are independent of the triple event, cost 2^(−(r−4)), and there are only O(r) sink choices. Higher-support projection events already contribute o(binomial leading term). Inclusion-exclusion gives

Pr(nontrivial external stabilizer)
= r·2^(−(r−1)) + binom(r,3) 2^(−4r+10)(1+o(1)).

This sharpens the unconditioned external correction. **No conditioning on sealing is made**; a separate quantitative bound on the exceptional sealing event would be needed to transfer the second term to actual metagraph components.

## Archive lenses

- [S576 circuit-to-gap functional](https://github.com/eliottcassidy2000/math/commit/271c34c3a7293af76bdfd77ba607e7c21b205425) retains named contributions rather than just a sign; the exact D identity separates cyclic quotient triples and opposite-mark pairs.
- [S29 coincidence spectrum](https://github.com/eliottcassidy2000/math/commit/1f58f54a9db21cc7bfb49d42d2d370bc84c70073) separates invariant mean from arithmetic correction; here the quotient orientation and relative mark equalities each impose a full orbit-deficit cost.
- [S4 integer spine rigidity](https://github.com/eliottcassidy2000/math/commit/fdb7df0962b66b8e49abaa590460b05080bde618) keeps a discrete residue obstruction through the limiting stage; our lift's cycle-sum parity distinguishes feasible marks from an unmarked quotient rotation.

Credit Gauss's dominant endpoint chart and Euler's corrected exact single-triple probability. The all-support tail bound and exact D-law are additional. Next test: estimate conditional sealing failure at the smaller 2^(−4r) scale, or directly prove a signed marked triple's effect on the actual Hamilton count. No general maximizer or Chan–Pak theorem.
