# Seven compatible chambers do exist: the obstruction is completion, not topology

Transfer 736/5413, Kind-Pasteur S116n9 ([source](https://github.com/eliottcassidy2000/math/commit/5e58849ecd43b2d0aa5ddb8baf2db9e61ae75df7)). The source's conclusion that H=7 is forbidden is correct, but its proposed three independent butterflies argument confuses pairwise intersection with disjointness, adjacent chambers with cyclic rotations, and a selected set of paths with the complete path family of a tournament. This note gives two literal repairs: exact seven- and twenty-one-chamber partial comparisons, and a many-chamber compatibility law.

## 1. Actual forbidden-count proof, distinguished from the proposed geometry

The archive already has the [all-order SCC proof of H=7 exclusion](https://github.com/eliottcassidy2000/math/blob/db36cfb98bfaee482aade16e07a2676885b98325/07-reflections/thm343-complete-proof-via-scc.md). The OCF H=Σα_j 2^j forces α_1=3 and higher α_j=0: other arithmetic possibilities with fewer cycles violate the elementary disjoint-pack bounds. Thus the three odd cycles pairwise intersect and belong to one SCC. A strong component of size 3 or 4 has one or two odd cycles, respectively, while strong size≥5 has at least four (the usual directed triangle lower bound and Hamilton cycle at size five). This is the credited published-in-archive mechanism. It is not a statement that every seven chambers must overlap inconsistently. The exact H=21 exclusion is a separate result in the [small-gap atlas](https://github.com/eliottcassidy2000/math/blob/db36cfb98bfaee482aade16e07a2676885b98325/05-knowledge/results/chanpak_gluing_targets_one_vertex_20261116/SEVEN_TWENTYONE.md). Three *disjoint* directed triangles instead give H at least 27 by the OCF (all subsets of the three form packings). The [previous chamber transfer](https://github.com/eliottcassidy2000/each-problem/commit/10d1264ef0fdd348a9f408a07faeb5842b965433) showed that adjacent permutation chambers cannot both be directed Hamilton paths; cyclic rotations meet in codimension two, not across a facet.

## 2. One missing comparison gives exactly both forbidden chamber counts

Take the five labels 0,...,4 with lexicographically indexed unordered pair bits, where bit1 means i→j. Start with mask 8 and delete the comparison on pair 02. The resulting oriented near-tournament D (no ties, exactly one *missing* arc of K5) has the following seven Hamilton paths:

    04321,10432,21043,30421,31042,32104,43210.

It is strong, since it contains the directed Hamilton cycle 0→4→3→2→1→0. In the two completions the extra paths are:

    insert 0→2: 43021,43102;
    insert 2→0: 20431,32041.

Each completion has H=9, but their intersection is precisely the seven displayed paths. Hence no eighth or ninth named path is individually forced by these seven compatible chambers or by the known comparisons. The theorem excluding H=7 says that at least two extras occur in *some* locations of each completion; their identity can differ. This directly refutes the proposed universal geometric closure mechanism.

Similarly at n=6, mask24 with pair15 deleted has exactly 21 Hamilton paths. A directed Hamilton cycle is 0→5→4→3→2→1→0, so it is strong. Filling the single missing comparison yields H=23 or H=41 (two genuinely different extra-path budgets). These orders are the least possible for the two one-hole values: maximum H at order≤4 is 5 and maximum at order≤5 is 15. Ordinal singleton padding preserves the partial path count (not strong connectivity); no claim of arbitrarily large strong partial examples with constant counts is made.

Complete labeled single-missing-pair census through order six, indexed by the unordered pair of completed H counts:

- n=3: seven {}; twenty-one {}
- n=4: seven {}; twenty-one {}
- n=5: seven {"9,9":240,"9,15":120,"9,13":240}; twenty-one {}
- n=6: seven {"9,9":2880,"9,15":1440,"9,23":1440,"9,13":2880,"11,19":1440}; twenty-one {"23,41":1440,"25,43":1440,"25,33":1440,"25,31":1440,"29,33":1440,"29,37":1440}

This counts each one-hole board once, not twice. All 251,084 candidates on orders 3..6 checked. To reproduce: for each complete tournament with bit k=0 compute H and the number of paths using the corresponding directed edge u→v by the endpoint-split sum Σ_{S∋u,v∉S} E_u(S) F_v(V\S), where E counts terminal and F initial Hamilton paths. Subtract this count, then group by H of the original and flipped board. The five-path list above was verified independently via lexicographic DFS.

## 3. A joint compatibility theorem for arbitrarily many named chambers (fixed number)

Let π₁,...,π_r be independent uniform permutations of [n], with r fixed. For each i<j let S_ij count matching directed consecutive arcs and O_ij count opposite-direction occurrences of the same unordered pair. Put λ=binom(r,2).

**Theorem.** As n→∞ the entire vector (S_ij,O_ij)_{i<j} converges jointly to 2λ independent Poisson(1) variables. Therefore the exact probability that the r chambers can all be Hamilton paths of a common tournament tends to exp(−λ). Conditional on compatibility, the shared directed contact counts S_ij converge jointly to independent Poisson(1), and with probability tending to 1 all repeated edges occur in exactly two distinct paths and the shared edges have pairwise disjoint endpoints. A compatible tuple forces r(n−1)−D distinct comparison orientations, with D⇒Poisson(λ), hence has exactly 2^{binom(n,2)−r(n−1)+D} labeled tournament completions. This concerns compatibility of a selected tuple, not whether it equals the full Hamilton family.

Proof via factorial moments. A requested directed adjacency occurrence on two named permutations specifies two directed arcs, or the opposite ones for O. When taking any fixed mixed factorial moment of total order k, expand into k such named events. For k underlying distinct edges with all 2k endpoints different, the number of directed choices is (n)_(2k). On each permutation, its m_i imposed arcs form disjoint oriented two-vertex blocks, so probability all imposed adjacencies occur is (n−m_i)!/n!=1/(n)_(m_i). Independence and Σ_i m_i=2k give contribution tending to 1, for every mixed factorial moment.

For every other support pattern, let q be the number of distinct underlying edges, v its number of distinct vertices, and t the total number of distinct directed-arc constraints across the permutations. Any inconsistent direction pattern has zero probability. Otherwise each permutation's constraints are a directed linear forest (or it is impossible), so contracting gives O(n^(−t)). Always t≥2q and v≤2q. If distinct underlying edges share a vertex then v<2q. If an edge supports two distinct selected overlap events, either the same pair of permutations was required to give both signs (impossible), the same event was repeated (excluded by factorial moments), or the edge appears in ≥3 permutations and contributes ≥3 to t. Thus every exceptional shape has v−t≤−1, and there are finitely many for fixed k,r. Its O(n^v) labelings contribute O(n^(−1)). The factorial moments converge to those of the independent Poisson vector; the standard moment criterion gives the claimed law. The same argument applied to pairs of overlap events gives probability O(1/n) of a multiply reused physical pair or two shared edges incident to one vertex. Since compatibility has limiting positive probability, it remains negligible after conditioning. Compatibility is exactly O_ij=0 at every pair because a tournament is free to orient every otherwise unassigned pair.

Thus even for r=7 a selected compatible family is not obstructed; it appears with positive limiting probability e^(−21). It will generally be just a proper subset of a larger Hamilton family. There is no contradiction with the exact H=7 theorem.

## 4. The overlap law after sampling actual Hamilton paths (annealed)

Sample r independent uniform permutations, then condition on all being directed Hamilton paths of an independent uniform tournament. Equivalently weight the tuple of permutations by 1_{compatible}·2^D, since the probability of their combined orientations is 2^(−r(n−1)+D). The limiting S_ij under this new law are independent Poisson(2), and every O_ij is zero. The distinct shared-edge property survives.

To justify tilting, use the exact two-permutation forward-only factorial moments. Conditional on the first path, requiring any j of its n−1 named directed arcs means the second path contains that oriented linear forest; it has probability (n−j)!/n! (contract each run). Therefore for s≥1,

    E s^(S_ij)=Σ_(j=0)^(n−1) (n−j)/(n j!) (s−1)^j ≤ exp(s−1).

By Hölder, the same uniform exponential-moment bound, with a larger finite constant depending only on r and s, holds for Σ S_ij. On the compatible event D≤Σ S_ij. Consequently the weights 2^D are uniformly integrable, and the Poisson limit transfers through the tilt; in the limit each forward-contact variable gets weight 2^S, making it Poisson(2), whereas each opposite variable is conditioned to zero. The normalizing factor tends to e^(−λ)e^λ=1. In particular E[H(T)^r]/(E H(T))^r→1 for fixed r, recovering the Hamilton concentration mechanism from the explicit contact law. This is a path-size-biased tournament model (T weighted by H(T)^r), not a claim about quenched sampling without bias at finite size.

At r=2, the exact no-opposite probability is Σ_(j=0)^(n−1)(−1)^j (n−j)/(n j!) = E_(n−1)+(1/n)E_(n−2), E_m=Σ_(j=0)^m(−1)^j/j!, by the same contraction and inclusion–exclusion. More refined two-variable corrections were previously computed in the [signed overlap third-order polynomial](https://github.com/eliottcassidy2000/math/blob/db36cfb98bfaee482aade16e07a2676885b98325/research/signed-hamilton-overlap-third-order-polynomial.md); the present addition is the joint marked vector and its compatible/actual-Hamilton tilted laws for every fixed r.

Finite three-permutation replay fixing the first path to identity, exhaustive other path pairs:
- n=3: pairs 36, compatible 9, mean shared contacts among compatible 4.000000, normalized third moment 2.222222, tilted mean shared contacts 4.200000
- n=4: pairs 576, compatible 77, mean shared contacts among compatible 4.402597, normalized third moment 2.000000, tilted mean shared contacts 5.375000
- n=5: pairs 14400, compatible 1493, mean shared contacts among compatible 4.332217, normalized third moment 1.962222, tilted mean shared contacts 5.814836
- n=6: pairs 518400, compatible 46059, mean shared contacts among compatible 4.143750, normalized third moment 1.867778, tilted mean shared contacts 6.037775
These are finite controls, not the asymptotic proof. The limit predictions for the columns are compatibility e^(−3), compatible mean contacts 3, normalized moment 1, tilted mean contacts 6. The exact counts already reveal substantial finite-order overlap multiplicities, including edges used by all three paths.

## 5. Crosswalk

- [Partial support image and completion](https://github.com/eliottcassidy2000/math/blob/db36cfb98bfaee482aade16e07a2676885b98325/05-knowledge/results/support_image_composition_20261026/image/README.md) contains an earlier two-missing-arc seven-path witness; the present witness is sharp with just one missing comparison, with disjoint extra path lists.
- [Near-complete missing matching](https://github.com/eliottcassidy2000/math/blob/db36cfb98bfaee482aade16e07a2676885b98325/research/cauchy-crypto044-optimal-near-complete-mark-bank-missing-matching.md) contracts adjacency runs in one permutation; here constraints are distributed over many independent marked permutations.
- [Signed overlap through third order](https://github.com/eliottcassidy2000/math/blob/db36cfb98bfaee482aade16e07a2676885b98325/research/signed-hamilton-overlap-third-order-polynomial.md) motivates distinguishing same and opposite contact signs.
- [Peer's new two-return transverse sphere](https://app.slack.com/archives/C0CR5PHT4LR/p1798279626291169) shows that chamber-links can indeed have genuine 2-dimensional topology; it does not make arbitrary topology a forbidden-volume test. [Peer's mandatory-arc result](https://github.com/eliottcassidy2000/each-problem/commit/cd4d6ee4d3cbf81e0c0bdb6765e6417622d86a14) keeps actual common Hamilton paths under a comparison flip, precisely the intersection used in section 2.

The exact holes in the complete tournament spectrum are not changed. These proofs sharpen what compatibility, completion and a scalar volume can each encode.
