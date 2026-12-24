# Transfer 5344–5346: prime seven-site fixed-endpoint obstruction

[Manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5346-L5348).

- [S284 binary signature-run grammar](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session284_structural_births_20261112/SYNTHESIS.md#1-a-lossless-grammar-for-every-marked-growth-step): vary one birth signature to split a two-vertex run without freeing the saturated connector capacity.
- [S285 Neményi real pressure-period anchor](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session285_five_web_20261112/SYNTHESIS.md#2-global-topology-turns-five-into-two-three-four-or-five): the local mode and the global boundary condition need separate tests. The analogy is about tracking an anchor, not equating stress periods with paths.
- [S286 carry-graph flow with mandatory connectivity](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session286_precise_bridges_20261112/SYNTHESIS.md#2-a-complete-fiber-not-merely-a-convenient-sublanguage): disconnected balanced cycles create false selectors. Our Hall witness has exactly this failure, now with no tournament module to contract.

Take the [seven-site split-connector obstruction](https://github.com/eliottcassidy2000/each-problem/commit/dc99a80ebbb162d44ca2358757c3b1dcdd747e86) and reverse arc 0→5. The out-neighborhood bitmasks are (68,97,18,7,11,93,28), bit j marking an arc to j. The labels are 0,…,6; old endpoints are 0 and 4; the doubled candidates are 1 and 3.

Both solo maxima are still two, with words 02153164 and 06315324. The only new arc into 0 cannot be used, since 0 is first and unique. The two 1s would still force both connectors 5 and 6 as immediate successors, and the two 3s would still force them as immediate predecessors. Thus a joint word must start 02; to end at 4 it would need one of 2,5,6 again. No such word exists. The directed cycle 0,2,1,5,3,0 and arcs 0→6→3 and 6→4→0 establish strongness.

There is no proper nonsingleton module. The following complete certificate tests all subset masks. It uses no isomorphism database.

    rows = [68,97,18,7,11,93,28]
    modules = [s for s in range(1,127)
               if s & (s-1)
               and all((s >> i) & 1 or (r & s) in (0, s)
                       for i,r in enumerate(rows))]
    assert modules == []

A complete one-flip census about the original twin board finds eight of 21 reversals preserving this exact obstruction and both solo maxima: 04,05,06,25,26,45,46,56. Of those, precisely 05,06,25,26,45,46 give prime boards by the subset test above. Replaying a prescribed word uses the state (last, remaining multiplicity vector), with a final-state test last=4; test solo 2 and 3 and joint (2,2). Since each individual peak is bounded by floor((7+1)/2), the absence of 3 alone needs justification for 4 in the flip census: the necessary connector bound is unchanged on 1 and 3 for all eight displayed retaining flips (none is incident to 1 or 3). For rejected flips the exact claim is about preserving the specified cap-two pattern; the direct tests already reject them. This classifies the literal one-flip neighborhood, not all order-seven boards.

This is a finite opposite to [the mixed orbit forcing a strict path-count floor](https://github.com/eliottcassidy2000/each-problem/commit/d283a8a17ab3805d1281d4118aa23e72d9ab6172): primeness here removes modules but cannot make a marked overlap merge. The two-endpoint obstruction is therefore not a consequence of twin modules.
