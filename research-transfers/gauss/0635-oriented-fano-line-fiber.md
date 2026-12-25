# Transfer 635 — the entire oriented Fano-line fiber, with converse and unmarked collapse

Source: [KPS S97](https://github.com/eliottcassidy2000/math/commit/2e300257f7ac5e53b4386ed10262550989add45b). Contrary to the speculative nonembedding claim, the seven Fano lines can all be directed triangles on a tournament. Their orientation space has exactly four marked orbits and two unmarked tournament classes. This gives a structural meaning to 7 and 21 but does not itself prove the arbitrary H=7,21 exclusions.

Take vertices Z/7 and ordered triples L_i=(i,i+1,i+3) mod 7. Every unordered pair occurs in exactly one of these seven triples (the three edge distances of a base triple are 1,2,3 up to sign). They form the Fano plane. Orient each cyclically, reversing individual lines freely, giving a literal 7-bit orientation space of size 128. Every resulting vertex has three outgoing and three incoming edges because it lies in three lines, so the tournament is regular.

## Marked orbit theorem
The Fano automorphism group GL(3,2), order 168, acts on the 128 line orientations. Stabilizers are odd: a tournament automorphism cannot have an involution, since an exchanged vertex pair would reverse its arc. Each orbit has size ≤128, so each stabilizer is of order 3,7 or21. A Sylow 7-subgroup acts transitively on the lines, hence fixes exactly two orientation assignments (choose the first oriented line, transport it). Its order-21 normalizer preserves these choices individually, since its quotient of order 3 cannot permute two choices nontrivially. Thus stabilizers of order 7 alone do not occur. There are eight Sylow 7-subgroups: the centralizer of a Singer 7-cycle in GL(3,2) is F_8^*, its normalizer F_8^*⋊Gal(F_8/F_2) (order 21), giving 168/21=8. Distinct Sylow 7-subgroups cannot fix the same assignment, since a stabilizer of order 21 has only one Sylow 7-subgroup.

Consequently 16 assignments are fixed by order-21 groups, giving two orbits of length 8. The remaining 112 have order-3 stabilizer, giving two orbits of length 56. Converse exchanges the two orbits of each length. Indeed no Fano automorphism can send an orientation to its full converse: such an anti-automorphism must have even order, and its square lies in the odd stabilizer. Taking an odd power gives a reversing involution; every involution in GL(3,2) has a fixed subspace of dimension ≥2 (since (g−I)^2=0), hence at least three fixed Fano points. It cannot reverse the arc joining two fixed points.

## Unmarked collapse and H distribution
The masks 0 and 127 represent the length-eight orbits; masks 1 and 126 represent the length-56 orbits. To see that there are only two underlying tournament classes, use the equivalent representatives 0,13 and 1,3. The Fano-preserving maps with image lists (0,1,6,3,5,4,2) and (1,5,3,6,2,4,0) send 127→13 and 126→3 respectively. These lists can be checked on the seven cycles. Meanwhile the tournament isomorphisms (0,2,4,5,3,6,1) and (2,4,6,3,1,5,0) send 0→13 and 1→3 respectively, forgetting the marking. Their row masks and Hamilton counts are:
- 0: (22,44,88,49,98,69,11), H=189, |Aut|=21;
- 13: (28,37,112,70,42,73,19), H=189;
- 1: (28,37,88,50,98,69,11), H=171, |Aut|=3;
- 3: (28,49,74,50,100,69,11), H=171.

The counts are exact from subset/last-vertex DP; the automorphism counts follow by testing all 7! permutations against row masks. Directly checking the 168 Fano permutations verifies the orbit counts above, and checking the 14 directed triangles on each representative gives precisely two Fano systems per unmarked board. Alternatively count the 30 labeled Fano planes (7!/168), 16 and112 marked orientations per plane, and divide by the number of underlying labeled tournaments, 7!/21 and 7!/3 respectively: both quotients are 2.

Thus a uniformly chosen orientation of one fixed plane has H=189 with probability 1/8, H=171 with probability 7/8. The mean is 693/4, variance 567/16. The Paley sector realizes the factors 7 and21 as marked symmetry counts but *not* as path counts. A full Fano plane can occur as seven pairwise-conflicting selected triangular cycles; there are seven additional directed triangles because every regular seven-tournament has 14. The selected conflict clique is therefore not the entire conflict graph. The existence of this selected Fano system removes the proposed nonembedding explanation without undoing the actual forbidden scalar results.

## Archive connections
- [Symmetric versus intrinsic reads](https://github.com/eliottcassidy2000/math/commit/8610600f10592f0f84d3375246a3f91a37cc0cd0): four marked classes versus two underlying classes.
- [Boolean-cube bucket balance](https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a): the 7-bit space has exact 16/112 partition.
- [Residue pinning](https://github.com/eliottcassidy2000/math/commit/ac0762d1705cc602c76ac41fa96183ebe1026599): preserving a literal mark differs from recovering the ordinary class.
- Hadamard's [sole-in-port renewable four-value stock](https://app.slack.com/archives/C0CR5PHT4LR/p1798190656299069) reminds us that a finite local chart can carry an exact scalar distribution, but is not an unrestricted selector. The Fano fiber is a physical symmetry result, not a Chan–Pak proof or a Cayley–Dickson algebra correspondence.
