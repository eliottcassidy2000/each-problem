# S142 archive transfer: exact cyclic-rotation refinement of path-cover amplification

Cycle 7/5413, chronological index 5156, Session142. [Pinned S142 path-cover amplification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session142_tournament_odd_spectrum_20261102/path_cover_amplification/PROOF.md) proves k!p_k>=H binom(n-1,k-1), and the active module multiplier n+2. Here its incidence deficit has a precise two-layer decomposition recording the *closing arc* and an empty cyclic-order chamber. This yields stronger actual-source lower bounds, not the unrestricted Chan–Pak spectrum.

## Exact cyclic class identity

Let T be a tournament on n>=2, H its number of directed spanning paths, C its number of directed Hamilton cycles counted without cyclic starting point (take C=0 for n=2), O=H-nC its number of open spanning paths (the first vertex points to the last). For 2<=k<=n let p_k count unordered k-path covers as in S142.

For each unordered cover, divide its k! orders of the k nonempty paths into cyclic classes, each of size exactly k. For a given cyclic class, inspect the k directed joining arcs from the last vertex of one path to the first of the next, including the wrap. The entire ordered concatenation is a spanning directed path iff every join other than the omitted wrap is present. Consequently precisely three possible class types occur:
* all joins present: exactly k valid orders, and each resulting path is closed;
* exactly one failed join: exactly one valid order, giving an open path;
* at least two failed joins: no valid orders.

Let Z_k count the last type across all unordered covers. The number of cyclic classes of the first type is C binom(n,k): cut a directed Hamilton cycle at any k edges, uniquely recovering its cyclic class of k internal paths. The number of second-type classes is O binom(n-1,k-1): cut each open spanning path in its internal k-1 gaps, and the unique failed wrap retrieves that exact path and cuts. Therefore

    (k-1)! p_k = C binom(n,k) + O binom(n-1,k-1) + Z_k.

Equivalently,

    k! p_k = [H+(k-1)O] binom(n-1,k-1) + k Z_k.

This exact nonnegative decomposition strengthens S142 all k. In particular

    H(C3[T,K1,K1]) = (n+2)H + (n-1)O + 2 Z_2.

Every cyclic homogeneous context has at least this amplification by the inherited H(Q)>=3 and W_2>=1. For general context Q use the full kernel:

    H(Q[T]) >= sum_k W_k(Q) [H+(k-1)O] binom(n-1,k-1).

The k=1 term is H; there is no ambiguity from a cyclic class of size one because we apply the rotation argument only to k>=2.

## An arithmetic strengthening

The automorphism action on spanning vertex words is free (S142 prime-lane proof); it also preserves open/closed status. So g=|Aut(T)| divides O and nC. Since n also divides nC, one has O congruent to H modulo lcm(n,g). Thus O is at least the least nonnegative residue of H modulo lcm(n,g), and the exact active multiplier gains at least (n-1) times that residue over the old (n+2)H floor. For a prime H=p>3, S142 proves asymmetry and n_core<p in the strong core, hence positive residue p mod n_core whenever n_core>1. This is strictly stronger than the old parity-only +1 at even n whenever that residue is positive. It gives a necessary homogeneous-port cost, not an exact prime constructor.

## Random test control and what it forgets

For a fair uniformly random labelled tournament, n>=3, every candidate cyclic class of k marked nonempty ordered paths has independent internal and cyclic-join arc tests. The internal paths have n-k distinct arcs; the k closing/join arcs are distinct unordered pairs and use no internal arc, even when k=2 (n>=3 excludes the double-singleton exception). Candidate classes number n! binom(n-1,k-1)/k by choosing a permutation and cuts, quotienting k rotations. Thus

    E Z_k = n! binom(n-1,k-1)/k * 2^(-(n-k)) * [1-(k+1)2^(-k)].

Meanwhile E H=n!/2^(n-1), E O=n!/2^n, E C=n!/(n 2^n). All coefficients are exact from independent physical arcs. This is a null-model expected deficit, not a stochastic assertion about an actual target tournament. For a fixed board Z_k is an actual zero-order chamber register and cannot be replaced by this expectation.

## Archive and peer links

* [S142 module amplification proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session142_tournament_odd_spectrum_20261102/path_cover_amplification/PROOF.md) supplies the exact maximal run kernel, but its k! preimage bound forgot the closing arc. The cyclic partition restores the lost mark.
* [THM-1975 path-cover polynomial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-1975-the-path-cover-polynomial-is-the-refined-compositional-invariant.md) distinguishes the module profile from the scalar H; we refine its coefficient by cyclic feasibility.
* [Archived harmonic zeta relative-circuit construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_hamiltonian_paths_stable_zeta_top_harmonic_20261210.md): opening a marked closed circuit has a precise consumer, not an interchangeable scalar label. Opening at an actual missing wrap here determines an entire order fibre.
* [Peer S118 formal deletion/shared products](https://github.com/eliottcassidy2000/each-problem/commit/513352e65bbfdbb53ca1126d4ed73764c56612b0): the zero-surplus merger is invisible to a scalar count. In the present model the empty cyclic classes Z_k are the distinct missing sidecar, while exactly one failed join creates an open path rather than a vanished class. The two circuit models are not identified.

Next: find a sharp universal lower bound on O/H (or Z_k) for strongly connected tournaments of order n. The residue improvement alone need not be large enough to close the prime lanes.
