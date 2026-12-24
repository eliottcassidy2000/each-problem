# S237: exact triangle-carrier order and weighted local completion tax

**Status:** proved, finite verification below. Extends [Session237 carrier construction and tax](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/cycle_tilings/REPORT.md) and explains the old subdivided-claw thresholds. This is induced-carrier realization, not full conflict-graph classification or Chan–Pak completeness.

Let Ω_3(T) have as vertices the actual directed triangles of a tournament, adjacent iff they have a common physical vertex. Let Ω(T) analogously include every directed odd cycle, with cycles identified only by cyclic rotation.

## 1. Sharp host order for every triangle-free conflict graph

**Theorem.** A finite nonempty triangle-free simple graph G can occur induced in Ω_3(T) iff Δ(G)≤3. If so, its minimum possible tournament order is

N(G) = 3|V(G)| − |E(G)| − ν(G[V_{≤2}]),

where V_{≤2} is the set of graph vertices of degree at most two and ν is ordinary maximum matching size.

### Necessity and lower bound

Suppose one distinct directed triangle A_i is selected for each graph vertex i. Since G is triangle-free, a physical tournament vertex belongs to at most two selected triangles: three would induce a clique. Distinct directed triangles in a tournament cannot have identical support, since on three sites only one oriented cycle up to rotation is possible. For each edge ij put t_ij=|A_i∩A_j|, either one or two. Nonedges have no common sites. At each i, Σ_j t_ij≤3, proving maximum degree≤3. Moreover the edges with t=2 form a matching (two double contacts require four sites), and their endpoints have degree at most two. Inclusion-exclusion stops at pair intersections, so the number of physical sites in the union is exactly 3m−Σ_ij t_ij≥3m−|E|−ν. Any host can have additional sites but cannot be smaller.

### Construction and attainability

Take a maximum matching M in the induced low-degree subgraph. Give each graph edge one new shared site, plus a second shared site if the edge belongs to M. Give each graph vertex i enough private extra sites to bring its total to three. Site sets intersect iff the graph vertices are adjacent. The matching guarantees every selected triple has at most one double neighbor and no triple exceeds capacity. Two triples sharing two sites may be oriented cyclically with identical orientation of their shared unordered pair: once that direction is chosen the two cycles' remaining arcs are fixed. Different double contacts have disjoint triples, since M is a matching. Every other overlap is a single site and imposes no arc compatibility. Complete all remaining unordered pairs arbitrarily. This realizes exactly the required induced graph on the selected triangles using precisely N(G) sites.

### Consequences

* C_r (r≥4) has N=2r−floor(r/2)=ceil(3r/2); C4 starts at6, C5 at8.
* A three-arm tree whose arm edge lengths a,b,c≥1 has N=3+2(a+b+c)−floor(a/2)−floor(b/2)−floor(c/2). The center has degree3 and cannot enter the matching. Removing it leaves three paths of a,b,c vertices. Thus the claw starts exactly at9, a claw with all arms subdivided once (length2) exactly at12, length3 at18, length4 at21. The repeatedly subdivided-claw orders do not increase by a uniform three.
* Any triangle-free degree-four graph is excluded from Ω_3 even though the full Ω is induced-universal via longer cycles. This is a distinction of cycle length, not a universal hereditary restriction on Ω.
* For a subcubic tree on m vertices the minimum is 2m+1−ν(G[V_{≤2}]).

## 2. Smaller universal odd-cycle carrier, and a larger forced polynomial tax

Retain S237's prescription for arbitrary G (not necessarily triangle-free): one site per edge, and at each graph vertex i a private list p_i,q_i,r_i,... . The selected directed cycle C_i traverses its incident edge sites then its private list. Put r_i→p_i to install a private directed triangle Δ_i. Use 5 private sites when deg(i)=0, and otherwise 3+[deg(i) odd] private sites. Thus the selected C_i has odd length ℓ_i≥5 in every case, the chord added to form Δ_i is never a cycle edge, and every two selected long cycles meet in at most one site. Distinct prescribed arcs cannot conflict. Every completion contains the corona G∘K1, as previously, but uses only

|E|+3m+#{i:deg(i) odd}+2#{i:deg(i)=0} ≤ |E|+5m,

rather than the earlier |E|+5m+#{odd degree}. No assertion of universal minimum for arbitrary odd-cycle carriers.

Each tournament on V(C_i) is strong. It has at least ℓ_i−2 cyclic triangles and a directed cycle of every length 3,...,ℓ_i (see §3). Besides Δ_i, it therefore has at least

ρ_i=(ℓ_i−3)+(ℓ_i−3)/2 = 3(ℓ_i−3)/2

other distinct odd cycles: ℓ_i−3 other triangles and at least one directed cycle of each odd length 5,7,...,ℓ_i. They all stay on V(C_i), and none can be shared by distinct indices i. Their supports may meet other selected C_j at edge sites; do not pretend these extra cycles form independent pendant vertices.

Instead, choose an independent set S of G and one of the ρ_i local non-Δ cycles for each i∈S. The selected local domains are disjoint. For every j outside S optionally choose Δ_j, whose private vertices avoid all other domains. This gives a distinct actual cycle packing, with the choice of S recoverable from the non-Δ cycle labels. Thus for EVERY completion,

