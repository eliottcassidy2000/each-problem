# A sharp norm floor for a single harmonic deletion cocycle

Use the Euclidean norm on unordered edges, viewing a cochain as an antisymmetric array. On a card with m≥3 vertices the harmonic representative z of any nonzero integral H1 dual class satisfies
```
||z||² ≥ (m−2)/m.
```
The bound is sharp; equality holds precisely when the class is represented in the complete-graph edge space by a signed single edge modulo gradients. In particular every nonzero primitive harmonic deletion generator has norm bounded away from zero, even after zero extension into its parent. This is not a uniform bound for arbitrary real linear combinations of different cards.

For a triangle abc write c(abc)=z_ab+z_bc+z_ca. Its value is integral because subtracting a gradient from an integral representative does not change triangle sums. The complete-graph identity
```
Σ_(a<b<c) c(abc)² = m Σ_(a<b) z_ab² − Σ_a (Σ_b z_ab)²
```
follows by expansion. Harmonicity makes the last term zero. Some triangle curl is nonzero, since zero curls on all triples imply a gradient by fixing a root. For every additional vertex, the tetrahedral identity expresses that same nonzero curl as a signed sum of the three other curls on the four sites. Hence at least m−2 distinct triple curls are nonzero, each of magnitude at least one.

If equality holds and m≥4, root the edge gauge at any vertex outside the original nonzero triangle. Exactly one nonzero curl through that root is permitted: exactly one of the three using two original vertices is required, and any using fewer than two would add to the minimum count. The root-gauged integral representative is therefore a single signed edge. At m=3 the conclusion follows directly from the unique triangle sum. Conversely the signed edge has exactly m−2 unit triangle curls. The bound is attained in actual tournaments: take C3 with two singleton modules and the third a nonempty transitive module on m−2 vertices. The cochain supported on the arc between the two singleton modules annihilates all transitive triples, evaluates one on a directed triangle, and represents a primitive class; the [positive-H1 characterization](https://github.com/eliottcassidy2000/each-problem/commit/235f678433ce3a8eba39c9762fbcd1299b241e88) confirms H1=Z on these boards.

This complements the [harmonic deletion lift theorem](https://github.com/eliottcassidy2000/each-problem/commit/05a7dbe5e4d2a6a098ce1af17ba3ace4b1c9a08a). Its two- and three-card conditioning question is separate: individual norm floors do not bound the smallest singular value of the combined bank.
