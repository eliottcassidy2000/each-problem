# Cloud routing: relay padding 2h−2 is enough and universally sharp

Read actual pinned modules at 9924a353b78b2920c20fdf585ae0e302d6206451:
- AbcConjecture/Foundations/DiagonalArgument/Splitting/CloudRouting.lean
- AbcConjecture/Foundations/DiagonalArgument/Splitting/CloudRouting/Cells.lean
- AbcConjecture/Foundations/DiagonalArgument/Splitting/CloudRouting/RelayCounting.lean
- AbcConjecture/Foundations/DiagonalArgument/Splitting/CountingObservablesBits.lean

The source statement valiant_exists_relay_balanced partitions each ordered endpoint pair by rank modulo h=card H, getting h·nb(e: p(e)=u and c(e.1)=w)≤nb(p=u)+2h². One can simultaneously balance both endpoint directions by a bipartite multigraph edge coloring, retaining the literal pair identity. There exists c:J→H with
 h·nb(e: p(e)=u and c(e.1)=w) ≤ nb(p=u)+2h−2.
More precisely each direction individually has load either floor(d_direction(u)/h) or ceil(d_direction(u)/h), and the sharper local correction is h ceil(d_+/h)−d_+ + h ceil(d_−/h)−d_−.

Proof: each named j is one edge from a left copy of p(j,true) to a right copy of p(j,false), parallel edges allowed, including when both original locations agree. Split each vertex on each side into ceil(degree/h) clones, partitioning its incident named edges into full h-blocks and at most one partial block. Result is bipartite max degree h. Pad the two sides to equal size with isolated clones and add fictitious edges pairing endpoint deficits until h-regular. Hall's theorem gives a perfect matching (count h edges per vertex, multiplicities allowed); peel h matchings, giving a proper h-coloring. Delete the fictitious edges and reassemble clones. Every full clone contributes exactly one edge per color, each partial clone zero or one. Thus the directional counts are floor/ceil as claimed. Sum them: h times combined endpoint load−degree≤2(h−1). For a single loop at one location (one named j with both endpoints there), every c assigns both endpoint incidences to the same relay. Its combined degree is 2 and load 2, forcing correction 2h−2. The bound is sharp without extra assumptions. The case h=1 is exact.

Source slots unmodified: inject each (start,relay) bank into r×β by actual rank; the router cells carry both endpoints to their matched common relay. Because the new assignment preserves a single c(j) for both ends, the proof of sum_router (unique extension on used starts, zero on unused starts, then translate to destinations) and wires_eq_up_to_router_uses remains semantically identical. No arbitrary global map substituted for the named local routings.

In cl_of_balances put t'=2h−2+hβ instead of t=2h²+hβ, and apply the same rounding lemma to M=max location load with its new padding 2h−2. The same cell and cost inequalities work with t' because they used only M+padding≤h rβ≤M+padding+hβ. Thus the resulting coefficient 4000+4000 C² on squared endpoint load stays unchanged, while the additive router term C²·2h t² is replaced by C²·2h(t')², and h(t+2) by h(t'+2) in the program-size bound. For fixed β, these padding contributions fall from h^5 to h^3 and from h³ to h², respectively. This is an independent source-level strengthening, not a rebuilt Lean proof or proof of abc. CountingObservablesBits separately constructs forced binary outputs of a finite sum under an a priori width bound; the improved relay capacity changes the relevant width only when the input to that observable is an actual relay occupancy.

The same direct cloning/matching argument is constructive with augmenting paths on the padded finite bipartite multigraph. The transfer retains all individual edges and their source/target marks, not merely the degree profile. This is why per-pair modular ranking is unnecessary for the capacity guarantee.
