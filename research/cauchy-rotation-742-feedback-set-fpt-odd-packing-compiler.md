# S90ai transfer 742: exact fixed-parameter odd-cycle packing compiler

Source [S90ai](https://github.com/eliottcassidy2000/math/commit/911b38b027a723149b8d81b229918bf500f65884) seeks concrete algorithmic improvements. The archived Brégman product of the original tournament outdegrees is not a Hamilton-path upper bound: a directed triangle has H=3 while every outdegree is one and the product equals one. A correctly applicable bound adjoins an auxiliary universal bidirected vertex (allowing both directed arcs only in this auxiliary digraph) and uses its adjacency permanent: each Hamilton path injects into a single cycle cover containing this vertex. Thus Brégman gives H≤(n!)^(1/n) ∏_i((d_i+1)!)^(1/(d_i+1)); this is an upper bound, not a permanent approximation guarantee.

We give instead an exact fixed-parameter algorithm computing the **entire odd-cycle packing polynomial** by feedback vertex set size k. This strengthens the [archive's transitive-core path encoding and upper bound](https://github.com/eliottcassidy2000/math/commit/26795157b20442c845add150e8e6833650e05995). It is not a general polynomial-time permanent or Hamilton algorithm.

## All Hamilton paths

Let F be a feedback vertex set of k specified vertices, with transitive complement C ordered increasingly so every core arc points forward. Enumerate the k! orders of F in an actual Hamilton path. Between and at the two ends are k+1 ordered slots for core vertices. Each core vertex must appear in exactly one slot; within the slot the order is forced increasing. A slot has left and right exceptions (when present); admissibility requires first core vertex to receive an edge from its left exception and last core vertex to send an edge to its right exception. An empty middle slot is allowed iff its two exceptions have the requisite edge; empty end slots are free.

Scan C in increasing order with a three-state register for each slot: 0 empty, 1 nonempty with current last core vertex failing its right gate, 2 nonempty with last passing. Assign the next vertex to any slot; if empty, require its left gate (unless absent); if already occupied it may always be appended, and replace the slot state by its new right-gate bit. At termination accept nonempty state 2 and empty states with their empty gate. If a right endpoint is absent every nonempty state passes. Count paths exactly in O(k! (k+1)3^(k+1) n) arithmetic operations and exponential-in-k memory, by a simple state-count DP. Every accepted word corresponds to exactly one Hamilton path and vice versa.

## Stronger: the full odd-cycle packing polynomial in fixed-parameter time

Let I_T(z)=sum_P z^{|P|}, P a family of pairwise vertex-disjoint simple directed odd cycles of length≥3. Every directed cycle uses at least one exception. Enumerate every subset E⊆F and every permutation pi of E, regarding its disjoint permutation cycles as the cyclic ordering of the exceptional vertices along the physical packed cycles. A singleton permutation cycle is permitted at this stage; it must later be completed by core vertices, not interpreted as a physical loop. For every exceptional vertex u create a slot between u and pi(u), including wrap slots. Each physical cycle traverses its slots in cyclic order. Core vertices used in a slot appear in increasing order, and every core vertex may instead be unused. The order of physical cycles and of cyclic starts need not be enumerated separately; permutation cycle decomposition is canonical.

Use the same three-state register per slot and one additional bit per permutation cycle recording parity of the number of assigned core vertices. Appending a core vertex to a slot toggles only its cycle's parity. Empty slot with u=pi(u) is disallowed (no self-loop), others require their actual arc. At termination require right gates and empty gates, and total length of each cycle odd. A singleton permutation cycle with odd total length must contain at least two core vertices due to the loop ban; a two-exception cycle with odd total length must contain at least one core vertex. Thus every accepted cycle has length ≥3. The empty E case contributes exactly one empty physical pack.

Each accepted assignment produces one distinct physical cycle family, and every physical family has unique E, induced successor permutation, and core-slot assignments. Thus add all valid assignments for a fixed pi to the coefficient z^{number of cycles of pi}. This computes I_T exactly, including all coefficients; the degree is at most k. Complexity O(e k! (k+1)6^k n) arithmetic operations, using sum_{s≤k} binom(k,s)s!≤e k!, 3^s slot states, ≤2^s cycle parity states, and ≤s+1 transitions per core vertex. Intermediate integers have polynomial bit-size in n (at most exponential in n log n objects; k≤n), so the algorithm is fixed-parameter tractable in ordinary bit complexity as well.

If no feedback set is supplied, branch on a directed cyclic triangle, deleting one of its three vertices. A tournament is transitive iff acyclic iff it has no directed 3-cycle, so the branching process finds a feedback set of size ≤k or certifies failure within O(3^k n³) simple operations. Once found, sort its complement by its acyclic order. This is the exact full-polynomial parameterization, not just the bound H≤k!(k+1)^(n−k). The known odd-cycle packing identity gives H(T)=I_T(2); it follows from the computed polynomial, without needing a separate Hamilton path DP. No inference that arbitrary tournaments admit small feedback sets.

## Replay

256 deterministic random boards with k=0,...,4 ordered exceptional sites and n≤8; force every core arc forward, all other arcs independently from a recorded pseudorandom bit stream. Enumerate all directed odd simple cycles by fixing their minimum vertex first; group by exact support. A brute subset recurrence either discards the minimum remaining vertex or places it in a directed cycle whose support is contained in the remaining vertices, multiplying by z and by the cycle multiplicity. It recovers the exact pack polynomial for every board independently of the slot transfer. Every coefficient agreed.

Pseudocode for implementing the slot transfer:

```
answer[0] = 1
for each nonempty subset E of exception vertices:
  for each permutation p of E:
    cycles = disjoint cycles of p
    slots = [(u,p(u),cycle_of(u)) for u in E]
    dp[all empty, all parity zero] = 1
    for v in core in increasing order:
      new_dp = dp  # skip v (a copy, not an alias)
      for (state,parity),weight in dp:
        for slot (a,b,h):
          if slot empty and a not-> v: continue
          next_state = state with slot set to 2 if v -> b else 1
          next_parity = parity xor bit(h)
          new_dp[next_state,next_parity] += weight
      dp = new_dp
    add counts with valid final gates and all physical parity odd
       to answer[number of cycles of p]
```

Three archive roots: [transitive core exact one-apex product](https://github.com/eliottcassidy2000/math/commit/26795157b20442c845add150e8e6833650e05995); [arbitrary-module ordered path-cover observable](https://github.com/eliottcassidy2000/math/commit/dfa36bb2cc52803625a5b4087db9a721299d1edf); [Hall tree decomposition and feedback sets](https://github.com/eliottcassidy2000/math/commit/b06b8ede5ec8bdcf8f8147871a726508aa580343). The [peer's weighted arbitrary-core return pack law](https://github.com/eliottcassidy2000/each-problem/commit/8296ea655b1ad0e49b6b7a634dcd71a41410b488) is a structural special construction, while this algorithm enumerates all successor permutations on the feedback set and retains the exact gates. No proof of unrestricted Chan–Pak, Collatz or permanent approximation.