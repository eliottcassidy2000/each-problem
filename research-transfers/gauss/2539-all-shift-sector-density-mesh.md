# Transfer 2539 — dense-sector inclusion with all cyclic shifts, exact finite rotation read

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50557. S86b root-imported dense-cover and Bonferroni as proved event-level facts. The shifted-grid identity in 2536 gives a stronger way to make the inclusion exact on finite configurations.

Given a finite set of k phases on the circle and q>=2, choose M equally spaced grid origins r_j=j/(qM), j=0,...,M-1. Let C_M be the number of origins whose q half-open sectors are all occupied. Set g=max consecutive gap.
1. If all gaps <=1/q, all origins cover (including equality, since any empty half-open sector would force a strictly greater gap).
2. If g>1/q+1/(qM), then at least one grid origin has an empty sector: project the interval of starts fitting inside a largest gap onto the circle of circumference 1/q. Its length exceeds mesh 1/(qM) so it contains a grid point strictly inside. Thus C_M=M implies g<=1/q+1/(qM); the constant is sharp as supremum when k=q and q>=2.
3. If g>1/q, then eventually C_M<M for all sufficiently large M. Consequently exact density is the intersection of all finite cover tests.

Sharpness proof: start with q sites at epsilon+j/q, 0<epsilon<1/(2qM). Move the site at epsilon to epsilon+d, with 0<d<1/q and choose epsilon+d just below 1/(qM). The enlarged preceding gap is 1/q+d. The interval of empty-sector starts, modulo 1/q, is (epsilon,epsilon+d] up to endpoints. It avoids all the prescribed grid origins, so all M cover while d approaches 1/(qM). For M=1 use d<1/q. The other altered gap shrinks; no new enlarged gaps arise. This gives the exact resolution barrier for this fixed uniform bank. If an anchor at zero is required, translate sites and grid origins together; that would change the prescribed absolute grid, so sharpness here is for unanchored phase sets, not asserted within anchored arithmetic shapes.

The actual finite read is a certificate for approximate density, rather than assuming that all q-sector occupancies at a single origin characterize density. On arithmetic phases x E, the subset where C_M=M but g>1/q has measure <=2D/(qM) by the distinct-difference band lemma from 2534, provided E has at least two distinct offsets. For a singleton and q>=2 no grid covers. Therefore the all-shift cover measures converge from above in error O(D/M), even if successive banks are not nested; dyadic M makes the events nested. On any fixed safe event G_P the same error bound holds. This is a uniform-in-offset-height bound at fixed k, unlike the finite fast-ruler bridge. It offers a new finite test hierarchy for the p0 margin: use multiple orientations, then integrate exactly on each slow-time rational cell.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/4c5a446a79815e79fe5566b446ee06ae879ad8ae — Omega disjointness fingerprints distinguish actual named contacts.
- https://github.com/eliottcassidy2000/math/commit/77c59ff651e63dd3b199f5bcf64505f1b065a0d2 — Burnside perturbation suggests a finite group of shifted observations before taking a limit.
- https://github.com/eliottcassidy2000/math/commit/dcd6cc516620f3fd06252086727cf51a002a5bc2 — Moment averaging cannot identify a boundary without retaining the grid origin.
Peer Hadamard's whole-tiling change insists on the actual path edge set. Here the missing-sector flag is a geometric observation, and the mesh theorem gives the quantitative cost of forgetting its grid position. No unrestricted LRC14 result.

Replay: 2520 exact integer configurations on 6-site subsets with q=2..9 and M=1..5; tested both implications with full half-open sector counts. All passed.
