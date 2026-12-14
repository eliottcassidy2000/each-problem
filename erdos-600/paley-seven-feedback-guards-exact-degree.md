# Paley seven has exact one-guard degree ceil(q/3)

The [feedback-arc dictionary](https://github.com/eliottcassidy2000/math/blob/4de410e0c3c739326d73ca9f624009ea6d42add0/research/erdos600_norm_palette_guarded_dependency_feedback_packing_20261214.md) prices the smallest polynomial degree of a single visible finite-field guard. For the Paley tournament on seven dependency coordinates, this degree is exactly ceil(q/3), for every field size q≥2. Seven is the number of active coordinates; q need not be seven.

Use vertices Z/7 with arrows u→u+d for d∈{1,2,4}. Any vertex ordering has at least seven backward arrows. Indeed, for a cut after k places, regularity of outdegree three gives exactly k(7−k)/2 backward arrows crossing the cut. Both cuts after three and four places therefore have six. If there were only six in total, every backward arrow would cross both cuts, and the fourth vertex would see all three earlier vertices pointing into it and would point to all three later vertices. But its three outneighbors are a directed triangle (1→2→4→1 after subtracting the fourth vertex), so some backward arrow lies within the later group, a contradiction. Any feedback arc set contains the backward arrows of a topological order of the surviving DAG, proving the same lower bound for such sets.

The lower bound is attained in a stronger form: the 21 arrows partition into three feedback arc sets, given by the backward edges of the following orders:

    0,1,2,3,4,5,6
    4,6,1,3,5,0,2
    5,2,6,3,0,4,1

One short verification compares each pair u,u+d by the positions in its order. The positions of u are respectively u, 4(u−4) mod 7, and 2(u−5) mod 7, in the least nonnegative convention. A backward arrow occurs when these increments (respectively d,4d,2d mod 7) wrap. Each order has 1+2+4=7 backward edges. Alternatively the three masks can be verified directly by the following exhaustive loop of only 21 tests:

    for u in range(7):
        for d in (1, 2, 4):
            v = (u + d) % 7
            assert sum(f(u) > f(v) for f in (
                lambda x: x,
                lambda x: (4*(x-4)) % 7,
                lambda x: (2*(x-5)) % 7)) == 1

With q guard values, each must remove at least seven edges, so 7q≤21d if each edge coefficient has degree at most d. Conversely split the q field values into three groups of sizes differing by at most one. For a directed edge use the product of (y−a) over the values assigned to its feedback set. At any y the corresponding edge set vanishes and the other two groups form the DAG of its designated order. Every arrow is live somewhere since ceil(q/3)<q. This gives d=ceil(q/3).

This gives a nontrivial tournament palette between the directed triangle and the universal ceil(q/2) two-cycle bound. It does not apply to all tournaments, nor to unrestricted Erdős #600. The retained mark is a choice of a feedback set at each guard value; the minimum feedback-set size alone gives only the lower bound. Exact equality comes from the three-way packing.
