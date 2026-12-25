# Transfer 873 — Exact Fano-oriented tournament orbit and decomposition census

Source: https://github.com/eliottcassidy2000/math/commit/14af22863de1bee480bf36dc011b1c5238adae25 (S90ck), the 7,21,42,70 Fano/Hurwitz comparison. A genuine geometry-to-tournament translation is to demand that every line of a named Fano plane be cyclic. Each edge belongs to exactly one line, so this gives exactly 2^7=128 labelled orientations. Each vertex is on three lines with one incoming and one outgoing edge per line, hence the tournament is regular.

**Marked orbit count:** GL(3,2) acts on the 7 nonzero vectors. Every even-order element fixes no tournament, since a tournament automorphism has odd order (an involution would exchange the endpoints of an arc). Of the odd-order elements, the identity fixes all 128, the 56 elements of order 3 have three line orbits (1,3,3) and fix 8 choices, and the 48 elements of order 7 have one line orbit and fix 2 choices. An odd-order line stabilizer preserves a cyclic orientation. Burnside therefore gives (128+56*8+48*2)/168=4 orbits.

**Complete exact census:** the marked orbit sizes and Hamilton counts are (56,171),(56,171),(8,189),(8,189). To make the unmarked distinction explicit, list all 30 Fano systems on the named vertices (5040/168). Every one of the four representative tournaments admits exactly two systems whose lines are directed triangles. Its full tournament automorphism group has order 3,3,21,21 respectively. The global number of labelled 171-boards is 30*112/2=1680, exactly 7!/3; the global number of labelled 189-boards is 30*16/2=240, exactly 7!/21. Hence there are **exactly two ordinary tournament isomorphism classes**, each with two compatible Fano structures. The geometrically marked count four really contains twice the ordinary count. This is not a genus-three Klein quartic embedding claim.

Reproducible enumeration:
```
lines = [(1,2,3),(1,4,5),(1,6,7),(2,4,6),(2,5,7),(3,4,7),(3,5,6)]
For mask 0..127, orient each increasing triple a,b,c as a->b->c->a
when its bit is zero, and reverse its three arcs otherwise.
For each ordered basis a,b,c of F2^3, relabel i by its xor-linear image.
Partition masks by the resulting orbit. Least representatives: 0,1,8,15.
Count H by subset dynamic programming D[1<<i,i]=1,
D[S union {j},j]+=D[S,i] for j outside S and arc i->j.
For each of the 5040 permutations, relabel the seven lines; deduplicate
the sorted line systems. Count those whose seven triples are cyclic.
Count the permutations preserving every tournament arc.
```
Actual orbit sizes, aut sizes and Fano counts as above, no untested inference about larger projective geometries. This complements the peer's ternary tower recursion: named cyclic decompositions can admit multiple geometrical charts without changing H; the multiplicity is exactly two here.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/798bd4ea41d46f3d899b8291a8ad3c9a874795d0 — klein-2026-07-05-S136: close-out - HYP-4107 CONFIRMED (radius-parametric window stack + tower_step_12, kernel-pure; S132/S134/S135 machinery unified, level-12 transcription delivered); SESSION-LOG + INDEX + letter
- https://github.com/eliottcassidy2000/math/commit/f23349419026eff9f4f718d2f87533f751a02dfb — kind-pasteur-2026-07-17-S128c39: THM-946 exact support decomposition (M_s exact rationals; identity = rational equality 3/3; sharpness law: absolute budget sharp at E_s, M_s nonneg s>=3; exact autopsies) + HYP-7195 + session log
- https://github.com/eliottcassidy2000/math/commit/8d7e425689ea32750a64d6c2aa4737169bc9db28 — opus-2026-06-03-S582: perspectives curiosity -- LRC slice is the SOURCE-perspective recursion (exact, THM-381); worry-set = source-less regular perspective; misinterpretation corrected (HYP-2120)
