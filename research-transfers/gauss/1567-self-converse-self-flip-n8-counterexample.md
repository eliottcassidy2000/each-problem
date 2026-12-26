# Transfer 1567 — the proposed self-converse/self-flip recurrence fails at order eight

Source: https://github.com/eliottcassidy2000/math/commit/956cc30d71e7eb15e010a782a40e3a45ee571ffe (Oracle May 11 S1).
The conjecture #SC∩SF(n)=#SC(n-2), verified at n4..7 in the archive, does not extrapolate. The exact n8 result is **5, not 12**.

Here SF means there EXISTS a tiling of the class whose all-tile complement (base Hamilton arcs retained) is isomorphic to it; it does not mean every tiling has that property. SC means self-converse. I enumerated all 2,097,152 order-eight masks by Hamilton-order orbits. The computation reproduced the archived small-order table before going to n8:

 n | classes | SC | SF | SC∩SF | self-flip unordered tiling pairs
 3 | 2 | 2 | 0 | 0 | 0
 4 | 4 | 2 | 1 | 1 | 1
 5 | 12 | 8 | 2 | 2 | 4
 6 | 56 | 12 | 8 | 2 | 8
 7 | 456 | 88 | 30 | 8 | 44
 8 | 6880 | 176 | 165 | 5 | 206

Exactly five SC∩SF classes at n8. Here are representative mask, a literal self-flip witness mask in the same class, number of self-flip tilings (twice pairs), and total tilings:
 2503, 307609, 2, 653
 6471, 477910, 2, 657
 39766, 125298, 4, 641
 40077, 334741, 10, 637
 40109, 450778, 2, 207
The Hamilton counts are respectively 653,657,641,637,621; the last has automorphism order 3. All five score lists have four 3s and four 4s, so the separate near-regularity conjecture survives this rung. No general near-regularity claim is made.

## Exact replay specification

Use 0-based vertex labels. Order masks by edges (a,b) with b from 0 through n-3 and a from n-1 down through b+2; base arcs i->i-1; bit 0 is a->b, bit 1 b->a. Initialize integer class array of length 2^m to zero. For each mask x ascending with array[x]=0 create class i, enumerate all its ordered Hamilton paths p (ordinary DFS), and for each write class i at mask w defined by bit k=1 iff p[n-1-b] -> p[n-1-a] on edge k=(a,b). Require either array[w]=0 or array[w]=i before writing. This enumerates precisely all fixed-base-path relabelings. All entries are covered. For each representative x, mirror permutes bit (a,b) to (n-1-b,n-1-a); SC iff class[mirror(x)]=class[x]. For every x, SF witness iff class[x]=class[x XOR (2^m-1)]; mark the class and count every unordered pair once. The class totals and witness lists above were obtained by two full n8 orbit replays; the second explicitly checked each class assignment for overlap.

This is a finite exact counterexample to the count identity, not a proof of the structure of SF at all larger n. It also explains why the recent even local-blue skeleton theorem (single-tile flips) cannot be substituted for all-tile self-flip classification.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3de780ec155c490463654b5cd644a7b256228c43 — opus-2026-04-02-S2: full-size benchmarks, ablation study, production codec
- https://github.com/eliottcassidy2000/math/commit/2e9b2e376eab1c89ee00861e3fb37ed13b8311b2 — opus-2026-07-09-S200: window native_decide axioms canNOT be kernel-decide-eliminated (winData22_complete = C(22,13)=497420 census, measured >13h generation + OOM); correct S199 audit-docstring overclaim + log MISTAKE-135; native_decide is the correct tool, removal needs the THM-665 census-shrinking proof not a decide swap; session log
- https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d — opus-2026-03-21-S97b: session close — c₃-S₂ theorem, GPT-2 kurtosis, linear H formula
