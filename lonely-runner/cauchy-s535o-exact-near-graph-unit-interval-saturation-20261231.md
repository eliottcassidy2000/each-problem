# S535o: complete near-graph saturation by unit intervals, not circular indifference graphs

[Actual source S535o](https://github.com/eliottcassidy2000/math/commit/5131f15b53596803f90b6995e3487bbdabfbb225) samples near-graphs from n runners (including the observer) at threshold 1/n. It conjectures saturation of circular indifference graphs; the threshold forces a strictly smaller familiar family.

## Theorem
Over all primitive integer speed sets with n-1 nonzero distinct speeds and all real times, the near-graphs (edge iff circle distance <1/n) are exactly the unit interval graphs on n vertices. The same saturation holds for marked graphs with one observer vertex. Every nonempty graph admits a rational-time physical realization off all threshold walls. The edgeless graph is realizable only at an equispaced configuration, necessarily on threshold walls.

Proof, necessity. Sort the n phase points cyclically, permitting coincidences. Their n gaps sum to one, so a gap >=1/n exists. Cut the circle there. The other arc around the cut has length >=1/n for any pair of vertices. Hence adjacency is now exactly linear distance <1/n, giving a unit interval representation. This removes the entire circular complication: e.g. an induced C4 is impossible. Coincident phases can be separated by a sufficiently small perturbation after an infinitesimal expansion of the line representation, preserving strict edges and nonedges.

Proof, sufficiency and explicit rational compiler. A unit interval graph admits a linear point representation in which edges have distance <1 and nonedges >=1 (from the standard closed-threshold convention shrink slightly, preserving the positive nonedge gap). In the point order, set r_i to the last vertex to the right adjacent to i, or i if none. Then i<=r_i<=n-1 and r_i are nondecreasing; i<j is an edge iff j<=r_i. Conversely for any such monotone list, place rational points x_0=0 and successively x_j as follows. Let l be the least earlier index with r_l>=j, or j if none. If l=j, take x_j=x_(j-1)+1. Otherwise choose a rational x_j strictly between max(x_(j-1), x_(l-1)+1) and x_l+1, omitting the second lower bound when l=0. The interval is nonempty: previously x_(j-1)<x_l+1, by the prescribed adjacency l to j-1 (or equality of vertex labels when l=j-1), and x_(l-1)<x_l. All required earlier adjacencies and nonadjacencies then hold. All consecutive gaps are <=1, and if there is any edge at least one gap is <1. So span <=n-1, strictly below n-1 if nonempty. In the latter case expand by a sufficiently small rational factor >1 to make all nonedges strict while preserving edges and span <n-1. Scale the points by 1/n and place on the circle; the outside gap is >=1/n (strict if nonempty), so the graph is unchanged including across the cut. For the empty graph all gaps are exactly 1/n in any realization. Translate the chosen observer point to 0 and reduce all other points mod1. Every rational phase is now of form a_i/Q with distinct integers 0<a_i<Q. Use those integers as speeds at t=1/Q; divide all by their gcd and multiply t by that gcd to make the speed set primitive. Exact, no density argument.

Since the marked observer can be any vertex, possible isolated-observer isomorphism types are in bijection with ordinary unit interval types on n-1 vertices (adjoin one isolated vertex with its mark, or delete it).

## Exact small-order census and asymptotic restriction
Enumerate monotone lists r_i with i<=r_i and canonicalize the associated masks under all vertex permutations. Integer replay:
n=3: 5 orders, 4 unmarked classes, 2 isolated-observer classes
n=4: 14 orders, 9 unmarked classes, 4 isolated-observer classes
n=5: 42 orders, 21 unmarked classes, 9 isolated-observer classes
n=6: 132 orders, 55 unmarked classes, 21 isolated-observer classes
n=7: 429 orders, 151 unmarked classes, 55 isolated-observer classes
The source's sampled 8,20,54 are therefore missing the edgeless boundary class at n=4,5,6, not an unexplained geometric restriction. The total monotone lists are Catalan (encode the nondecreasing right endpoints by an above-diagonal lattice path). Hence the fraction among all unlabeled graphs is <= C_n n! / 2^binom(n,2) ->0. In particular the source's asymptotic restriction conjecture is true for this stronger family.

Replay:
```
def visit(r):
    i=len(r)
    if i==n:
       G={(a,b):0<=a<b<n and b<=r[a]}
       classes.add(min(bitmask(permute(G,p)) for p in permutations(range(n))))
       return
    for z in range(max(i,r[-1] if r else 0),n):
        visit(r+[z])
visit([])
```
A separate correction: for n=p prime congruent to 3 mod4, p-1 distinct residues always omit exactly one field element, and translation maps any omitted element to any other. The source's QR menu is therefore exactly ONE isomorphism class, not a variational tournament family. For p congruent to 1 mod4, symmetry of quadratic residues creates an undirected graph instead; calling it a tournament is invalid.

## Marked orbit test versus universal coverage
For a fixed named speed bank, membership of any prescribed near-graph is a finite rational polyhedral condition on the torus, retaining strict edges and closed nonedges. Thus Lagrange's [closed torus finite gcd tree](https://github.com/eliottcassidy2000/each-problem/commit/d92d12002a03ed61062f99af2bbe2113549ec39f) gives a height-independent finite arithmetic test for this named graph, including the equispaced isolated-observer boundary. This is substantially different from the universal saturation proved above: not every bank need realize each graph. In particular the ordinary LRC conjecture asks for at least one marked isolation graph in each bank, not in their union; remains open at large n. Ramanujan's and Hadamard's strict compiler cannot discard the empty near-graph wall.

Archive connections: [named overlap chains](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [local versus global cycle signatures](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be). The atlas's one-height and marked-register concepts distinguish physical single-time phase realization from free phase coordinates.
