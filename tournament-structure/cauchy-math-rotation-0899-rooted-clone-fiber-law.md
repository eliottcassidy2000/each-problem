# S92t — rooted tournament perspectives have exact clone fibers

**Proved.** [S92t](https://github.com/eliottcassidy2000/math/commit/e0091bee562c27a2e78f32ececc4f2cab0bb5b52) observes P(n)=T(n+1) at small n and failure at n=5. Cardinal equality is not a bijection. Define the actual map from a rooted tournament (T,v) to its twin expansion: replace v by two ordered adjacent vertices with precisely v's external contacts. Forget the mark.

## Canonical decomposition

Call a pair twins if every other vertex sees both identically. A nontrivial overlap of two transitive modules has transitive union: write their disjoint portions X,Y and common portion Z; the module conditions force all contacts between the three portions uniformly in a transitive order, because a directed triangle across them would violate one of the two module conditions. More explicitly if x∈X,y∈Y,z∈Z, x→y implies x→z (module Y∪Z) and z→y (module X∪Z). All x,y,z share this pattern by the same equations. Their union is a module and transitive. Thus maximal transitive modules partition the vertices. Within each transitive module adjacent vertices in its total order are twins, so these blocks are precisely the connected components of the twin-pair graph. Conversely the union of overlapping twin modules remains a transitive module, establishing equality even for singleton components.

Every automorphism maps maximal blocks to maximal blocks and preserves their internal order; the quotient has no twin pair, since their union would have been a larger transitive module. Deleting any vertex from a block of length b≥2 shortens it to b−1 without altering the quotient. Expanding any rooted vertex in that shortened block restores the target. There are b−1 distinct rooted positions, even if the shortened block becomes isomorphic to other blocks. Indeed if a rooted isomorphism of two shortened tournaments exists, it extends canonically to an isomorphism of the expanded tournaments taking the marked block of one to that of the other. Conversely a marked block isomorphism restricts to the unique corresponding order-preserving isomorphism after shortening.

## Exact fiber theorem

For an (n+1)-vertex tournament U, its clone preimage count is

    f(U) = sum_{B modulo Aut(U)} (|B|-1),

over its maximal transitive blocks (singletons contribute zero). This is not the number of vertex orbits of U. In particular the image is exactly those tournaments with a twin pair; all twin-free boards are absent. The exact conservation law is

    P(n) = sum_{[U]} f(U),
    T(n+1)-P(n) = # {f=0} - sum_{f>=2}(f-1).

Thus equality at n≤4 is a cancellation between missing and repeated fibers, not an equivalence of perspective and size change. At n=5, the gap of eight is 26 unreachable boards minus 18 excess preimages. At n=6 it is 255 unreachable minus 95 excess.

## Exact orbit replay

Enumerated every isomorphism orbit by first unvisited adjacency mask and all vertex permutations through seven sites; form twin graph by literal equality outside each named pair, take its components, then merge components under fixing permutations. Histogram (fiber count : number of target classes):

    target order 2   1:1
    3                0:1 2:1
    4                0:2 1:1 3:1
    5                0:5 1:4 2:2 4:1
    6                0:26 1:18 2:8 3:3 5:1
    7                0:255 1:134 2:47 3:14 4:5 6:1

Weighted totals 1,2,4,12,48,296 are P(1)..P(6), respectively. The n=3 equality already has an unreachable C3 and a doubly covered transitive triple. A changed-size observer must retain the marked internal position, not just the quotient.

Three related archive mechanisms: [uniform clone runs and independent flips](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/chanpak_two_hub_constructor_20261209.md), [Gallai prime-deficit local modules](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/euler-a000568-prime-deficit-two-local-defects.md), [rooted perspective Burnside clock](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gauss-cycle-036-tournament-burnside-symmetry-deficit-clock.md). Euler's prime-deficit distinguishes pair modules from true symmetries; the exact fiber law uses precisely those pair modules, not automorphism size alone. This does not solve general Chan–Pak realization.
