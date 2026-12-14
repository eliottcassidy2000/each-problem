# A degree-nine unmarked center tolerates 25 exposed outsiders

Let G have at least forty vertices and maximum degree nine. Suppose **no free edge meets any degree-nine vertex**, where free means lying in no triangle. If **some** degree-nine vertex has at most 25 outsiders joined to its neighborhood by a free edge, then G has a safe ten-set (one containing no ambient maximal clique of size at least two). Thus this case of Erdős #151 allows 25 arbitrarily placed free edges, and can allow many more globally. No matching or regularity is assumed.

The [14-edge proof](https://github.com/eliottcassidy2000/math/blob/2ef48f4dad696d71ba458227f3537ab13b96fa30/research/erdos151_fourteen_arbitrary_free_edges_order_forty_20261214.md) counts simple exceptional mates against deficient inside vertices. The additional constraint is that every link edge incident to a simple mate must have *zero* clean sites, not merely at most one. This makes the two kinds of certificates compete for the same link.

## Proof

At the specified center v let S=N(v), U=V−N[v], u=|U|≥30, e=|E(G[S])|, and D=Σ_(a∈S)(9−deg(a)). The link has minimum degree one, so e≥5. Call b outsiders exceptional if they have a free edge into S. Call w of the exceptional outsiders simple if they have exactly one S-neighbor. If there is no safe extension of S, every ordinary outsider sees a link edge. Let C count the clean ordinary outsiders (exactly two S-neighbors). Counting S–U edges gives
```
72−2e−D ≥ 3(u−b)−C + 2b−w.
```
Equivalently C−e≥23−b+D−w+(e−5).

Assume there is no safe ten-set. Two clean outsiders attached to the same edge ac can replace a: every clique containing a newcomer extends by the omitted a, and the other cliques extend by v. Two simple mates at one site a can also replace a: they see no retained vertex and are nonadjacent, as their edges to a are free. Hence the w simple mates use distinct inside endpoints. Every link edge incident to one of these w sites must have *zero* clean outsiders: one such outsider and the simple mate already replace a and are nonadjacent, again because the mate's edge to a is free. Minimum link degree one forces at least ceil(w/2) empty edges, so C−e≤−ceil(w/2). Therefore
```
b ≥ 23 + (e−5) + D − floor(w/2).
```

Every marked inside site is deficient by hypothesis. Hence w≤D. Each such site has at most six outsider contacts (ambient degree at most eight, with v and a link neighbor already present), so b≤6D. Combining,
```
b ≥ 23 + ceil(D/2) ≥ 23 + ceil(b/12).
```
No integer b≤25 satisfies this inequality. A counterexample under the no-touch assumption therefore needs every degree-nine center to expose at least 26 distinct outsiders. This is not a bound on the total number of free edges when a free edge does meet a maximum-degree vertex.

The reusable step is an incidence exclusion: mark a vertex with a one-site certificate; all edge-indexed two-site certificates incident to it must disappear. It is stronger than counting the two certificate classes separately.
