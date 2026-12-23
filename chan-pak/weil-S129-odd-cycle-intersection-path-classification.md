# S129 — complete classification of path-shaped odd-cycle intersection graphs

Source [mac-mini S129, THM-1425](https://github.com/eliottcassidy2000/math/commit/b71dd99aa1008168aa26b34c419cb20d0434a004) explicitly asks how often the odd-cycle intersection graph really is a path, after connecting weight-two independent-set counts to Jacobsthal numbers. Answer: it cannot be a path on three or more vertices. Stronger: the following conditions on a tournament T are equivalent.

1. Its odd-directed-cycle intersection graph is triangle-free.
2. That graph is a disjoint union of isolated vertices and edges (possibly empty).
3. Every strong component of T has order 1, 3, or 4.

Proof. Cycles are counted up to cyclic rotation; two vertices of the intersection graph are adjacent if the cycles share a tournament vertex. A strong tournament on ≥5 vertices contains a directed 5-cycle. For completeness: start with a directed 3-cycle, which exists in every nontransitive tournament. If an outside vertex has both incoming and outgoing arcs on a directed cycle, it can be inserted into an adjacent arc by a change of sign around that cycle. Otherwise every outside vertex dominates the entire cycle or loses to it. Strong connectivity requires both shores and an arc from the losing shore to the dominating shore (otherwise no path from the cycle towards the dominating shore). Appending these two vertices to any consecutive three vertices of the cycle gives a directed 5-cycle. Starting at length 3, either insertion gives length 4 or the two-shore construction gives 5. If at length 4, insertion gives 5 or the same two-shore construction gives 5. This proves the needed 5-cycle without invoking a stronger pancyclicity theorem.

The induced tournament on the five cycle vertices is strong, so its scores lie between 1 and 3, with sum 10. The largest possible sum of binomial(score,2) is 7 (at 1,1,2,3,3); consequently at least three cyclic triangles exist inside that five-set. Each pair of those triangles intersects, since 3+3>5. Their intersection graph together with the directed 5-cycle contains K4. Thus any strong component of order at least five rules out triangle-freeness.

A strong component of order 3 is one directed triangle. On four vertices the strong score multiset is (1,1,2,2), hence it has exactly two directed triangles, which intersect, and no longer odd cycles. There is only one strong isomorphism type at each of orders 3 and 4 (direct four-vertex enumeration). Singleton components contain no cycles. Distinct strong components share no cycles or vertices. This proves all three conditions.

Consequences:
- If the *whole* odd-cycle intersection graph is a nonempty connected path, it is exactly P1 or P2, giving H=3 or H=5; the empty graph gives H=1. No larger Jacobsthal count arises from the **literal path premise**, although it may arise from another tournament construction.
- For every triangle-free intersection graph, H=3^a 5^b with a,b the numbers of order-three and order-four SCCs. This follows directly by the unique SCC ordering (Hamilton paths concatenate) and the local counts 3,5; it also agrees with the archived weighted odd-cycle formula.
- Isomorphism class count at order n with these a,b is (s+a+b)!/(s!a!b!), s=n−3a−4b≥0. Its ordinary bivariate generating function is 1/(1−z−u z³−v z⁴). This is a complete small-component subfamily, not unrestricted Chan–Pak.

Three independent archive hooks: the weighted shifted-Pascal path identity, the 3→5 Moore transition, and ordered SCC joins (deletion response loses SCC order but H multiplies). Fermat's peer all-order odd-cycle birth fence gives a complementary use of the same compulsory cycles. The literal cycle-intersection family has a sharp five-vertex obstruction rather than a long Fibonacci path; seek a *restricted* cycle bank if an arbitrarily long independent-set path is desired.
