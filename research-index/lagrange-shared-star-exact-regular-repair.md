# Exact regular repair for an arbitrary protected star

Let T be a regular tournament of order 2m+1, and protect k≥1 arcs from the same start s to a set L of k named sinks. Complement every other arc. Set A=N_T^−(s). Let ν be the maximum matching size from A to L using the arcs a→l in the complemented chart. Then the exact minimum repair is
```
3k−ν
```
free flips. Every unit can be sent on a path of length at most three. By converse the same statement holds for a protected in-star. The [seven-flip three-leaf witness](https://github.com/eliottcassidy2000/each-problem/commit/be3a8e36605af5196d8feff2da4d2a4d8a3391e9) has k=3 and ν=2.

After complementing, the only source is s with excess k and the named sinks have deficit one each. All available outgoing arcs from s go to A; direct arcs to L are protected. A repair is an integral unit-capacity flow on the free arcs. Decompose it into k edge-disjoint source-to-sink paths and possible cycles. Paths of length two must use distinct first neighbors in A and distinct terminal sinks, so at most ν can be that short. The rest cost at least three.

For attainment, fix a maximum matching and send its ν units on the corresponding length-two paths. Select distinct unused A vertices for the k−ν unmatched sinks (there are enough since |A|=m≥k). Pair them arbitrarily. There is no free direct arc between these unused A vertices and the unmatched sinks, or else the matching would extend. In the fully reversed regular tournament, every ordered pair has a path of length at most two: if the direct arc is absent, the out-neighborhood of the first and the in-neighborhood of the second both have m elements inside the same 2m−1 remaining sites. Our unmatched pair thus has a directed two-path a→w→l. It avoids s because in the fully reversed tournament s→a, and therefore uses no protected arc. Prepend s→a.

These additional paths are edge-disjoint. Two first edges after s cannot coincide (distinct starts a), and two last edges cannot coincide (distinct sinks l). For a first and last edge to coincide it would be a direct arc from an unused A vertex to an unmatched L sink, which does not exist. The same endpoint test excludes any conflict with a direct matching arc, and the edges incident with s are distinct. This establishes the exact cost. The claim is for a single star, not for arbitrary overlapping families of stars.