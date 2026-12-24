# The common Moser origin is the unique single-vertex color repair

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ogg25_moser_marked_zeta_20261130/README.md

For the specific 25-point two-sheet Moser patch, deleting all six cross edges leaves exactly 12 proper colorings with three named colors. Choose the origin color (3 choices); on each sheet its six inner neighbors form a hexagon and must alternate the other two colors (2 choices independently). Each outer norm-three tip sees two consecutive inner neighbors and is forced to the origin color. Thus even one of the six cross edges kills every such coloring.

**Vertex repair:** the origin is the unique one-vertex deletion that restores 3-colorability. Any nonorigin vertex of one sheet is in at most two of its six diamonds (inner vertices occur in the two adjacent diamonds, outer vertices in one). At least four complete paired diamonds and their bridges remain, so the graph is still not 3-colorable. After deleting the origin, color the first inner hexagon alternately 1,2 and the second 1,3. Outer tips are then 3 on the first sheet and 2 on the second; all six cross edges are proper. Therefore the vertex deletion number is 1 but the edge deletion number restricted to the cross interface is 6. This says nothing about the minimum arbitrary edge-deletion number.

The source square-sum graph uses a six-edge forest cut, whereas this six-port interface has one shared vertex obstruction. Keeping the physical incidence is decisive. This is also a useful dual to Littlewood's normalized conflict-core polynomial: a small transversal and a count of conflicts are distinct invariants.
