# A fixed number of backward arcs cannot cover a positive-density spectrum

Let S_s(X) be the set of Hamiltonian-path counts at most X of tournaments admitting a vertex order with at most s backward arcs, regardless of order size. Then
```
|S_s(X)| = O_s((1+log X)^(2s−1))    for s≥1.
```
In particular fixed-sparse rewiring families, even allowing arbitrary tournament order and every arrangement of the back arcs, cannot cover all sufficiently large odd targets. This complements the [finite run transfer](https://github.com/eliottcassidy2000/abstract-structures/commit/6dda15ba2bda9601eb263bf268759c20e43011d7) by bounding the geometric gap sizes *from the target*, with no cancellation problem.

Mark all endpoints of the backward arcs. An unmarked gap is free if no backward arc spans its interior. In a free gap both cuts at the ends are all-forward: a backward arc with endpoints on opposite shores would cross that gap. Hence its unmarked vertices are transitive singleton strong components. Deleting them does not change the Hamiltonian count, because the ordered join of components multiplies their path counts and all singleton factors are one. Exterior gaps can be deleted for the same reason.

If a gap of size g≥1 is spanned by a backward arc with tail v and head u (u earlier than v), take any odd-size subset of its g vertices. The increasing chain from u through that subset to v, closed by v→u, is an odd directed cycle. There are 2^(g−1) choices. All forward chain steps are legal because at least one endpoint of each step other than v→u is unmarked. By [Grinberg–Stanley's nonnegative odd-cycle formula](https://arxiv.org/abs/2307.05569), each such cycle contributes two on its own, in addition to the empty term. Consequently H≥1+2^g. Every gap that matters has g≤log₂(X−1). There are at most 2s marked endpoints and at most 2s−1 internal gaps. For each fixed s there are only finitely many ordered marked arc diagrams; plugging the bounded gap options into them proves the claim.

**Growing-budget quantitative consequence.** On at most 2s marked endpoints there are at most 2s² eligible pairs. The number of subsets of size at most s is at most (s+1)(2es)^s, using the binomial coefficient bound (the largest binomial in this range is the one at s after padding the eligible pairs to 2s²). Thus the number of counts through X reachable with at most s changes is at most
```
(2s+1)(s+1)(2es)^s (1+floor(log₂ X))^(2s−1).
```
For s≤(1/3−ε) log X/log log X this is at most X^(1−3ε+o(1)): the diagram choices cost at most (1+o(1))s log log X and the gaps cost at most (2+o(1))s log log X. Therefore an eventual construction covering every odd target cannot have a worst-case budget below (1/3−o(1))log X/log log X on targets ≤X. This is a necessary feedback budget for a complete construction, not an impossibility of arbitrary tournament realizations.
