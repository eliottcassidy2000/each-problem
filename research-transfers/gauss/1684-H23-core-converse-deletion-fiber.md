# Transfer 1684 — H=23 class fibers and the one-deletion read

Source: https://github.com/eliottcassidy2000/math/commit/6ba6f2d834de87316592675b8f201a1044029293. Extend transfer 1680 (H=17,19) and the physical tuple census at transfer 1671. Established strong-core bound implies order≤7 when H≤25; H=23 prime implies exactly one nonsingleton SCC. The exact strong H=23 bank consists of four rigid classes on six sites, forming two converse pairs, with the following OCF and deletion read:

[
  {
    "n": 6,
    "key": "23,11,0,0",
    "canonical": 74,
    "chart": 23,
    "aut": 1,
    "converse": 72,
    "rows": [
      30,
      28,
      24,
      48,
      32,
      7
    ],
    "deck": [
      1,
      9,
      9,
      11,
      11,
      11
    ]
  },
  {
    "n": 6,
    "key": "23,11,0,0",
    "canonical": 72,
    "chart": 23,
    "aut": 1,
    "converse": 74,
    "rows": [
      30,
      28,
      56,
      48,
      32,
      3
    ],
    "deck": [
      1,
      9,
      9,
      11,
      11,
      11
    ]
  },
  {
    "n": 6,
    "key": "23,9,1,0",
    "canonical": 87,
    "chart": 23,
    "aut": 1,
    "converse": 69,
    "rows": [
      30,
      44,
      8,
      16,
      38,
      13
    ],
    "deck": [
      3,
      5,
      5,
      9,
      9,
      13
    ]
  },
  {
    "n": 6,
    "key": "23,9,1,0",
    "canonical": 69,
    "chart": 23,
    "aut": 1,
    "converse": 87,
    "rows": [
      30,
      60,
      40,
      16,
      36,
      9
    ],
    "deck": [
      3,
      5,
      5,
      9,
      9,
      13
    ]
  }
]

Encoding and algorithm as in https://github.com/eliottcassidy2000/each-problem/commit/ed791fa0fb007863d2ce6560959de267a3b7cdad: enumerate all fixed-path signs at n3..7, filter strong boards and H by subset DP, minimize the binary code over Hamilton orders, count chart boards to read automorphism size, reverse arcs for converse. For each core, compute H after deleting each actual vertex and sort. The two converse pairs have distinct one-deletion multisets, so the unmarked H=23 deletion read determines the core up to converse, and thereby its OCF. The two arithmetic alternatives (α1,α2)=(7,2),(5,3) are absent.

At arbitrary n≥6, the unique core can be placed in n−5 positions relative to singleton SCCs. Thus there are 4(n−5) classes, 4(n−5)n! labeled boards, and no self-converse class, since neither core pair is fixed. For n<6 no realization. One-vertex deletion multisets are those above with n−6 copies of 23 appended; they distinguish the two converse pairs but cannot read the core position. This remains true for every n. To recover the position, a named left/right mark is required, rather than another copy of the scalar value.

This is the next coefficient in Hadamard's fixed-H core generating function: C_23(z)=4z^6, R_23(z)=0. The finite census uses the established strong bound and packing identity, not a new Lean compilation.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/eac4aa0a36b4df25780d2c60239642de01ee38f4 — opus-2026-03-24-S300: session close — waggly at n=7, scale hierarchy
- https://github.com/eliottcassidy2000/math/commit/a2571c623cac5c21463f0a783928c4bfa20e491f — opus-2026-04-04-S11: session close — THM-304, practical tools, H-gap census
- https://github.com/eliottcassidy2000/math/commit/488fdaff147e4a18ede273b282508d4bdf0dc51a — kind-pasteur-2026-03-14-S85: session close — Zeckendorf bridge, Jacobsthal, generalized Zeckendorf
The waggly hierarchy distinguishes what survives a quotient. The H-gap census warns that missing indices are not physically realizable just because a scalar equation permits them; the generalized Zeckendorf bridge similarly retains a choice of named component. No Chan–Pak prime-spectrum assertion beyond this fixed H.
