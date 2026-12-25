# First shared-marginal collision is invisible through degree eleven, then splits at twelve

Transfer 583/5413 index319, [Kind-Pasteur S110i](https://github.com/eliottcassidy2000/math/commit/e1ce8dc4adb6e13f0d38145023791dd6ad9b92b8) is a metadata reset, continuing [S110g's tiling/gap work](https://github.com/eliottcassidy2000/math/commit/54f9ed0597b40be88a8393452c94eeee89c3fa9c). This closes the mixed-observer question posed in [transfer 582](https://github.com/eliottcassidy2000/each-problem/commit/24302b91cfc83ce12672ebe9fef7a944eb66612f).

Recall populations, each with 18 edges and three even paths:
A=uniform over (2,8,8),(4,4,10),(6,6,6);
B=1/3 of (2,6,10) and 2/3 of (4,6,8).
The separate generator and half-turn overlap histograms are exactly equal at every admissible even n. Here are two stronger tests:

* All joint mixed factorial moments of total order <=11 agree for ANY fixed target graphs, even with overlapping target edge sets, under uniform common relabeling.
* At n=22 and n=24, the actual generator Z and half-turn W have distinct mixed moment E[binom(Z,11) W]. A minus B equals respectively 1/369581468256000 and 1/3049047113112000. Thus the first mixed degree is exactly 12 at those two orders.
* At every n>=21 divisible by 3, the wrapped gap of order three (disjoint triangles) alone separates A,B at order 12, with exact full factorial-moment difference confined to orders 12,13,14.

## Uncolored edge-subset deck is the sufficient test for low mixed orders

For a shape F let N_F(l_1,...,l_s) count edge subsets whose nontrivial component lengths are the sorted multiset L. Define D(L)=3(E_A N_F(L)-E_B N_F(L)), integer signed difference. Generate all binary subsets of the 18 edge positions, splitting runs at actual component boundaries. Exact coefficient census: there are no nonzero D entries at total edge size 0..11; at sizes 12,13,14,15,16,17,18 the numbers of nonzero entries are respectively 49,67,75,73,56,23,5. This is a finite exact identity for the five explicit shapes; replay below. Equivalently the universal run polynomial T_l in variables y_j (weight j for degree) satisfies T_0=1,T_l=T_(l-1)+sum_{j=1}^{l-1} y_j T_(l-j-1)+y_l; D is the signed sum of the five products. This recurrence provides a second way to check the degree-11 cancellation without exponential enumeration.

Let G_1,...,G_b be any named target graphs on n sites. Expand E product_j binom(Z_j,m_j) as sum over chosen named subsets of forest edges, each constrained to map inside its corresponding target. Their union has at most m=sum m_j physical edges. For each uncolored union shape L, the sum over ways to choose and color the edge subsets, then uniformly embed them into the targets, is a function only of L, the targets and moment orders: relabeling is uniform and all same-shape forests are isomorphic. Thus difference between mixture expectations vanishes when D(L)=0 for every size <=m. This includes even overlapping target edges and repeated marks (no assumption of independence). So the first possible joint test is degree 12. It is not enough to test named pairs or even the first eleven moments.

## Exact generator/half-turn mixed separation

For even n>=22 use C_n for generator gap and M for antipodal matching. They are disjoint. Let T_n(L) count the edge subsets formed by eleven C_n edges plus one M edge whose nontrivial components have sorted lengths L. Only linear forests can contribute. For each L of total length 12 with s components, its labeled placement probability into these colored targets is T_n(L) aut(L)/(n)_(12+s), where aut(L)=2^s product_l mult(l)! (automorphisms of the nontrivial path union; isolated vertices absent from the selected support). Thus

E_A[binom(Z,11)W]-E_B[...] = sum_{L:sum L=12} D(L) T_n(L) aut(L)(n-12-s)!/(3n!).

There is no extra factor 12 or choice of a marked chord: each selected image has exactly one M edge, which names the source edge in the unique assignment associated to each isomorphism. This identity counts all mixed selections at once.

By rotation fix the M edge {0,n/2}, enumerate the binom(n,11) sets of cycle edges, discard if any vertex degree exceeds 2 or if a cycle occurs, then multiply counts by n/2. The 49 contributing types all appear at n=22 and 24. The signed integer numerator before division by 3n! is 9,123,840 and 610,467,840 respectively. This gives the displayed two exact positive differences. It is a finite conclusion at two orders, not an all-even-n sign theorem.

## Order-three gap: all-n formula

If 3|n and n>=21, use the wrapped gap c=n/3, a disjoint union of N=n/3 triangles. A linear forest subset can be embedded only if each component has length 1 or 2; different components must go into distinct triangles. Both one edge and a two-edge path have six labeled embeddings in each triangle. Restrict the universal D polynomial to these two run variables u=y_1,v=y_2. Its exact difference is

D(u,v)=v^5(u+v)^2.

For direct proof use R_0=1,R_1=1+u,R_2=1+2u+v, R_l=R_(l-1)+u R_(l-2)+v R_(l-3) for l>=3 (the last run has length at most two). Multiply for the three component lengths and take the signed combination B subtracted from A. Expansion gives the identity, also independently seen in the subset census. Thus the only nonzero unscaled coefficients are 1 at shape (1,1,2,2,2,2,2), 2 at (1,2,2,2,2,2,2), and 1 at (2,2,2,2,2,2,2), at edge orders m=12,13,14. All have seven runs. For H the overlap with disjoint triangles,

E_A binom(H,m)-E_B binom(H,m) = d_m ·6^7 (N)_7 (n-m-7)!/(3n!),

where d_12=1,d_13=2,d_14=1, all other d_m=0 (take the whole difference zero there). This is strictly positive at 12, so a third distance observer rescues the missed mixture at every admissible such order. It is not a universal reconstruction theorem for arbitrary mixtures.

## Reproducible exact certificate

Five shape signed coefficients: [(2,6,10):-1,(2,8,8):1,(4,4,10):1,(4,6,8):-2,(6,6,6):1]. Enumerate 2^18 binary masks in each shape, accumulate signed count by sorted nonempty run sizes, assert counts above. For target enumeration use disjoint-set union and degree tests on [chord]+[(i,(i+1)%n) for i in chosen_cycle_subset]; for every accepted forest L add D(L)*2^len(L)*product(factorial(multiplicity))*factorial(n-12-len(L)) to an integer accumulator, then multiply by n/2 and divide by 3 factorial(n). Executed 1,310,720 source subset masks and 705,432+2,496,144=3,201,576 target combinations. Every count is integer. No numerical approximation or sample estimate. The tiny rational separations explain why a finite noisy experiment could miss the structural difference.

## Three archive lenses

* [Mixed Haar square as missing fiber cocycle](https://github.com/eliottcassidy2000/math/blob/584d081c05d267685036dcd1bb86caef6821edda/00-navigation/METAGRAPH-PRESERVATION-AVENUES-2026-07-14.md): mixed fibers can survive after scalar projections tie; here the first surviving degree is proved exactly.
* [Full six-vertex deck comparison](https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c): a named type deck is stronger than its weighted sums; the present deck is of edge-subset forests instead of induced tournament cards.
* [Ranked conflict count translation](https://github.com/eliottcassidy2000/abstract-structures/commit/548cdbfcc37cf9f2ff6ed4e0108efe45be230b01): local incidences become chromatic constraints; here physical run compatibility determines which target embeddings survive.

Peer [Petersen four-port pairing](https://github.com/eliottcassidy2000/each-problem/commit/27643eb204ee1ac2f0b4ea6a6332afac9dbeebe6) similarly retains named strand connections where aggregate genus or face counts tie. This one-dimensional overlap mixture is distinct from a Petersen coloring count or a proof of Chan-Pak. Next objective: general all-n generator+half-turn mixed formula or the minimal degree for scaled versions of this collision.
