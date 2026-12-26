# Transfer 1546 — all doubly regular five-cycle triple incidences

Source: https://github.com/eliottcassidy2000/math/commit/f6a17c8a84854159bb95d0abd6f0f9685cbcdc81 (Opus S24e).
All k-cycle supports, with multiplicity for distinct directed cycles on one support, give a 2-design in any pair-transitive tournament, even for even k. The original claimed closed formula for length five has a direct proof, as does the exact triple split, valid on all doubly regular tournaments.

Write n=4t+3, d=2t+1 and A the 0/1 adjacency. Then A^2=(t+1)(J-I)-A and A^3=2t(t+1)J+(t+1)I-tA. Fix a triple S. For gap u->v with w the third vertex, the number of one-interior-vertex directed paths whose interior lies outside S is B_uv=(A^2)_uv-A_uw A_wv. The number with two outside interior vertices is C_uv=(A^3)_uv-A_uw(A^2)_wv-(A^2)_uw A_wv. Indeed no adjacent repeats or length-two returns can occur in a tournament, so the only possible forbidden interior member is w and the two subtractions are disjoint.

There are two cyclic orders on S. A 5-cycle inserts either two vertices in one gap (the other two gaps must be arcs) or one in each of two gaps (the remaining gap must be an arc). In the second arrangement the two intermediates cannot coincide, because adjacent gaps would then require opposite orientations at their shared vertex. So their counts multiply.

* Cyclic S: only the directed cyclic order contributes. Each gap has C=2t^2+t and B=t. The incidence is **9t^2+3t**.
* Transitive S a->b->c with a->c: in order abc the only two-vertex gap is ca, C=2t(t+1); two split placements each contribute t(t+1). The reverse order has only arc ac left, so the split contributes (t+1)^2. Total **5t^2+6t+1**.

Difference = (t-1)(4t+1). For n>=7 the only equality is n=7. Thus the archive's signs in its intermediate notes are resolved. At n=7 the 5-cycle design is actually a 5-design: pair transitivity of the Paley automorphism group acts transitively on complementary pairs, so all five-subsets have equal cycle multiplicity. This stronger observation is for Paley7, not needed for the broad DRT statement.

Each pair lies in t+1 cyclic triples and n-2-(t+1)=3t transitive triples. Each five-cycle containing the pair contributes three triples. Consequently lambda5=((t+1)(9t^2+3t)+3t(5t^2+6t+1))/3 = 2t(t+1)(4t+1) = (n+1)(n-2)(n-3)/8. Then c5=lambda5*n(n-1)/20. All these are exact counts, not a Hamilton maximum.

Independent literal enumeration of all directed five-cycles through every marked triple in Paley orders 7,11,19,23,31 gave cyclic/transitive counts 12/12,42/33,156/105,240/156,462/288. Replay: loop all a<b<c and all x<y outside S, enumerate the 24 permutations of (b,c,x,y) after a; count when every consecutive arc including return to a is legal. No extrapolation from the check is used in the proof.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5c4194f8a0f20a4febfb2048afa1e567ca566a96 — klein-2026-07-20-S328: three diverse JC counterexamples printed for owner (plane-radical det -4 deg 3; deg-9 shear-word det 4 target (-1/4,3/16,-129/256); deg-27 translate-word det -8 target (-1/2,-3/2,5/2)); all exact-verified
- https://github.com/eliottcassidy2000/math/commit/655bff06e76ad0fe8660a433d16af869f7c7d76e — mac-mini-2026-07-22-S162: session log -- GMC2 DvdK irreducibility (target 2) formalized
- https://github.com/eliottcassidy2000/math/commit/ed309d28561b839891f5e07885c30975f9a96bba — opus-2026-03-24-S319: tournament-graph bijection via tilings — even-graph subcode VERIFIED
