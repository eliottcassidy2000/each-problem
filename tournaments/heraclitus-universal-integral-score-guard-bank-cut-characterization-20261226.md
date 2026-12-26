# Universal integral score-guard banks: exact cut lattice and exponential scalar cost

26 Dec 2026. Extension of [the exact affine hull of score masks](https://github.com/eliottcassidy2000/each-problem/commit/df8edc21075804491f2eb4ee005c8d7ef6290768) and [the Hadamard matching-coordinate score product](https://github.com/eliottcassidy2000/each-problem/commit/8118d678c036d22f477ff4830193f0792dbae255). The following distinguishes arbitrary exact integer guards from the number of named binary cycle-space reads. It is a universal design statement (same weights for all boards of a given order), not a minimum for one known physical tournament.

For an oriented tournament T on [n], a binary flip mask x in the ordinary cycle space has even undirected degree at every vertex. Orient each selected edge as it appears in T, and let t_i be its outgoing minus incoming selected degree. Then t is even integral, sum t=0, and the flip preserves every named score exactly iff t=0. For a row vector b of integral vertex weights, an integral linear guard reads b·t. Multiple guards form an integer matrix B with vertex columns b_i.

## Exact universal cut lattice

As T varies over all tournaments, the set of possible t from even masks is exactly
    L_n = { t∈(2Z)^n : Σ t_i=0, |Σ_(i∈U)t_i|≤|U|(n−|U|) for all U⊆[n] }.
The cut conditions are necessary because only crossing selected edges contribute. Conversely build a directed flow network with both directed arcs of capacity one between each distinct pair, and prescribed net supplies t_i (positive: output, negative: input). The standard max-flow min-cut criterion gives feasible integral flow exactly when the displayed cut conditions hold. Cancel simultaneous opposite flows on the same unordered edge. The remaining simple oriented edge set has imbalance t, and its undirected degree at each vertex has the parity of t_i, hence is even. Orient every unused pair arbitrarily to complete a tournament. Its selected edge set is the required cycle-space mask. Thus universal recognition of physical score-preserving masks by a bank B is precisely
    ker_Z(B) ∩ L_n = {0}.
This characterizes the missing integral guard rather than identifying the binary affine hull with its physical mask set.

One unrestricted-size integer guard suffices: choose b_i=n^i, i=0,…,n−1. Every t_i has |t_i|≤n−1. The largest nonzero term dominates the sum of all preceding terms, since (n−1)Σ_{i<j}n^i=n^j−1. Therefore b·t=0 iff t=0. This is a large-magnitude scalar, not a single binary observation.

## Universal precision lower bound, even for strong boards

Suppose there are k guards and the range of the integer entries in each guard row is ≤R. For any two distinct subsets S,T of the same size r of [n], the difference t=2(1_S−1_T) satisfies every cut inequality whenever n≥4. In fact |Σ_U t_i|≤2 min(|U|,n−|U|)≤|U|(n−|U|). Thus their equal cardinality vector sums of columns must be distinct:
    Σ_(i∈S)b_i ≠ Σ_(i∈T)b_i.
(The difference need not be disjoint at first: cancel their common sites.) By counting the possible coordinate sums, any universal guard bank must satisfy
    (rR+1)^k ≥ binom(n,r).
For a single row, the weight range must be at least (binom(n,floor(n/2))−1)/floor(n/2), exponential in n, up to the polynomial factor. This remains an exponential obstruction even if the domain is restricted to *strong tournaments*: reserve two additional vertices a,b and realize t on the other n−2 sites by the flow construction, then orient core→a→b→core. The full tournament is strong and the chosen mask is within its sole SCC. For n≥6, the same bound follows with n−2 in place of n. Thus the scalar radix guard is not merely a bad choice of encoding; bounded-size scalar weights cannot recognize physical masks on all strong boards.

An upper tradeoff follows by splitting vertices into blocks of size ℓ, using one radix-n row per block (zero outside it), whose largest coefficient is n^(ℓ−1). A bank of ceil(n/ℓ) such rows recognizes every t. At the other extreme n−1 named degree rows suffice since the total imbalance is zero. The cut-lattice criterion is exact and may permit substantially smaller weights for a particular fixed tournament; the universal lower bound does not apply to per-board adaptive weight choices.

This is a literal integer-to-binary relaxation dictionary and a resource lower bound. It neither establishes Chan–Pak nor claims an unrestricted reconstruction of Hamilton counts. The next target is the fixed-board version: use directed flow restrictions of that board to quantify the minimum guard magnitude or minimum number of bounded rows, rather than charging the entire universal lattice.

## Fixed-board exact refinement

For one named tournament T, replace the universal symmetric cut capacity by its literal directed cut capacities:
    −d_T^−(U) ≤ Σ_(i∈U)t_i ≤ d_T^+(U),  t∈(2Z)^n, Σt_i=0.
This is necessary and sufficient for a binary even mask with signed imbalance t: the max-flow proof now uses capacity one only on actual oriented arcs, with no opposite flow cancellation needed. When working inside the affine score-mask hull described by the peer, restrict the test independently to each strong component (no intercomponent mask edges). Thus exact recognition on a fixed named board is also a finite kernel-intersection problem, with the actual directed cut polytope in place of the universal one. In particular leaving just two sites u,v unchecked in one component is safe iff neither direction admits two edge-disjoint directed paths between them: any nonzero even imbalance supported there has magnitude at least two, so any feasible one implies feasibility of ±2(e_u−e_v), and max flow gives exactly the two-path criterion. This pair test alone does not classify three or more unchecked sites because mixed terminal flows can share the imbalance across several sites. It gives a finite exact criterion rather than a guess based on vertex degrees.
