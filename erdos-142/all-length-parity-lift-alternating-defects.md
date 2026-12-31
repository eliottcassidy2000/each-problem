# All fixed lengths: parity lifts force alternating literal defects

This extends the [clipped parity lift for triples](https://github.com/eliottcassidy2000/each-problem/blob/67df90983d74d09bf45ac67887f679a1b20fad97/erdos-142/one-lane-parity-cover-and-boundary-charge.md) to every fixed progression length k≥3. Write r_k for the fixed-length interval maximum. Let A⊂[0,n) be k-AP-free and t=2h+1 odd with 0≤h≤n. Put c_t=min(number of A-sites in the first h positions, number in the last h positions). Let B_t be the endpoints in A of pairs with gap t/j for odd divisors j of t with 1≤j≤k−1.

For either initial sign σ=±1 form the physical k-uniform hypergraph whose edges admit an ordered listing (x_0,…,x_(k−1)) of distinct sites satisfying

    x_(i+2)−2x_(i+1)+x_i = σ(−1)^i t,    0≤i≤k−3.

Let ν_union be the matching number for the union of the two signs. Then

    ν_union ≥ [2|A|−r_k(2n)−c_t−2|B_t|]/(2k).

If k is EVEN, reversing the listing flips the entire alternating sign, so both sign hypergraphs already equal the union. Thus either prescribed sign achieves this bound when the listing need not be increasing. If k is ODD, reversal preserves the sign; at least one sign achieves half the displayed bound. No sign is asserted for a prescribed increasing order of the physical sites.

## Proof

Use lanes 2A,2A+t or 2A+1,2A+1−t, clipped to [0,2n), using the cheaper boundary. A lifted k-AP with positive common difference d has either constant lane bits (impossible since A is k-AP-free), or strictly alternating lane bits, since steps are odd in the mixed case. Projection writes its sites as x_i=(y_i−o−epsilon_i t)/2 for a constant o and epsilon_i alternating between 0 and ±1 in the equivalent signed-lift convention. Its second differences are precisely the alternating defects above.

If x_i=x_j for i<j then the lane bits differ and (j−i)d=t. Thus j−i is an odd divisor of t at most k−1. Also, some pair of lifted sites two steps apart has the same lane bit, hence its projected sites differ by d. Deleting both copies of B_t therefore kills every progression with any repeated base site. The 5,991 exact finite checks through n=8 and k=3,…,6 replay this projection and repeated-site removal.

Delete both copies of all sites in a maximal matching of the union; this costs at most 2k ν_union and kills every remaining mixed lifted progression. What is left is k-AP-free within [0,2n), giving the inequality. For odd k designate each edge of the union matching by one sign it supports and keep the more frequent sign.

The cost of repeated projections is locally averaged: Σ_(t≤H, t odd)|B_t|≤2k|A|r_k(H), since a given pair gap d can enter only at t=jd for one of the bounded odd multipliers j, and any translated partner set at fixed left endpoint is k-AP-free. Thus for an extremizer and any scan where r_k(floor(H/2))≤Δ_k(n)/4, with Δ_k=2r_k(n)−r_k(2n), all but O_k(|A|r_k(H)/Δ_k) odd shifts have the bound Ω_k(Δ_k), with a prescribed sign at even k. This conclusion is conditional on the stated scan inequality and is useful only when the exceptional count is small. It does not establish analogous simultaneous shells for all k without a suitable density-loss input.

This is an all-length finite progression-specific restriction, not a fixed-length asymptotic or a proof of either signed mean in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
