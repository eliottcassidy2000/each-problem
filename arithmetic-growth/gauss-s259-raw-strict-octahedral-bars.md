# S259 extension: raw strict divisibility already has octahedral degree-two bars

Status: elementary integral proof, plus 45 exact local checks. This is an extension of the archived strict-reachability barcode, not its re-verification or a complete raw barcode.

Source: [S259](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S259.md), specifically [multiplicand §8](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session259_arithmetic_graph_growth_20261111/multiplicand/RESEARCH.md). Let R_N be the clique complex on integers 2,...,N, with an undirected edge x<y iff x divides y and y≠x². Let Y_N be the order complex of the transitive closure of this graph oriented increasingly. The archive solves persistence for Y_N, explicitly leaves R_N distinct.

## Theorem
For every pair of distinct primes p,q there is a canonical (up to orientation) primitive interval direct summand [p²q²,2p²q²) in integral H₂(R_N). The sum over ALL unordered pairs is a direct summand of the persistence module. Every one of these intervals maps to zero under R_N→Y_N. In particular the comparison has a split free kernel of rank at least the number of distinct-prime semiprimes in (sqrt(N/2),sqrt(N)].

### Proof
Set a=pq, u=p²q, v=pq², n=a². At birth n, its strict lower link has precisely the six vertices p,q,p²,q²,u,v. The four between {p,q} and {u,v} give a square C, with just two extra leaf edges p²-u and q²-v. No link triangle exists. The omitted divisor a is exactly the forbidden diagonal. Before n the square C bounds the cone a*C, since a is joined to all four base vertices. At n the other cone n*C closes the sphere
    Z_n = n*C - a*C
as an integral chain (choose common orientation on the base circle). The six induced vertices have exactly the edges of the octahedral sphere: three missing pairs {p,q}, {u,v}, {a,n}. This is a literal simplicial sphere, not a drawing or path-homology class.

Until 2n arrives, every clique containing n uses only divisors of n for other vertices. Since its lower link is triangle-free, no three-simplex contains n. Fix orientation so the coefficient of the triangle with vertices n,p,u in Z_n is +1. Reading this triangle coefficient defines an integral cocycle on every R_N for n≤N<2n. It evaluates to 1 on Z_n, proves primitivity and prevents death at any earlier step. Every chain from earlier cutoffs has zero reading, proving actual birth at n. For N≥2n all six vertices divide 2n, and 2n is nonsquare; hence 2n is adjacent to each of them. Its cone on Z_n fills the sphere exactly at 2n. These cycles and evaluations give natural maps between the interval module and H₂(R_N), whose composite is the identity. Naturality at birth comes from absence of n; at death it comes from the cone. For distinct pairs, their named maximum n is unique and never appears among another sphere's five smaller vertices: those carry at most one repeated prime. Thus every off-diagonal evaluation is zero. The direct sum is locally finite and the combined projection is split on integral persistence, not merely on Betti numbers. The same holds after reduction to every field.

Finally the missing edge a-n belongs to the transitive closure via a→u→n, both strict. Within Y_N, a cones the entire sphere, or equivalently the join C*{a,n} is filled when the two apices are joined. Hence its image vanishes for the whole lifetime.

### Exact local comparison
The first example p=2,q=3 gives n=36, death72, square 2-12-3-18-2, apices6 and36. The two extra lower-link leaves are 4 and9. Since 36 has two repeated primes it is silent in the archived strict-reachability word. Thus weak/strict-reachability event silence does not imply raw silence. The proof says nothing about other raw events (including non-square births), nor the full comparison kernel.

45 checks (all distinct prime pairs below 30) verify the exact six-edge lower-link adjacency, the induced octahedron and every cone edge. Reproduction: enumerate the 9 divisors of p²q², remove 1,pq,n, compare pairs x<y by y%x=0 and y≠x*x; test the six octahedron vertices and 2n. This is auxiliary, the proof is uniform.

## Lateral archive links, randomly sampled
- [S167 unary divisor-grid embedding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session167_recurring_structures_20261103/aliquot/NOTE.md): the two exponent chains give the grid but nearest-neighbor Hasse edges and raw divisor diagonals are different. The missing center-to-corner square diagonal is the new homology register.
- [S173 rigid root-word placement](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session173_modular_clocks_20261103/squares/NOTE.md): literal excluded integer collision positions matter; here a² is exactly the excluded witness, and later 2a² is the permitted cone.
- [S146 attachment carrier lower certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session146_carrier_primegame_20261103/carrier7/PROOF.md): independent exterior contexts separate source coordinates. Here a single named triangle per maximum separates all concurrent integral classes, not just a summed Betti read.
- Peer [Hardy's marked joint adjacency counterexample](https://github.com/eliottcassidy2000/each-problem/commit/8869e12c70170580782b0bf5331e24dc44122019): uniform position marginals do not preserve a joint register. Here transitive closure loses the one absent joint needed for every octahedral class. These are distinct objects.

Next test: classify local links for squarefree a with ≥3 prime factors, or families with mixed exponents. The topology concerns the flag complex of the strict divisor graph, not tournament paths, Mertens cancellation, or arithmetic conjecture proofs.