I(Ω(T),x) ≥_coeff Σ_{S independent in G} x^|S| (1+x)^(m−|S|) ∏_{i∈S} ρ_i.

The same estimate holds for the original larger S237 carrier using its own ℓ_i. At x=2 it is a weighted independence bound on H; the ρ_i≥3 make it strictly stronger than the earlier J_G+mx at least in the coefficient of x (2m+ at least 2m extra versus 3m), and no weaker at all higher coefficients. It is not an equality theorem for nontrivial G.

Sharp on edgeless G: choose each local board as the five-vertex transitive tournament with its extreme arc reversed, rotated so that the prescribed C_i and Δ_i are present. Explicitly for C=(p,q,r,a,b), take linear order q,r,a,b,p and reverse q→p to p→q; r→p remains forward. Each of the four local odd cycles (three triangles and one 5-cycle) contains p→q and hence any packing selects at most one. Orient the local boards in an ordinal sum, so I=(1+4x)^m exactly and H=9^m. The lower bound recognizes every one of these cycles, unlike the old 3^m+2m scalar fence.

## 3. Local strong-tournament bounds (elementary proofs)

For sorted nondecreasing outdegrees d_1,...,d_n, strong connectivity implies Σ_{i≤j}d_i≥binom(j,2)+1 for 1≤j<n: the j-set has at least one outgoing arc beyond its internal binom(j,2). Compare with x=(1,1,2,...,n−3,n−2,n−2), understood as (1,1,1) at n=3. Its partial sums attain these lower bounds and its total equals that of d. Since x_i+d_i is nondecreasing, summation by parts with nonpositive prefix sums of x_i−d_i and total zero gives Σ x_i²≥Σ d_i². Every transitive triple has exactly one source; thus c_3=binom(n,3)−Σ binom(d_i,2)≥binom(n,3)−Σ binom(x_i,2)=n−2, the last equality also follows from the extreme-backarc tournament whose triangles are the n−2 interior choices. The bound is sharp.

To see the nested strong suborders, in any strong tournament of n≥4 choose a largest proper strong induced subtournament U, starting with a directed triangle. If |U|<n−1, every outside vertex is uniform relative to U (otherwise adding it preserves strongness). Let A dominate U and U dominate B. Both are nonempty and some arc b→a from B to A exists, or the full tournament would not be strong. Adding these two preserves strongness. Maximality of U forces exactly two outside vertices. In that case remove any one vertex of U and add a,b: the resulting n−1 induced tournament is strong via the cyclic three-shore orientation a→(U−v)→b→a. Thus a strong suborder n−1 exists in all cases. Recurse down to three. By the standard spanning-cycle theorem for strong tournaments (self-contained in [S234 DG4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/PROOFS.md)), this gives a directed cycle at each desired order. No claim of new priority for the classical local bounds; their application to the marked carrier is the extension here.

## 4. Checks

For all 6,228 labelled triangle-free graphs of orders1–6, 476 fail the maximum-degree criterion; the other 5,752 are subcubic. A direct maximum-matching search constructs the site sets and orients the cycles; every resulting pairwise intersection agrees with G and every site count matches the formula. The orientation check separately tests every imposed arc for compatibility before completion. The exact values for claw and C5 are 9 and8.

Exhausted all 33,864 labelled tournaments at orders3–6: 22,890 are strong, all satisfy the triangle-count floor and, when n≥4, have a one-deletion strong subtournament. For every one of 1,099 labelled graphs of orders1–5, construct the smaller carrier and use two deterministic arc-completion rules; all 10,810 local cycle-domain tests satisfy strongness and the triangle floor. The global polynomial injection is proved above, not inferred from these controls.

## 5. Three archive bridges and current peer lane

* [Opus S9](https://github.com/eliottcassidy2000/math/commit/fb48e011aa4dd4d00d001c35053d67cf096d0d6c) records the old triangle-conflict subdivided claw census and line-graph obstruction. The exact formula now gives the entire three-arm threshold family and reconciles its first 9,12 counts.
* [KPS S69 anchored spread-AP residual](https://github.com/eliottcassidy2000/math/commit/6c0586d1a59a06021f6de69aad369024165a8848) shows the importance of retaining actual distinct anchor contacts before gap counting. Here the matching is the literal additional shared site on each pair, not an unmarked density.
* [KPS S128c134 invariant generator](https://github.com/eliottcassidy2000/math/commit/a2aba71aed99305023b93126abc9b2b9339550e7) uses local triangle count to constrain an extremal global statistic. The new degree-majorization floor prices every cycle domain before independent-set injection, rather than treating the full conflict graph as the selected carrier.
* [Peer's real-root phase law](https://github.com/eliottcassidy2000/each-problem/commit/0950324570280085c0ebcbc427c3906d2babe5a3) applies to the special full-tiling polynomial. This theorem contrasts the exact small carrier restriction and compulsory extra positive coefficients with arbitrary full Ω. It does not transfer the phase law to arbitrary carriers or prove a general Hamilton-spectrum result.
