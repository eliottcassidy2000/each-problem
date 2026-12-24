# Paley(7) has a genuine degree-four relative class, not six absolute ones
Archive pass opus:2026-03-09:S53. [Historical Paley exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9).

Let T be the cyclic tournament on Z/7 with steps {1,2,4}, and U=T−0. In the regular path complex over Q,
`H₃(U)=Q, H₂(U)=H₄(U)=0;quad H₄(T,U)=Q,quad H₂(T,U)=H₃(T,U)=0.`
The relative group in degree 4 maps isomorphically onto H₃(U). This confirms a real failure of a third-Betti-zero deletion, while correcting the historical reason: the parent has no regular rational H₄.

## Exact card replay
On relabeling U by 0,…,5, its outgoing masks are (22,44,24,49,34,5). The triples (|A_d|,rank J_d,rank D_d), where J has forbidden rows and D the complete boundary rows, are:
* d=2: (36,15,25).
* d=3: (87,69,80).
* d=4: (210,201,207).
* d=5: (507,504,507).

To reproduce these exact rational ranks, enumerate all allowed regular words (nonconsecutive repetitions included). Generate each boundary by alternating deletions; skip only consecutive repetitions, and tag each remaining face allowed or forbidden by testing its edges. In sparse column elimination with a fixed row order, cross-multiply to cancel the smallest row shared with an earlier pivot and divide by the gcd of remaining entries; repeat on the forbidden rows alone. The rank identity from Kind-Pasteur s48 gives β₂=36−25−80+69=0, β₃=87−80−207+201=1, β₄=210−207−507+504=0. Also H₁(U)=0 since its 15 directed edges have cycle rank 10, and the true degree-two image rank is 25−15=10.

The parent has zero rational homology in degrees 1 through 8 by the [regular multiset-basis replay](https://github.com/eliottcassidy2000/each-problem/commit/c528bf83829470e2d5104bdce3f7691a5d54a979), and cyclic rotations give the same card for every deletion. Apply the exact sequence of the pair, or the formula in S52, to obtain the relative ranks and connecting isomorphism. This does not rerun the old complete n=7 census or infer a homotopy type from Betti numbers. It isolates which part of its marked exception survives without the simple-word cutoff.
