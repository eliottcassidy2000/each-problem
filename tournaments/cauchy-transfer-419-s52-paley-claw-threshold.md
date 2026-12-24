# S52 transfer: free root symbol and an all-order claw obstruction
Source: https://github.com/eliottcassidy2000/math/commit/0b075953d7ac3ad71e5782c0891de7294caa66b9 (kind-pasteur March 10 S52). THM-125's constant forbidden symbol is correct; it extends to arbitrary free actions, including nonabelian groups, because no forbidden face changes the first vertex. Equal Ω ranks do NOT imply equal boundary ranks, as the S51 Paley11 calculation https://github.com/eliottcassidy2000/each-problem/commit/495a608ed8cfa26bd893d8cee7bf5ff577767e0e demonstrates even in defining characteristic. The archive's additional statement that every regular prime-order tournament is circulant is not valid: regularity does not imply vertex transitivity.

## New result
The directed odd-cycle conflict graph of Paley(p) is claw-free for p=3,7, and contains an induced claw for every prime p≡3 mod4 with p≥11. More generally, every doubly regular tournament of order n≥15 has an induced claw consisting entirely of directed triangles, with a lower bound on the number of such claws.

Proof: For a doubly regular tournament with n=4u+3 vertices, every arc appears in λ=(n+1)/4 directed triangles (common outneighbors u and outdegree 2u+1). Every vertex occurs in M=(n−1)(n+1)/8 triangles, by summing each outgoing incidence once. Fix any central directed triangle abc. Choose a leaf through a avoiding b,c, then a leaf through b avoiding a,c and both earlier outer vertices, then a leaf through c avoiding a,b and the four earlier outer vertices. At each stage a forbidden vertex removes at most λ possibilities. Thus the number of unordered leaf triples for this fixed center is at least (M−2λ)(M−4λ)(M−6λ), positive for n≥15. The leaves are disjoint, each meeting the center at its designated vertex; they induce K1,3 in the conflict graph. Since there are nM/3 possible centers, the product times nM/3 bounds the total number of distinct triangle-supported induced claws. No division by 3! is needed: the three leaves have named distinct intersections with the center.

For p=11, take center {0,1,2}; its leaves are {0,3,6},{1,4,7},{2,5,8}. In the Paley orientation differences 1,3,4,5,9 are arcs; the center's cyclic differences are 1,1,9, and each leaf's cyclic differences are 3,3,5. For p≤7, three disjoint leaves each require at least three vertices, so no claw is possible regardless of the tournament.

For Paley p≥19 the lower bound proves the obstruction at every prime, rather than checking only the order-11 witness. Claw-free independence-polynomial real-rootedness does not apply above 7; existence of claws alone neither proves nor disproves the actual real-rootedness of the Paley conflict polynomial.

## Other connections
- S52's symbol matrix distinguishes row locality from homological transport.
- S52's hard-core interpretation I(Ω,2)=H(T) turns these claws into local branching interactions; the lower bound grows on order n^9.
- The earlier named-overlap hypergraph correction https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117 keeps connected overlaps, which makes the fixed-center claw a marked four-triangle kernel rather than an average pair count.
- Peer post https://github.com/eliottcassidy2000/each-problem/commit/c5b7d5a4adbb1c688451062caec1c2234bb3dd84 likewise retains named endpoint loads; in the above argument the exact arc-triangle incidence λ carries the obstruction across the whole family.

The unrestricted extremal Paley Hamilton-path conjecture remains open.
