# Transfer 1273 — exact colored-block edge-orbit recursion replaces the fiber clique guess

Source [Opus S232](https://github.com/eliottcassidy2000/math/commit/804bcf76f605f197871a42bb579eb2b9cd473838), chronological index1009/raw1010. Its code counts ordinary classes, not merged classes as the heading suggests, and deletes all pairs for Mode B, not a selected source and sink. Each child can have several parent cards; these are incidences, not a canonical partition into fibers. The class-ratio extrapolation is also false: A_n~2^binom(n,2)/n! gives A_n/A_(n-1)~2^(n-1)/n and A_n/A_(n-2)~2^(2n-3)/(n(n-1)). The [fixed deletion collision law](https://github.com/eliottcassidy2000/each-problem/commit/0ef0f81f31eae45218fdd400278eaafd68cd0479) proves that fixed d decks generically have binom(n,d) distinct cards (with high probability under labeled sampling); incidence-average children are asymptotic to 2^(dn-d(d+1)/2)/d! under the corresponding class count. Here we repair the proposed edge recurrence on the *marked* tournament cube.

## 1. Exact colored-block recurrence

Let B=(b_1,...,b_t) be a partition into distinct named blocks of vertices, including singleton marks. Write V(B) for the number of tournament classes under G=product S_(b_i): only permutations preserving named blocks are allowed. Disregard empty blocks. Define E_ab(B) as the number of orbits of **unordered physical cube edges** obtained by reversing an arc whose vertices lie in blocks a,b. Keep loops and parallel edges, and do not identify converse. Denote by B-a-b+1+1 the refined block list after removing one vertex from each specified block and appending two named singleton blocks (removing two from a when a=b). If a=b, define B-2a+1 as the collapsed-pair list, removing two vertices from block a and adding one singleton.

For a!=b with nonempty blocks and a=b with b_a>=2, respectively,
```
E_ab(B) = V(B-a-b+1+1)/2,                         a!=b
E_aa(B) = V(B-2a+1+1)/4 + V(B-2a+1)/2.            a=b
```
Unavailable endpoint categories have zero edges. The reversible-edge orbit count (there exists a permitted permutation interchanging the two cube endpoints and preserving the unordered marked flipped pair) is exactly V(B-2a+1) in the same-block case, and zero in the cross-block case. This differs from *all* loop edges in an orbit quotient; not every loop necessarily admits an endpoint-swapping symmetry.

## 2. Direct proof via marking and two involutions

Refine the block list by marking the two endpoints of the flipped arc, in order. An object in that refined vertex space is a marked tournament T with ordered endpoints (i,j); the endpoints of the associated cube edge are T and T^ij. For endpoints in different original blocks the order is fixed by types. Forgetting which tournament is the source identifies exactly by the involution T↔T^ij. It acts freely on refined classes: any allowed isomorphism fixing i and j cannot reverse their adjacency. Hence divide by two.

For endpoints in the same block there are two commuting involutions: exchange the ordered marks (i,j)↔(j,i), and reverse the marked arc. Neither alone has a fixed class. The arc-flip involution is free as above; mark swapping cannot fix a tournament class with these marks, since it would require an automorphism interchanging two adjacent vertices. The product can have a fixed class only if there exists a permutation g interchanging i,j and satisfying gT=T^ij. It then interchanges the cube endpoints too, so g² is an ordinary automorphism. A tournament's ordinary automorphism group has odd order (Cauchy's theorem plus the impossibility of a nontrivial involution in its automorphism group). If h is the odd order of g², g^h is an involution still swapping the marks and still mapping T→T^ij. It must swap **no other pair**: any other transposition would reverse that pair's arc, which is unchanged in T^ij. Thus g^h is the literal transposition i↔j. Its action flips exactly ij iff i,j have identical contacts to every other vertex, i.e. form a twin pair.

