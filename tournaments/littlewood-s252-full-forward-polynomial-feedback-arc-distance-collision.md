# S252: equal full Hamilton forward profiles do not determine ranking repair distance

The [archived applications session S252](https://github.com/eliottcassidy2000/math/commit/5a0aa55b1398f14c9efe2abd014948ec08386812) proposes Hamilton-path count as ranking ambiguity, and metagraph distance to the transitive class as inconsistency repair. We show a sharp distinction: the *whole forward-contact distribution*, score multiset, and triangle count can all coincide while exact repair distance differs linearly in board size, even on strong tournaments.

For a tournament T and an ordering pi of all sites, let b(pi) count all backward arcs relative to pi and let j(pi) count backward *adjacent contacts* along pi. Define F_T(z)=sum_pi z^b(pi), W_T(z)=sum_pi z^j(pi). Then H(T)=W_T(0), while repair distance to transitive tournament is d(T)=min_pi b(pi), the least exponent in F_T. The two polynomials measure different things: a Hamilton path respects consecutive contacts, not all pairwise comparisons. Only transitive tournaments permit an ordering respecting all pairwise comparisons.

The distance in the orbit-quotient metagraph to the transitive class is exactly d(T): any edit to a transitive representative gives a quotient path; conversely, lift each quotient edge from the current representative by relabeling its witnessed single flip. Thus quotient distance does not improve on the actual minimum feedback arc set, contrary to the archive's wording.

## Small literal collision

Use outgoing neighbor masks (bit i means a directed arc to site i, sites numbered from 0). Orders five and six already have strong examples with equal entire W and scores but distinct d.

At order five:
- A masks [16,1,3,7,14], B masks [20,1,2,7,14].
- Both scores sorted (1,1,2,3,3), so both have 3 directed triangles, and W coefficients (9,30,42,30,9).
- F coefficients of A: (0,1,4,13,26,32,26,13,4,1,0).
- F coefficients of B: (0,0,5,15,25,30,25,15,5,0,0).
- Thus d(A)=1 with a unique minimizing order; d(B)=2 with five minimizing orders. Both contain the directed Hamilton cycle 0,4,3,2,1,0, hence are strong.

At order six:
- A masks [32,1,3,7,15,30], B masks [38,8,2,5,15,30].
- Both score multisets (1,1,2,3,4,4), and W coefficients (17,105,238,238,105,17).
- F coefficients of A: (0,1,5,14,34,68,106,132,132,106,68,34,14,5,1,0).
- F coefficients of B: (0,0,1,15,44,73,102,125,125,102,73,44,15,1,0,0).
- Again distances 1,2, with both strongly connected.

All permutations were evaluated literally for these witnesses. An exhaustive search of all 64 order-four boards (and smaller boards are immediate) with subset DP found no collision of even the weaker (scores,H) register with different d at order four. Thus order five is the first possible collision with the full W register.

## Exact amplification by a strong wrapper

For arbitrary nonempty tournaments U,V and a singleton x, form R with U→x→V→U. This tournament is strong, independently of its children. Its feedback-arc distance is exactly

d(R)=d(U)+d(V)+min(|U|,|V|).

Proof: every order pays at least d(U)+d(V) for internal arcs. There are min(|U|,|V|) edge-disjoint cyclic triples x,u_i,v_i using paired distinct u_i,v_i, so every order pays at least one further backward arc per triple. For the matching upper bound order the child blocks optimally and arrange blocks cyclically so the smaller of the two singleton contact sets points backward. No other cross arc needs reversal.

The full W equality is preserved under arbitrary tournament substitution, by the [peer ordered path-cover congruence](https://github.com/eliottcassidy2000/each-problem/commit/fd7ce6b614fe9477909c3576d4e8b0ee3a99fd42). For clarity, the congruence follows by replacing W with the equivalent ordered path-cover register: the counts of ordered covers by k possibly empty directed paths are a triangular binomial transform of W, since each permutation may be cut at any backward contact and remaining optional positions (or given empty path slots). For a fixed quotient graph, contract the runs of each child within the global ordered covers, recording the separators. Given a legal contracted run word, actual lifts are the independent ordered path covers of each child with the specified numbers of nonempty pieces. The number of lifts factors, so the output cover register depends only on the child registers. Reversing the triangular transform gives W. The same argument applies to an ordinal join (all arcs between two children in a common direction). In a join feedback-arc distance is simply the sum, since child optimum orders can be concatenated.

For each L>=1, form U_A from the ordinal join of L copies of the five-site A, and U_B from L copies of B. Then they have identical scores, W and triangle counts, but distances L and 2L. Wrap each with a singleton x and a common transitive V of any size r>=1. At order n=5L+1+r, the strong instances have the same score multiset (external shifts for each color class are identical), same full W, same triangle count, and distances

L+min(5L,r), 2L+min(5L,r).

In particular for n>=7 choose L=floor((n−2)/5), so 1<=r<=5. The gap is L, linear in n, while the distance ratio tends to two as n grows. Together with the direct founders at n=5,6, this proves a collision at *every n>=5*, including strong boards. Any symmetric multiplicative estimator using only those invariant registers must incur an approximation factor approaching at least sqrt(2); otherwise the two allowed multiplicative intervals would be disjoint. In particular even retaining the entire Hamilton forward polynomial rather than H alone cannot recover the literal feedback-arc repair budget.

Three archive lenses: [Landau score register](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [clean repair-window compression](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0). The [strong path-cover congruence](https://github.com/eliottcassidy2000/each-problem/commit/fd7ce6b614fe9477909c3576d4e8b0ee3a99fd42) keeps every adjacent-contact register; the new distance formula prices the global pairwise violations it necessarily forgets. No unrestricted Chan–Pak coverage or universal ranking-quality metric is inferred.
