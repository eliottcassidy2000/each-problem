# S297: projected distance shells forget a positive return channel

Source: [March 24 S297 multi-tile flip hierarchy](https://github.com/eliottcassidy2000/math/commit/233d7536cf851b9db7a59da677fd118968f96237). The cube's exact-distance operators form a commuting Hamming association scheme. Their tournament-class compressions do not, even on four vertices. More strongly, the stationary projected process itself is not Markov, with a quantified return-time discrepancy.

Use the M=binom(n−1,2) free bits of the pinned chart, uniform measure, and Q_j the normalized operator changing a uniformly chosen j-element coordinate subset. Write Π for the orthogonal projection onto functions constant on ordinary tournament classes or converse-merged classes. Let R_j=ΠQ_jΠ restricted to that subspace. These are the weighted class-shell walks, not uniform simple-neighbor walks. Each is reversible under chart-size-biased stationarity.

## Positive two-step memory defect

In the cube Q_1²=I/M+(M−1)Q_2/M. Define
`D=ΠQ_1(I−Π)Q_1Π.`
Then D is positive semidefinite, since its quadratic form is the squared norm of (I−Π)Q_1Πf. The exact class identity is
`(M−1)R_2 = M R_1² − I + M D.`
The defect vanishes iff the class partition is strongly lumpable for Q_1. More generally, ΠQ_1^sΠ is the actual s-step stationary conditional kernel, while R_1^s resamples the hidden representative at each step. These must not be identified. Even though Q_j satisfy Krawtchouk recurrence identities, compression introduces these missing channels.

## Transitive two-step return

Let o be the unique transitive pinned chart state. The actual two-step return conditional on class o under the projected process is exactly 1/M, because the second physical bit must repeat the first. On the other hand, the resampling chain has
`R_1²(o,o) = M^−2 Σ_{d=2}^{n−1} (n−d)/f_d,`
where f_2=1 and f_d=1+2^(d−1) for d≥3.

Proof: a one-flip neighbor of o reverses the arc of span d, forming a strongly connected interval of d+1 vertices with transitive singleton SCCs on either side. The interval is strongly connected because the increasing spine plus the reversed extreme edge is a cycle spanning it. Distinct span or placement is distinguished by the SCC order and sizes, so each class reached by one flip occurs from exactly one such flip. Its pinned fiber count equals H/|Aut|. The triangle has H=3, |Aut|=3. For d≥3 the Hamilton count is 1+2^(d−1) by splitting the internal vertices of the interval across the reversed step ([S296 proof](https://github.com/eliottcassidy2000/each-problem/commit/b284f627807c073311034cccfc3d1e7963c12e77)). The core is rigid: its score classes are singletons except the two endpoint-pairs with equal scores, each carrying a directed arc, so neither pair may swap. The ordered singleton SCCs create no extra automorphisms or paths. Thus f_d is as asserted. The reverse class-transition probability from that fiber to o is exactly 1/(Mf_d). Multiply by 1/M and sum the n−d placements.

The formula is unchanged by converse merging. Each core is self-converse by reflection; reversing the SCC order exchanges left and right placements. A paired class has twice the fiber and two outgoing chart neighbors from o, so its contribution is 2²/(2f_d)=2/f_d, exactly the sum of the two separate contributions. A centered class is unchanged.

For every n≥4 some d≥3 exists and f_d>1. Hence R_1²(o,o)<1/M. In particular the stationary process C(X_t) itself is *not* Markov, not merely nonlumpable from arbitrary starts. This strengthens [S295](https://github.com/eliottcassidy2000/each-problem/commit/61b7d3fbcb40cefeb0f5c7da0a0ccacac121402f). Explicitly
`D(o,o)=1/M−M^−2 Σ (n−d)/f_d.`
With c=1+Σ_{d≥3}(1+2^(d−1))⁻¹, the sum is cn−O(1), because Σ d/f_d converges. Thus the resampled return divided by real return is asymptotic to 2c/n. The relative loss tends to one even though the individual probabilities tend to zero. This is a marked return phenomenon, not a claim about the total variation between the two chains from customary starting distributions.

## Noncommutation at the smallest nontrivial merged size

At n=4, M=3, class labels in H order 1,3,5 after converse merging have fibers 1,2,5. The symmetric directed chart-pair weights are
```
W1 = [[0,2,1],[2,0,4],[1,4,10]]
W2 = [[0,0,3],[0,2,4],[3,4,8]]
```
Normalize each row by 3 times its fiber. Then (R_1 R_2−R_2 R_1)_{o,H=3}=2/45. Direct replay uses the eight free-bit words: masks 0,1,2,3,4,5,6,7 are in H classes 1,3,5,5,3,5,5,5. Count all pairs at Hamming distance one/two to recover both matrices. Thus even the smallest nontrivial compressed scheme lacks a common spectral basis for its shells. This refutes any claim that the aggregated distance-k operator is obtained by evaluating the corresponding Krawtchouk polynomial in the single-step class matrix.

The archive's actual shell-support construction is valid: exact distance k produces the literal distance-k edge support and cumulative support becomes complete by M. This proof concerns weights and hidden-state transport, not the unknown exact all-order saturation index of cumulative support. It connects the [fiber-profile Jaccard theorem](https://github.com/eliottcassidy2000/each-problem/commit/6bb9169f728740a957a8d153bd116794ab514757), the [strict compressed gap](https://github.com/eliottcassidy2000/each-problem/commit/61b7d3fbcb40cefeb0f5c7da0a0ccacac121402f), and the named [antipode repair count](https://github.com/eliottcassidy2000/each-problem/commit/61539b048bdf7ed2fb7353dd0cf4257708129f98).

Independent proof review checked the return asymptotic, converse multiplicities, compression identity and both order-four matrices.
