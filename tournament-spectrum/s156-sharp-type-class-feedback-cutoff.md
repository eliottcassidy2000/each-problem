# S156: remove the factor of two in the bounded-feedback cutoff

Source: [S156](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session156_spectrum_20261103/states/NOTE.md). It proves H>=2^ceil(t/2)+1 for a largest type class of size t by the median argument, and expressly leaves the stronger exponent t unproved. The stronger theorem is true without assuming the type is homogeneous.

**Theorem.** Let T be a strong tournament of order >=3 with a feedback set S of size k and transitive complement V ordered increasingly. For ANY S-type class C of size t>=1, H(T)>=2^t+1. Hence if H<=X, the exact finite membership cutoff improves to

    |V| <= 2^k floor(log2(X-1)).

This halves S156's bound for every k. The per-class inequality is sharp (cyclic triangle with a transitive t-block, the other two vertices marked). It does not assert global optimum of the aggregate cutoff or solve the spectrum.

Proof uses the nonnegative odd-directed-cycle packing count H=sum_P 2^|P| over vertex-disjoint packings of nontrivial odd directed cycles, empty packing included. This is the Grinberg–Stanley specialization already cited by archive S153/cycles. Every vertex of a strong tournament is in a directed triangle (otherwise its out-neighbors cannot reach its in-neighbors with a first crossing). Let C be a fixed type, each of whose vertices sees every marked vertex in the same direction.

If a triangle containing some c in C has both other vertices marked, all of C is eligible for that cyclic triangle block. In a cyclic triangle with a transitive block of size t, each nonempty odd subset of C yields a distinct directed odd cycle containing the other two vertices: order the chosen vertices increasingly. There are 2^(t-1) such subsets, giving H>=1+2^t.

Otherwise each c has a triangle with one marked vertex and one other base vertex w. The latter is outside C, because two vertices of the same type cannot form a triangle with one mark. Such a witness supports a **prefix** of C (c before w, a->c->w->a), or a **suffix** (c after w, w->c->b->w). If a witness covers all C we are done as above. If not, take the longest supported prefix and longest supported suffix. They cover C: every c has a witness, and every prefix/suffix is contained in the corresponding maximum. Both are nonempty since neither alone covers C. Choose a partition C=P union R into nonempty prefix and suffix, each within its chosen witness support.

Their marks a,b must be different because a beats every C vertex but every C vertex beats b. If the two witness base vertices are different, the two induced cyclic blocks are disjoint. The odd-cycle packing formula counts all combinations of the independent choices, at least (1+2^|P|)(1+2^|R|)>1+2^t.

It remains to handle the **shared-base witness** w. The arcs a->C->b->w->a hold, regardless of where w lies among C. If b->a then a,C,b directly form the cyclic block and prove the bound. If a->b, for each nonempty even subset E of C the directed cycle a -> E (in increasing order) -> b -> w -> a has odd length |E|+3. These distinct cycles contribute 2(2^(t-1)-1)=2^t-2, in addition to the empty packing and at least one original directed triangle (weight 2). So H>=2^t+1 here too. This case is why simply assuming a homogeneous type or multiplying two triangle families would be invalid.

Finally every one of <=2^k type classes has at most floor(log2(X-1)) vertices, proving the cutoff. Exact membership at bounded H therefore needs only enumerate these shorter transitive complement words.

Audit: 81,382 distinct labeled apex/type-word presentations (k=1,2 with lengths 1..7, k=3 with lengths 1..4, all apex tournaments), 49,657 strong cases of order at least 3. For each, independently build tournament, test forward/reverse reachability and count Hamilton paths via subset endpoint DP; all meet H>=2^t+1 with exact equality present. For n<=9 integer counts fit 32-bit arithmetic. Proof is all-order.

Connection to the KPS S18 peer's marked triangle-SCC divisibility: we also price physical marks instead of scalar class size. S147's square-sum triangle support, S145's disjoint vs shared partner ports, and S153's maximum matching growth expose precisely the distinction between separate and shared witness names. Here the 5-cycle recovers the common-witness case that a purely disjoint packing argument misses.
