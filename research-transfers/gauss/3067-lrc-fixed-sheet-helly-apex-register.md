# S579 transfer: a literal interval gluing test for fixed apex-sheet witnesses

Source [HYP-2101](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-2101-lrc-apex-lift-certificate-sheaf.md). Keep a chosen integer sheet vector a_i and phase shifts α_i for positive speeds v_i. The simultaneous good-time section in a closed time window [l,u] at threshold h is the intersection of [l,u] and intervals
I_i(h)=[(a_i+h−α_i)/v_i,(a_i+1−h−α_i)/v_i].
This is a physical common-time certificate, unlike a mere round-class or local pair label.

**Theorem.** The largest attainable h in [0,1/2] on this fixed sheet (provided h=0 is feasible) is
min(1/2, min_i(v_i u−a_i+α_i), min_i(a_i+1−α_i−v_i l), min_{i,j} [v_i(a_j+1−α_j)−v_j(a_i−α_i)]/(v_i+v_j)).
The full section is exactly [max(l,max_i lower_i), min(u,min_i upper_i)] if nonempty. Strict positive length at h is equivalent to every lower endpoint being strictly below every upper endpoint (and l<u).

Proof: the inequalities lower_i≤upper_j, lower_i≤u, l≤upper_j and h≤1/2 are equivalent to the displayed bound by multiplication with positive speeds. This is the one-dimensional Helly condition: all pair intersections imply a global section, and a single named pair of endpoints certifies failure. It remains valid when a lift changes one speed or a phase, using the updated endpoint pair. More precisely the global intersection length can change by no more than max absolute lower-end shift plus max absolute upper-end shift. Thus an old positive-length section with length larger than that sum persists under a simultaneous lift, even if individual active owners switch.

The integer sheet is essential. For example at h=1/4, speed 1 with phases 0,1/3,2/3 has three circular good arcs of length 1/2 that pairwise intersect but no global point (their centers are separated by thirds). Their literal interval lifts cannot be selected pairwise independently. The missing gluing is exactly consistent integer sheet ownership. This counterexample is a phase model, not integer-speed LRC. HYP-2101 needs a global selection of allowed physical sheets or an exposed positive interval from failed cheap-pair gluing; the theorem handles only fixed sheets. Compare the [two-terminal conditional register](https://github.com/eliottcassidy2000/each-problem/commit/983172f8ff05a3a1d5eaa5be325b2eb5392e1fb1): pair observables become sufficient once the named global skeleton is fixed, not before.
