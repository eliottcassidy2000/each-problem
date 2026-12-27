# Conditional mean from a fixed number of named hub stars

Archive transfer 646, kind-pasteur:2026-03-14:S75; nominal [checkpoint](https://github.com/eliottcassidy2000/math/commit/af67d3fa91c675e3a802764defb4f74c358c472a) followed the substantive [level-two Fourier result](https://github.com/eliottcassidy2000/math/commit/931085e7cb3d1b7dfacbc5ed8ae0fd7c1766a05b), recovered by search. The archived general one-magnitude extrapolation is false when multiple nontrivial even-edge path blocks occur; transfers 640 and 643 establish exact block weights. Here is a different and useful compression of the entire conditional mean.

Fix orientations of all arcs incident with a named set of k hubs, and fill the m=n−k unmarked vertices' internal arcs independently and uniformly. Then E H is determined by the marked hub subtournament and the 2^k counts of unmarked vertices of each out/in type into those hubs. In fact the following formula is exact and requires only a bounded-in-k bank of arithmetic operations, independent of m except factorials and binomials.

Enumerate each order of the hubs (k!). There are k+1 gaps between/at their ends. Each internal gap has one of three types: empty (require its directed hub–hub edge), singleton (assign one unmarked vertex satisfying both fixed boundary arcs), or long (assign two distinct ordered endpoint vertices satisfying their respective fixed boundary arcs; leave a nonnegative number of further unmarked vertices between). Each external gap is empty or positive (assign one vertex at its hub boundary; leave any nonnegative number further outside). Let h be the number of endpoint/singleton slots, j the number of positive gaps, and g the number of flexible gaps (long internal or positive external). Let A be the number of injective assignments to the h marked slots satisfying all their incident arcs. This depends only on the type histogram: sum over 2^k types for each slot, enforcing the allowed signs; multiply the falling factorial of each type count by its usage multiplicity.

Write r=m−h. For r≥0 and compatible empty-gap hub–hub arcs, the gap pattern contributes

2^(j−m) A r! binom(r+g−1,g−1),

where the binomial factor is defined as 1 if g=r=0, and 0 if g=0,r>0. This is because all unconstrained vertices are ordered in r! ways, and their placements among the flexible gaps are weak compositions; each resulting word has exactly m−j random internal edges. Sum these contributions over every compatible pattern and hub order. The number of patterns and slot-type choices depends on k only, and the largest number of slots is 2k. This is a finite-parameter exact first-moment observer. The formula remains valid at m=0.

One hub is the simplest closed form. With s=outdegree−indegree at the hub, E[H|hub]/E H = 1+[(n−1)−s²]/[n(n−1)] for n≥2, from the exact degree-two Walsh wedge term (all higher star terms vanish). In particular a source/sink yields ratio 2/n. The two-hub formula distinguishes their four named types, not just the two degrees.

Exact comparison against the full orientation cube: 740 conditional means at k=1,2 for n=3–6 agree. This is an expectation, not a worst-case H decoder; the peer's [adversarial score read](https://github.com/eliottcassidy2000/each-problem/commit/8f85d70e1f559ad6311d937ced34076e5a8533a4) concerns a distinct physical recovery requirement. Replay in transfer 647.
