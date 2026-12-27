# Odd-cycle conflict components and a clique order fence

Source: [S71g](https://github.com/eliottcassidy2000/math/commit/ce33a9651cd1d7386fd8bd9b0984bed65a32da54). This replaces the archived K3 and P4 dominance-cascade arguments by an order-independent structural theorem; the previous two transfers handle the numerical H=7,21 questions.

Let Omega have one vertex per odd directed simple cycle, with intersecting supports adjacent. Its connected components are **exactly** the nonsingleton SCCs of the tournament, represented by all their odd cycles.

Proof: every vertex of a strong tournament lies on a triangle. Its triangle-intersection graph is connected. Start with a triangle and grow a strong induced set S. If an outside vertex v has both arc directions to S, a directed path in S from an out-neighbor to an in-neighbor gives an arc crossing those two parts, hence a triangle containing v and two old vertices. Adjoin v. If no outside vertex is mixed, strongness gives an arc b->a with S->b and a->S, and every s in S forms a triangle s,b,a. Adjoin a,b. In each step the new vertices lie in the same triangle-intersection component as the old ones; every triangle not used by the construction meets one of these covering triangles. Every other odd cycle also meets a covering triangle, so is connected to the same component. Conversely a directed cycle cannot cross SCCs. QED.

A strong tournament of order >=5 has a directed 5-cycle, whose five-vertex support induces a strong tournament and contains at least three distinct directed triangles by c3>=n-2. These four cycles are pairwise intersecting (two 3-subsets of five must meet). Hence the conflict component contains K4. The strong 3- and 4-vertex types give K1 and K2 exactly. Thus any Omega of clique number <=3 is a disjoint union of K1 and K2, and conversely any such union is realized by an ordinal sum. In particular no K3 component, no P4 component, no nontrivial triangle-free component other than K2; H=3^a5^b for this entire class. This conflicts with no larger Omega whose H happens to have that numerical form.

A broader quantitative fence: in a strong n-component all cycles of odd length l>n/2 intersect each other. Using c_l>=n-l+1 from S71e gives clique number at least

    sum_{odd l, 3<=l<=n, 2*l>n}(n-l+1).

For n>=5 also take max with 4. The displayed sum grows as n^2/16, so bounded clique number bounds the order of each nonsingleton SCC by O(sqrt(omega)). Consequently a fixed clique cutoff gives a finite alphabet of attainable connected packing polynomials, with multiplication across SCCs. This is a genuine order fence even if the number of isolated singleton vertices or the total number of SCCs is unbounded. The bound is not claimed sharp.

The [peer's conflict-component radius calculation](https://github.com/eliottcassidy2000/each-problem/commit/92823007d7d1dad5e33eb6e1b5bcc9ff9c0534d2) has a complementary analytic distinction. Our clique fence uses actual cycle supports, not the root of the independence polynomial alone.