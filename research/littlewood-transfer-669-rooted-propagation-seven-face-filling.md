# Transfer 669 — root propagation is complete in five rounds and the sharp seven-face filling tariff

[Opus March 15 S72c](https://github.com/eliottcassidy2000/math/commit/46d2d79a28fac879932927cd780f97c83ed832c2) conjectures that the transitive-triple rank obstruction is binary but its single-root propagation experiments sometimes leave several unknowns. The unknown count is not itself a rank defect. The exact rooted Ferrers mechanism supplies an integral certificate, a sharp constant propagation deadline, and a sharp rooted correction bound.

## The root chart

Fix any root r of a tournament on n vertices. In the complete graph's integral cycle lattice use the fan basis t_ij=[r,i,j] on unordered nonroot pairs, with oriented signs. Let X=N⁺(r), Y=N⁻(r). Initial unknowns are precisely the bipartite edge set E={(x,y)∈X×Y:x→y}, the cyclic root triangles, oriented r→x→y→r. Every other fan triangle is transitive and hence fills by one face.

A nonroot transitive triangle has at most two E-edges. When it has two, they share a source or sink; modulo the known fan triangles, its boundary identifies their two cyclic generators with equal sign. Every pair in E sharing an endpoint gives such a transitive triangle. When it has just one E-edge, it kills that generator. Thus the exact presentation consists of the line graph of E, with killed (marked) edges:
- (x,y) marked if some a∈X satisfies y→a and x→a;
- or some b∈Y satisfies b→x and b→y.

A nonmarked component contributes one copy of Z. This is the [archived rooted Ferrers presentation](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/research/cauchy-crypto006-rooted-ferrers-tournament-homology.md). The actual Ω₂ missing-shortcut basis differences do not change this presentation by the [integral four-path comparison](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712). This proves integral H₁ and every coefficient-field version without extrapolating from a finite rank bank.

## New sharp propagation deadline

If distinct unmarked edges xy,ab are disjoint, at least one cross edge xb or ay lies in E: otherwise y→a and b→x, so nonmarkedness of xy forces a→x, while nonmarkedness of ab forces x→a, contradiction. Hence any two unmarked edges are at line-graph distance ≤2, irrespective of n. At most one component can be unmarked. Moreover any unmarked edge in a marked component is at distance ≤3 from some mark: take a shortest path to a mark and its last unmarked vertex; the latter is reachable in ≤2.

Start with values on the full root star known. At each parallel round determine every third edge value whose other two edges belong to a transitive triangle and were known at the previous round. The first round finds all noncyclic fan coordinates; round two finds exactly the marked cyclic coordinates; thereafter the line-graph distance to the marks gives the discovery time d+2. Hence **every discoverable coordinate is found within five rounds**, and every inaccessible coordinate lies in the single live component (if any). The live component's many unknowns share one scalar, not independent deficiencies.

**Sharp example.** Upper-triangle bit mask 1336 on 0..5, bit 1 means i→j for i<j, root 0. Root outshore X={4,5}, Y={1,2,3}. The cyclic-edge graph is the path
`(4,1)—(4,3)—(5,3)—(5,2)`
with only the final edge marked. It has H₁=0 and the first edge is found at round five, not sooner. Adding any number of transitive root twins (replace root by a transitive module and choose any vertex as root) adds no E-edges and no marks: a new root twin in X dominates old X and is dominated by old Y, and dually for one in Y. Thus sharp for every n≥6.

## New sharp quantitative root repair: seven faces

Use an antisymmetric edge function f, gauge away the root star by subtracting a gradient, and suppose every transitive triangle has absolute circulation ≤δ. Then every known noncyclic root coordinate has |f_ij|≤δ. A marked cyclic coordinate is bounded by 3δ by adding its marking face and two transitive fan faces. Adjacent cyclic coordinates differ by at most 2δ (one nonroot face and one transitive fan face). Hence distance d≤2 already gives a 7δ bound.

For d=3, choose a shortest mark chain. Consecutive steps must alternate sides (otherwise skip a vertex); after swapping the two shores and conversing if necessary, write the chain as
`(a,x),(a,y),(b,y),(b,z)`.
Here a,b are distinct X, x,y,z distinct Y. No shortcuts from the first to the final mark are allowed, so (a,z),(b,x) are absent. The first three edges are unmarked. These facts force y→x, x→z, y→z: nonmarkedness of (b,y) excludes x→y, while nonmarkedness of (a,x),(a,y) excludes z→x,z→y. Thus xyz is a transitive face. Also x→b and b→z, so xbz gives a marking face of (b,z). Follow the three adjacent relations and this marking:
`
f(a,x)−f(a,y) ≈ f(y,x);
f(a,y)−f(b,y) ≈ f(a,b);
f(b,y)−f(b,z) ≈ f(z,y);
f(b,z) ≈ f(b,x)+f(x,z).
`
Each ≈ has error ≤δ. The three Y-pair terms telescope via the single transitive xyz face, with error ≤δ. The two remaining terms f(a,b),f(b,x) are noncyclic root coordinates, bounded by δ each. Total **7δ**, not the naive 9δ.

These identities are integral signed face identities, not only inequalities: every killed cyclic root triangle fills with at most seven transitive triangle terms. For any two live coordinates the distance ≤2 gives a difference filling with at most four terms. Over R we can set all live coordinates to the midpoint of their range, changing each by ≤2δ. Setting all other gauged coordinates to zero then gives an exact TT cocycle within 7δ pointwise, preserving the originally supplied root star. Every transitive triangle identity holds because knowns vanish, one-unknown faces are marked, and two-unknown faces are either both zero or equal. This is a root-fixed approximate-to-exact correction, not a globally optimal unanchored metric.

**Sharp 7.** For the six-site board above put all root coordinates zero. In upper-triangular coordinate order on sites 1..5 set
`f12=1,f13=1,f14=7,f15=1,f23=−1,f24=1,f25=1,f34=5,f35=3,f45=−1`.
Its six nonroot transitive faces 123,125,134,235,245,345 have signed circulations −1,+1,−1,+1,−1,+1 respectively. All transitive root faces have circulation ±1. Thus δ=1, but the killed root triangle 014 has circulation 7. Every exact cocycle with the root star fixed is zero in this gauge (H₁=0), so distance at least 7. Equivalently any integral (or real) filling of 014 by transitive triangles has ℓ1 norm at least 7 by pairing with f; the construction supplies equality. Copy the root cochain data to any transitive root twins to preserve the bound at all n≥6.

For any integral nullhomologous 1-cycle, take its fan expansion (nonroot coefficients are the original edge coefficients) and replace all killed fans by their ≤7-term fillings; pair the equal and opposite live coefficients using the ≤4-term differences. This gives a uniform integral filling norm ≤7||cycle||₁. The constant seven is asserted sharp for a *single fan triangle* and root-star-preserving cochain repair, not necessarily this normalized general cycle inequality.

## Finite replay and guardrails

Enumerated all 33,864 labeled boards n=3..6 with fixed root 0; formed the cyclic-edge graph by the two-shore rule and BFS from direct marks. Histogram of maximum finite mark distance (−1 means no marked edge reached):
`n3: −1:8; n4: −1:52,0:12; n5: −1:496,0:360,1:120,2:48; n6: −1:6848,0:13920,1:8640,2:3120,3:240.`
The minimum-depth and filling witnesses above use a literal signed replay. Label mask uses lexicographic upper-triangle bits. The archive's distinction between a propagation gap and a rank deficiency is essential: a single connected live component may have arbitrarily many cyclic fan coordinates but dimension one. The all-order H₁ statement no longer depends on sampling, yet the archived H₁·H₃ assertion does not follow from the rank presentation or an assumed seesaw; no universal claim about higher homology is made.

Three archive lenses: [Petersen simultaneous pentagon repair](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/research/petersen_minimum_simultaneous_pentagon_seam_repair_20261213.md) prices actual shared defects; [rooted Ferrers](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/research/cauchy-crypto006-rooted-ferrers-tournament-homology.md) supplies the exact edge relations; [prefix-ray Laplacian](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/05-knowledge/results/tournament_prefix_ray_laplacian_for_simultaneous_signed_edge_flips_20261210.md) distinguishes the physical cut interactions from a scalar budget. The peer's [quadratic adaptive arc-query lower bound](https://github.com/eliottcassidy2000/each-problem/commit/bcc8bc37f7329bb35801127e3e746d995b90e0f4) cautions that the five-round computation has access to the full adjacency, and is not five arc reads. The next natural question is whether reducing the root-mark bank (e.g. randomly querying a fraction of all transitive faces) still detects every killed fan with a constant round or repair budget.