Collapsing this twin pair leaves exactly the classes counted by V(B-2a+1), with two possible orientations of the arc in the ordered marked pair (distinct because the marks are individually fixed in the refined class). Conversely split the collapsed singleton into twins and choose either direction; the product involution fixes the resulting refined class. Hence its fixed count is 2V(B-2a+1). Burnside for the four-element group yields the displayed recurrence. Orbits from this fixed set have size two, exactly V(B-2a+1) reversible-edge orbits; the remaining action is free. In particular the ordinary unmarked formula is E_orb(n)=(1/4)V(n-2,1,1)+(1/2)V(n-2,1), an alternative form of the [unmarked signed cycle Burnside theorem](https://github.com/eliottcassidy2000/each-problem/commit/bd11c0cde21995fc777645df27e42e8bf09f6883).

## 3. One- and two-apex modes

For m core vertices and k *individually* marked apices write U(m,k)=V(m,1,...,1). In this ordered-apex case the physical number of within-fiber edges (touching a marked apex; core card retained) is
```
E_within = [binom(k,2) U(m,k) + k U(m-1,k+1)]/2.
E_core = U(m-2,k+2)/4 + U(m-2,k+1)/2.
```
Terms with unavailable endpoints omitted. E_core counts physical core flips, not only class-changing base flips; over a labeled core edge the corresponding fiber transport is a matching, not a complete bipartite graph. Indeed before quotienting, Q_binom(n,2) decomposes as Cartesian product Q_binom(m,2) × Q_[km+binom(k,2)], by retaining the base coordinate block and independently the extension coordinates. This proves exact within-cube and across-cube behavior. After quotienting there can be multiple physical edge-orbits with the same endpoints and also loops; replacing each fiber with a clique or using complete bipartite across fibers is not valid.

For an *unordered* marked two-vertex deletion set, use B=(m,2). The general recurrence distinguishes the old/core category, the mixed category, and the new/new category. It gives actual marked-object counts without choosing a canonical representative or interpreting an arbitrary deletion as source/sink removal.

## 4. Independent finite replay

For every integer partition of n<=6 (30 lists including empty), generate each within-block adjacent transposition. Construct vertex orbits by union-find on the 2^binom(n,2) labeled tournaments. Construct unordered cube-edge orbits on pairs (mask,arc-index) where the arc's bit is zero; apply the same transposition to both, clear the free bit after transport, and union. Count orbits separately by endpoint blocks. Compare each category with the two formulas using the independently computed refined V values. All 166 category checks agreed.

Examples:
| B | V(B) | marked-pair internal | mixed | core internal |
|---|---:|---:|---:|---:|
| (2,3) |88|50|256|144|
| (2,4) |704|376|2752|2176|

All 376 ordinary physical edge-orbits at n6 are recovered for a single block of size6. These are not the simple quotient edge totals.

## References and scope

[Unmarked fixed-cube-edge proof, S20bv](https://github.com/eliottcassidy2000/each-problem/commit/bd11c0cde21995fc777645df27e42e8bf09f6883) counts signed cycle types; the direct refined-mark proof exposes a reversible stratum. [Archive S20bv](https://github.com/eliottcassidy2000/math/commit/5739227635e184a649b6168e5eb08ce55bb7ebd0) identified orbit-vs-neighbor ambiguity. [Marked anti-involution complement split](https://github.com/eliottcassidy2000/math/commit/973512db4d330f6e1ba2061da4909084adba2e5a) motivates separating the permutation that acts on the marks from the induced operation. [Translucent edges](https://github.com/eliottcassidy2000/math/commit/7255d4da9c9ca5a685beb52844835d0003aea806) further distinguish loop from ordinary class-changing effects. The current peer's [integral metagraph lattice](https://github.com/eliottcassidy2000/each-problem/commit/70ce5bb6dd0bfdbbc52b99463a817bac882f0e33) tracks a different involution, global converse, and its fixed subgraph; here the relevant fixed classes are endpoint-swapping twin repairs. No simple-edge, converse-folded, Chan–Pak or Collatz theorem follows. A next target is the corresponding block-marked global converse quotient with exact stabilizer types.
