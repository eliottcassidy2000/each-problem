# Exact doubling orbit/forest decomposition and the Fermat-prime marking obstruction (S585)

Actual [S585 source](https://github.com/eliottcassidy2000/math/commit/0cf968fde462587c9a3a218a035e51ebc53a3380) proposes a static versus dynamical rigidity dichotomy on AP witnesses. The odd case requires correction: multiplication by 2 permutes the units at odd n but need not act transitively (e.g. n=7). At even n, the unit witnesses have no edges to other unit witnesses under doubling; their FULL functional graph has real transient trees, not singleton orbits of a group action.

## Exact functional graph

Write n=2^a q with q odd, and consider D(x)=2x mod n on ALL residues. By CRT the 2^a coordinate doubles to zero in finitely many steps, while the q coordinate is permuted. For each divisor d|q the points of additive order d modulo q number φ(d); each has orbit length ord_d(2) (define ord_1=1). Thus the number of cycle components of length ord_d(2) is φ(d)/ord_d(2), with coincident lengths added, and there are q periodic vertices in total.

At each periodic vertex attach an incoming tree with exactly one vertex at depth 1 and two children for each nonterminal vertex until depth a (no tree if a=0). Indeed there are two preimages of an even 2^a residue, one periodic predecessor and one depth-one predecessor for a periodic point. Every other nonzero residue with precisely j doublings left to reach zero is at depth j; if j<a it has exactly two incoming preimages at depth j+1, while depth a residues are odd and have none. The q-coordinate of each preimage is uniquely forced by invertibility. Hence each cycle vertex has 2^(j−1) attached vertices at depth j, 1≤j≤a, with exactly 2^a total vertices including the root.

AP witnesses (the units) at odd n are partitioned into φ(n)/ord_n(2) cycles, transitive iff 2 is a primitive root. At even n they are exactly the depth-a leaves in those components whose q coordinate is a unit; every periodic vertex of such a component has 2^(a−1) such leaves, and the total is φ(n). This derives the tree from the nilpotent coordinate, rather than inferring arithmetic from a drawing of a tree.

## Fermat rigidity is identical before prime marking

Let F_j=2^(2^j)+1. Every divisor d>1 of F_j is odd and satisfies 2^(2^j)≡−1 mod d. Thus ord_d(2)=2^(j+1) for EVERY such divisor, whether F_j is prime or composite: the order divides 2^(j+1) but does not divide its half. It follows that the unmarked functional graph of doubling mod F_j consists of the fixed zero and exactly
```
(F_j−1)/2^(j+1)=2^(2^j−j−1)
```
cycles of equal length 2^(j+1). The count is identical to the prime case even when F_j is composite. Adding the factor 2^a attaches the same full binary bush to every periodic vertex.

The marked unit-witness subgraph, however, contains φ(F_j)/2^(j+1) of those cycles. It contains all nonzero cycles iff F_j is prime. This is an exact arithmetic-mark distinction: raw cycle sizes and frequencies alone cannot supply a new Fermat primality test because they are already fixed by the defining identity, while the unit mark supplies precisely the missing totient information.

In particular F_0=3 and F_1=5 each have one nonzero unit cycle, F_2=17 has two cycles of length8 despite being prime and odd, and F_3=257 has 16 cycles of length16. So a single-rotation connected witness bank fails already at 17; the binary tree seam arises instead from the independent 2^a coordinate. This is a precise link with the earlier 3→5→17 poset transition, without asserting an implication about occurrence of further Fermat primes.

## Checks

Directly enumerated every residue for n=1,...,300 (45,150 residues). Extracted every cycle and every incoming layer by iteration, compared cycle lengths and counts with the divisor formula, and checked that each periodic vertex has exactly 1,1,2,4,... attached counts by depth. All agree. No primality or dynamical conjecture was assumed.

Archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [finite cyclotomic survival marks](https://github.com/eliottcassidy2000/math/commit/25bd8b8f317075045be01b3c8b2121af1df57dba), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). See also the actual [Fermat/Shur guard transition](https://github.com/eliottcassidy2000/each-problem/commit/fab4a901fc43a2c5366a8d57b376b03e56612f16). This is an exact modular functional graph, not a proof that Collatz or Moore-57 is equivalent to such a graph.
