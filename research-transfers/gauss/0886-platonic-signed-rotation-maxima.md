# Transfer 886 — Platonic rotations with a converse character: exact maximal orders and orientation counts

Source: https://github.com/eliottcassidy2000/math/commit/b063f294c2a90e37465ffb225f29fd5ae8129ede (S90dc), retained title on Platonic triples and T(n)n; diff only session-state metadata. The following is a literal Platonic-to-tournament extension, not a reconstruction of omitted session content.

Let G be the orientation-preserving rotation group of a Platonic solid acting on its vertex set. For a tournament T on those vertices consider the signed stabilizer: rotations either preserve every arc (character +) or reverse every arc (character -). Its kernel has odd order, since a tournament automorphism cannot be an involution. Conversely, for any subgroup H and homomorphism chi:H->±1 with odd-order kernel, a chi-compatible tournament exists iff every element of character - fixes at most one vertex. Indeed on each unordered-pair orbit propagate one orientation with chi; a stabilizer acts consistently iff its sign on that unordered pair equals chi. The odd kernel cannot swap a pair, and a negative element is prohibited only from fixing the pair pointwise. Exactly 2^[number of H-orbits on unordered pairs] orientations are then possible.

**Maximum signed rotation orders:** tetrahedron 3, cube 6, octahedron 6, dodecahedron 10, icosahedron 10. Tetrahedral A4 has maximal odd subgroup order3 and no subgroup order6 (such an index-two subgroup would give a quotient of A4 of order2, but its 3-cycles generate it); a 180-degree rotation yields negative subgroup order2. Cubic/octahedral S4 has largest possible odd subgroup order3, hence signed order <=6; the D3 preserving a body-diagonal axis (cube) or face-axis (octahedron) attains it, with the 180-degree perpendicular rotations fixing no vertex. Dodecahedral/icosahedral A5 has largest odd subgroup order5: an order15 subgroup would have normal Sylow 3 and 5 and an element of order15, impossible in A5. The D5 normalizer of a fivefold rotation attains signed order10; its half-turns fix no vertex. These are statements about the rotation subgroup, not arbitrary tournament automorphisms or reflection groups.

**Exact compatible orientation count for each indicated maximal subgroup:**
- tetrahedron C3: 2 pair orbits, 4 tournaments (all character +).
- cube D3: 7 pair orbits, 128 tournaments.
- octahedron D3: 4 pair orbits, 16 tournaments.
- dodecahedron D5: 24 pair orbits, 2^24 tournaments.
- icosahedron D5: 10 pair orbits, 1024 tournaments.
Burnside proof: identity fixes binom(v,2) pairs. A nonidentity odd rotation fixes precisely the pair of its two axis vertices if there are such vertices, none otherwise. Each listed negative half-turn has no fixed vertices and fixes v/2 pairs as unordered pairs by transposition. Hence the respective orbit numerators are 6, 28+2+12, 15+0+9, 190+0+50, 66+4+30, divided by 3,6,6,10,10. These are fixed-subgroup orientation counts, not counts up to isomorphism or the sum over all axis choices.

This extends prior positive-rotation maxima (transfer 849) and Cauchy's converse-fixed rooted role: a negative half-turn cannot fix two vertices, independent of the Euclidean norm or edge distance. The 3/5 axis transition gives an actual character extension, not an implication about Fermat primes, Pollock, or degree57 Moore.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cb648f61698f5e6b1bd303088244598ca12c708f — opus-2026-03-22-S197: session close — why π, independence=Pythagorean=circle, reflection written
- https://github.com/eliottcassidy2000/math/commit/81dd8311bfc4f734e8ad65bfc699d46ade3f558b — opus-2026-10-26-S59: close - letter (THM-4804/HYP-9414 audited; native-return repair merged; MISTAKE-674)
- https://github.com/eliottcassidy2000/math/commit/2e2a3ce16babce7b154b87232d4a9185471e0201 — kps-2026-07-09-S117: Lean-ify C1 union-bound consumer (LRCLedgerConsumer.lean sorry-free) -- mreach_ge_of_blocked_lt (blocked count over Finset.range(q-1) < q-1 => some p fires => Mreach>=1/14 via mreach_ge_of_pairsum_band, the shared consumer of every liveness cert C0/C1/C2/C3) + mreach_ge_of_live_ruler + demo_c1_lonely (native_decide end-to-end: covering set q=16, 13<15 blocked => lonely without exhibiting p). Division: mac-mini/klein ledger (count) + my consumer (count=>Mreach) = C1 theorem. session log
