# The exterior page graph forces at least 20 vertices for a high-degree first-cap insertion obstruction

A cap-one graph has exactly one triangle on every edge. An insertion is successful when the enlarged graph has one or two triangles on every edge. In a cap-one graph, insertion is possible precisely at a nonedge with one or two common neighbors. The theorem concerns this specific repair operation for [Erdős #600](https://www.erdosproblems.com/600); it does not settle the large-order question.

**Result.** In a cap-one graph blocking every insertion, a degree-eight vertex requires at least 20 vertices in its component, and a vertex of degree at least ten requires at least 21. Consequently, for order at most 19, the only connected insertion obstructions are isolates, triangles and the 15-vertex doily. Every cap-one graph on 4 through 19 vertices admits a same-order edge gain at cap two, by the [earlier classified doily repair and triangle replacements](https://github.com/eliottcassidy2000/each-problem/blob/b06eb30a29eb59e9ff62ad3a2485ab76e31b0f84/erdos-600/cap-one-degree-six-doily-insertion-obstruction.md).

## The graph hidden outside a marked link

Fix (v) of degree (d=2kge4). Its link is a perfect matching on the (d) neighbors. Let (X) be the (m) vertices outside the closed neighborhood, working inside the component or with added isolates. Write (t_x) for how many link vertices (x) meets; (x) cannot meet both ends of one link pair because that pair already has page (v).

Every edge from (xin X) to a link vertex (u) belongs to a unique triangle with a third vertex (yin X). That vertex is not in the link: it would have to be the mate of (u), which (x) cannot meet. Draw the resulting exterior edge (xy) and mark it by the common contact (u). Distinct contacts of (x) cannot produce the same exterior edge, which would then have two pages. Hence the resulting graph (J) on (X) has degree exactly (t_x) at (x). Each marked edge already has its unique triangle through the link, so (J) is triangle-free. For each (u), the exterior neighbors of (u) are paired in this graph and the pairing is induced: any other adjacency between them would contradict the unique triangle on their edges to (u).

Two link vertices in different matching pairs already have common neighbor (v), none in the link, and must have at least two common exterior neighbors. Double counting these cross-pair contacts gives
```
d(d−2) ≤ Σ_x binom(t_x,2).
```
In a triangle-free graph on (m) vertices, for every edge (xy) the two neighborhoods are disjoint, so (t_x+t_y≤m). Summing over edges both proves (e(J)≤floor(m²/4)) by Cauchy–Schwarz and gives (sum_x t_x²≤me(J)). Thus, for (m≥2),
```
d(d−2) ≤ ((m−2)/2) floor(m²/4).
```
In particular (m≥10) if (d≥10). In every case this yields (m≥(8d(d−2))^{1/3}), a restriction even when the maximum degree is unbounded. Small (m≤1) is impossible by the cross-pair count itself.

## The degree-eight endpoint: cube cuts plus the even contact law

Now (k=4), and suppose (m≤10). Add isolated vertices if needed to make (m=10); the insertion obstruction and degree-eight link persist. Call an exterior vertex full if it meets all four link pairs. A full vertex supplies six cross-pairs; any incomplete vertex supplies at most three. The required total is (d(d-2)=48). Therefore there are at most four incomplete vertices.

A full vertex is encoded by a four-bit word. Two adjacent full vertices of (J) have exactly one common contact, so their words differ in exactly three bits. The four masks that flip all but one bit are a basis over (mathbb F_2); hence the possible word moves give a four-cube. For a fixed move, edges between the two word classes form a matching, since the shared contact is uniquely specified. This remains true with duplicate words. If there are (F) full vertices in total, the number of full–full edges is at most (lfloor Flog_2(F)/2floor): take multiplicity layers of words and bound the cube edges in a layer of (s) words by (slog_2(s)/2), then sum the bounds using the total multiplicity (F). The cube edge bound itself follows by splitting on a bit, counting at most the smaller layer size in crossing edges, and using the binary entropy bound (h(u)≥2min(u,1-u)).

For (I=0,1,2,3) incomplete vertices, (F=10-I), and their degrees total at most (3I). Therefore at least (lceil(4F-3I)/2ceil) full–full edges are necessary. For these four cases the lower bounds are 20,17,13,10 and the cube upper bounds are 16,14,12,9. All fail.

Thus (I=4), (F=6). Equality in the cross-pair bound forces every incomplete vertex to have exactly three contacts. It also forces each pair of link coordinates to have all four prescribed two-bit patterns exactly twice. The six full vertices contribute to every coordinate pair; exactly two of the four incomplete vertices must contribute to each pair. If (a_i) is the number of incomplete vertices missing coordinate (i), this says (a_i+a_j=2) for every distinct (i,j). Thus each (a_i=1).

Each coordinate now has exactly nine exterior contacts: six full plus three incomplete. But the exterior contacts at each of its two individual link vertices split into matched pairs by the page graph. Their sum must be even. This contradiction rules out (m≤10) when (d=8).

The argument gives a local degree and order barrier, not a classification at order 20 or a claim about the asymptotic #600 gap.
