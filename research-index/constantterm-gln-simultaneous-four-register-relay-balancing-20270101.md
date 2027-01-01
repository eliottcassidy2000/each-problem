# GLn routing: simultaneous four-register integral relay balance

## Source pass and novelty boundary

Pinned constantterm/gln commit 9924a353b78b2920c20fdf585ae0e302d6206451. Personally read to EOF today:
- [Splitting/CloudRouting.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/CloudRouting.lean): Balances, cl_of_balances, vertexBlockRouting_holds.
- [CloudRouting/RelayCounting.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/CloudRouting/RelayCounting.lean): pair-fibre rank modulo h, valiant_exists_relay_balanced, slots, exists_layers, squared costs.
- [CloudRouting/Cells.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/CloudRouting/Cells.lean): actual walk, sum_router unique extension after zero-filling, wires_eq_up_to_router_uses.

Initial [audit ledger](https://github.com/eliottcassidy2000/each-problem/blob/8b3338eb361f1b6f934b2deaf54506b5b54e5a8b/research-index/constantterm-gln-audit-20261230.md) remains the dependency baseline. This is a bounded source pass and independent mathematical extension, not an upstream Lean replay. Shannon already proved the sharp linear combined endpoint error 2h−2 by splitting endpoint incidence into h-blocks and peeling matchings ([peer proof](https://github.com/eliottcassidy2000/each-problem/commit/5765330ce200da069839136cba2eef86b72467d4)). The extension below retains **every ordered pair bin and every relay's total load**, simultaneously with that estimate. This matters if named pair rank is itself an observer rather than a disposable implementation detail.

## The exact four-register theorem

Let A be any nonnegative integral rectangular matrix of named wire multiplicities, A_uv counting wires from left port u to right port v, with repeated wires distinct. Fix h≥1 relay names. There is an integral splitting A=Σ_{w=1}^h A^(w), A^(w)≥0, such that each of the following four scalar registers of every summand differs from its original value divided by h by less than 1:

1. each ordered pair multiplicity A_uv;
2. each left margin R_u=Σ_v A_uv;
3. each right margin C_v=Σ_u A_uv;
4. the total T=Σ_uv A_uv.

In particular each read is its floor or ceiling quota, with equality forced when divisible. This is stronger than balancing endpoint margins only, and stronger than ranking separately in every original ordered pair.

Proof: suppose k colors remain and B is their residual matrix, with residual margins r_u,c_v and total b. Make a directed circulation network s→u→v→t→s, with lower and upper bounds on each arc respectively floor and ceiling of its associated residual register divided by k. The associated registers are r_u, B_uv, c_v, b, respectively. Scaling the residual flow by 1/k supplies a feasible fractional circulation exactly. Integral circulation with integral bounds gives an integral choice X of the next color; e.g. subtract all lower bounds, add a supersource and supersink for the resulting demands, and use integral maximum flow. For each scalar register v= hq+r originally, 0≤r<h, the first chosen value is q or q+1. If k remaining copies have residual scalar kq+s with 0≤s≤k, its floor and ceiling relative to k are q or q+1 (forced at endpoints); removing either permissible value leaves (k−1)q+s' with 0≤s'≤k−1. Thus every subsequent choice stays within the ORIGINAL quotas simultaneously. At k=1 use the remainder. Finally assign arbitrary disjoint named wires in each pair to their integral slot counts. This proves existence and a finite algorithm polynomial in the matrix size, h, and input bit lengths using standard integral max-flow.

The proof needs neither a group law nor the assumption that the two shores have equal cardinality. For the source set H with |H|=h, identify both shores with H; a same-location wire contributes two endpoints (one on each shore). For each u,w the combined load obeys

    L_uw = R_u^(w)+C_u^(w) ≤ ceil(R_u/h)+ceil(C_u/h),
    h L_uw ≤ R_u+C_u+2(h−1).

The latter error is sharp for any h with just one same-location wire: the assigned relay carries two ends, while the original location has two ends total. This agrees with Shannon's bound rather than claiming its improvement. Crucially the pairwise marginals are still balanced, unlike an arbitrary clone matching. An exact tight per-location capacity formula is an upper bound here, not a claim that the combined load is globally optimized for each individual instance.

A uniform independent convex-energy corollary: for v=hq+r, every integral h-partition of v has squared sum ≥ hq²+r(2q+1), with equality precisely for floor/ceiling parts. Moving a unit from any part at least two larger to a smaller part strictly lowers the square sum. Our simultaneous splitting therefore minimizes each individual register's quadratic cost (and any separable convex cost with the same scalar loss for every relay), all at once, across the four registers. Weighted nonnegative sums of these costs also attain their independent lower bounds. The combined-end quadratic cost is NOT among these individual registers and need not be optimal.

## Source transport

Replace 2h² by 2h−2 in valiant_exists_relay_balanced, retaining the same original (ordered) pair quotas and additionally the global relay quota. With M=max_u total endpoints at u, source slots need
    r=ceil((M+2(h−1))/(h β))
layers (or max(1,r) if the positive-layer convention is needed); β>0. The source slots maps each named endpoint injectively into (layer, relay−position, slot), and the original unique-extension proof of sum_router uses only this injection, the translation identity, and zero-filling. No change to that transport argument. The leading routing-energy coefficient remains that of Shannon's sharper bound, while the additive padding is O(h³) rather than O(h⁵) at fixed β, C. No claim that the separate RankBalancing lemma, the world construction, or abc follows from this finite table.

## Exact finite replay

Exhaust all 2×2 matrices with entries 0..4 and all binary 3×3 matrices, h=2,3,4,5 (4,548 banks). Instead of implementing circulation, enumerate the floor/ceiling choices for each current matrix cell, cut immediately on the two margins and total, then recurse with the residual table. 287,710 exact integer comparisons (individual quotas, combined bound, and all four quadratic energy minima); 902 combined bound equalities encountered by the deterministic first-acceptable selection. This is independent finite replay of the theorem, not its proof by testing. Pseudocode:
    for k=h,...,1:
        X = first matrix with X_uv in {floor(B_uv/k),ceil(B_uv/k)}
            and row, column, total values in residual quotas
        check original quotas, h*(row_X+col_X) <= row_A+col_A+2(h-1)
        save(X); B -= X
    for each original register v:
        check sum_w register(X_w)^2 == h*(v//h)^2+(v%h)*(2*(v//h)+1)

## Archive connections

Three actual source draws at math commit 687c3017d0d196dd2b09f51bebb17da29016f407:
- [AMM 12592 epoch closure in nonnegative transportation form](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/amm12592-epoch-closure-nonnegative-transportation-form-boxeph.md): Bernstein coefficient coupling breaks the ordinary network-matrix integrality proof. Here a true circulation makes integrality exact; this is not a solution of the epoch closure.
- [Bott reversible batch arities transportation forest](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/bott-reversible-batch-arities-transportation-forest-census.md): named intersections and forced cut weights; here the joint pair entries remain explicit instead of being reconstructed from margins.
- [THM-2545 word-stratified Hall arrival](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-2545-word-stratified-hall-arrival-criterion-and-owner-word-transportation-hostile.md): diagonal avoidance needs joint support and transport, not only marginal data. The exact quota theorem can be applied separately to each stratum, but simultaneous additional arbitrary overlapping stratum margins need not be a flow problem.

Next question: if one more physical label partitions each endpoint's incident wires differently, identify exactly which joint read banks still have an integral network representation. A general three-axis table is not automatically totally unimodular. This is where the stronger mark-preservation promise, rather than the scalar padding saving, becomes substantive.
