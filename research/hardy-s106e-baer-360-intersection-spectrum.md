# S106e — The 360 Baer planes have a marked intersection spectrum

Source [S106e](https://github.com/eliottcassidy2000/math/commit/2f00a40de4ca00cd5fd56fa906716ceb722fb497) identifies 360 Baer subplanes of PG(2,4), the order of A₆, and the count of undirected spanning cycles on seven labels. These equal integers count different objects. Here is a geometric refinement.

For q any prime power, consider the standard subfield subplanes PG(2,q) in PG(2,q²), and their projective images. A projective frame (ordered four points, no three collinear) determines exactly one such subplane: PGL(3,q²) acts sharply transitively on ordered frames, and the standard frame spans the standard subfield plane; a subplane containing that frame has an internal projectivity sending its frame to that ordered frame, so ambient uniqueness follows. The orbit size is |PGL(3,q²)|/|PGL(3,q)|, which is 360 at q=2.

Two distinct such subplanes cannot share a frame. A frame-free set of at least four points with three collinear points on L cannot have two off L: choose two points on L distinct from the intersection of L with the line of the two outside points, yielding a frame. If no three of its points are collinear, any four are a frame. Thus a shared set lies in a line plus at most one point and has size ≤q+2 (or ≤3). Sharpness follows from the standard subplane and its image under diag(1,1,λ) for λ∈F_(q²) outside F_q: they share the q+1 line points on z=0 and the off-line point [0:0:1], and no other point. This can be checked by normalizing any nonzero x or y coordinate.

At q=2, fix one Fano subplane B. Exact point, pair, collinear-triple, noncollinear-triple, and line-plus-point multiplicities among all 360 are respectively 120,36,12,9,3. These follow by incidence double counting and transitivity of PGL on each marked configuration:
- point: 360·7/21=120;
- pair: 360·21/210=36;
- collinear triple: 360·7/[21·binom(5,3)]=12;
- noncollinear triple: 360·28/[binom(21,3)−21·binom(5,3)]=9;
- collinear triple with outside point: 360·28/[21·binom(5,3)·16]=3.

The frame uniqueness and maximum-4 intersection imply 56 other subplanes share exactly four points (28 line-plus-point sets, each with two other subplanes). Triple incidence gives 301 total common triple occurrences, so 77 share exactly three. Pair incidence gives 735, hence 168 share exactly two; point incidence gives 833, hence 42 share exactly one, and 16 are disjoint. The resulting distribution over the 359 other subplanes is (16,42,168,77,56) for intersection sizes 0,1,2,3,4. All counts are exact combinatorial identities, independent of the 360-cycle coincidence.

This gives a literal four-point rigidity budget and a marked overlap spectrum, analogous to the projective-plane Petersen face banks but not identifying their torsion with the Baer incidence. It also refines the previous partition of PG(2,q²) into disjoint Baer subplanes; that partition uses only q²−q+1 of the whole orbit.
