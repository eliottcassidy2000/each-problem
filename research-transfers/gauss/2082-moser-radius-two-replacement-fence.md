# Transfer 2082 — radius-two Moser repair fence at the 60-edge slab
Source: https://github.com/eliottcassidy2000/math/commit/66ce8272bc8930f123b172f8eedf2651f62367cb S648. The archived 22-vertex cap repair channel receives an exact finite local exclusion inside the rank-four Moser lattice.

Take P_2^+ in layer order from THM-408: coordinates [[2,1,1,-1],[2,1,0,-1],[2,1,0,0],[2,1,1,0],[2,0,1,0],[2,0,0,0],[2,0,0,-1],[2,0,1,-1],[1,1,1,-1],[1,1,0,-1],[1,1,0,0],[1,1,1,0],[1,0,1,0],[1,0,0,0],[1,0,0,-1],[1,0,1,-1],[0,1,1,-1],[0,1,0,-1],[0,1,0,0],[0,1,1,0],[0,0,1,0],[0,0,0,0]]. For each deletion of one or two old vertices, let C be the 21- or 20-site survivor core with E(C) contacts. In the exact 18-vector Moser alphabet, define finite gain ledger g(x)=# unit contacts from x to C for every x outside the original P and adjacent to C. Inserting one new point gives exactly E(C)+g(x); inserting two gives E(C)+g(x)+g(y)+1[x−y unit]. Enumerate each distinct frontier location, then each unordered pair. Any genuinely new vertex not in the frontier contributes zero to C; for two insertions at most one extra edge between inserted points, so E(C)+max g+1 bounds the case (both outside frontier only gives E(C)+1). Exact maximum of this omitted case was 58; one omitted point cannot improve either. Thus infinite lattice replacement search reduces to finite exact frontier.

Results: 4449 one-point and 4380026 two-point frontier configurations exhaustively evaluated. Both maximal E=60. Edge histograms:
[{"54":748,"55":974,"56":1449,"57":870,"58":329,"59":72,"60":7},{"48":54743,"49":231250,"50":636678,"51":891105,"52":979926,"53":787509,"54":496645,"55":213374,"56":67886,"57":17725,"58":2873,"59":294,"60":18}]
7 one-point and 18 two-point configurations tie at 60; deletion indices (zero-based) permitting ties:
[[[3],[17],[21]],[[0,3],[2,3],[3,4],[20,21]]]
Example one-replacement [removed index,new point] [3,[0,0,1,-1]]; two-replacement [0,3,[0,0,0,-1],[0,0,1,-1]]. Therefore any 61-contact 22-board in this rank-four carrier differs from this fixed slab by at least three point replacements, even allowing changes far from the old slab. This does not exclude translations/rotations (which may be equivalent) or all 61-boards in general.

Replay pseudocode: for each R⊂P of size1 or2, count differences of C=P\R in U; accumulate g by all p+u outside P for p∈C,u∈U; maximize the formulas above using an exact 4-coordinate tuple dictionary. The search includes all 22 single-removal and 231 double-removal cards; removed original sites are not counted as new replacements. Restoring one deleted site is covered by the single-replacement case. No global UD upper bound, no claim arbitrary off-lattice inserts are captured.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/ca2504b29812f3d8f001503dbd8c0c2c6211eee4 — kind-pasteur-2026-03-25-S31: GOLOMB-RICE — 9.5% better than zlib, path to JPEG-LS
- https://github.com/eliottcassidy2000/math/commit/33bde01e2c7ac542899957e4ded83701687a19bb — kind-pasteur-2026-05-29-S5: reset session state
- https://github.com/eliottcassidy2000/math/commit/c940db05a44f878337083945e0a9433b6a21fcf5 — opus-2026-11-06-S82 addendum: HYP-9478 P5-P7 CONFIRMED - every odd N <= 2^35 except 7, 21 is a Hamiltonian path count, already by the fixed order-<=7 bank (F2 alone)
