# Physical strong frames attain both Berggren interval extremes at every depth
2026-12-30. Companion to [S335 interval fragmentation](https://github.com/eliottcassidy2000/each-problem/commit/d871811fbcc5a50a992059ddab26812b3cdd7c5b), whose eligibility-list extrema did not assume actual realizability.

For each m>=2, both bounds C_min=2^(m-2) and C_max=2^m are attained by literal marked frames of strong tournaments on m+6 vertices, with the same named four anchors at every depth. This answers the physical frame question, not the unmarked spectrum problem.

Use a transitive ascending spine and hubs x,y with x->y. Lock the three increasing runs R0,x,R1,y,R2 by the four distinct anchors a=max R0, b=min R1,c=max R1,d=min R2. Set x->b, y->d, a->x, c->y, and all other hub/spine arcs from the spine to the hub. The other possible hub directions incident with the four named vertices are fixed by this rule, with no conflict. For each free spine site t the eligible run labels are exactly
    0 if t<a;
    1 if b<t<c;
    2 if d<t.
This follows from the fixed anchor joins; interiors need no additional hub adjacency.

Minimum family: prescribe spine order
    b, u1, d, a, u2, ..., um, c.
Then u1 has E={0,1}, and all u2..um have E={1,2}. By the exact fragmentation recurrence, the first two free sites use one merge each and consume both endpoint flags. All remaining steps double the count of intervals. There are exactly 2^m legal paths in the frame, and 2^(m-2) full-level slope intervals, the minimum proved in S335.

Maximum family: prescribe spine order
    b, c, d, u1, ..., um, a.
Every free site has E={0,2} (the middle-run interval contains no free site). Both endpoint flags remain but no neighboring branch pair is admitted, so every step doubles the interval count, giving exactly 2^m.

Both tournaments are strong. In the minimum family, x can reach every spine vertex via b and the ascending spine; each spine vertex can reach y via c. In turn y->d->a->x closes the return. In the maximum family, x similarly reaches every spine vertex via b; each spine vertex reaches x via a, and x->b->c->y->d->a->x connects both hubs. These arguments do not depend on m. Growing either family duplicates a free spine site inside its homogeneous block without changing the four anchors, so the same named frame returns at every depth.

At m=1 the minimum one-interval and maximum two-interval examples use the respective one-site truncations. Thus the abstract bounds are now all attained at every positive free-site depth.

Source dictionary: [S335 triple addresses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/TRIPLES_AND_FORESTS.md). This gives explicitly 2^m marked paths, not a claim that these are all Hamiltonian paths of the tournament. Nor does it prove the ordinary Collatz conjecture.
