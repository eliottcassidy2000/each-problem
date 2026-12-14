# At order 43 an untouched center needs at least 61 exterior contacts to obstruct

**Proved.** Let G have maximum degree nine and let v be an untouched degree-nine vertex (no incident edge in no triangle). Let u be the size of V−N[v] and L the number of edges between N(v) and V−N[v]. If u≥33 and 3u−L≥39, there is a safe ten-set, meaning one containing no ambient maximal clique of size at least two.

In particular, at order 43 this holds if the link contains at least six edges, or if it contains five and the summed degree deficit of its nine vertices is at least two. For any order at least 43, a counterexample with an untouched degree-nine center must have a link consisting of a three-vertex path and three disjoint edges, with at most one total ambient degree deficit in that link. Free edges elsewhere are unrestricted.

This refines the contact argument in [the order-44 untouched-center theorem](https://github.com/eliottcassidy2000/math/blob/21ac6008c7335220c75159946f144d2636a5d1cb/research/hadamard_erdos151_unmarked_center_order44_20261214.md). The change is to count *two incidences* when a two-contact outsider has no simple parent.

## Exact two-contact count

Put S=N(v). In a counterexample every outsider has at least two S-contacts, unless it is a simple mate: precisely one contact, and that edge free. Under failure simple mates have distinct parents (otherwise swap the parent for both mates). Write w for their number. Total demand is at least 2u−w, so w≥2u−L. This alone would not imply w≥6 for all u in the condition, but u≥34 is already covered by the order-44 theorem. At u=33 and L≤60 it gives w≥6.

At most L−2u+w outsiders can have three or more contacts, so the number Z of outsiders with exactly two contacts satisfies Z≥3u−L−2w≥39−2w.

Use all exact two-contact outsiders as support representatives, not just double-free ones. By the [order-44 proof](https://github.com/eliottcassidy2000/math/blob/21ac6008c7335220c75159946f144d2636a5d1cb/research/hadamard_erdos151_unmarked_center_order44_20261214.md), a pair with a simple parent supports at most one outsider. The graph H of supports on the w simple parents is triangle-free and K_(2,3)-free: a support forces the free edge between the two mates, and the open-wedge swap gives the six-cell obstruction even when the representative contacts are not free.

Let q count the two-contact outsiders with precisely one nonsimple parent, and r count those with two nonsimple parents. The nonsimple side has at most B=7(9−w) available exterior incidences, since each site sees v and at least one link neighbor. Hence q+2r≤B. Uniqueness of a pair with a simple parent also gives q≤w(9−w). Consequently
```
q+r <= min(B, floor((B+w(9−w))/2)).
```
Since the other Z−q−r outsiders are distinct supports in H, substitutes for w=6,7,8,9 give respectively at least 8,11,16,21 support edges. On six vertices the triangle-free K_(2,3)-free cap is seven, as proved in the cited order-44 paper. On seven vertices 11 edges are impossible: the sum of degree binomials is at least 24, but the common-neighbor bound is 2(21−11)=20. On eight vertices 16 are likewise impossible (48 > 24), and on nine 21 violate Mantel. The numerical contradictions prove the claim. Since an untouched center gives minimum link degree one, its nine-vertex link has at least five edges; at exactly five the only shape is a path on three vertices and three isolated edges. Finally L=72−2e−D.

## Additional order-43 screen with many simple parents

Even without the contact-supply hypothesis, if an untouched degree-nine center at order 43 has eight or nine simple parents in the absence of a safe ten-set, there is a contradiction. Indeed L≤62, so Z≥37−2w. At w=8, at most seven outsiders meet the nonsimple site, giving at least fourteen simple supports. The balanced degree-binomial lower bound is 36 at fourteen, larger than 2(28−14)=28. At w=9 there are at least nineteen simple supports. A triangle-free nonbipartite graph on nine vertices has at most seventeen edges: its shortest odd cycle is chordless, each remaining vertex attaches to at most half the cycle length rounded down, and Mantel bounds the remaining edges. The possible odd cycle lengths five, seven and nine yield upper bounds 17, 14 and 9. Thus 19 or 20 edges force a bipartite K_(4,5) with at most one edge missing, which contains a forbidden K_(2,3).

For larger hosts one may keep v, its neighborhood, and 33 arbitrary outsiders, and apply the order-43 claim to that induced graph if the retained contact supply is at most 60. None of the triangles that certify edges at v uses an outsider, so untouchedness survives thinning. Safety lifts to the original graph because every ambient maximal clique contained in the retained host is maximal there too.

This is not the unrestricted order-43 result. The new constraint separates the available nonsimple-side incidence budget from the number of distinct mixed contacts that can spend it only once.
