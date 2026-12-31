# Full-complement tournament P6 gives unconditional numerical fairness without assuming spreadability (ZFC)

This is a deduction from [Lagrange's induced-copy representation theorem, Sections 1–5](https://github.com/eliottcassidy2000/each-problem/commit/a12e4c91ceb7bda3884704d0e0af12acb7b3e2a8), itself using [Glazer's Borel prognostics theorem](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex), and [Littlewood's full-complement partial-swap lemma](https://github.com/eliottcassidy2000/proven-conjectures/commit/f3c93f4ec84037bd6e99f12c7172c409509f3032). It closes the full-complement (stronger section domain) question, NOT the induced-only original full-board representation under mere vertex permutations.

## Statement

Let X be the space of all countably infinite labeled tournaments; regard it as the binary product on unordered edge coordinates. On Borel events assume P1 (nontriviality), P2 (positivity), P3 (disjoint cancellation), P4 (invariance under vertex bijections). For the even induced vertex bank, assume FULL-COMPLEMENT P6: fix every outside and crossing edge; if each induced-even-board section of E is below its corresponding F section in the original preorder, then E is below F. The sections are tournaments on a re-enumerated infinite bank. By vertex permutations this holds for any infinite co-infinite vertex bank.

Then the original full Borel preorder equals comparison of the iid fair edge probability mu. No P5, numerical representation hypothesis, or original spreadability is necessary. We use the cited Glazer/Lagrange representation on proper induced copies as established mathematical premises; the reduction here is ordinary ZFC and not a source kernel replay.

## Step 1: proper infinite vertex copies are calibrated

Fix an infinite co-infinite vertex subset S. Pull the comparison back via the induced copy; all such copies give the same order by P4. Full-complement P6 implies induced-only V6 (events using two disjoint induced boards ignore cross edges). Lagrange Section 5 proves that the induced-copy order has S (injection invariance) and V6 and is therefore unanimous comparison over a nonempty family of dissociated exchangeable numerical laws. Importantly this is a statement about the proper-copy comparison, not the full-board order.

Littlewood Section 2 proves from full-complement P6 and P4 that every finite edge flip preserves equivalence of all Borel events. For completeness: a transposition of i,j inside an infinite proper vertex bank is sectionwise equivalent by P4, and hence jointly equivalent by P6; choose two disjoint infinite sets A,B of other vertices with infinite complement. Apply the three partial swaps on {i,j} union A, {i,j} union B, {i,j} union A union B. Spokes swap twice and ij flips thrice, giving a single-edge flip. Finite cylinder atoms thus equivalent. This conclusion passes to every proper induced copy. In its unanimous representation each member must give every labeled finite edge cylinder equal mass, since equivalence is equality under every member. Finite additivity and nontriviality give fair probabilities; countable additivity of the REPRESENTING proper-copy numerical laws now determines every Borel probability. Thus the comparison of all proper induced copies is exactly the fair measure comparison.

## Step 2: numerical sections for any coordinate subset of one bank

Let K be any subset of the unordered edges inside an infinite co-infinite vertex set S. Suppose for two Borel full-board events E,F, their section measures in the K variables satisfy mu_K(E_y)<=mu_K(F_y) for every fixed assignment y of all other edge variables. Integrate over the extra induced-S edges outside K. Product Fubini gives the same inequality for every S section, since we now hold only the edges not inside S fixed. By Step 1 these numerical inequalities give qualitative comparisons of the S sections; by full-complement P6, E<=F. Equality implies equivalence. This is the only section rule used below.

## Step 3: a finite coordinate cover suffices to calibrate ALL Borel events

Partition the vertices into three infinite sets V0,V1,V2. Partition the edges into three disjoint countably infinite groups K0,K1,K2: K0 contains the cross edges V1--V2 and internal V1 edges; K1 contains V0--V2 and internal V2 edges; K2 contains V0--V1 and internal V0 edges. Each group lies inside the corresponding proper vertex bank S_i=V\V_i, so Step 2 applies. The full edge space is a product of three independent fair binary tapes under the reference numerical mu, but we are not assuming the qualitative preorder is represented by it.

We show any event E is equivalent to the simple ruler event U < mu(E) for a fixed fair binary ruler U on a chosen last group. Let the variables be y0,y1,y2. Binary expansions provide Borel reference uniforms on each group, and splitting a tape into even/odd positions gives two independent reference tapes on the same group.

First read E sectionwise in K0. Put p(y1,y2)=mu_0(E_{y1,y2}), a Borel function by product integration. Step 2 gives E ~ {U0 < p(y1,y2)}, where U0 is its fair ruler.

To integrate K1, exploit its spare half: split y1 into y1' (an even sub-tape reindexed as the whole group) and an independent uniform V1 from its odd sub-tape. Replace p(y1,y2) by p(y1',y2); Step 2 in K1 justifies equivalence for every fixed U0,y2, since y1' has the same reference law as y1. Next replace the condition U0<p(y1',y2) by (U0+V1 mod 1)<p(y1',y2). For each fixed y1,y2 both K0 sections have the same measure, hence equivalent by Step 2. Now for every fixed y0,y2, the K1 section has measure
    p1(y2)=integral p(y1',y2) dmu_1(y1'),
since V1 is independent reference-uniform. Therefore Step 2 in K1 gives equivalence to {U1<p1(y2)} using the standard ruler U1 on the full K1 tape. This step removes ALL dependence on K0, including cross edges.

Apply the identical operation to K2, splitting it internally and rotating U1 by its spare ruler. We obtain equivalence to {U2< integral p1 dmu_2}={U2<mu(E)}.

Every comparison between these final ruler events is exact by inclusion, positivity/cancellation and proper-copy fair calibration (K2 subset S2); in particular strict inequality of reference masses is strict qualitative order. By transitivity the original E,F compare exactly by their mu values. This proves the full Borel theorem without assuming global numerical continuity, original spreadability, or independent qualitative multiplication. Conversely fair numerical measure satisfies all given axioms by Fubini.

The key is a three-bank cover of edge coordinates PLUS sectionwise reservoir rotations. Unlike a disjoint-vertex induced-only section rule, full-complement P6 permits Step 2 on cross-edge coordinates as well, and this is why the theorem does not resolve the weaker original spreadability gap.

Three archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Vitali observer ledger](https://github.com/eliottcassidy2000/math/commit/e423946b4d26fd4c34846f82a443daf714324e09), [AMM fair extractor](https://github.com/eliottcassidy2000/math/commit/a8573225c3b1c730734bc73da483b264f890b2bc). This is a representation theorem for the stronger domain of P6, conditional on the cited disjoint-copy representation and Glazer theorem; no unresolved numerical representation premise is left in this strengthened setting.
