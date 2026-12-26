# S92h audit: converse collisions and the one-even-cycle neutral witness

[Source S92h](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138). Any invariant built from unordered supports of directed cycle packings, even with their lengths and rooted site multiplicities, is converse invariant: reverse each cycle, retaining its support. Adjacency and skew-adjacency characteristic polynomials are also converse invariant since transposition preserves determinant. Thus adding these profiles or their spectra cannot distinguish a non-self-converse pair. Score data require care: named outdegrees go to n−1−d, so a score multiset is not always converse invariant. The previous audit showed that deduplicating distinct cycles on a common support is not an implementation of the literal packing polynomial; S92h's 24-polynomial report should not replace the independently verified 27.

## Structural test for the neutral-profile question

The [seminar neutral-profile census](https://app.slack.com/archives/C0CR5PHT4LR/p1798291241845339) finds only linear forests through order eight. Every relabeling g witnessing a neutral flip has **exactly one even vertex cycle**, and the edited endpoints are antipodes in it.

Proof: on an orbit of unordered pairs, transport the orientation around the orbit by g. The parity of disagreements between gT and T on that orbit is odd exactly when the orbit closes by exchanging the two endpoints: orientation signs telescope, with the flip on closing the orbit as the only surviving sign. Distinct vertex cycles cannot exchange endpoints. Within a vertex cycle the only exchanging orbit is the antipodal pair orbit, present once for every even cycle. Since gT differs from T at just one pair, exactly one orbit has odd disagreement, forcing the claim.

More precisely, if the even vertex cycle is v_0,…,v_(2k−1) indexed by successive g, then d_(i−1)=d_i except at the two edited endpoints, where the difference is ±1. Consequently its score word has two constant runs of length k at adjacent scores; every other vertex cycle has constant score. This adds a witness-level necessary condition over and above the adjacent-score edge test. It neither proves that joint witnesses force forests nor exhibits a neutral cycle.

Gilbreath contrast: the proof succeeds by telescoping signs on a closed traversal with *known* endpoint transport. A sign balance alone in a difference cone does not identify the endpoint of first contact on actual consecutive-prime gaps.
