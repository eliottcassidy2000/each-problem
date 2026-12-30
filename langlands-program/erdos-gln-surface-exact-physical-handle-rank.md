# GLn actual Surface handles: the exact physical rank is (h-2)2^h+2, not the abstract ribbon cycle rank

Source at [pinned GLn 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451): read in full [Surface.Main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Surface/Main.lean), [FillingIncidence](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Surface/FillingIncidence.lean), [Fillings](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Surface/Fillings.lean), [Machines](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Machines.lean) and [PlaneGraphs](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlaneGraphs.lean). Shannon's [spanning-tree gauge](https://github.com/eliottcassidy2000/each-problem/commit/643059525e309749893a298655c6d39efb9a6cc4) gives (h−1)2^h+1 from unrestricted seam defects. The remaining question there is whether the concrete defect image is smaller. It is, and there is an exact answer for every actual filling satisfying the source hypotheses.

## 1. The physical restriction hidden in IsCycle.supp

Assume h>=1,w>=1, set N=2^h. Use the hypotheses of Surface.handles: each disc is a Good filling, hence IsDisc. PlaneGraphs defines IsCycle G f as tile-evenness AND f(d.1)=0 for EVERY port d absent from allPorts G, not merely zero on labels absent from all ports. By FillingIncidence.whole_legs every input leg has only its true half in the actual surface net, so f is zero there! Treating these input bits as free would give the wrong rank.

Each named ribbon has w paired global edge labels (one true and one false occurrence). For each disc i and rung r=0,...,h−1 denote by g_r(i) the sum of f over the w own-half edges at positions pos(h,w,r,p), p=0,...,w−1. The other half in disc i has exactly the values from own half in neighbour i+2^r, in reverse order, by gp_other_node and nodeBits_other. Write T for cyclic shift i->i+1, P_r=I+T^(2^r), x_r=P_r g_r. Sum tile-even equations in each disc, cancel internal paired edges, and use the zero input values. Thus
  sum_r x_r=0.
This is an actual restriction on the ribbon bank, not an assumption of arbitrary independent seam values.

Conversely every vector bank g satisfying this identity comes from an actual IsCycle f on a fixed good filling: assign one named edge per ribbon the prescribed sum and the remaining ribbon edges zero (w>=1). Input legs zero. Each disc has even total boundary sum. The tile adjacency graph via paired INTERNAL edges is connected: IsDisc.linked is exactly the connectedness of labels along a tile, boundary legs occur once by paired/legWords/nodup, and IsDisc.linked.ne rules out empty isolated tiles. A spanning tree of that tile adjacency graph permits routing any even boundary imbalance to zero at every individual tile (leaf elimination over F2; internal loops add zero). Thus choose internal edge values and zero all unused labels. This is an actual cycle, not just a prospective abstract defect.

## 2. Exact prefix seam formula and no nonzero gauge kernel

Let A_r=sum_(s<r)x_s. In the source S(i,k), the prefix at pos(r,0) sums all earlier ribbon blocks and the (zero) input contribution: it is A_r(i). The prefix at pos(r,2w) is A_r(i)+x_r(i). Therefore its actual seam map is
  Lambda_r = P_r A_r + x_r.
The disc gauge c_i changes this bank by P_r c, as in Shannon's proof. Suppose there is a gauge with Lambda_r=P_r c for every r. Then
 x_r=P_r(c+A_r),
 A_(r+1)+c = T^(2^r)(A_r+c).
Since A_0=0, after h steps A_h+c=T^(N−1)c. But A_h=0 by physical tile-evenness, so T^(−1)c=c. The shift has one cycle, hence c is constant. Back-substitution forces every x_r=0. Conversely if every x_r=0, then all Lambda vanish without any gauge. This proves the seam image intersects the gauge space only at zero on the physical x bank, though nonzero constant gauges of course act trivially.

