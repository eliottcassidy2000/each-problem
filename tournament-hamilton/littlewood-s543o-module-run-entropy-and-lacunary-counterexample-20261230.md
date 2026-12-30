# Exact module-run polynomial and Hamilton entropy ordering failure (S543o)

Transfer 1836: [Oracle S543o](https://github.com/eliottcassidy2000/math/commit/83484e5097d04dc6f13a4e936a4eea3374e7347f). Independently audited by arithmetic_bridges, including exact rational event sweeps. Scope: Hamilton counting and information loss, not unrestricted LRC or an extremal Hamilton theorem.

## The actual modular composition formula

Let T be a core tournament, T_i nonempty tournaments of sizes s_i, and T[T_i] their lexicographic substitution (every edge between distinct fibers has the core direction). For each i define P_i(r) as the number of ordered partitions of all its labeled vertices into r nonempty directed paths, each with its own directed order. If π runs over all permutations of the s_i vertices and b(π) is the number of adjacent steps of π that are not arcs in the required direction, then
P_i(r)=Σ_π binom(s_i−1−b(π), r−1−b(π)),
using zero outside the allowed range. Concatenating the r ordered paths gives a unique permutation; cuts at all bad steps are mandatory, and remaining cuts may be placed at good steps, proving the formula.

For positive r_i≤s_i let W_T(r) count all words of length Σr_i over core vertices with each i occurring r_i times, adjacent letters distinct and following a directed arc of T. Then the exact Hamilton count is
H(T[T_i])=Σ_r W_T(r)∏_i P_i(r_i).
A directed Hamilton path in the substitution has a unique maximal-run decomposition by fiber. Its run word is of the required type, and its runs in each fiber are an ordered partition into nonempty directed paths. Conversely these data concatenate to exactly one Hamilton path. This is a bijection.

If the core is transitive, no directed core word can return to a fiber, and only r_i=1 occurs: H=∏ H(T_i). This explains the archive's ordinal-block examples. It is not true for arbitrary disjoint modules. For the core C3 and each T_i a transitive pair, each P_i(1)=1, P_i(2)=2. Valid words move around the directed cycle; lengths3,4,5,6 contribute respectively 3,6,12,24, giving H=45, not H(C3)∏H(T_i)=3. More generally identical transitive t-vertex modules give at least 3(t!)³ paths by singleton interleaving; the asserted log-additivity can lose an unbounded amount.

There is a true entropy chain rule replacing it. Choose a uniform Hamilton path in the full tournament, let W be its random run word, and let r_i(W) count its occurrences of i. Conditional on W, the internal path-cover choices are independent uniform choices from the P_i(r_i(W)) ordered covers by the bijection. Thus
log₂ H(T[T_i]) = ShannonEntropy(W) + Σ_i E[log₂ P_i(r_i(W))].
A single ordinary Hamilton entropy of each child is not sufficient; the run multiplicities price the actual interleaving. This gives a precise recursive framework for the user’s tournament decomposition.

## Exact counterexample to AP entropy maximization along the time walk

At order5 use the archive's half-turn orientation of a sorted speed list (adding a common speed shift does not change comparisons). On the AP (0,1,2,3,4), exact uniform-time masses of H=1,9,11,15 are 1/4,1/12,1/4,5/12. For the lacunary bank (0,1,2,4,8), they are 1/8,73/168,45/168,29/168. These were computed twice by integer grids of denominators24 and336, with all arc-change walls t=j/(2d) for the distinct positive differences d included and one exact midpoint per chamber; Hamilton paths were counted by subset DP and independent permutation recursion.

The AP mean log₂ H is 2.75688940295..., whereas the lacunary mean is 2.97844509058..., reversing the archive's claimed regularity fingerprint (its selected lacunary example differs). Their difference is exactly
[59log₂9+3log₂11−41log₂15]/168>0,
since 9^59·11³>15^41 (or use 9^4>15^3). No numerical floating decision is needed. This refutes universal mean-entropy maximality of AP speed systems, not their tight observer-loneliness property.

## Global H cannot certify marked loneliness

For odd n, an AP regular-polygon configuration at t=1/n has no antipodal pair or coincident pair. Therefore the full labeled half-turn tournament remains unchanged on a nonempty interval about that t. At a slightly smaller t, the adjacent speed1 has distance t<1/n from observer0, so the observer is not lonely, yet H and every unmarked and labeled tournament-only statistic are identical to those at the tight polygon. This counterexample is on the same primitive speed bank; it does not require any assertion about global H-maximizing tournaments.

Connections: [S542o's exact Eulerian reversal-shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/7816ae3cbea79a097a89b32b3f0b4a2e55ce5c56f), S538o's same-orbit metric loss, and S542's full status-law decoupling. The peer's [weighted difference-sign clock](https://github.com/eliottcassidy2000/each-problem/commit/dd29701ecee5dd0c232e870e4bb8a0c8b599c10c) is a complementary arithmetic phase register (the present result does not assume its covariance theorem). The core new distinction is entropy of the interleaving run word plus conditional path-cover entropy, rather than blindly multiplying child Hamilton counts.
