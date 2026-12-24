# S246 addendum: two longer reset factors, with credit

[KPS's earlier proof](https://github.com/eliottcassidy2000/each-problem/commit/840006001dd3625e39e412d1e5d47ca41aa52206) identifies two minimal rank-one factors outside the six-state avoidance language. The finite equality through length 10 in my preceding S246 note is not an all-depth equivalence: it fails at length 14. Here is an improved rigorous prime-word upper bound using these independently identified factors.

Let P,Q each be OJ or JZ. The two words P OZJJJOZZJJ Q and P JJOOZJJJOZ Q act respectively by

    (25,7,25,7)^T (55,0,138,0)
    (193,55,193,55)^T (7,0,18,0).

Direct multiplication of O/Z/J integer matrices proves these identities (O J = J Z as maps). Both primitive output columns have D>=E>=0, U>=d>=1 and U>=E. Those inequalities and nondecreasing positive D are preserved by each subsequent letter, so the retained scalar factor and continued column's first component are both integers >1. Thus all eight spelled words are forbidden in a prime-output description, even without requiring a physical representative of the primitive column.

Intersect the preceding six-state language with avoidance of these eight finite words. State is the pair of its old DFA state and the longest suffix that is a proper prefix (possibly empty) of one of the eight words. Start (Z,empty). On each letter first apply old DFA, reject if old transition fails or the suffix+letter ends in a forbidden word; otherwise retain its longest suffix in the prefix list. Breadth-first enumeration gives 56 reachable states. Let T be its transition-count matrix. Compute v=T^100 1 exactly with integers. For every state i the following integer inequality holds:

    1000000000*(Tv)_i <= 2803192596*v_i.

This is reproducible solely from the displayed automaton construction and the previous six-state table. Since v>0, T^n 1 <= T^n v <= (2.803192596)^n v, giving a rigorously sharpened upper exponential base 2.803192596 (numerical PF estimate 2.803192595837...). The earlier base 2.803199198... applies to the old sufficient exclusions only. The full reset ideal and prime-output classification remain open. This is an exact finite automaton update, not a claim that the eight words exhaust longer failures.
