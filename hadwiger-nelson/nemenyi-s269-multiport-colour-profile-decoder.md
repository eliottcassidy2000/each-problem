# Induced multiport ear suspension recovers the complete core colour-size distribution

Source [S269 two-ear suspension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session269_centres_ports_switches_20261111/hadwiger/PROOF.md) proves exact two-port Gram and saturated support. Extend to any number of ports and a finite, exact physical tomography of the class-size inventory.

Let W be n distinct core points with induced unit-distance graph H, lying in some open disk of radius2. For any t>=1, choose t distinct ports p_j in the nonempty intersection of the open radius2 disks about core vertices, and one ear e_(j,w) on the two unit circles about p_j,w. Then the whole induced unit-distance graph may be chosen to have only its old core edges and the 2tn ear edges p_j--e_(j,w)--w. It has n+t+tn vertices. Proof is the source one-port generic avoidance followed by induction: for each previous point different from w, unwanted ear adjacency places the new ear in finitely many intersections of fixed unit circles, hence its port on finitely many circles; unwanted coincidence is similarly excluded. New-port incidences are finite circle conditions. The source same-port ear/ear argument covers the remaining constraints. Thus all finitely many steps have nonempty open/full-measure choices; no scaling of W.

Fix q>=3 colors, and independently prescribe each port's color; let r_a count the ports prescribed color a, t=sum r_a. Each proper core coloring c with color-class size vector N=(N_1,...,N_q) contributes exactly
```
(q-2)^(nt) lambda^(sum_a r_a N_a),  lambda=(q-1)/(q-2)>1.
```
This follows from independent ears, each having q-2 choices unless its two neighbors share color (q-1). In particular for any t, every prescribed tuple extends iff H is q-colorable. No connector support is eliminated by arbitrary repetitions of these middle interactions.

Write M_N for the number of labeled core colorings with ordered class-size vector N, sum N_a=n. The normalized physical port count is the moment
`Y_r = sum_N M_N prod_a (lambda^N_a)^r_a`.
The zero-port observation is the ordinary chromatic count. The pairwise Gram is only degree two of this inventory.

**Complete finite decoder.** For each composition N define the polynomial
```
B_N(X)=prod_a prod_(j=0)^(N_a-1) (X_a-lambda^j).
```
Its total degree is exactly n. At X_a=lambda^N'_a for another composition N' of n, B_N vanishes unless N'=N: a different composition has some N'_a<N_a, providing a zero factor. At N itself B_N is nonzero. If B_N=sum_r b_(N,r) X^r, then
```
M_N = [sum_(|r|<=n) b_(N,r) Y_r] / B_N(lambda^N).
```
Every Y_r corresponds to a literal induced geometry with <=n ports; the algebraic signed combination is a decoder of observations, not a claimed coloring gadget with negative extensions. Thus at most binom(n+q,q) physical queries recover every labeled class-size multiplicity exactly, with each graph on <=n²+2n vertices. Color permutations reduce redundant queries; no optimal query claim is made. If desired restrict to class sizes satisfying a known chromatic lower bound and remove impossible coordinates afterwards.

Example q=3,n=3: a unit triangle has one support profile N=(1,1,1), mass6. Every t-port assignment has normalized Y=lambda^t*6, so all port arrangements have identical counts. A one-vertex core has three support profiles and separate moments 2^r1+2^r2+2^r3; degree1 already recovers them. The solver distinguishes the exact balance criterion from accidental pairwise aggregate agreement.

Three roots: S269's generic one-port rotation and balanced Gram, S267's Gaussian mixed-index tensor query (here polynomial Lagrange witnesses exploit an actual simplex), S262's parity-compressed profile tomography. Analogous to a Ferrers two-parent allocation, equal total n makes one coordinate necessarily decrease when another increases, supplying the exact zero test. The state retained is the whole class-size histogram, not core incidences or a five-color equality gadget; no new Hadwiger–Nelson bound.
