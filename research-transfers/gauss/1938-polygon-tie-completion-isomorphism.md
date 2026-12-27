# Transfer 1938 — complete isomorphism and converse count of polygon tie completions

Source https://github.com/eliottcassidy2000/math/commit/3662704a9a9e709c0a893df0224b5eabf385f05b (Codex S575 / HYP-2091).

On the full regular polygon of size 2q, q≥2, short clockwise arcs are fixed and each antipodal edge has one arbitrary bit. This is NOT the same as deleting the observer from a regular polygon (Transfer 1924 handled that). Every completion is strong because consecutive vertex arcs form a directed cycle. Every out-neighborhood is a consecutive block immediately clockwise from its root and is a transitive tournament in circular order; similarly for its in-neighborhood. Consequently the entire cyclic order is intrinsically reconstructed from ANY chosen root by the root followed by the unique transitive order of its out-neighbors and the unique transitive order of its in-neighbors. Hence any isomorphism between completions is a genuine rotation of the polygon, and any converse isomorphism a genuine reflection. No hidden permutation quotient remains.

For a rotation of order d|2q, an invariant completion exists only for odd d (otherwise the rotation subgroup contains the halfturn swapping antipodal endpoints). For odd d the q antipodal pairs form q/d orbits, each giving two consistent choices. Burnside gives the exact number of isomorphism classes
 A_q=(1/(2q)) sum_{d|q,d odd} φ(d)2^(q/d).
For reflections i↦a−i, even a fixes two antipodal vertices individually and cannot reverse their edge, so has no fixed anti-completions. Odd a fixes no vertices, acts on q pair labels with one invariant swapped pair for odd q and none for even q, giving 2^ceil(q/2) anti-completions. There are q odd axes. For the index-two extended group of automorphism/converse actions, number of merged orbits = (A_q+SC_q)/2. Subtraction of rotation contributions in Burnside gives
 SC_q=2^(ceil(q/2)−1).
Thus first pairwise-converse distinct classes occur at q=6 (12 sites), A=6,SC=4. This is class counting by an honest isomorphism theorem, not just a geometric orbit count.

Every completion has q vertices of degree q and q of degree q−1, hence identical triangle count c3= (2q choose3)−q[(q choose2)+(q−1 choose2)]. It still has nonconstant Hamilton count. Exact representative-mask DP (bits for arcs i→i+q, i=0,...,q−1; canonical minimum mask over rotations):
q=2: [[0,5]]
q=3: [[0,41],[2,45]]
q=4: [[0,629],[2,653]]
q=5: [[0,14937],[2,15313],[4,15461],[10,15565]]
q=6: [[0,513669],[2,521869],[4,526425],[6,526425],[10,530293],[12,531141]]
At q6 the converse pair masks4,6 share H526425 while the remaining four scores differ, and all have the same degree histogram. Recurrence D(S,j)=sum_{i∈S−j,i→j}D(S−j,i), singleton1, H=sum D(full,j). All counts exact within 32-bit magnitude at these sizes. No extremum assertion for unrestricted tournaments.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b09f238553f6f0ab5a8fbea5fd468241cb67fb19 — kps-2026-06-22-S39: session-log + memory (census completion: bounded+single-swap proven {AP,GW}, residual=multi-swap+unbounded)
- https://github.com/eliottcassidy2000/math/commit/3e2ad694449a516c0e1eb47528d4f58414b4ed64 — kind-pasteur-2026-03-07-S29: session close-out, SESSION-LOG update
- https://github.com/eliottcassidy2000/math/commit/48e850df2e4ddb0a397332bde30510b2e6e646fa — opus-2026-03-12-S66: RMT/free probability — moment ratios, Hamming landscape, hyperplane inequality

The finite core census requires retaining the actual deletion card; the master decomposition and circulant orthogonal moment data separate scalar spectra from named physical choices. This completion family supplies an exact quotient and a finite Hamilton test on the same geometry.
