# Word balls remove every generator-count factor from abelian avoidance

This extends [the closed-set avoidance grid](https://github.com/eliottcassidy2000/each-problem/commit/5e34ef8a8b51ae12fda06997293afc0773c6977d) and [the short integral basis refinement](https://github.com/eliottcassidy2000/each-problem/commit/e50ee063d839ec30deedf2097dc15ae3c2dd658d).

Let X be an abelian torsor with a fixed projective embedding, Z a reduced closed set of total geometric degree D≥1 and dimension s, and S any finite symmetric set of translations including 0. Put L=D(D+1)^s. Then for any x, the full orbit x+⟨S⟩ is contained in Z if and only if its *word ball* x+LS is contained in Z. The cutoff is independent of the number of generators. For Z empty the test is unnecessary.

Proof. Let Y_j=⋂_{u∈jS}(Z−u). Then Y_(j+1)=⋂_{a∈S}(Y_j−a). If Y_(j+1)=Y_j, the inclusions for a and −a give Y_j=Y_j−a for every generator. Thus the sequence is stationary forever and gives precisely the trapped-orbit locus.

Before stationarity every layer strictly lowers the integer potential
```
W(Y)=Σ_{irreducible components V} deg(V)(D+1)^dim(V).
```
To see this for a full layer, insert its finitely many translates one by one. A noncontained component V is replaced by lower-dimensional components of total degree at most D deg(V), by generalized Bézout. Contained components are unchanged and redundant components can only decrease the sum. Translation preserves degree because hyperplane classes pull back to algebraically equivalent classes on an abelian torsor. Hence every inserted translate weakly lowers W, and at least one strictly lowers it if the layer is strict. Since W(Y_0)≤L, at step L the set is stationary or empty. This also recovers sharpness L=D for s=0 by taking D consecutive points on an infinite cyclic orbit.

## Height consequence

Use the finite degree-d isogeny-cover setup of the cited notes, with a specified stabilizer step k for any local marks and the free target Mordell–Weil lattice of covering radius μ. A rational point outside Z with the desired marks can first be reduced modulo dk times the full free lattice to target norm ≤dkμ. This uses a chosen splitting off of torsion only for tracking labels; its image retains the original torsion coordinate in that splitting. The actual source still has the original point in its orbit under the lifted translations.

Use, as generators, lifts of the Voronoi facet moves in the free lattice. Each move has norm ≤2μ and the moves generate the full lattice (follow a generic path crossing facets rather than lower-dimensional cell boundaries). Their lifts may be chosen in the same splitting; no basis computation or rational torsor base point is required. A word of length at most L moves in the image by at most 2dkLμ. Consequently a rational marked source point outside Z, if one exists, lies over a target of norm at most
```
dk μ (1+2L).
```
In rank zero the original witness maps to a torsion target. One may replace d by the exponent of the geometric kernel when using the corresponding complementary isogeny. In particular the avoidance step does not reintroduce a rank penalty into a separate short-ball bound. This is not a new higher-dimensional regulator or projective height bound: use the earlier finite-fiber search once those arithmetic inputs are available.

Archive comparisons: [rainbow translation word metrics](https://github.com/eliottcassidy2000/math/commit/53ede57adfa48503aa1cb781f41b88e162cdecbb), [centered pair word metric](https://github.com/eliottcassidy2000/math/commit/b03bacd2c5b1da7ef80f59cbda973719d4c70ee7), [tournament interval intersection profiles](https://github.com/eliottcassidy2000/math/commit/6726a7da8e6c7132401d13c2d4b337ecbee7aba4). The crucial invariant here is stability under each generator at the same depth, not the number of words at that depth.
