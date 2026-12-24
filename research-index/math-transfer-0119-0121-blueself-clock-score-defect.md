# Transfer 119–121: score defects live on unpinned blueself clocks

- [119, opus S39](https://github.com/eliottcassidy2000/math/commit/70e7c67a84977291aaf8eb204137a292b754f498): split the H=21 test into connected cycle-conflict blocks and distinguish the P₄ obstruction from the unresolved dense graphs in that session.
- [120, opus S40](https://github.com/eliottcassidy2000/math/commit/ab63289a5d32ecfafe8dc95c79e5f62548c4e473): five-cycle forcing and the K₆-minus-two candidate were an intermediate structural route, not a proof that every other named odd number occurs. Its pair-count table is superseded where corrected by S41.
- [121, opus S41](https://github.com/eliottcassidy2000/math/commit/1cbd7b0731f3598615830442c1876c9d50195928): the order-eight exhaustive check and the deletion of a vertex in no directed triangle are logically distinct from the all-order result. This is the canonical S41 source also represented by the earlier manifest alias, not a second independent census.

## A degree law for arbitrary blueself witnesses

In the GS chart fix the Hamilton backbone 0→1→…→n−1 and assume reflection J(i)=n−1−i acts by converse. The tiling flip reverses all nonbackbone arcs and preserves the backbone. An isomorphism π from the board to this flipped board is the blueself witness. For every vertex v, set z(v)=2d(v)−(n−1), where d is its outdegree. Then
     
    z(πv) = −z(v)+2s(πv),    s(0)=1, s(n−1)=−1, s(otherwise)=0.

This follows by taking the converse first and then restoring the n−1 backbone arcs: the degree changes back by +1 at the source, −1 at the sink, and zero at every internal vertex. The reflection gives z(Jv)=−z(v). Take n=2m even, so all z values are odd.

- A π-cycle disjoint from both endpoints has even length and alternating z=b,−b for some odd b.
- If one endpoint lies on a π-cycle without the other, that cycle must have odd length; returning to the endpoint in the recurrence gives z=s at that endpoint. Its entire cycle has |z|=1.
- If both endpoints lie on the same π-cycle, its length must be even. An odd length would force the starting z to be a sum of two signed units, hence even. An even length requires the two signed forcing terms to cancel, so the distance along π between the endpoints is even. Propagating from 0 to n−1 then gives z(n−1)=z(0)−2 and reflection gives z(n−1)=−z(0); hence again |z|=1 throughout this cycle.

In particular every endpoint-containing clock is near-regular. Since the number of directed triangles is binom(n,3)−Σ_v binom(d(v),2), and the total degree is fixed, the exact deficit from the global even-order triangle maximum m(m−1)(m+1)/3 is

    Σ_(endpoint-free cycles of π) length · (b²−1)/8.

This formula allows zero-charge unpinned clocks as well. In [Cauchy's all-even construction](https://github.com/eliottcassidy2000/each-problem/commit/76ff8e2b6c2429c072595820c49f0017d0702510), π is either one clock or two clocks each containing an endpoint. So every constructed board is globally **triangle-maximizing**, independently of the zigzag pair-orbit calculations. This is not an assertion about maximizing Hamilton path count. Direct checks through order six verified the law for all ten (board,witness) pairs: two at order four and eight at order six.

The archive's component factorization, pair-count correction, and vertex deletion are separate operations, but each cautions against ignoring which component contains a named mark. The atlas's [clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md) supplies the analogous split here: the period alone does not read the alternating absolute score on an endpoint-free clock. A next explicit target is whether a genuine GS blueself board admits a nonzero score deficit on an endpoint-free clock.
