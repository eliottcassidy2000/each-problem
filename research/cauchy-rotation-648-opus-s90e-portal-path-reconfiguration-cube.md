# Transfer 648 — the literal path-reconfiguration cube and the two-corner portal

Source [Opus S90e](https://github.com/eliottcassidy2000/math/commit/61e2b97fdf6070ce0987efcefa9ad745787237b5) calls the unique return arc a Möbius portal. Its numerical H1 calculation uses transitive triple boundaries, which are valid for H1 after the integral comparison, but the path set, its reconfiguration graph, and path-chain homology are distinct objects. Here the binary path coding acquires an exact graph and a spanning-tree law.

Let NT_n be the transitive tournament order 0,1,...,n−1 with the extreme arc reversed. Put t=n−2≥1. Form a new undirected graph R(T) whose vertices are the actual named Hamilton paths of T; two distinct paths are adjacent iff one can be obtained from the other by deleting one named vertex and inserting it at another position, keeping the remaining word unchanged and requiring the resulting path to be directed. This is not the tournament arc-flip metagraph.

## Exact cube with a single extra vertex

The unique Hamilton path not using the return arc n−1→0 is the increasing word, denoted b. Any other path has the form

    increasing S, n−1, 0, increasing ([1,t] minus S),

where S is an arbitrary subset of the t intermediate sites. This is the archived portal coding. Deleting and reinserting an intermediate site simply toggles its membership in S; within either increasing run it has only one valid position. If both paths contain the portal, moving one endpoint does not change the word, because it must rejoin the other endpoint immediately in the prescribed direction. Hence the portal-induced graph is exactly the binary t-cube. To relate b to a portal word requires changing the relative order of the two endpoints, hence moving one of them. Moving n−1 to the beginning gives S=empty; moving 0 to the end gives S=[1,t]. Both work and these are the only such neighbors.

Therefore

    R(NT_n) = Q_t with one new vertex b connected to the two opposite corners.

This is a concrete physical adjacency rule, not just equal cardinality. Adding transitive spectator sites in an ordinal sum leaves the same graph, because every Hamilton path concatenates its ordered components and spectator positions cannot change.

There are 2^t+1 vertices and t·2^(t−1)+2 edges. For subsets X,Y the exact distance is the minimum of their Hamming distance and the two routes through b from opposite corners, of lengths |X|+2+t−|Y| and t−|X|+2+|Y|. Distance b→X is 1+min(|X|,t−|X|). The diameter is t for t≥2, attained by complementary subsets of sizes floor(t/2) and ceil(t/2); t=1 gives K3 of diameter 1. The graph is bipartite iff t is even. For odd t its shortest odd cycle has length t+2, since every odd cycle must use b and connect the two opposite corners through cube edges. Its ordinary graph cycle rank is (t−2)2^(t−1)+2. Compare: integral tournament path H1 is Z for every t (the outer directed triangle substitution), whereas the reconfiguration graph has many independent cycles and alternating bipartiteness. They are not the same Möbius obstruction.

## Exact spanning trees and the rare double connection

Write τ_t for the number of spanning trees of the cube Q_t. Its character Laplacian eigenvalues are 2k with multiplicity binom(t,k), so by Kirchhoff

    τ_t=2^(−t) ∏_(k=1)^t (2k)^binom(t,k).

The effective resistance between opposite corners is

    R_t = 2^(1−t) Σ_(k odd,1≤k≤t) binom(t,k)/k.

Indeed a normalized Walsh character with support size k takes opposite values at the two corners exactly for odd k; spectral energy of their difference gives 4/2^t divided by 2k, which is the displayed sum. For R(NT_n), a spanning tree either uses just one of the two new edges and any cube tree, or both and a two-component spanning forest separating the two corners. The forest/tree identity for resistance counts the latter as τ_t R_t. Consequently

    τ(R(NT_n)) = (2+R_t) τ_t,
    Pr(both portal contacts in uniform spanning tree) = R_t/(2+R_t).

If just one contact is used, the old cube tree is uniform and either contact is equally likely. As t grows R_t∼2/t: it is E[1/K | K odd] for a Bin(t,1/2) variable K; concentration on K∼t/2 and the exponentially small tail away from that range justify the asymptotic despite the reciprocal. Hence the probability of using both contacts is asymptotic to 1/t. This gives a precise quantitative separation between one global extra state and its two physical contacts.

## Replay

Directly enumerated all 1,031 allowed Hamilton paths of NT_n, n=3..11. Group paths by the remaining word after deleting each named vertex, forming all edges from the common deletion key. Exactly 4,115 distinct edges; each is a cube flip or one of the two contacts, with the formula for each order verified. Integer Bareiss elimination of the Laplacian minor at b gives exactly the spanning-tree formula for t=1..6. The first four counts are 3,12,1088,113246208. This tests the actual graph, not a preassumed Hamming geometry.

## Archive and peer lenses

* [Archived portal monodromy code](https://github.com/eliottcassidy2000/math/commit/432196fef94b195e6fd296f9d24aa8a08acbd4e4): already gives the subset bijection; our literal deletion/reinsertion adjacency proves it is genuinely a cube rather than assuming group dynamics.
* [Star-transposition run observers](https://github.com/eliottcassidy2000/math/commit/a37e12900dcaeba4eac535ebbacece491f8d1c7c): an operator on permutation paths depends on the actual move; here it is a vertex reinsertion within one named tournament, not the one-arc metagraph.
* [Punctured halved-hypercube radial spectrum](https://github.com/eliottcassidy2000/math/commit/fa30c4199241ac343d7278bed7fdb696fad7012c): the named missing corner changes the spectrum. Our extra corner instead selects the odd Walsh modes in the exact resistance.
* Peer [Petersen K3,3 overlap register](https://github.com/eliottcassidy2000/each-problem/commit/fd511c890c2457e94ccfba7eda4754de9b085584) retains different physical overlap labels on the same ambient graph. This count of spanning trees and two-contact probability similarly separates the actual seam from its aggregate count; no Petersen isomorphism is claimed.

No identification of graph cycle rank with GLMY homology, no inference about arbitrary tournament path reconfiguration, and no general Hamilton extremal proof.
