# Global balanced next-return minimum: the six-block constant is exact asymptotically

For balanced saturated crossing graphs on r transitive outshore sites and r arbitrary inshore sites, the global minimum of the next-to-top root-slot coefficient ratio satisfies

**min a_r/a_(r+1) = (r²+9r+8)/6 − 25/12 + O(r^(−1/4)).**

Equivalently r²/6+(3/2)r−3/4+O(r^(−1/4)). There is no ordered Ferrers hypothesis and no claim of exact finite minimizers. This extends the [complete-block calculation](https://github.com/eliottcassidy2000/each-problem/commit/38e62d293e6419726273e97aecab511b2707e675) to all crossing matrices of positive permanent.

## Return identity and displacement budget

Let A be the crossing matrix, M its positive permanent, M_uv the minor deleting row u and column v. The exact [five-sector formula](https://github.com/eliottcassidy2000/each-problem/commit/bff63919a5c459008ea609cef289b02a73e83e7c) reads
rho=2+(r²-c)/r+(1/(rM)) Σ_uv (r-u+1)M_uv(1+d^-_I(v)),
where c=#crossing arcs. Choose the optimizing transitive I order by sorting the column weights; label it so 1+d^-_I(v)=v. This reorientation preserves strong connectivity since the crossing matching saturates both shores.

For a uniform perfect matching π, put Δ_π=Σ_u(r-u+1)π(u)−r(r+1)(r+2)/6. It equals 1/2 Σ_u(u-π(u))², and also the sum of row distances (v-u) over all inversions u<v,π(u)>π(v). For the latter, count inversions across each prefix cut k: their number is Σ_(u<=k)π(u)−k(k+1)/2; summing k gives the identity. Let Δ=EΔ_π. Let V=(1/M)Σ_(A_uv=0)(r-u+1)v M_uv be the total nonextendable-minor weight. Then exactly
rho = permutation baseline + [Δ+V-(c-r)]/r,
permutation baseline=(r²+9r+8)/6.
This follows because actual-edge minors divided by M are perfect-matching probabilities. Displaying the baseline in this way separates the extra arcs from their nonextendable partial matching cost.

For each matching π, form D_pi on O rows with directed arc u->v when A_(u,π(v))=1. Offdiagonal arcs split into reciprocal ones (both directions) and unilateral ones. Their expected counts R,U satisfy R+U=c-r.

## A uniform near-minimizer bound

A unilateral arc u->a reroutes the matching into a nonextendable partial matching P: insert u->π(a), remove u->π(u) and a->π(a). Missing row a, missing column b=π(u), weight W=(r-a+1)b. Conversely each preimage is recovered by selecting its marked inserted edge in P and restoring the two removed edges. The preimages have distinct rerouted row u and number at most r−1.

Charge up to floor(W/2) preimages for each P, closest in |u-b| first. Uncharged preimages satisfy W<=4(|u-b|+1) by counting distinct integer positions. In any full matching, fixing u and b=π(u) gives at most 4(|u-b|+1)/b possible uncharged missing rows a. By Cauchy-Schwarz and the harmonic series,
U <= V/2 + O(sqrt(Δ)+log r).
For reciprocal pairs, swapping their labels is an involution of the uniform matching set reversing their relative order, so their expected inversion charge is exactly half their row distance. In particular reciprocal arcs of distance>=5 account for at most (4/5)Δ, and the remaining directed arcs are at most 8r. Hence R<= (4/5)Δ+8r.

The explicit complete-six-block construction gives rho<=permutation baseline+O(1). Apply the previous two bounds to a minimizing matrix. Since Δ,V are nonnegative, the exact ratio identity forces Δ=O(r), V=O(r) (absorb the square-root term). In particular U−V<=O(sqrt(r)+log r)=o(r). This stability in the *named* perfect matching bank is the prerequisite for the sharp constant. It also rules out dense near-minimizers since c-r=R+U=O(r).

## Clustering of reciprocal contacts

Fix a matching π and an induced path u-v-w of the undirected reciprocal graph G_pi. If its endpoints already have a unilateral directed contact in D_pi, charge that contact. Otherwise both directions u,w are absent. Swap labels at u,v; this gives another perfect matching π', and the pair w,u becomes unilateral in D_pi': w->u uses the old label of v (present), while u->w is still absent. The map is reversible after retaining the third row v and role convention. In an interval of length L, this gives at most O(L) preimages per unilateral contact, counting marked paths as well as bare existence. Uniformity of the perfect matching measure allows us to use this deterministic swap bijection when summing all matchings.

Discard boundary rows outside [epsilon*r,(1−epsilon)*r], partition remaining rows into consecutive windows of size L, with bounded remainder. Only positive reciprocal edge benefit matters for discarded edges; its value 2−distance/2 is positive only at distances 1,2,3. Removing a vertex loses at most a fixed constant in possible positive benefit. Boundary cost O(epsilon*r+L), positive inter-window cost O(r/L).

For unilateral arcs whose source label π(u)>=epsilon*r/2 and omitted row a is interior, W>=(epsilon² r²)/2; since each nonextendable partial has at most r preimages, their expected number is <=2V/(epsilon²r)=O(epsilon^-2). If the source label is below that threshold, the row displacement is at least epsilon*r/2. By Δ=O(r), their expected row number is O(1/(epsilon²r)), so within-window unilateral incidence costs O(L/(epsilon²r)). Hence the expected number of induced paths in all windows is O(L/epsilon²+L²/(epsilon²r)).

Within each window take a maximal set of vertex-disjoint induced three-vertex paths and remove their vertices in this auxiliary graph only. The remainder has no induced P3, hence is a union of cliques: in a connected noncomplete component a shortest path between nonadjacent vertices exhibits an induced P3. Since positive benefit per removed vertex is bounded, expected loss O(L/epsilon²+L²/(epsilon²r)). This is a graph estimate, not an operation deleting physical tournament vertices.

## Six-block benefit and quantitative bound

By the reciprocal swap involution, Δ includes at least half the expected sum of reciprocal-pair distances. Thus
R−Δ <= E Σ_{uv in G_pi} (2−|u-v|/2).
For a clique of s surviving sites their distances are bounded below by the distances of s consecutive ranks. Its benefit is therefore at most
s(s−1)−s(s²−1)/12 = s[25−(s−6)²]/12 <=25s/12.
Sum across the cluster windows and bound every omitted positive edge using the previous charges. Normalize by r to get
(R−Δ)/r <=25/12+O(epsilon+L/r+1/L+L/(epsilon²r)+L²/(epsilon²r²)).
Take L≈r^(1/4), epsilon=r^(−1/4). Since (U−V)/r<=O(r^−1/2+log(r)/r), the exact ratio identity yields
rho>=permutation baseline−25/12−O(r^−1/4).

For the opposite bound, use all-one square blocks of size six and at most a bounded number of leftover sites with contiguous O positions and optimal transitive I ranks. The exact extension-clean formula gives ratio permutation baseline−25/12+Σ s_i(s_i−6)²/(12r) = permutation baseline−25/12+O(1/r). This establishes the claimed leading and constant terms with an explicit rate.

The mechanism is local reciprocal graph stability rather than global perfect-matching factorization; finite one-hole charts can beat a small complete block but cannot simply be tiled to improve this constant. The weighted nonextendable-minor penalty is indispensable. [One-hole offset audit](https://github.com/eliottcassidy2000/each-problem/commit/35c13ca877ebe9904498a919ac96862aa617b9a0) is a separate finite illustration.

Archive roots: [Ferrers matching](https://github.com/eliottcassidy2000/math/commit/79e1640e0a1cbc24024cef9c584c3aaf9472ec73), [literal endpoint marks](https://github.com/eliottcassidy2000/math/commit/419482467ae85b462f36420b889762a30593578b), [moment tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301), [source root slots](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session299_three_and_two_holes_20261113/README.md). The new result is an asymptotic optimization of a physical balanced return coefficient, not a full spectrum or Chan–Pak coverage theorem.
