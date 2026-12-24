# S18 extension: explicit strong counterexamples to real-rootedness at EVERY n>=9

Pinned [opus Mar6 S18](https://github.com/eliottcassidy2000/math/commit/a02268bf7df0254ad3c54342fe1f11656c09b33d), THM-025 gives the first nine-vertex counterexample [1,94,10,1]. This supersedes earlier-session open status for unrestricted real-rootedness. We derive the hidden SCC seam of that witness, and show that it yields an infinite family of STRONGLY CONNECTED counterexamples, not merely adding transitive SCCs. Triangle-only independence polynomials also fail for the entire family.

## Hidden hub and the family

Delete vertex3 (call it h) from the historical witness. The remaining tournament is an ordinal sum A→B→Z→w. A is the directed triangle (2→5→8→2), B the directed triangle (0→6→4→0), Z={7}, w=1. Hub h beats two consecutive vertices of A (2,5) and loses to the third (8); loses to all B; beats all Z; loses to w. Now replace Z by an ordered transitive block of m>=1 vertices, all still beaten by h. Total order m+8. All inter-block edges point in the ordinal direction. The tournament is strong: h reaches every site by entering A, and every site can reach h through w; both claims include the remaining vertices of cyclic A and B. This is the exact historical witness at m=1.

Without h there are exactly two odd cycles, namely A and B. Every other odd cycle uses h, so no two such cycles can occur in the same packing. The packing polynomial has degree3. Count h-cycles as even-length nonhub directed paths starting at a vertex beaten by h and ending at a vertex beating h.

## Complete odd-cycle formula

Let t=2^(m−1). A nonempty path starting in the two h-out sites of A has length enumerator 2(u+u²+u³). Any nonempty path in B has enumerator 3(u+u²+u³). Paths in the optional transitive block Z have enumerator (1+u)^m (empty subset allowed and unique order).
- h-cycles finishing inside A: exactly1 (the two-site path 5→8).
- h-cycles finishing inside B: A-start then nonempty B, with even total number of vertices. There are 2*3+4*6=30.
- h-cycles finishing at w, starting in A: choose A-start, optional B, optional Z; because w adds one vertex, the preceding number is odd. Evaluation at 1 and −1 of 2(u+u²+u³)(1+3(u+u²+u³))(1+u)^m yields 60*2^m and0 respectively. Odd half gives 60t.
- h-cycles starting in Z and finishing w: choose odd-size subset from Z, giving t. No other start/end types are possible.
Thus h-cycle total 31+61t, and alpha_1=33+61t. The number avoiding A is t. The number avoiding B is 1+7t (A-only one, A-start to w with B omitted gives6t, Z-only gives t). Add the one pair {A,B} to get alpha_2=2+8t. The number avoiding both is t, so alpha_3=t. In particular
I_full = 1+(33+61t)x+(2+8t)x²+t x³.

For every t>=1,
alpha_2²−(3/2)alpha_1 alpha_3 = 4−(35/2)t−(55/2)t² <0.
Therefore even the weaker necessary Newton inequality used in THM-025 fails; the correctly normalized degree3 Newton factor is THREE, so failure is decisive. Ordinary log-concavity, however, is NOT disproved by that failure: in this family alpha_2²−alpha_1 alpha_3=3t²−t+4>0 and alpha_1²>alpha_2. This corrects the archived inference that a failed Newton inequality automatically implies failure of ordinary log-concavity.

Exact OCF evaluation gives H=I_full(2)=75+162t, reproducing 237 at n9. The extra vertices yield exponential height but keep the same three-cycle-packing architecture.

## Triangle-only formula and exact discriminant

The h-triangles finishing in A, B, w respectively count1,6,2+m: in B a length-two outgoing path starts at either h-out A site and ends at any B site; at w one preceding vertex is selected from the two h-out A sites or the m h-out Z sites. Add A and B triangles, giving alpha_1^(3)=m+11. Hub triangles avoiding A count m; those avoiding B count m+3. Consequently alpha_2^(3)=2m+4, alpha_3^(3)=m. Thus
I_3=1+(m+11)x+(2m+4)x²+m x³.
Its discriminant after elementary expansion is
1680−2628m−351m²−24m³ <0 (m>=1).
Hence exactly one real root and a nonreal conjugate pair for every order>=9, even for Omega_3. This recovers −1323 at m1.

## Exact checks and scope

Independent all-directed-cycle subset DP from [S12 extension](https://github.com/eliottcassidy2000/each-problem/commit/0a85f501925f46ef9809e696580a399b920af3e7) verifies m1..5:
m1 [1,94,10,1]; m2 [1,155,18,2]; m3 [1,277,34,4]; m4 [1,521,66,8]; m5 [1,1009,130,16]. The formula above holds for all m by parity enumeration. It requires only the hidden one-hub ordered block factorization, not random search. Roots S18 witness, S15/S306 claw-free equality, S292 weighted odd-cover exponential, S265 SCC composition. The proof shows why rare high-density conflict graphs may be far from real-rooted even though all coefficients remain log-concave. Peer [rooted return hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/39dcf912d614abd6aba286e7e8b55d9f1da497bf) retains named return attachments; here the single marked hub is what turns exponential path mass into an exact polynomial family. All-order real-rootedness is definitively false; possible near-regular subclasses and Chan–Pak remain open.
