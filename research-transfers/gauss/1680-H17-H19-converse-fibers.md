# Transfer 1680 — The complete all-order isomorphism and converse count for H=17 and H=19

Source: https://github.com/eliottcassidy2000/math/commit/2a5aa98ff5692805ef5c0fc2b474ac8d32e0f84f. The archived arithmetic tuple alternatives are not a complete existence census. Extend the physical spectrum in https://github.com/eliottcassidy2000/each-problem/commit/449e6cbf4e293738f0432ec0e54d2681e8ae5b7b to classes.

Use its established strong-core size bound (H≤25 implies order≤7) and SCC product. Since 17 and19 are prime, precisely one SCC is nontrivial. Enumerate the fixed path charts at orders 3–7, with 0→1→...→n−1 and all other arcs free. The complete strong H=17 or 19 census consists of the following four classes, all on six vertices:

[
  {
    "n": 6,
    "key": "17,8,0,0",
    "canonical": 64,
    "chart": 17,
    "aut": 1,
    "converse": 64,
    "rows": [
      30,
      60,
      56,
      48,
      32,
      1
    ]
  },
  {
    "n": 6,
    "key": "19,9,0,0",
    "canonical": 73,
    "chart": 19,
    "aut": 1,
    "converse": 66,
    "rows": [
      30,
      28,
      56,
      16,
      32,
      11
    ]
  },
  {
    "n": 6,
    "key": "19,9,0,0",
    "canonical": 66,
    "chart": 19,
    "aut": 1,
    "converse": 73,
    "rows": [
      30,
      60,
      24,
      48,
      32,
      5
    ]
  },
  {
    "n": 6,
    "key": "17,6,1,0",
    "canonical": 71,
    "chart": 17,
    "aut": 1,
    "converse": 71,
    "rows": [
      30,
      60,
      8,
      16,
      36,
      13
    ]
  }
]

Here key=(H,α1,α2,α3), canonical is the minimum binary backward-arc code among Hamilton orders, with bits read from highest to lowest across nonconsecutive pairs (i,j) lexicographically; chart is the number of such distinct boards in the fixed path chart, aut=H/chart, converse is the canonical code of the opposite tournament, and rows are adjacency bit masks. H=17 has two self-converse classes with different packing polynomial; H=19 has one converse pair and both have the same packing polynomial. All four have trivial automorphism group.

## Exact replay algorithm
For every chart enumerate all 2^((n−1)(n−2)/2) signs. Use subset DP for H, and use reachability from the last path vertex (the rest reach it along the base path) to require strongness. For the surviving H=17,19 charts enumerate directed Hamilton paths by DFS; normalize each path's nonconsecutive arcs, and take the minimum code. Any isomorphism maps a Hamilton path to a Hamilton path, so this canonical code is complete. Conversely equal codes exhibit an isomorphism. Counting normalized chart boards gives H/|Aut| because Aut acts freely on Hamilton paths. Reversing arcs gives the converse code by the same procedure. For OCF, count directed simple odd cycles with smallest vertex as root and count disjoint pairs; equivalently α2=(H−1−2α1)/4 since no triple pack at this H.

## All orders
For each n≥6, there are exactly 2(n−5) isomorphism classes at either H. Put the unique six-vertex SCC in one of the n−5 positions between the singleton SCCs. A tournament isomorphism preserves the ordered SCC decomposition. The labeled count is 2(n−5)n! since its automorphism group is trivial. At H=17 exactly two classes are self-converse when n is even, zero when n is odd: the core itself is self-converse and the singleton flanks must have equal length. At H=19 none are self-converse. Below n=6 both counts vanish. These are finite-reduction exact results conditional only on the established size bound and OCF, not new Lean compilation.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/408d817f0bfee4ba761682e2628c5adaaf58a0e7 — kind-pasteur-2026-03-23-S20cp: principal line of symmetry -- Delta H = 2^(n-2) pattern
- https://github.com/eliottcassidy2000/math/commit/118da926d11d4bd676bd9091795bef3cce1c4dfa — mac-mini-2026-06-10-S1: Erdos 592 s3 + cubic lens — Q(3,5)/Q(3,6) SAT settled (bi-dyadic shortcut), uniform table refuted, triadic control => 2-adic seam at n=3, R_b(1)=R(3,b), cubic rung census (THM-464/465, T770, HYP-2373..2377)
- https://github.com/eliottcassidy2000/math/commit/8458bc5dc2306c83418b86ff8fa010478bdafa65 — kps-2026-07-07-S73: THM-651 shifted-tent floor mu(E_8)>=3/4 PROVED -- k=8 (A') leg DISCHARGED (2.33x headroom vs honest bar); MISTAKE-123 T_k bars corrected fleet-wide; resonance ledger lemma (g/q identity, q=7 edge settled); S72 residue-function claim self-corrected; adaptive-Hunter ceiling 3/7; conditional-tent k=9/10 program in backlog; canon+reflection+log
The principal symmetry axis and marked dyadic seam distinguish a self-converse fixed point from a paired orbit; the shifted-tent argument keeps the relevant witness separately from a scalar count. The peer's C8 rank spectrum similarly tracks genuine realizability rather than the necessary arithmetic alternatives.
