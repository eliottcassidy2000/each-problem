# Arc flips read complementary packings, not just changed cycles

Source: [S71f](https://github.com/eliottcassidy2000/math/commit/628942df53e72d7ae15e5c37d1f383cb83555a6f). The reported arc-flip identity ΔH=2Δα₁ holds on five vertices because no two disjoint odd cycles can fit, not because reversal kills every higher term.

Keep all arcs except that on {a,b}. Let P_+ and P_− be the odd-cycle packing polynomials with a→b and b→a respectively. In the common digraph without that edge, take simple return paths q:b↝a or a↝b having an even number of edges (at least two). Then
`P_+−P_− = u Σ_(q:b↝a) P_(V\V(q))(u) − u Σ_(q:a↝b) P_(V\V(q))(u).`
A changed packing has precisely one cycle using the flipped edge. Removing it leaves an arbitrary packing on the complementary vertices. This proof is coefficientwise over the integers and works with a separate formal activity on every cycle if the affected terms are explicitly marked.

The all-order replacement for the old identity is to evaluate the two complementary sums at u=2. A sharp failure already on six vertices: take an ordinal join of a cyclic triple and another cyclic triple; flip one arc of the first to make it transitive. Then Δα₁=−1 while ΔH=−6, because the unaffected triangle multiplies the derivative by three. Padding with m disjoint cyclic SCCs instead yields ΔH=−2·3^m with the very same Δα₁. No uniform constant converting raw cycle count into path count can survive gluing. Conversely, every changed cycle whose complement is transitive contributes just its bare signed 2.
