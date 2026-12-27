# Exact minimum site count for a path of marked odd cycles

Let C_1,...,C_m be distinct named directed odd cycles in a tournament, with supports intersecting exactly for consecutive names. Thus the marks realize the dimer-only interval packing problem on m+1 cells. There is no assumption on the physical lengths of the cycles.

The minimum number of vertices in a carrier is

    3 ceil(m/2) + [m is even],  m ≥ 1.

It is attained by a strongly connected tournament on a line. The previous [unique-cut carrier](https://github.com/eliottcassidy2000/each-problem/commit/f64abcad6892b8a0b3fcc8ec7311c4da0b19fea5) uses 2m+1 sites at this parameter, but its equally spaced triangle marks are not size-optimal.

## Packing lower bound and the extra vertex

The odd-indexed marks are disjoint and each uses at least three vertices. If m=2r and 3r sites were enough, both the odd and even families would partition those sites into directed triangles. Every vertex of C_1 would then belong to C_2, the only even mark it can meet. The two supports would be identical, impossible since the tournament has only one directed cycle on a given triple. This supplies the additional vertex in even cases. No orientation or assumed triangle length entered the lower bound.

## Sharp carrier and support types

On N vertices in their line order, orient every edge forward except each adjacent edge, which is reversed. A consecutive triple is a directed triangle. Choose their start indices by gaps 1,2,1,2,..., beginning at 0. Consecutive triangles meet in an edge or a vertex. Nonconsecutive ones are disjoint because any two consecutive start gaps sum to three. The needed number of vertices is 3 plus the sum of the m−1 gaps, equal to the lower bound. The carrier is strong since it has the spanning cycle following the descending adjacent chain and its forward closing chord.

There is a small classification for all-triangle carriers at the minimum, up to support-preserving relabeling with the index order fixed. A seam overlap has size one or two. Two consecutive size-two seams cannot occur because the middle triangle would need four distinct sites. The union uses 2m+1 minus the number of size-two seams. Thus minimality forces the maximum independent set of size-two seams on the m−1-position path. Each such pattern determines the supports, since seam sites and each triangle's private sites form disjoint sets; it is realized by the same line construction using start gaps 1 for size two, 2 for size one. For m=2r there is one pattern, and in this case every minimal carrier necessarily has all marks triangular: a longer mark would already force at least 3r+2 sites from its parity family. For m=2r+1 there are r+1 all-triangle patterns; this does not classify possible longer marks at that even-parity subset of indices.

## The unrestricted count on this sharp carrier

The only cycles on the line are the unique descending-chain cycles on consecutive intervals of length at least three. Indeed each crossed cut needs its unique backward edge, forcing the entire descending chain between the extrema. Consequently the odd-cycle packing polynomial on N physical sites has generating function

    1 / [1−t−xt^3/(1−t^2)].

At x=2 the tournament path/odd-cycle-cover identity gives (1−t²)/(1−t−t²−t³). Hence this carrier has log H = (3/2)m log τ + O(1), where τ is the real tribonacci root. This gives an upper bound on the least unrestricted completion growth, not a proof of growth optimality among all carriers. The named dimer recurrence has exponential base 2 at x=2.

An independent vertex-subset path dynamic program for m=1,...,9 gives orders 3,4,6,7,9,10,12,13,15 and Hamilton counts 3,5,17,31,105,193,653,1201,4063, matching the unrestricted generating function.

## Archive directions

- [Tribonacci partner, one-chord grammar](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/05-knowledge/results/defect_boundary_20261020/grammar.md): the physical line and its path grammar remain meaningful after the marking is removed.
- [Five-core synthesis](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/05-knowledge/results/five_core_web_20261111/SYNTHESIS.md): representation budgets and recurrence parameters are distinct coordinates. Here the transferable recurrence does not determine the number of vertices.
- [Black descent and cyclic-five reductions](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/05-knowledge/results/black_descent_20261020c/README.md): identify exactly which marked interfaces survive a change of carrier before reusing an aggregate count.


## Adding every three-cell mark has a linear physical cost

Now require an odd directed cycle for every two-cell and three-cell interval on the same m+1 cells, retaining exact intersection of supports if and only if the intervals intersect. Let N be the minimum carrier size with this requirement. The following bounds hold, with arbitrary physical lengths of both classes of marks:

    ceil((3m + floor(max(m−2,0)/5))/2) ≤ N ≤ 5m/3 + 2.

In particular the asymptotic site cost is between 1.6 and 5/3 per dimer, above the dimer-only 1.5. The dimer optimum is already impossible at all even m ≥ 6.

**Lower bound.** Write D_i for the dimer [i,i+1], s_i for the size of its intersection with D_(i+1), p_i for the number of sites in D_i and no other dimer, r_i=|D_i|−3, and u for the number of sites in no dimer. A site belongs to at most two dimers, so 2N−3m=Σ_i(r_i+p_i)+2u. Divide the internal dimers D_2,...,D_(m−1) into disjoint consecutive five-dimer blocks. Any block containing a positive r_i or p_i already charges a unit of that sum. In a remaining block all its dimers are triangles with no private vertices, so the four seams alternate between one and two shared vertices. At least one of its middle two seams, say between D_i and D_(i+1), therefore has two shared vertices.

The three-cell mark [i,i+2] can meet only dimers D_(i−1) through D_(i+2). Any site of the mark that is in a dimer is in D_i ∪ D_(i+1): the outer two eligible dimers have no private vertices, and their outward intersections belong to forbidden dimers D_(i−2) and D_(i+3). But D_i ∪ D_(i+1) consists of four vertices and only its two named directed triangles. In fact writing the common edge x→y, each of the other two vertices is beaten by y and beats x, so a triple containing both of them is transitive. A distinct odd mark must therefore use at least one of the u sites. The chosen three-cell intervals from different blocks are disjoint and require different such sites. This proves floor((m−2)/5) ≤ Σ(r_i+p_i)+u for m≥2. For even m≥6 at the dimer optimum all marks are triangles with the unique alternating seam pattern, there are no sites outside their union, and the third seam alone gives the same contradiction.

**Construction.** On the line tournament with every adjacent arc reversed, put successive macro anchors at physical gaps 1,2,2, repeated. Mark the physical interval between the anchors of each two-cell or three-cell interval. If its physical length is even, extend it by one vertex on the right. In every even case the next anchor gap is 2: for two cells it occurs after a gap 1, and for three cells the internal gaps are 1,2 or 2,1, both ending immediately before a gap 2. Supply one terminal spare to handle extensions at the boundary. Thus each mark remains strictly before the next anchor after its endpoint, and includes all anchors of its span. An interval mark with odd physical length at least three encodes its directed descending-chain cycle. Two supports intersect exactly when their anchor intervals meet. The physical order is 2+Σ gaps ≤5m/3+2. A separate replay checked 641,949 pairs of supports on macro orders 2 through 100. The construction is again a strong line tournament and does not minimize its unrestricted Hamilton count.

Archive comparisons: [endpoint-typed path-cover algebra](https://github.com/eliottcassidy2000/math/blob/621f2286dd7053217685c27fa1bce9820189fa11/session195/pathcover-algebra/PROOF.md) retains the contacts at each boundary; [Alexander sphere marks](https://github.com/eliottcassidy2000/math/blob/621f2286dd7053217685c27fa1bce9820189fa11/research/alexander_horned_sphere_tournament_spectrum_and_holonomy_20261213.md) distinguish intrinsic labels from ambient realization; [cluster sizes](https://github.com/eliottcassidy2000/math/blob/621f2286dd7053217685c27fa1bce9820189fa11/07-reflections/numbers-as-cluster-sizes.md) is a numerical lens only, suggesting the five-dimer charge block but not implying its combinatorics.
