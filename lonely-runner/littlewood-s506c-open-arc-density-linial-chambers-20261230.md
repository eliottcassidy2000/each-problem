# S506c: open-arc density is a marked Linial arrangement chamber

Source [S506c gauge zoo](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_arc_gauge_zoo_s506.py), [reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-arc-gauge-zoo-s506.md). The open-arc density was reported as a useful intermediate phase gauge. We identify its exact realization criterion through the classical Linial arrangement, obtain a quadratic-size rational grid bound for physical reconstruction, and exhibit the first failure of triangle-only tests.

Classical source: [Postnikov–Stanley, *Deformations of Coxeter Hyperplane Arrangements* (2000), §§8.2–8.3](https://math.mit.edu/~apost/papers/defcox.pdf), especially Proposition 8.5 (also Ravid) and Theorem 8.6. Their sign convention is the converse of the density orientation used here. The Linial arrangement/positive-cycle condition itself is classical; the new point is its exact restriction to the archived physical density gauge, including the forced circular Hamilton cycle, tie handling, and bounded physical reconstruction.

## Physical dictionary

Take n≥3 distinct phases in fixed cyclic order 0,...,n−1, with 0=x_0<x_1<...<x_(n−1)<1. For i<j the clockwise arc length δ=x_j−x_i contains exactly j−i−1 other points. The code chooses i→j when clockwise open-arc density is smaller than the opposite arc's density:
```
(j−i−1)/δ < (n−1−j+i)/(1−δ).
```
This is equivalent to (n−2)δ>j−i−1. Set y_i=(n−2)x_i−i. Away from equal density,
```
i→j for i<j iff y_i−y_j<1;
j→i iff y_j−y_i<−1.
```
These are the signs of the Linial hyperplanes y_i−y_j=1 for i<j, in the converse of the usual semiacyclic convention.

Every physical density board has the forced Hamiltonian cycle 0→1→...→n−1→0: each short consecutive arc has zero interior points and the other arc has n−2>0. Conversely if a chamber tournament contains this labeled cycle, its realizing y-values satisfy y_i−y_(i+1)<1 and y_(n−1)−y_0<−1. Therefore x_i=(y_i−y_0+i)/(n−2) are strictly ordered in [0,1). These adjacent conditions are exactly the physical inequalities, not additional assumptions. So physical density tournaments with a fixed cyclic order are precisely the Linial chamber tournaments containing the forced ascending Hamilton cycle.

The code breaks equal-density ties by selecting the clockwise arc if δ<1/2, opposite otherwise. For distinct points, any such tie-completed board is already realizable by strict signs with the same cyclic order: move the phase vector slightly toward a reference x_i'=i/n with an arbitrarily small uniform compression x_i'→(1−ε)i/n. At each existing density tie, comparison at the evenly spaced reference selects clockwise iff j−i<n/2. The compression resolves the only remaining case j−i=n/2 toward the opposite arc, as the code does. For ε sufficiently small all other tie choices stay unchanged. Interpolating a sufficiently small positive amount toward this reference leaves every originally strict comparison intact, and resolves all ties. This does not claim the code has an analogous literal collision convention when positions are repeated.

## Exact cycle test and bounded reconstruction

For an oriented edge u→v put s_uv=1 if u<v, else −1. All inequalities are y_u−y_v<s_uv. Summing around any directed cycle shows its forward-edge count must strictly exceed its backward-edge count. Conversely suppose this holds for every directed cycle. For each edge use the integer constraint
```
z_u ≤ z_v + (n+1)s_uv−1.
```
Every simple directed cycle has length ≤n and integer positive sum of s, hence positive total right-hand weight (at least 1). Any closed directed walk decomposes into simple directed cycles, so these difference constraints have no negative cycle. Add a dummy source with zero edges to each variable in the constraint graph (edge v→u of weight (n+1)s−1). Integer shortest-path distances solve all the inequalities; y_i=z_i/(n+1) then satisfy the original strict inequalities, because the extra margin is 1/(n+1). By the forced cycle, the reconstructed positions x_i=(z_i−z_0+(n+1)i)/((n+1)(n−2)) lie in the correct order. Hence every feasible named density tournament has a rational realization on the *same grid*
```
denominator Q=(n+1)(n−2).
```
This proves an explicit quadratic speed cap for snapshots: use the integer numerators as speeds at time 1/Q and divide the speed list by its gcd, multiplying the time accordingly. The last time remains ≤1; the observer is 0. The reconstruction is polynomial-time by Bellman–Ford on n vertices. It does not say one prescribed runner row visits every chamber.

By the classical Postnikov–Stanley forbidden-cycle theorem, applied to the converse orientation, it suffices to exclude directed triangles with more backward than forward edges and directed quadrangles with equal or more backward than forward edges (a four-cycle has 1,2,or3 forward edges). Thus a finite local pattern test of size at most four suffices. The simple triangle test alone fails already at n=5. Starting with the ascending transitive orientation reverse just 0→4 and 1→3. It contains the forced cycle, and has no triangle with backward majority, but the directed cycle 0→3→1→4→0 has two forward and two backward edges, hence cannot be realized by any distinct circular phases in this order.

## Exact enumeration of physical density chambers

Enumerate every labeled tournament containing the forced cycle, leaving n(n−3)/2 free arcs, reject by the difference-constraint test above. Exact integer relaxation at weights ±(n+1)−1 yields:

|n|candidate boards|no backward-majority triangle|physical strict density boards|
|---:|---:|---:|---:|
|3|1|1|1|
|4|4|4|4|
|5|32|32|21|
|6|512|392|134|
|7|16384|7269|1009|
|8|1048576|198936|8760|

Every candidate was enumerated using the fixed label order; not a count of unlabeled tournaments. The exact algorithm: initialize all z=0; relax z_u to min(z_u,z_v+(n+1)s−1) for each edge u→v; a change on the n-th complete sweep means a negative cycle, otherwise accept. This is the standard shortest-path feasibility check with all vertices reachable from the dummy source. In the excluded example the balanced four-cycle is a literal zero-sum obstruction that becomes negative at the imposed strict margin.

A further simple geometric consequence: every directed triangle must have its cyclic order oriented clockwise. For ordered arc step counts a,b,c>0 summing to n, define residuals δ_j−(a_j−1)/(n−2); their sum is 1/(n−2)>0, so an all-negative opposite triangle is impossible, and a clockwise cyclic triangle has all residuals positive. This explains why triangle counts from the density switch cannot detect the balanced four-cycle failure.

## Cross-index

- [S506b circular Catalan threshold graph](https://github.com/eliottcassidy2000/each-problem/commit/a2ccb9db88f39549bc21d0f95004271912b42abe) is the complementary fixed-threshold arrangement in which strict edges are acyclic and masks are recoverable. The density switch instead always has a Hamiltonian cycle and a constrained Linial chamber.
- [Dual root system bridge](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa): the affine type-A hyperplanes arise here from normalized local occupancy, not just a metaphor.
- [S501c spectral equivalence](https://github.com/eliottcassidy2000/each-problem/commit/8aa26741e32189119c2090f1da2d6495ca6faced) preserves an ordinary spectral class, whereas the present finite signed difference constraints recover actual named phase realizability.
- [S503 physical winding girth](https://github.com/eliottcassidy2000/each-problem/commit/c3f84b9eb961b08f380a32c4e349ea178e9dbf1f) gives the opposing cycle-weight criterion: that exact cover graph must have a positive winding, while here every cycle already has positive signed slack. These are distinct graphs, not interchangeable LRC certificates.

This classifies the open-arc-density snapshot image and gives finite reconstruction; it does not prove convergence, an unrestricted loneliness bound, or that a given speed row reaches a particular density board.