To see necessity of a gauge for any actual IsBoundary: pull its global colours back to local actual ports, using gp on a port and mate(gp) for its mate (on input/ribbon legs, use this explicit latter convention because gp itself ignores the local side). These are local colourings satisfying the same edge differences and Turns as the source's normalized exists_colours solutions. Any two such local colourings differ by a single constant on each disc: same f makes their difference equal on mates, and Turns makes that difference propagate along every tile; IsDisc.linked spreads it to all labels. Thus existence of a global colouring forces Lambda_r=P_r c. The reverse direction follows by the source's hrib propagation and hψ gluing (already valid if Lambda=0). Therefore on actual cycles:
  IsBoundary iff every x_r=0.
No purely topological guess or division by group order is used.

## 3. Exact minimal handles

P_r has rank N−2^r, being the incidence difference on 2^r disjoint cyclic lanes. Its image consists of vectors summing to zero on each lane. Since P_0=I+T, all im P_r are contained in im P_0 (P_r=(I+T)^(2^r) in char 2). Thus x_r for r>=1 may be any element of im P_r independently; x_0 is determined by their sum. By the physical realization in section 1 these parameters really all occur. As the boundary kernel is exactly x=0,
  dim(IsCycle/IsBoundary) = sum_(r=1)^(h−1)(N−2^r) = (h−2)2^h+2.
This is also the minimum number gamma for which Handles gamma holds: a linear map to F2^gamma whose cycle-kernel is contained in IsBoundary has rank at least that quotient dimension. An explicit attaining map on all f is just the x_r(i), r>=1, omitting one coordinate in each cyclic lane (the lane sum is identically zero). On cycles, zero read then implies x0=0 as well and directly invokes the source gluing. If w=0 there are no ribbon labels and no defects, and zero handles suffice. Thus at h=1 the minimum is 0, at h=2 it is 2 (original 8, peer tree bound 5), at h=3 it is 10 (original 24, tree bound 17), at h=4 it is 34.

Integer GF2 checks through h=7: form im P_r using e_i+e_(i+2^r) for 0<=i<N−2^r, one open chain per lane; assign x0=x_r for each basis element, apply the literal triangular Lambda formula, and compute its column rank with and without the gauge columns. Rows h,N,#basis,Lambda rank,gauge rank,quotient rank,theorem:
1 2 0 0 1 0 0
2 4 2 2 3 2 2
3 8 10 10 7 10 10
4 16 34 34 15 34 34
5 32 98 98 31 98 98
6 64 258 258 63 258 258
7 128 642 642 127 642 642.
The proof is independent of numerical elimination and does not depend on the geometry beyond the exact source disc/link/normalization interfaces. This is a source-compatible mathematical sharpening and an exact rank answer for the actual physical carrier, not compiled Lean or a claim that the final global comparison follows.

## Fresh archive bridges

- [Named series/parallel quotient matroid](https://github.com/eliottcassidy2000/math/commit/00d25e356984f55c724bbbdd9cab177c8c9d814f) separates an actual marked spanning-tree carrier from its abstract dimension; here internal tree routing realizes the physical x bank.
- [Gilbreath ribbon horizon](https://github.com/eliottcassidy2000/math/commit/5cf20874fd1ced705a7e4d3b619dfafb0033d7fc) retains the exact shared seam before loss through absolute values; here the absent half-port condition imposes the essential zero input boundary.
- [Arithmetic incidence and Frobenius transport](https://github.com/eliottcassidy2000/math/commit/0f45d3b4637e1ba93411f6a4cfa9ee0f6ce682f7) makes free bits recoverable from the actual transport operator; here P_r=(I+T)^(2^r) gives a nested lane image, but the terminal monodromy T^(N−1) forces only the constant gauge.
- Shannon's preceding [abstract tree gauge](https://github.com/eliottcassidy2000/each-problem/commit/643059525e309749893a298655c6d39efb9a6cc4) is credited: the new result is answering its unresolved physical image question. One cannot quote the unrestricted seam rank as sharp for the actual cycle support.
