# Tiles §35: exact fault tariff for the three-color pure-band comparison system

Read [Tiles, actual pinned TeX](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/tiles.tex) through EOF. The section fixes dust patches and row stamps, constructs an authenticator sampling with simultaneous palettes, prioritizes AA-witness stamps on the light locus, erases same-color interfaces, proves heavy tile constancy and 1+5delta diameter, through-band immunity, opposite-spoke row distinction, pure-system boundedness, and the through-system common comparison bit. The next result is a finite fault-tolerant abstraction of two literal comparison transports; no assertion that the source's exact hypotheses permit faults or that a perturbed map is physically realizable.

## The marked constraint graph

A finite pure system has a fixed triple of colors {1,2,3}. Its vertices are triple junctions, and every pure band edge is marked by the two colors on that band. At each junction there is at most one arm for each pair. Thus each vertex has degree <=3 (multiple bands to the same other junction are allowed if their pair marks differ). An individual color is carried by at most two incident bands.

Fix a comparison test at a reference triple. Write x_(v,i) in {0,1} for the corresponding color bit at junction v. The pure-system proof says (i) at a junction all three matching bits agree, by the no-conflict rule on matching tricolor palettes; (ii) on a band of colors i,j, the i and j bits do not change, by band constancy. Record every such constraint individually: the three edges of a triangle on the bits of a junction have unit weight alpha, and along each band place two edges of weight beta, joining equal named colors at its ends. A violated constraint costs its weight. The total fault energy is exactly the weighted edge cut of this expanded graph.

## Exact terminal mincut

Assume alpha>=beta>0. Prescribe all three bits equal to zero at one named junction s and all three equal to one at another t in the same system. Let lambda_G(s,t) be the ordinary unweighted minimum edge-cut separating s and t in the pure-band graph, counting distinct marked band edges. The minimum possible comparison fault energy equals

    2 beta lambda_G(s,t).

Proof: given any assignment with a mixed triple, round its unique minority bit to the majority of that junction. This removes exactly two internal disagreements of cost alpha each. That bit has at most two external incident constraints, so adds at most 2 beta. Hence the energy cannot increase. Rounding all mixed triples terminates because a rounding never changes the bits of other junctions; it does not modify the prescribed uniform terminals. Now each band carries two equal-bit channels: a band between equally labeled junctions has no violation, and between opposite labels costs exactly 2 beta. An optimal cut in G gives the converse construction, proving equality. The coefficient is sharp for every such abstract system, regardless of planar embedding.

If only *one* bit at either terminal is prescribed, the uniform-terminal hypothesis cannot be silently removed: a split triple can isolate that coordinate, potentially much more cheaply than a full junction separation. The exact general answer is the cut in the expanded constraint graph instead.

## Quantitative majority repair

For any binary comparison assignment, at most energy/(2 alpha) vertices are mixed, since every mixed triangle has exactly two violated internal comparisons. Majority rounding produces a junction-level assignment whose number of cut bands is <=energy/(2 beta). Thus a finite region with edge-expansion constant h_G (each vertex subset of size at most half has >= h_G times its size crossing bands) has a uniform majority on all but at most energy/(2 beta h_G) junctions after rounding, and the original assignment differs from that uniform value in all but the union of those exceptional junctions and the at most energy/(2 alpha) mixed vertices. No independence, spectral gap, or assumed sampling rate is used. At zero energy, any connected system has exactly the single common bit recovered by the source.

The mechanism is local arity-three: a minority flip pays for its two external channels with its two internal disagreements. In general k-color abstractions the direct majority tariff needs checking; with all internal comparisons and at most k-1 external channels per bit it holds whenever alpha*ceil(k/2)>=beta*(k-1), since rounding l minority bits removes l(k-l) internal violations and adds at most l(k-1) external constraints. For k=3 this is exactly alpha>=beta, and ties at even k may be chosen consistently. This is a sufficient tariff, not a claim of a sharp larger-color phase transition.

## Scope

The source derives zero faults from named post-edges, compatible AA steps, through immunity, and the dust constraint. This theorem does not replace these analytic obligations, does not say that arbitrary abstract cubic graphs are physically realizable pure systems, and does not permit additional conflicts in the actual HN proof. It identifies precisely how much marked comparison inconsistency a separating cut can tolerate if the exact identities are relaxed. The triangle of internal comparisons is the local physical 3-color mark, distinct from a tournament triangle or a geometric triangular tile; the user-requested 2-to-3 and polyhedral analogies should retain that distinction.

Exact control: all 1,072 legal pair-marked multigraphs on 2–4 named vertices (including disconnected ones), all uniform-terminal bit assignments, alpha=beta=1, agree with twice the ordinary terminal minimum cut. The proof does not depend on this finite replay.
