# Short boundary and repeated-site charges in the parity lift

Let r=r_3, let A be a 3-AP-free subset of [0,n), and put R=|A|. Fix odd t=2h+1 with 0≤h≤n. Let p_t count pairs {a,a+t} in A, and let c_t be the smaller of the numbers of A-sites in the first and last h positions. For each sign let ν_± be the matching number on distinct physical triples admitting a designation x−2y+z=±t. Then

    ν_+ + ν_- ≥ (2R−r(2n)−c_t−p_t)/6.

In particular one sign has at least (2R−r(2n)−c_t−p_t)/12 disjoint physical triples. The original [two-copy argument](https://github.com/eliottcassidy2000/each-problem/blob/f02264e81d41be076f4f06e6ac6d7fddb3fcd606/erdos-142/parity-lift-single-magnitude-and-dyadic-loss.md) charged t+4p_t rather than c_t+p_t in this numerator (the difference-t pairs form a matching, since A is AP-free).

## Proof

For the upper boundary choose lanes 2A and 2A+t, cutting off the top spill, which costs only the occupied last h positions. For the lower boundary choose lanes 2A+1 and 2A+1−t and cut off the bottom spill, which costs only the occupied first h positions. Use whichever costs less. The lanes have opposite parity and are separately AP-free. A mixed progression has both endpoints on the same lane, and the absolute projected defect is t.

If the projection repeats a site then its endpoints are still distinct (they use the same lane). Each possible middle/endpoint repetition instead comes from a pair {a,a+t}. Before clipping, the four lifted sites from this pair are four consecutive terms of a t-step progression. The two possible three-term progressions on them share the inner two sites. Delete one of those inner sites per pair, ignoring sites already removed by clipping. This eliminates every repeated projection at cost at most p_t. The calculation was independently replayed for 7,382 AP-free board/shift/direction combinations through n=9 by checking every remaining lifted AP's three projected sites.

Take maximum physical matchings of each sign. Their vertices cover every triple of the corresponding sign. Delete both copies of each of these cover sites. This costs at most 6(ν_++ν_−), no matter whether a given cover site acted as endpoint or middle. The remaining union is AP-free in [0,2n), giving the displayed inequality. For the union of the signs one can instead take a single maximum matching, yielding ν_union≥(2R−r(2n)−c_t−p_t)/6.

In particular c_t≤r(h), and Σ_(1≤t≤H) p_t≤R r(H), since permissible partners of each left endpoint form a translated 3-AP-free subset of [1,H]. The new inequality consequently gives uniformly, for any H with r(floor(H/2))≤Δ(n)/4 on an extremizer, one sign with ≥Δ(n)/24 disjoint physical triples at all but O(R r(H)/Δ(n)) odd shifts t≤H, where Δ(n)=2r(n)−r(2n). On favorable shells with Δ(n)/R bounded below by an inverse log power and H=n^{1−o(1)}, this exceptional count is o(H) by Kelley–Meka. The usable cutoff here is governed by the boundary extremal count, not the raw length H. As a conditional example, at a shell that also has r(h)/h≤C R/n for the chosen h, one can take h≤nΔ(n)/(4CR). No simultaneous availability of the shell hypotheses is claimed.

This is a progression-specific boundary improvement, not an estimate for either signed power mean in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
