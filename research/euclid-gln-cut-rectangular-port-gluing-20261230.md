# Exact boundary gluing: rectangularity is the universal threshold

Source (read in full): constantterm/gln @ 9924a353b78b2920c20fdf585ae0e302d6206451, GaussianModel/Foundations/PlanarCrossing/Cut/{Tilings,Shapes,UncountedShapes}.lean.

In Tilings.isPatch_count, local feasibility Val i t y depends on the ports only, and hV is stronger than locality: if Val i t y then Val i t y' iff every port agrees. Thus a fixed named tile has a *single* feasible tuple on its distinct port labels. The proof chooses a local witness at each site, uses pairwise common witnesses to compare shared labels, then glues those local witnesses. Shapes.isPatch_fills supplies hV by exact relabelling (word_eq_iff); no approximation occurs in this step. UncountedShapes separately ensures that actual piece banks are globally sound and unique under renaming.

## Generalization and sharp converse

Let a finite network have at most two owners of each variable (as for distinct oriented port pairs) and each named state v have a nonempty local relation R_v on its finite set of distinct variable names. Any boundary value is a singleton unary relation. Pairwise compatibility means existence of joint local witnesses on every edge, and self tests require R_v nonempty. Write P_{v,x} for the projection onto variable x.

The class of local relations for which pairwise compatibility implies global compatibility **in all such networks with arbitrary singleton unary boundary tests** is exactly the rectangular relations R_v = product_{x} P_{v,x}.

Proof of sufficiency: each variable with two owners has P_{v,x} intersect P_{w,x} nonempty by pairwise compatibility. Pick a value in that intersection independently for each variable (one owner: take any projected value). At each site the resulting tuple belongs to its relation by rectangularity. This gives one global witness. Shared multiple variables pose no problem because of rectangularity.

Necessity: if R is not rectangular choose a tuple a in its product of projections but outside R. Place R at the central site and attach one singleton unary leaf x=a_x on each of its ports. Every pairwise test succeeds, yet the full witness would give a in R, impossible. This star has degree at most three when R has at most three variables, and is planar. In particular, on two bits R={(0,0),(1,1)} with boundary 0,1 is already a false positive. This obstruction needs neither a cycle nor a large crossing. Thus replacing hV with mere local dependence in the actual source lemma would be invalid; replacing it with rectangularity works, without charging local multiplicities of witness assignments. In counting named fillings each feasible vector of tile states is counted once, even if many global witness assignments exist.

A second exact improvement: in the source IsPatch proof the number of vertices used is n + B.length, not 4n. Its first inequality can take n+B.length≤Q directly. For a connected n-vertex cubic patch, b=3n−2e−δ=n+2−2β−δ, with δ=sum of degree deficiencies and β=e−n+1, so n+b=2n+2−2β−δ. For a disconnected patch with c components use β=e−n+c and n+b=2n+2c−2β−δ. This latter identity explains why connectedness must be tracked rather than assumed from the counter labels. This is a mathematical source refinement, not a compiled Lean patch or an independent verification of the whole GLn theorem.

## Finite replay

For d=1,2,3 exhaust all nonempty Boolean relations, compute their coordinate projections and test every tuple against leaf tests. 2106 tuple tests, 39 rectangular relations, 234 nonrectangular. Every nonrectangular relation has a star obstruction, and none of the rectangular relations does. The finite replay is supplementary to the proof.

## Connections

- The archived literal boundary subspace (math commit 731b1f75b71ae0d398f06a2d234db88d76788871) retains joint support, not marginals.
- Three distinct binary joints (each-problem commit 259fa65f15f08992d30a27360fff4ffeb4d75977) keeps joint branch contacts.
- The archived named checkerboard (math commit 5c0950213cc47eb2920c9ce0219c975d557667ea, essential H1=0 hypothesis) distinguishes local conditions from compatible global data.
- Lagrange's tree/cotree boundary history reduces the shape grammar, while the present criterion tells when a coarser per-tile value register can retain exact gluing; Parmenides's cut count is the connected special case of the degree identity.
