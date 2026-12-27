# A color-flat strong metagraph cube and physical trace-lattice directions

Let K_T(x,z) count disjoint directed odd-cycle packs by number of cycles x and unused vertices z. The color observer is F_T(q)=K_T(2q,q). The [formal trace lattice](./negative-wrapper-integral-trace-lattice.md) has physically realized directions. In particular **every formal generator at orders 6 through 9** is in the integer span of actual color-preserving single flips, and one common-color induced cube of arbitrary dimension exists on strong tournaments. An integer span permits combining signed differences from different pairwise common F fibers; it does not assert that every formal difference is itself realized by two tournaments.

## Primitive single flips

At order six take the strong outgoing-mask boards

    A = [40,17,3,6,13,30]
    B = [40,17,19,6,9,30].

The change is the edge 2,4 (zero-based). The numbers of triangles, pentagons and disjoint triangle pairs are (7,9,1) and (7,7,2), respectively. Hence F_A=F_B=q⁶+14q⁴+22q² and K_B−K_A=x(x−2z). No lower order has a nonzero color-equal pack difference: below six sites every nonempty pack contains just one cycle, so color reads each allowed cycle length separately.

At order eight a single flip of edge 0,4 gives the second direction:

    A₈ = [212,25,202,17,100,143,42,90]
    B₈ = [196,25,202,17,101,143,42,90].

The counts (triangle, pentagon, heptagon, two triangles, triangle plus pentagon) are (18,64,77,29,22) and (18,62,75,30,23). Both have F=q⁸+36q⁶+244q⁴+242q² and K_B₈−K_A₈=x(x−2z)(z²+1). To replay both tables, enumerate a cycle from its unique minimum label and record its support; multiply the counts for each unordered disjoint pair of supports for the pair-pack columns. These orders allow no pack of three cycles. Strong connectivity at order six follows by closing the outgoing masks from each start.

## Which integral directions are forced at all orders?

The formal color kernel consists of x(x−2z)E, where E has weighted degree at most m=n−6 with wt(x)=3, wt(z)=1, and parity E(−x,−z)=(−1)^n E(x,z). The physical single-flip span contains every pure monomial x^i z^j of E with i≥1, plus z^m and (when m≥2) z^(m−2). This yields full saturation through n=9. Lower pure powers at larger orders are not settled by this construction.

Proof: join both six-site boards ordinally with the same arbitrary m-site tournament R. This multiplies the primitive difference by K_R. The integer span of all K_R contains z^m and every allowed monomial with i≥1. For a target x^i z^j, choose i odd lengths of sum m−j, each at least three (use 3 for i−1 lengths). For each length t use the consecutive-forward/nonconsecutive-backward tournament on t vertices. It has exactly one spanning directed cycle: from the least label the route is consecutive forward until it closes, because a backward step other than closure revisits a vertex already seen. Join the i tournaments and j singletons in order. In its K polynomial the coefficient of x^i z^j is one, and all other terms either occupy fewer vertices or occupy exactly m−j and use more cycles. Induct on increasing occupancy, and for equal occupancy on decreasing cycle count, to obtain the monomial over Z. Finally the eight-site flip padded by m−2 ordinal singletons yields z^m+z^(m−2) after dividing out x(x−2z), and subtracting z^m gives the second pure power.

For the trace z↦E(2z−4,z), these are actual integral generators wherever the above saturation holds. The missing pure powers in E at higher order are the precise remaining generation question in this argument. Neither span saturation nor its failure determines the minimum query count for realized pairs.

## Strong common-color cubes

Put one of A,B in each of k ordered six-site SCC slots, then place the whole ordered spine P in the cyclic join C₃[P,s,t] with two singleton ports. This gives 2^k distinct strong classes on n=6k+2 vertices. They induce the exact Boolean cube in the one-arc metagraph. Before wrapping, a cross-slot reversal merges at least two entire SCCs, and an internal reversal can only change one slot. In the wrap, P is the unique module of size 6k: a putative module containing one port is split by the other port; one containing both ports is split by either exterior spine site. After a cross-arc reversal the same tests still defeat any replacement module: the other port still distinguishes all but at most one retained spine site in the first case, and at least one of the two exterior spine sites still distinguishes the ports in the second. P itself is then no longer a module. Reversing the arc between ports makes their three-part quotient transitive and destroys strength. These arguments are the same separator checks as for the [three-site Boolean cube](https://app.slack.com/archives/C0CR5PHT4LR/p1798395064614089), now with color-flat slots.

The twisted joint polynomial of the wrap is

    W(K)=z²K + (x/2)[K(x+2,z+1)−K(x−2,z−1)].

Indeed a cycle using a port uses both, and its path in P has odd size; expand the induced Hamilton term as a disjoint odd-cycle pack sum and take the odd part in the path-size variable. Both affine translations keep x−2z invariant, so F after the wrap depends only on F before it. The operator is injective on integer polynomials: its z²K term raises the largest z degree by two, while the bracket cannot raise it. Thus all cube vertices have identical F but their K distinguishes weight. Moreover the K-difference lattice from the k+1 weight levels has rank k: before wrapping the k+1 polynomials K_A^(k−j)K_B^j are independent, since the nonconstant rational function K_B/K_A is transcendental over Q. Their rank-k difference span survives the wrap.

Both six-site seeds have trivial automorphism group. A has exactly two arcs whose reversal produces the isomorphism class of B, namely 2,4 and 4,5; B has the corresponding two reverse opportunities 2,4 and 2,5, checked over the 720 permutations of the six labels. The ordered slots and the two ports are intrinsic, so all wrapped orbit masses are n! and every restricted cube conductance is C=2n!. In this induced network the resistance for Hamming distance d is

    R(d) = [1/(C·2^k)] integral_0^1
              ((1+s)^k − (1−s)^d(1+s)^(k−d))/s ds.

Diagonalize the ordinary cube Laplacian by Walsh signs to obtain the formula (the eigenvalue at nonempty S is 2C|S|), then integrate s^(|S|−1). The integrand is strictly increasing in d for 0<s<1. Thus equal orbit masses and identical full color polynomials still leave a literal electrical distinction inside the cube. This is **not** a formula for resistance in the full metagraph, where paths can leave the cube.

## Archive cross-index

- [Slot-depth formula](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13372-L13384): keep an exact binding slot before averaging. The six-site flip holds every color value fixed while changing the joint register by a primitive vector.
- [Rectangle hourglass sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41106-L41118): a transport passes only if the actual interface is retained. The strong wrapper preserves class labels because the large module remains recoverable.
- [Pinned Fejér-energy orientation cubes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60137-L60149) separate the exact small read from longer cycle corrections. Here the same principle distinguishes the color-blind edge from the resistance of the induced, not full, network.
