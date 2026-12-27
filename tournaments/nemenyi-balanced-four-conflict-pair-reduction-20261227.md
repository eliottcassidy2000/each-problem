# S51f: a stronger literal obstruction in the last four-set case

Source [S51f quotient failure](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a). The cycle quotient is blind; use the [two-per-shore theorem](https://github.com/eliottcassidy2000/each-problem/commit/d11761de3c50426a086f91f80df97306031aa692).

Fix an exterior root of a hypothetical balanced four-set. Put G=nonempty good rows (neighborhood dominates complement on I), K=nonempty good columns (reverse neighborhood is dominated by its complement on O). Write U=union of G neighborhoods; V=union of K reverse neighborhoods. Both G,K have at least two members: if G empty no successful O-deletion; if G singleton, deleting it cannot succeed, and a successful deletion must remove all nongood rows meeting U, or hit the other endpoint of each failed pair involving that one good row. At most one. Converse for K.

## No-conflict case is impossible
Suppose no nongood row meets U. If any column in K belongs to U, all of K belongs to U: good column neighborhoods are nested nonempty, so each shares a row with the first one; every row meeting U is good. The largest good row Y therefore sees every K column. Since parent H1=0, at least one column x* in U is nongood, else G slots would form an ungrounded component. It also sees Y (in the sense Y→x*). Deleting any column other than x* retains at least one good column, whose reverse neighborhood contains Y. Thus x* still meets the retained union of good column neighborhoods: the column analogue of condition 2 fails. So at most one successful I-deletion, contradiction.

If K is disjoint from U, every neighbor z of any x∈K is outside G, hence has no neighbor in U. Every y∈G beats every such z because x is a good column and y is not in its reverse neighborhood. Thus y→z is a failed column comparison at every cell of row y. After any O-deletion, since |G|≥2, at least one good row survives. All z∈V must be deleted to remove these comparison failures. At most one O-deletion succeeds, contradiction.

Therefore there is a nongood row meeting U, and by converse a nongood column meeting V.

## Sharpened necessary structure
Two successful O-deletions now require EXACTLY one nongood row b meeting U, and the other successful row a is the unique strictly maximal good row. Let U'=union of all the other good rows (nonempty). We have N(b)∩U nonempty but N(b)∩U'=empty, since deletion a succeeds. Similarly bad columns are one nongood d and unique strictly maximal good column c, with reverse-neighborhood analogues V,V'. Hence each bad pair consists of one good unique maximum and one nongood conflict. For y∈G\{a}, deleting a shows b→y (otherwise b grounds a remaining slot), and deleting b shows y→a (because N(a) strictly contains N(y), whose difference would ground a slot if a→y). Thus b→y→a. By converse, c→x→d for x∈K\{c}. This holds for every exterior root of a possible four-set. It is a narrower necessary pattern, not yet exclusion. Combined with exterior balance, each such y beats exactly one of c,d; each such x beats exactly one of a,b.

This is a literal nested-neighborhood reduction, beyond a dimension bound; it leaves the coupled unique-maximal exceptional pair as the next target.
