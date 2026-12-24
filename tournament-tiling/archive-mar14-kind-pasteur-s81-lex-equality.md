# Exactly when the naive lexicographic product formula holds

Source: [March 14 S81](https://github.com/eliottcassidy2000/math/commit/2b50eaca19ddb36afd2e4b6ec8e313125bd619e2). The naive product H(Q)∏ H(S_v) counts precisely the paths whose module visits are contiguous. The equality criterion for **arbitrary nonempty substituted tournaments** is:

    H(Q[S_v]) = H(Q) ∏_v H(S_v)
    iff every vertex in a nontrivial strong component of Q has |S_v|=1.

For the if direction, any departure from and return to v makes a closed directed walk in the quotient. The only classes in which this can happen are nontrivial strong components, and there the singleton module cannot provide two visits. For the converse, take any nontrivial strong component C with an expanded module at v. There is a spanning directed cycle of C by Camion. Start at v, traverse its cycle and end at v. Complete the quotient word by one Hamilton path on each other SCC in the transitive component order. Split a Hamilton path of S_v into two nonempty successive pieces; all other modules use their ordinary Hamilton paths. This realizes an extra path outside the contiguous term. Thus for a uniform inner tournament of size ≥2 the naive formula holds exactly when Q is transitive.

Quantitative corollary: put h_v=H(S_v), c_v=c_(S_v)(2) the unordered two-path covers, and let g(C) count directed Hamilton cycles modulo rotation. Even before including paths that split two or more modules,

    H(Q[S_v]) ≥ H(Q)∏ h_v
       + Σ_{C nontrivial} g(C) · ∏_{D≠C} H(D)
         · Σ_{v∈C} 2 c_v ∏_{w≠v} h_w.

Each added path exposes the unique repeated module v, its ordered two-cover, the rooted Hamilton cycle between occurrences, and the external quotient paths. Hence no collisions across terms. More paths may arise if a return traverses only a proper part of its SCC. This is a first-return mechanism, not a spectral heuristic. The proof imports [Camion's Hamiltonicity theorem](https://www.numdam.org/item/RSMUP_1959__29__209_0/) for strong tournaments.

Roots S67 SCC mass, S80 exact path covers, S81 observed 45 versus 3. Gauss S194's two-active-volume formula refines the same distinction between a repeated module and its actual path pieces.
