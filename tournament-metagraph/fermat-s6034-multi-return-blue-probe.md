# Multi-return blue probes: exact two-return law and sharp obstruction to unit edits (S6034)

Source [blue marked probes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_blue_marked_probes_20261118/README.md) asks for combining two marked contacts in the ordinal self-converse chart X→TT_s→X^op. The following exact theorem adds the two-return interaction, proves a sharp lower bound on the marginal edit of a second return, and extracts a higher marked cover bank with arbitrary numbers of returns.

## Exact two-return formula

Let X be a nonempty strong tournament, h=H(X), e_r be its Hamilton end count at r, q_r the optional two-cover with second slot starting r. For distinct marked r,t, define:
- Q=Q_{rt}: ordered 3-slot covers, first slot optional, second starts r, third starts t. Swapping the last two slots shows Q_{rt}=Q_{tr}.
- C_{tr}: ordered two nonempty paths covering X, first ending t, second starting r.
- D_{rt}: ordered two-slot cover, first slot optional, second starts r and ends t.

In the ordinal chart reverse both corresponding arcs r→r^op and t→t^op. For s≥0 its literal Hamilton count is
[
H_s(r,t)=h²+2^s(q_r²+q_t²)+2·3^s Q²-2(C_{tr}D_{rt}+C_{rt}D_{tr})-[s=0](e_r²+e_t²).
]

**Proof.** Divide paths by which new return arcs are used. With neither return there is the old h² count, except at s=0 where either deleted direct forward arc can occur in the middle junction, each losing e_r² or e_t²; they cannot coincide. With r-return only, the source one-return count contributes 2^s q_r². But in that count the unused forward t→t^op must also be excluded. It must occur in one of the two segments separated by the r-return: in the first segment, restrict to X and reflect the X^op slots, giving C_{tr} D_{rt}; in the second the two factors transpose. The center slot in the segment with the direct forward edge must be empty, so the center is allocated entirely to the other segment (factor1). This removes exactly 2 C_{tr}D_{rt}. The same argument interchanging r,t gives the other one-return term. Paths with both returns have three segments; fixed return order r,t yields a Q_{rt} read from X and Q_{tr} from X^op. Each center vertex independently belongs to one of the three segments. Both return orders are possible and separate, giving 2·3^s Q². No deleted forward edge can occur in this sector because both corresponding vertex pairs have already been consumed by the returns. This accounts for all physical paths once and proves the formula.

## Sharp positive marginal: no +2 from adding the second diagonal return

Put A=C_{tr}D_{rt}+C_{rt}D_{tr}. Then A≤Q². The injection from each constrained two-cover into Q is to split off the designated terminal vertex as its own final marked slot, leaving the other two slots. For C_{tr} split off t from the first slot; for D_{rt} split off t from the second slot. Use the converse roles for C_{rt},D_{tr}, swapping r,t slot labels to use the same Q carrier. The two product subsets in Q×Q are disjoint because their *second* factors D_{rt},D_{tr} have disjoint images: intersection would have both r and t singleton while requiring both r→t and t→r. Thus A≤Q² without multiplying independent marginal bounds.

Consequently relative to just the r-return,
[
H_s(r,t)-H_s(r)≥2^s q_t²-[s=0]e_t²+2(3^s-1)Q².
]
Every Hamilton path yields a distinct two-cover beginning its second slot at t, by splitting just before t. Hence q_t≥h. In a strong tournament on n≥3, a directed Hamilton cycle gives n differently ended Hamilton paths, so e_t≤h−(n−1). Also Q≥2: use both r,t as singleton marked paths and a Hamilton path of the remaining nonempty set; strongness ensures some edge from {r,t} to the rest, giving a distinct cover by moving one of those outneighbors into the corresponding marked slot and taking any Hamilton path of what remains (possibly empty). At n≥4, h≥5, so at s=0 the difference exceeds 12, and at s≥1 it exceeds 9·2^s+8·3^s−4. For X=C3, direct counts q_t=3, e_t=1, Q=2, A=2 give equality with the following **sharp minimum over strong X and distinct r,t**:
[
\min \Delta H_s=\begin{cases}12&s=0,\\9·2^s+8·3^s−4&s≥1.\end{cases}
]
In particular even adding a second corresponding return cannot realize a literal +2 edit in this blue chart. This does not rule out swapping different pairs of returns, or more general signed cancellation between physical charts.

## Higher marked receiver at every arity

For a nonempty marked set R of cardinal k, reverse every corresponding arc r→r^op. In a path using all k returns, there are k! possible return orders, and for each order the k+1 path segments read an ordered k+1-cover of X with its first slot optional and remaining slots starting at the k marks in that order. Let Q_R denote the number of these covers (independent of the order of marks by permuting slots). Reflection gives the same count on X^op. Thus the top term in the center-size s read is k! Q_R² (k+1)^s.

For s≥1 every remaining sector contributes a linear combination of i^s (1≤i≤k). Indeed fix the used return order and both arms' ordered paths. The center is merely allocated between the resulting j+1 segments. A forbidden forward corresponding edge of an unused return can occur only in a segment with empty center, when the named endpoints abut; inclusion-exclusion over those segment conditions prescribes some center slots empty. The number of free slots is an integer i≤j+1≤k; a term with i=0 vanishes for s≥1. The full H_s is therefore exactly a linear combination of 1^s,…,(k+1)^s. Evaluations s=1,…,k+1 form an invertible Vandermonde system; the highest coefficient gives Q_R by a positive square root. (For k=2 the explicit formula above uses just two extra readings because the existing single-return bank removes the 2^s term.) This is an exact higher marked receiver, not necessarily a complete reconstruction of the tournament or a minimal query count.

For k=n−1, Q_{V−v}=1+indeg(v). For k=n−2, with omitted u,v, put d_u,d_v their total indegrees and c their number of common inneighbors. Then Q=d_ud_v+d_u+d_v−c: allocate the two spare vertices to different slots (subtract collisions), or to the same slot in their uniquely directed order. The formula is independent of the orientation of uv once the two scores and common-inneighbor count are fixed. Thus the last two arities give the exact score and common-inneighbor Gram read, but not by themselves a named orientation reconstruction. Intermediate arities can carry new data.

## Exact controls and scope

Independent literal full-vertex subset DP checked the two-return formula for all strong labeled sources through order4 and a small order5 sample, 900 literal cases. The closed-form count was also scanned on 3285 strong source boards (all labels through order5 and 4000 deterministic candidate masks of order6); sharp minimum observed at s0,1,2 is 12,38,104, now proved for every order and s. The proof does not rely on finite sampling.

Three archive roots: triangular blue slot-polynomial inversion, the order-six same-P collision with different marked starts, and the zero-center lost-forward-edge term e_r². The peer [Weil two-unit seam rank](https://github.com/eliottcassidy2000/each-problem/commit/e8ca06f18920ba2e7b5fe119e21d0b20be035d35) and [Hardy bilateral nonlinear compression](https://github.com/eliottcassidy2000/each-problem/commit/3632a7d60d6341b9cb2a09994e6a46323006ead8) remind us to deduplicate physical paths rather than blindly summing route pairs. Here the disjoint-image inequality is exactly such an alignment argument. Neither the marked receiver nor the positive marginal obstruction proves general Chan–Pak or absolute shtuka.
