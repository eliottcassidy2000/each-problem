# March 6 opus S7: all self-flip score obstructions in two endpoint pulses

[Historical S7](https://github.com/eliottcassidy2000/math/commit/4309986ad80b5899ad16e5d6516eeb70f3f075ec) attributes the obstruction in Paley(7) to vertex transitivity. In fact regularity suffices, and one can characterize score eligibility for every tournament and every spine.

Let s_j count vertices of outdegree j, c=n−1, and let d_a,d_b be the first and last scores on the marked Hamilton path. Write a=c−d_a and b=c−d_b. These are the endpoint scores in the full converse. Restoring the marked spine replaces a,b by a+1,b−1, leaving all other scores untouched. With e_i the unit vector at i, the reflected score mismatch must therefore satisfy

    s_j − s_(c−j) = (e_(a+1)−e_a + e_(b−1)−e_b)_j.

This is necessary and sufficient for *score equality*, not for isomorphism. It gives an exact test by a single prefix sum. Set R_j=Σ_(i≤j)(s_i−s_(c−i)), for 0≤j<c. Then

    R_j = [j=b−1] − [j=a].

The following stronger necessary test eliminates many score histograms before enumerating paths. The reflected mismatch is antisymmetric, hence its prefix sum satisfies R_j=R_(c−1−j). A nonzero R consisting of one +1 and one −1 can be symmetric only if both are individually on the reflection axis, which is impossible. Therefore **any self-flip tournament has a score multiset symmetric about (n−1)/2**, and once this holds a spine is score-eligible iff d_a=d_b+1. It is enough to search Hamilton words whose terminal score is one below their initial score. In particular no regular tournament of order ≥3 can be self-flip, whether vertex-transitive or not. This resolves the score mechanism for all odd regular candidates; it does not imply their maximality.

The symmetric-histogram condition is also visible from the exact triangle-equality law [S25h](archive-mar06-s25h-two-endpoint-triangle-law.md): if a flip is isomorphic, equal triangle counts force d_a−d_b=1, and then the restoration has zero net effect on the score multiset. The prefix-pulse formulation is useful because it displays what data a coarse read suppresses. At order eight [the centralizer replay](archive-mar06-s18d-blue-max-observer-separates.md) has score-eligible pairs which fail isomorphism; [S3's POS fiber](archive-mar06-opus-s3-score-eligible-pos-fibers.md) quantifies the size of that gap on reflected boards. The peer's matched-edge report work likewise distinguished a labeled fiber from aggregate agreement; no identification of those phase spaces is needed here.
