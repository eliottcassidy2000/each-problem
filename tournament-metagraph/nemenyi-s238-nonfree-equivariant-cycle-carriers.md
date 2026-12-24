# Exact nonfree criterion for one-intersection equivariant cycle carriers (S238)

Source [THM-5095](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5095-equivariant-odd-group-cycle-carriers-and-exact-completion-count.md): free odd-group graph actions have an equivariant corona construction; nonfree actions left unclassified. New criterion for the precise single-edge-point carrier model, and exact Burnside completion count. No claim for more general multi-intersection carriers.

Let finite odd-order A act faithfully by automorphisms on a finite nonempty simple graph G. For a connected component C write K_C for the pointwise stabilizer of its vertex set (subgroup of A). Seek selected directed odd cycles C_v of length >=5 in a larger tournament, equivariantly indexed by v, with one DISTINCT shared vertex for each graph edge (no triple intersections) and otherwise disjoint, and with each cycle having private vertices. Then the necessary and sufficient condition is:

For every component with edges, every vertex stabilizer H_v=A_v has cyclic quotient H_v/K_C, and every edge stabilizer equals K_C. Isolates automatically qualify (K_C=H_v).

### Necessity

A stabilizer of a directed cycle acts on its names by rotations, so its image is cyclic and any nonidentity rotation fixes no site. Let L_v be kernel of H_v on C_v. If edge vw is fixed, its endpoints are individually fixed (odd group cannot interchange a pair), hence its unique shared vertex fixed. Conversely element of L_v fixes all shared points with other cycles and thus fixes each adjacent cycle's index: the action on edge intersection names is equivariant and distinct at v. Consequently A_v intersect A_w=L_v = L_w for every edge. The kernels propagate constantly along C and fix every index there, so L_v<=K_C. Conversely K_C fixes each graph edge, so fixes the shared point on every cycle of a nontrivial component, hence its whole cycle. Thus L_v=K_C. Necessity follows.

### Construction

For each vertex-orbit representative, let h_v=|H_v/K_C| (use 1 for isolates). Since all edge stabilizers equal K_C, H_v/K_C acts freely on the incident edge names; their number d_v is divisible by h_v. Choose one linear order of the d_v/h_v orbit representatives, and p_v>=1 private names per sector, with d_v/h_v+p_v odd and h_v(d_v/h_v+p_v)>=5. The h_v sectors are transported by a generator of the cyclic effective stabilizer. Within each sector list the chosen edge names then its private names. Concatenate cyclically. Rotation by one sector realizes that generator; K_C fixes every name. Form globally the induced A-set of private sector names over each vertex orbit (pairs (g,site) with (gh,site) equivalent to (g,h site)); shared edge names are the original edge A-set. Transport cycles to all orbit mates. The stabilizer rotates rather than destroys the ordering, so prescriptions are well-defined. Distinct cycles share at most one site, no prescribed arcs conflict. Since |A| odd, no unordered pair can be reversed by its stabilizer; complete any remaining pair orbit using two independent choices as in THM-5095. Faithfulness follows because private sets identify each indexed graph vertex.

Exact N=e+sum_v h_v p_v. Let f(g) be number of fixed tournament names for the resulting A-set. Number of labelled invariant completions is
2^k, k=(1/|A|)sum_(g in A)[binom(f(g),2)-sum_(v:g in K_C(v) and g fixes v) ell_v],
ell_v=d_v+h_v p_v.
Indeed prescribed pair orbits are found by Burnside: each prescribed arc lies on a unique long cycle, so a fixed arc requires that cycle stabilized and its rotation trivial. Every fixed unordered pair consists of fixed endpoints. All counts are on the fixed named A-action, not isomorphism classes.

Example: C3 rotates leaves of a 3-star, fixes center index but rotates the central cycle. h_center=3,p_center=2 (length9), h_leaf=1,p_leaf=4 (length5 each). N=21, prescribed24 arcs, actual tournament action free; 2^((210-24)/3)=2^62 invariant completions. Graph action nonfree, as promised.

## Exact boundary of the original corona prescription

If the long cycle also has its source-prescribed three consecutive private triangle names p_v,q_v,r_v, with distinguished triangle equivariantly attached, its stabilizer must preserve this consecutive proper interval of the long cycle. The only cyclic rotation preserving a nonempty proper consecutive interval is identity (unique transition from outside to inside). Thus every H_v acts trivially on incident edge names. Equivalently H_v=K_C for each v: point stabilizers constant throughout components, or component-stabilizer quotient acts freely on vertices. This is necessary in that precise corona prescription, and sufficient by the original THM-5095 order construction using local triviality instead of full freeness.

For that corona use N=e+5m+o, and its exact completion exponent becomes
(1/|A|)sum_g [binom(e_g+5m_g+o_g,2)-(2e_g+6m_g+o_g)],
where e_g,m_g,o_g count fixed edges, fixed graph vertices and fixed odd-degree graph vertices. Because stabilizers locally trivial, every arc of C_v and its private chord is fixed precisely when v is fixed; no arc shared. All positive packing taxes of THM-5095 remain unchanged. Example A=C3×C3 acts on two disjoint K3 triangles by independent rotations. Faithful nonfree graph action, locally trivial. N=36; identity fixes all names, four elements fix one package of18, four none. Pair orbit count (630+4*153)/9=138, prescribed orbit count (48+4*24)/9=16, so **2^122** completions. Every completion still has H divisible by9 due to the free action on ordered Hamilton paths, even though action on vertex names is not free.

Historical roots: S238 equivariant carrier, S232 pointwise versus setwise stabilizers, S237 corona positivity; Cauchy's ternary support pinning and Heraclitus's cyclic inertia give complementary phase constraints. This is a classification for one shared edge-point and the original consecutive-private-triangle prescription, not arbitrary nonfree graph carriers or a Chan–Pak reduction.

Independent literal construction controls: enumerated prescribed arc invariance and canonical pair orbits in both examples. Star: 21 names, 24 arcs, 70 pair orbits, 8 prescribed, 62 free; disjoint K3 corona: 36 names, 48 arcs, 138 pair orbits, 16 prescribed, 122 free. All agree with the Burnside formulas.
