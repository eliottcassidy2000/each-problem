# Prime-power Hamilton rigidity at factorial orbit scale

Extends [Euler's random-partition packing bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798517388200909) and [the elementary linear-exponent certificate](https://github.com/eliottcassidy2000/each-problem/commit/fb88febcd67cc6a66a05ca67e07e02b6b9bae78a) using a standard stronger theorem. Cuckler, [Hamiltonian cycles in regular tournaments](https://www.cambridge.org/core/journals/combinatorics-probability-and-computing/article/abs/hamiltonian-cycles-in-regular-tournaments/5CB605A35014A30F60F740D74199D3E7), Combinatorics Probability and Computing 16 (2007), proves at least n!/(2+o(1))^n Hamilton cycles in every regular n-vertex tournament. This is a deduction from that established result, not a new Hamilton-cycle lower-bound theorem.

In fact, for any partition of tournament vertices into induced subtournaments T_i, we have
```
H(T) >= product_i H(T_i).
```
Elementary injection: merge two directed paths preserving both subsequence orders, by taking first the head which beats the other head, then recursively merging the remaining paths. The chosen head beats either possible next head (its own successor or the other head), so the resulting order is a directed path. Iterate pairwise merging. The original paths are recovered by projection onto the marked partition, proving injectivity. Equivalently the positive disjoint odd-cycle collection formula gives the same inequality.

If a subgroup G acts by automorphisms, its orbits are vertex-transitive induced tournaments and hence regular. Let their nontrivial sizes be s_i. A Hamilton cycle yields s_i distinct Hamilton paths by deleting its closing edge at each starting vertex; any path determines that cycle uniquely. Thus
```
H(T) >= product_i s_i * s_i!/(2+o(1))^(s_i).
```
The asymptotic error is uniform as the minimum s_i tends to infinity. In particular if H(T)=p^k, any nontrivial automorphism group is a p-group because its action on ordered Hamilton paths is free. Its nontrivial orbit sizes are p^(a_i) for positive integers a_i. Stirling gives
```
k >= sum_i a_i p^(a_i) - ((log(2e)+o(1))/log p) sum_i p^(a_i)
```
as p tends to infinity, uniformly even with varying multiplicities and orbit sizes. For fixed delta>0, every tournament with H=p^k and k<=(1-delta)p is rigid for all sufficiently large p. More generally k charges every orbit separately; a group with several p-orbits costs roughly p per orbit, and an orbit of size p^a costs roughly a*p^a. This improves the triangle-packing asymptotic without assuming the orbit is a module. The finite fourth-power bound still has value because this asymptotic does not specify the threshold p. No existence of nonrigid prime-power-height tournaments near the bound is asserted.
