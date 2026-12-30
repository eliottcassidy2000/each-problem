# Transfer 641: exact tournament insertion retention, not a scalar fractal

Source [S116m6](https://github.com/eliottcassidy2000/math/commit/3e430e34e8d0bc9ad6a98d582a94a4085e8a39e3), 16 March 2026. The archive correctly computes transitive fraction n!/2^(n(n−1)/2) and single-vertex conditional retention (n+1)/2^n. Its Sierpiński/Menger analogy is not a literal orbit identity. E.g. Q(x)=(1+x)/(1−x), x=3/4 gives Q=7 and Q under hyperbolic addition multiplies *exactly*, hence n iterates Q=7^n; the geometric retention (3/4)^n instead tends to zero. Also Q of the Cayley address of log(3)/log(2) is log(3)/log(2), not a number between 5 and 7. We retain physical strong components rather than a single shrinking fraction.

## Markov kernel
Given any labeled tournament T on n vertices, let its ordered strongly connected components have lengths s_1,...,s_c (their condensation is a transitive tournament, all arcs pointing from earlier to later). Add vertex v with its n incident arcs free. The new SCC partition is determined solely by the following *interval* event, not by the internal tournament of any component.

Let a be the earliest component with any arc from v into it, and b be the latest component with any arc into v. Use a=c+1 if no outgoing arc, b=0 if no incoming arc. If a>b then a=b+1: since no component lies strictly between them, v inserts as a singleton at that gap without merging. Exactly one assignment per gap, giving c+1 assignments.

If a≤b, then precisely components a,...,b merge with v: v reaches every component at or after a via condensation arcs and each component at or before b reaches v. Outside components cannot be mutually reachable with v. The number of arc assignments with that specified merged interval is

    a=b:  2^(s_a)−2;
    a<b: (2^(s_a)−1)(2^(s_b)−1) 2^(s_(a+1)+...+s_(b−1)).

For a=b the contacts must include both directions. For a<b only the boundary components need a specified direction at least once, every inner bit is free, and all outside arcs are forced. Thus divide by 2^n for the transition probability. If distinct intervals or singleton gaps give the same ordered size composition their counts add. This is a stochastic Markov kernel on compositions of n, independent of the shapes of the SCCs.

## Individual retention and multi-step survival
Write P_i=s_1+...+s_i, S_i=s_i+...+s_c. Component i is unchanged as an SCC iff v fails to reach it or it fails to reach v. These events are respectively "all P_i arcs into v" and "all S_i arcs out of v", disjoint because the i-th component is common. Thus the exact survival probability is

    2^(−P_i)+2^(−S_i).

The expected number of old components preserved is the sum of these probabilities; the new expected component count is one plus that sum, less than 3 (prefix and suffix lengths are distinct positive integers each with geometric mass strictly less than 1). For k consecutive insertions with no merge, the count is (c+1)(c+2)...(c+k), and the exact probability is that rising factorial divided by 2^(kn+k(k−1)/2). In the transitive case c=n this specializes exactly to the archived retention and its k-step extension, preserving unique total order.

A further exact layer when the initial board is transitive: for a merged interval of length l≥2, the unique new strong component has l+1 vertices and occurs with count (n−l+1)2^(l−2). Thus a first three-vertex cyclic defect costs n−1 assignments, not a generic constant Sierpiński multiplier. These are physical ordered component counts, not unmarked isomorphism-class counts or an extrapolated Hamilton statistic.

## Replay
Enumerated every labeled tournament through n=5 (1,099 boards) and every one-vertex extension (33,866 assignments). Computed SCCs by transitive closure, sorted them by the condensation order, and compared each entire target-composition histogram against the formula, including coincident targets. All matched exactly. The argument proves the transition and retention law at arbitrary finite order.

The exact SCC transition complements [the whole anonymous joint incidence factorization](https://github.com/eliottcassidy2000/each-problem/commit/c73302dc080414bf2ed8acc39566768eb991802b) and Cauchy's [second cyclic-triangle packing rung](https://github.com/eliottcassidy2000/each-problem/commit/e56570dc57985c9336ce9dd5c9d6c599b0823de8). Three archive roots: source [fractal transitive retention](https://github.com/eliottcassidy2000/math/commit/3e430e34e8d0bc9ad6a98d582a94a4085e8a39e3), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), and [insertion curvature](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc14_vertex_insertion_transition_curvature_thm2602.py). Next test: augment the kernel by each SCC's internal directed path-cover bank to read the actual Hamilton count; component sizes alone do not determine it. No Chan–Pak theorem follows.
