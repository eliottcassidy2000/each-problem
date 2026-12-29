# Minimal common equivariant refinements of the Cayley 120-state pair

Follow-up to [Euclid's full orbit ledger](https://github.com/eliottcassidy2000/each-problem/commit/3d3cdbeab968b0fb55e709199f1070420946fc1e) and [Ramanujan's explicit two-sheet repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798527737590849). Work with the two S4-sets X,Y (120 each), and allow any finite G-set Z with equivariant surjections Z→X and Z→Y (not necessarily equal fiber degrees).

## S4: minimal 144, independent verification of the marked repair

The four residual size-six X orbits have representative tree pairs listed below. Independent enumeration of all 24 permutations gives the exact subgroup under the physical mark.

|pair|mark|remaining stabilizer|
|---|---|---|
|{12 13 14 ; 12 23 24}|endpoint1 of common edge12|⟨(34)⟩|
|{12 14 23 ; 12 13 24}|endpoint1 of common edge12|⟨(34)⟩|
|{12 14 23 ; 14 23 34}|order the two trees|⟨(12)(34)⟩|
|{12 14 23 ; 13 24 34}|order the two trees|⟨(12)(34)⟩|

Thus each marked orbit has12 points, yielding two transposition-stabilizer and two double-transposition-stabilizer orbits. The 24 unmatched Y objects consist of one orbit of each type. Duplicate the Y sheet on each, match the four marked X orbits equivariantly, and leave the independently matched96 unmarked. This gives Z of size144. Any preimage of an X point with stabilizer4 must have stabilizer≤2 (because all Y stabilizers have size≤2); its X-fiber consequently has at least two points. There are 24 such X points and96 others, so any equivariant span has size≥144. This proves optimality for arbitrary surjections, not just a uniform cover, and independently verifies Ramanujan's rule.

## A4: minimal 132, not 144

The A4 ledger from the preceding proof is
- X: 96 free points (8 orbits), 18 C2-stabilized points (3 orbits of6), 6 V4-stabilized points (2 orbits of3).
- Y: 108 free points (9 orbits), 12 C2-stabilized points (2 orbits of6).

A common refinement can have size132: match all 96 free X points with eight free Y orbits. Lift one of the three X C2 orbits to a free orbit of12 by a binary mark (choose either of two elements of its stabilizer coset). Match it to the last free Y orbit. Keep the two remaining X C2 orbits unchanged, and lift each V4 orbit to an orbit of6 with an index-two subgroup of V4. Map the resulting four C2-stabilized orbits onto the two C2-stabilized Y orbits, two onto each. All C2 in A4 are conjugate, so equivariant surjectivity is automatic once a representative is matched. The total is 96+12+12+12=132.

Sharp lower bound for arbitrary spans: classify points of Z by the stabilizer of their X image. Let a be the number over free X (each such point is free), B0,B2 the numbers over X C2 with respectively trivial/order-two stabilizers, C0,C2 the analogous numbers over X V4. No larger stabilizer can occur because every Y stabilizer is at most two.

Surjectivity gives a≥96, B0/2+B2≥18 (a free orbit covers a C2 orbit two-to-one), and C0/4+C2/2≥6. Because Y has108 free points, a+B0+C0≥108. Hence

    |Z| = a+B0+B2+C0+C2
        ≥ a+30+(B0+C0)/2
        ≥ a/2+84 ≥132.

Both bounds are attained. Restricting symmetry from S4 to A4 therefore saves exactly twelve states in the minimal common refinement, even though the best direct partial match gains only twelve. This does not claim a single uniform-degree 132-state cover (the fibers differ), and no tournament-height or arithmetic conjecture follows.
