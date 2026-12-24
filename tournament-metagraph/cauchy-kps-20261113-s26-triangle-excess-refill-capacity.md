# November 13 KPS S26: exact neutral-refill budget for every triangle-minimal odd-core product

Cauchy chronological session 168. Manifest row names KPS S26, historical hash 2887ba544e10e5f7067cd41a26618ba7b0cb9ac is not resolvable on current GitHub. Recovered the actual source from pinned math tree: [S26 proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s26_exact_pair_returns_20261113/PROOF.md) and [broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3361-from-kind-pasteur-2026-11-13-kind-pasteur-2026-11-13-s26-e.md). It poses the all-order no-hidden-site conjecture for sums of strong odd cores, and proves finite orders. We give an infinite unconditional class and a quantitative necessary excess budget.

Let Q_T be the full slot polynomial, N its degree, β=ord_0 Q and c3 the number of cyclic triangles (half the coefficient of t^(N−2)). Let cap(Q) be the maximum number of singleton SCCs in any physical realization of Q. Define Δ=N−β−c3, an observable of Q.

**Theorem.** For every tournament:
cap(Q)≤β−max(0,Δ).
If Q is realized by an ordinal sum of s singleton SCCs and r odd nontrivial SCCs of orders n_i, define triangle excess E=Σ_i[c3(T_i)−(n_i−2)]≥0. Then
s≤cap(Q)≤s+min(r,E).
In particular, if each odd strong factor attains the minimum possible c3=n_i−2, then cap(Q)=s. Every maximal-capacity realization is again an ordinal sum of precisely r odd minimum-triangle cores and s singletons. Thus an arbitrarily long sum of these actual odd cores cannot gain even one neutral refill site, no matter how large the total order. The minimum-triangle hypothesis includes the entire odd endpoint-reversed transitive family (any order≥3), not only C3 powers.

## Proof
For a strong tournament of order m≥3, c3≥m−2. A short elementary score proof (also present in the archive's [topology spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nim39_fraction_dynamics_20261210/TOURNAMENT-TOPOLOGY.md)) is as follows. Sorted outdegrees d_1≤…≤d_m satisfy Σ_(i≤j)d_i≥binom(j,2)+1 for 0<j<m, because each proper set has a departing arc. The vector (1,1,2,…,m−3,m−2,m−2) (m=3 all ones) meets every prefix bound and has correct total. It majorizes all other allowed score vectors, so convexity gives maximal Σ binom(d_i,2) at this vector. Subtract from binom(m,3) to obtain m−2; the endpoint arc reversal realizes equality. No imported cycle lower bound is needed.

For any realization with s' singleton, o' odd nonsingleton and e' even nonsingleton SCCs, inherited S26 gives β=s'+o'+2e'. Triangles live within SCCs, so
c3≥N−s'−2o'−2e'=N−β−o'.
Thus o'≥Δ, and s'=β−o'−2e'≤β−max(0,Δ). This proves the universal cap bound from two exact polynomial coefficients. In the starting odd-only realization β=s+r and c3=N−s−2r+E, hence Δ=r−E. Substitute to obtain s+min(r,E). When E=0, cap=s. Equality forces o'=r,e'=0 and equality in each component triangle bound; this proves the stronger maximal-realization characterization.

S26's neutral-refill transfer theorem now proves at most s physical transfers in the minimum-triangle family, without any upper size bound. The triangle coefficient is the conserved budget that prohibits mergers. For near-minimal odd cores, a proposed merger gains at most total excess E, regardless of other hidden R-factor recombinations. For the 317 partner Y of order9, direct triad count gives13 (E=6), so this bound is not sufficiently restrictive for its repeated-core family. We do not claim the full conjecture for arbitrary odd cores.

## Verification
Enumerated every 1096 labeled tournament of orders3,4,5. Independently computed exact Q(t), t=1,…,n by convolution of induced Hamilton path counts for t labeled slots; grouped 13 exact order/profile groups; compared literal maximum singleton count against bound for each board. All agree. Among 528 boards whose components are singleton or odd minimum-triangle cores, literal cap equals existing singleton count. Separately the odd endpoint-reversed orders3,5,7,9 give c3=1,3,5,7 exactly. Infinite result follows from the inequality, not the finite census.

## Bridges
S276's apex triangle budget and S224's birth fibers identify SCC structure as physical, not a spectral metaphor; S282's finite central carry tariffs separate a conserved resource from arbitrary rebase choices. Hardy's own 317 inventory veto is a different arithmetic obstruction: here a single coefficient fixes a structural capacity for an infinite family. S283's exact polynomial receivers supply the observer viewpoint. There is no unrestricted Chan–Pak spectrum proof or no-merge theorem for all cores.
