# GLn cloud routing: the exact two-relay combined-load energy

## Source and scope

Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. This pass personally read to EOF:
- [Splitting/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/Defs.lean): NormalizedState, PS, XId, RId, HasRouterGadget, VertexBlockWireRouting, Cloud, Spl, Rounds; in particular the source's load includes both ends of each named wire.
- [Splitting/States.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/States.lean): FilteredAlphabet, IsSplittingState, step, injective placement, rw0/rw1/rw. The placement and rewrites maintain a left inverse or injective marked chart, zero-fill unused cells, and sum the gadget weights; they do not identify independent marks merely because their endpoints coincide.
- Re-read [CloudRouting.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/CloudRouting.lean), RelayCounting.lean and Cells.lean to EOF (already read last pass). Prior [four-register theorem](https://github.com/eliottcassidy2000/each-problem/commit/b202109958dfa0d5b747edb971fba0c92c41c5db) preserves ordered-pair, left and right margins, and global quotas, but did not optimize the combined endpoint square cost. [Shannon's linear padding](https://github.com/eliottcassidy2000/each-problem/commit/5765330ce200da069839136cba2eef86b72467d4) is a uniform upper bound, not that exact instance optimum.

This note proves the exact optimum for a binary split while preserving all four registers. It is independent mathematics, not Lean replay, and not a proof of the global abc or Langlands statements.

## The theorem

Let A be a nonnegative integral square table of directed wire multiplicities on a finite site set V (diagonal entries allowed, and named parallel wires kept distinct). Split it into two integral tables A+ and A-, insisting on floor/ceiling halves of each ordered-pair entry, each outgoing margin, each incoming margin, and the total. Let D_v=sum_w(A_vw+A_wv), with a loop counted twice. Let d_v=L_v^+ - L_v^-, where L^± are the combined endpoint loads.

Form a bipartite graph G with split vertices v_L,v_R. Put one residual edge from u_L to v_R exactly when A_uv is odd. Let r_v,c_v be its outgoing and incoming degrees. Add a length-two path between v_L and v_R whenever both r_v,c_v are odd, with a fresh private internal vertex. Call the augmented graph B. Let
- o = #v with r_v+c_v odd;
- b = #connected components of B that have all degrees even and an odd number of residual edges (equivalently an odd number of augmented edges).

Then, under ALL FOUR quotas, the exact minimum is

    min sum_v d_v^2 = o + 4b,

and hence

    min sum_v[(L_v^+)^2+(L_v^-)^2]
       = (sum_v D_v^2 + o + 4b)/2.

The certificate is computable by component search and Euler trails. The odd component register must be read after splitting the endpoint marks, not simply from the physical undirected multigraph.

### Reduction and lower bound

Give floor(A_uv/2) wires to each color in every pair, then color its sole remaining wire if odd. The canceled copies do not affect discrepancies. Conversely every quota-respecting pair splitting has this form in counts. Write each remaining sign as epsilon_e in {+1,-1}. Each split vertex discrepancy is the sum of incident signs of residual edges; its separate quota forces 0 if even degree, or ±1 if odd.

Sites with odd total degree contribute 1 each to the square sum. When both split degrees are even the two discrepancies vanish. When both are odd they belong to one augmented component and their sum is 0 or ±2. Consider an all-even component of B with odd residual edge count. If every both-odd site in it had combined discrepancy zero, summing residual discrepancies over that component would give zero: each even split contributes zero and every both-odd pair is internal. But the sum is twice the sum of its odd number of residual signs, which cannot vanish. At least one distinct site in each such component therefore contributes 4. This proves the lower bound even before imposing the overall total quota.

### Attainment, including the total quota

Use the following Euler decomposition in each nonempty augmented component.

1. If there are odd-degree vertices, decompose its edges into trails with endpoints the odd-degree vertices, each appearing once as endpoint. For example attach a common dummy hub to these vertices, take an Euler tour, and delete hub edges. Alternate signs along each trail. Every split vertex of even augmented degree has total discrepancy 0; the odd endpoints have ±1. Every new degree-two midpoint is interior to its trail, with opposite incident signs.
2. In an all-even component of even length, alternate signs around an Euler circuit. Every vertex discrepancy is zero.
3. In an all-even component of odd length, there must be a new midpoint (otherwise an Eulerian bipartite graph has an even edge count, by summing degrees on one shore). Start the Euler circuit at such a midpoint. Alternation leaves all vertices balanced except this one midpoint, whose two incident signs are equal.

Now remove the length-two paths. At each both-odd site the two split discrepancies are minus the signs of the two removed edges. They are opposite in cases 1 and 2 and all ordinary midpoints of case 3; they agree only at the single chosen midpoint in case 3. At an odd-total site exactly one split discrepancy is ±1, and the other is 0. Therefore all separate endpoint quotas hold and the lower bound is attained.

It remains to balance the total. Each trail in case 1 can be reversed in color independently, preserving every cancellation, since its genuine odd endpoints occur only once and each dummy midpoint has both edges on the same trail. Alternating signs give a signed sum 0 or ±1 over the trail; deleting opposite-sign pairs does not change that. Case 2 has residual signed sum zero. In case 3 the circuit has signed sum ±1 and the single same-sign dummy pair has sum ±2 with the same sign, so the residual sum is ∓1. Flip whole such circuits as desired. Thus all nonzero contributions to the global residual sign sum are independently ±1; choose signs to make its absolute value at most one. This supplies the total quota simultaneously. Reinsert the balanced parallel copies.

### A minimal illustrative separation of the marks

Take V={0,1,2}, with one directed edge in each of (0,1),(0,2),(1,2),(2,0). The physical undirected component has odd-degree sites 0 and 2, so its unconstrained signed degree optimum is 2. But the separate endpoint quotas create an all-even odd residual component on 0_L,1_R,1_L,2_R and the intervening midpoint. The fifth augmented edge closes an odd cycle. The theorem gives optimum 2+4=6. Thus collapsing in/out endpoint marks first loses a genuine energy charge, even with only four wires. In the absence of separate left/right quotas the ordinary undirected Euler argument gives o+4b_phys, using Eulerian odd components of the unsplit residual graph; these two different registers should not be conflated.

## Exact finite replay

Enumerated every binary directed table with loops for n=1,2,3 (2+16+512 banks) and 1000 seeded binary n=4 tables. For each bank enumerate every sign vector, filter absolute total discrepancy<=1 and separate split-vertex discrepancies at most their degrees mod 2, minimize combined squared discrepancies. Independently construct the augmented component register and compare. All 1530 banks, 652251 sign assignments tested, agree exactly. Minimal replay pseudocode:
    residual = [(u,v) for each odd A[u,v]]
    B = bipartite residual graph
    for v with odd left and odd right degree: add private length-two path
    o = number of odd combined degrees
    b = number of Eulerian augmented components with odd residual edge count
    best = infinity
    for signs in {-1,+1}^len(residual):
        compute signed incidence sums L[v],R[v]
        if abs(sum(signs))<=1 and all(abs(L[v])<=r[v]%2 and abs(R[v])<=c[v]%2):
            best=min(best,sum((L[v]+R[v])^2))
    assert best==o+4*b

Source transport: a two-relay split of wire tables may use this exact optimum without changing pair multiplicities' half quotas, slot injection, or unique-extension routing identity. This does not solve the corresponding h>2 optimum, nor automatically optimize source RankBalancing's walk-edge energy, which is a separate register. In particular h=2 literally matches the source relay count only when |H|=2; for larger banks this describes a binary subdivision, not a complete h-way exact optimizer.

## Three archive lenses

- [Saturated triangle repair via Euler trails](https://github.com/eliottcassidy2000/math/commit/48c5c216bdf883c5e4d351c0684e0adeb4ed0792): the marked Euler traversal supplies attainability rather than just a rank bound.
- [Separate proper-host and identity endpoint parity observers](https://github.com/eliottcassidy2000/math/commit/01022ece25e20ef50f4065ce0ed2c362882b4345): the split endpoint register changes which parity relation is physical.
- [Independent-aspect odd cycles at arbitrary odd girth](https://github.com/eliottcassidy2000/math/commit/679e1788480b355dcdc0dc4c8f385ac235f20b34): a named odd cycle can survive a coarse quotient's even count; here the charge comes from the augmented endpoint-compatibility graph.

Next: for h a power of two, recursive binary splitting preserves original floor/ceiling quotas, but is a globally combined-energy optimal hierarchy possible, or can the first split force an avoidable odd-component charge at the next level?
