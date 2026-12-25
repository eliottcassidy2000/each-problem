# Transfer 923 — exact rotation and converse orbit counts for Platonic edge orientations

Source https://github.com/eliottcassidy2000/math/commit/a1823657e3bf92ad9d7a25142ddabebd0c2219f0 . S90w proposes an icosahedral tournament with full rotational symmetry. The full symmetry cannot preserve a tournament on the sites (any edge-swapping half-turn forbids it), and orienting only solid edges is not a complete tournament. The actual solid-edge orientation cube nevertheless has an exact orbit and converse count.

Under orientation-preserving rotations, the numbers of edge-orientation classes and self-converse classes are:
tetrahedron (8,4), cube (186,42), octahedron (186,42), dodecahedron (17,896,064,16,384), icosahedron (17,896,064,16,384).
Here self-converse means equivalent to simultaneous reversal of every solid edge by a rotation, not by reflection. In particular no global spherical closure proves H=7 or H=21 absent.

Proof. For a rotation g, count signed edge orbits; orientations fixed by g exist iff returning around each edge orbit does not swap its endpoints. Each good orbit contributes two orientations. With global converse J appended, the condition instead is that endpoint-swap sign equals (-1)^orbit length. The Platonic rotation axes give the following exact counts:

- Tetrahedron, 6 edges: identity 2^6; eight 3-fold rotations 2²; three edge-axis half-turns swap the two fixed edges and fix no orientations. For gJ only the three half-turns qualify, with four edge orbits each (two fixed swapped edges and two pairs), giving 2^4.
- Cube and octahedron, 12 edges: identity 2^12; eight 3-fold rotations 2^4; six quarter-turns 2³; three half-turns about the 4-fold axes 2^6. Six half-turns about edge axes swap two opposite fixed edges and give zero. Under gJ the quarter-turns and axial half-turns still qualify (all even edge cycles), and the six edge-axis half-turns have seven edge orbits, giving 2^7. None of the odd-order rotations qualify.
- Dodecahedron and icosahedron, 30 edges: identity 2^30; twenty 3-fold rotations 2^10; twenty-four 5-fold rotations 2^6; fifteen edge half-turns swap two fixed opposite edges, hence zero. Under gJ only the latter qualify, with sixteen edge orbits, giving 2^16.

The orbits stated are immediate from the axis descriptions: a nonidentity odd-order rotation cannot fix an edge (axis meets a face center or vertex, not the midpoint of an adjacent pair), a quarter-turn similarly has no short edge orbit because its square fixes no edges, and a rotation about opposite edge midpoints fixes exactly those two edges with reversed endpoints. Duality maps the axes and edge orbit lengths; endpoint swap at an axial edge occurs on both dual solids. Burnside gives the first count by averaging Fix(g). The second equals average Fix(gJ): on a rotation orbit invariant under J, for each orientation there are exactly |stabilizer| rotations sending its converse to it, summing to group order; other orbits contribute zero. Evaluating totals gives (64+8·4)/12=8, (4096+8·16+6·8+3·64)/24=186, (2^30+20·1024+24·64)/60=17,896,064; converse counts 3·16/12=4, (6·8+3·64+6·128)/24=42, 15·65536/60=16,384. This refines the earlier maximum-stabilizer comparison with literal orbit multiplicities. It parallels the Paley converse-fixed half-bank on a different group carrier.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8543f8defdd8d466c6b4dc3a1804ce29cfa897d5 — mac-mini-2026-06-22-S52: message_sent=true
- https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35 — opus-2026-07-19-S414: close-out -- JC anatomy: torus normal form over (s,w) + collision continuum (published points = l=1 slice) +
- https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9 — opus-2026-03-09-S55: b3=b4=1 i_* analysis — rank=0 BAD vertices confirmed
