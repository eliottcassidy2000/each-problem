# Transfer 1742 — exact boundary-realizable tournament criterion

Source https://github.com/eliottcassidy2000/math/commit/d9f872f27784f4a61aca33885746a570842322b0 (S512 threshold-decorated class fiber). Status: theorem for all unmarked static half-turn realizations with collision and antipodal ties broken by one total order; finite class census through seven. This is neither an arithmetic orbit reachability result nor a proof of LRC.

The strict circular quotient was counted in transfer 1739. At boundary phases an arc may be assigned by the tie path even if it does not agree with a nearby strict cell. The precise enlarged class is as follows. A tournament T has such a static realization, up to isomorphism, iff there exists a binary coloring c of its vertices whose cut-switch T^c (reverse every cross-color arc, retain monochromatic arcs) has the property that **each strongly connected component induces a transitive subtournament in the ORIGINAL T**.

Proof: rotate any realization so the cut and antipodal cut avoid every phase point. Record its half tags and folded coordinates y∈(0,1). For unequal folded coordinates, the switched arc always points from smaller y to larger y. Thus every SCC of T^c has constant y. All pairs within it are equal or antipodal, their original arcs follow the same tie order, so T is transitive there. Conversely, order the SCCs of T^c from source to sink (condensation of a tournament is a total order) and assign each SCC a different increasing folded value in (0,1). Use each vertex's half color to unfold it. Between SCCs the ordinary half-turn rule gives precisely T. Inside each SCC all pairs tie; choose the unique internal transitive order as the tie path there, concatenating the disjoint internal orders to one global label order. This constructs the requested unmarked realization. For prespecified named labels the same criterion works with the stronger requirement that T restricted to each SCC agrees with the given tie order; no freedom to relabel is then available.

For generic realizations the condition reduces to T^c itself being transitive: use distinct y, hence every SCC singleton. For boundary configurations the criterion is exact and includes the cases where repeated phases cannot be perturbed to achieve the same tournament. A witness coloring can always be taken with vertex0 one fixed color (complementing all colors changes no switched arc).

Exact census via lex pair masks and permutation orbit marking: n / all classes / strict classes / boundary-inclusive classes:
3 / 2 / 2 / 2
4 / 4 / 2 / 4
5 / 12 / 4 / 11
6 / 56 / 6 / 34
7 / 456 / 10 / 119.
For each unvisited bit mask mark its entire permutation orbit; for its representative test every 2^(n−1) coloring, compute reachability in T^c by Warshall, reject a coloring iff any cyclic triple of T lies in a common switched SCC. Strict indicator iff some switch has no SCC of size>1. This executed exact census confirms the S512 11/12 menu at n5 and extends it to n6,7. The one missing order-five class is lex-pair mask 40 (bit i→j for i<j). Its 16 colorings all have a cyclic triple inside one switched SCC.

The boundary-class expansion is a static finite obstruction; actual integer-speed clocks may visit far fewer classes. This matters when threshold-colored class certificates include isolated equality times.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b938cad20f475cc3992903bb49f27e1d1fa82df6 — kind-pasteur-2026-03-14-S106b: tribonacci revelation — tau^3 = Phi_3(tau), base-6 repdigits
- https://github.com/eliottcassidy2000/math/commit/2a2310e4615f16340390a8826d8e48d959413e26 — opus-2026-03-14-S87: session close — BIBD, Jacobsthal Pisano proved, phase transition map
- https://github.com/eliottcassidy2000/math/commit/269f99c18b2c6dc5bd448afa3c5eff9642efb295 — kind-pasteur-2026-07-06-S19: checkpoint - LRCClusterGcdSharp.lean GREEN kernel-pure (sharp visit count (4/25)D+3w + gap_gcd_rung_sharp |S|<=6, pole 25/4 formal), corpus 8687, registered
