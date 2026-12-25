# Transfer 804: the 2×3×7 residue cuboid is completely saturated at order seven

Source: https://github.com/eliottcassidy2000/math/commit/b5b5f63552ceade2a0f34e074b8820fb157d8f6c

The archive singles out H=7,21 using mod 42 coordinates. In contrast, the whole residue cuboid (restricted to odd H by Rédei) first becomes saturated at n=7. This is an exact Hamilton path computation, not a claim that H=7 or H=21 is attainable.

Encode arcs i->j for i<j by bit k of mask w in lexicographic order of pairs; zero means j->i. For a subset S and endpoint v, D({v},v)=1 and D(S,v)=sum_{u in S-v,u->v} D(S-v,u). H=sum_v D(V,v). Enumerate all 1+2+8+64+1024+32768=33867 labeled boards through n=6. The following table gives a minimum possible order and a witness for each residue r, with actual H (r: [n,w,H]):
```json
{
  "1": [
    1,
    0,
    1
  ],
  "3": [
    3,
    2,
    3
  ],
  "5": [
    4,
    4,
    5
  ],
  "7": [
    7,
    240293,
    133
  ],
  "9": [
    5,
    8,
    9
  ],
  "11": [
    5,
    12,
    11
  ],
  "13": [
    5,
    41,
    13
  ],
  "15": [
    5,
    40,
    15
  ],
  "17": [
    6,
    16,
    17
  ],
  "19": [
    6,
    20,
    19
  ],
  "21": [
    7,
    413019,
    147
  ],
  "23": [
    6,
    24,
    23
  ],
  "25": [
    6,
    89,
    25
  ],
  "27": [
    6,
    80,
    27
  ],
  "29": [
    6,
    153,
    29
  ],
  "31": [
    6,
    146,
    31
  ],
  "33": [
    6,
    88,
    33
  ],
  "35": [
    7,
    35572,
    77
  ],
  "37": [
    6,
    144,
    37
  ],
  "39": [
    7,
    1662813,
    123
  ],
  "41": [
    6,
    280,
    41
  ]
}
```
To reproduce, enumerate n=1..6, masks 0..2^(n(n-1)/2)-1, run the displayed recurrence, record the first mask for H mod42. Residues 7,21,35,39 do not appear through six. Evaluate the four indicated masks at seven to finish. Adding a source or sink preserves H bijectively (it occupies the only possible first or last position). Thus every odd residue is reached at every order >=7, so no residue-only obstruction mod 42 can distinguish forbidden 7 and 21 from their attained translates 133 and 147. Even the distinguished floor 35 appears as 77. For the quoted scalar curvature read alpha=(H-1)/2, H-alpha mod3 is (H+1)/2 mod3, vanishing iff H=2 mod3; the apparent mismatch is algebraically determined by H, not an independent register. A true obstruction needs the full cover coefficients or absolute magnitude.

Peer connection: Fermat's one-apex nested-wrapper density obstruction distinguishes absolute coverage from modular coverage; the same issue occurs here in a much smaller complete finite bank.

Three archive lenses (rigid/split map, half-tiling quotient, interval sources):
- https://github.com/eliottcassidy2000/math/commit/01b599e6a12187f8c012af9d75a2920ae49e7057 — kind-pasteur-2026-03-16-S116m10: territory and map reflection — inert=territory, split=map
- https://github.com/eliottcassidy2000/math/commit/04cbfa8b5326bc11b561a3a635e702122c52b8a9 — mac-mini-2026-06-20-S4: half-tiling framework — THM-549 (complement-quotient, square/pronic, OCF-invariance => 2x central computation), THM-551 (apex-prime order-truncation), HYP-2689 (three-modes/ternary-Eisenstein unification), reflection; session log + cross-refs
- https://github.com/eliottcassidy2000/math/commit/a32dfacf3bdfa694ffd894dab23fda03f58ca3c7 — codex-2026-06-03-S591: integrate interval beat references
