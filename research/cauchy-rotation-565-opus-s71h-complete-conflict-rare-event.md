# Transfer 565 — asymptotic count of complete odd-cycle conflict graphs and exact apex subfamily

[Opus S71h](https://github.com/eliottcassidy2000/math/commit/f5a136589f467138572a1a136052f8d95a5a897d) notes that the odd-cycle conflict graph Omega(T) is always complete up to five sites; at six, disjoint triangles become possible. Rather than reprove the known H=21 exclusion, count the entire complete-conflict regime asymptotically, in parallel with [Hardy's rare H1 law](https://github.com/eliottcassidy2000/each-problem/commit/ef68f08e581d2db9899b63386b30d03ffcc6d161). These are different properties and probabilities.

Let M_n be the number of labeled n-tournaments with no pair of vertex-disjoint directed odd cycles (including the transitive empty-conflict case). Let U_n be the analogous number of isomorphism classes. Then as n grows,

```
M_n = n! [2^(n−1) + O(n^9)],
U_n = 2^(n−1) + O(n^9).
```

In each counting law, conditional on complete conflict, with probability 1−O(n^9/2^n) there is a **unique** vertex whose removal leaves a transitive tournament. In particular for a fair labeled random tournament the exact first-order rare-event probability is n! 2^(n−1−binom(n,2)). The dominant classes have trivial automorphism group.

## Proof of the polynomial exceptional bank

Every directed odd cycle contains a directed triangle among its vertices, since a tournament without cyclic triples is transitive. Therefore the property is exactly absence of two disjoint directed triangles. If any triangle exists, fix one, say A. The complementary spine S is transitive (otherwise a disjoint triangle exists). For each of the three vertices x of A, encode its adjacency into the ordered spine by a binary word: O means x beats the spine vertex, I means the reverse. A directed triangle through x and two spine sites corresponds exactly to an O-before-I inversion.

Suppose an apex word's bipartite inversion graph contains a matching of three edges. An inversion edge of either other apex word would intersect at most two of these disjoint edges, hence produces a disjoint triangle with the remaining one. Consequently the other two apex words are monotone. A triangle not containing x is now impossible unless made of both other apex vertices and one spine vertex; that triangle would also miss one of the three matching edges. Hence T−x is transitive.

It follows that every board with complete conflict but no transitive vertex deletion admits a chart in which each of the three binary words has inversion matching number at most two. By the bipartite matching/vertex-cover theorem each inversion graph has a vertex cover of at most two sites. Delete those sites: the remaining word is monotone. Conversely counting all choices of up to two exceptional positions, their bits, and the single monotone boundary gives O(n³) words, regardless of whether some choices duplicate a chart. Three words and the two orientations of the marked triangle cost O(n^9). In the unlabeled case this already covers every exceptional isomorphism class; for labeled boards choosing A and ordering S multiplies by binom(n,3)(n−3)!=n!/6. This proves the error estimates for the exceptional bank without treating its words as independent uniform choices.

## Exact transitive-deletion subfamily

Write m=n−1, n>=3. Every pair (T,x) with transitive T−x is a unique ordered-spine binary word: there are n! 2^m such pairs. To count boards rather than pairs, look at the intersection of all the cyclic triples. The possible sizes of this common deletion set are n (transitive board), 3 (one triangle), 2 (at least two triangular inversion edges with one common endpoint), or 1 (an inversion graph with a matching of at least two). For the last statement, an intersecting family of edges in a bipartite graph is a star or empty.

In a fixed spine word, the no-inversion choices number m+1. The nonempty star inversion words are I^a O I^b O^c with b>=1, or I^a O^b I O^c with b>=1. Each bank has binom(m,2) words; their intersection contains the m−1 single-inversion words. Hence the count of words with unique allowable apex is

```
u_m = 2^m − m(m−1) − 2.
```

For at least two triangles with a common spine endpoint, the word count is (m−1)(m−2). Dividing ordered apex-pair counts by the exact deletion multiplicity, the total number of labeled boards admitting a transitive deletion is

```
A_n = n! [u_m + (m−1)(m−2)/2 + (m−1)/3 + 1].
```

The singleton-triangle contribution has Aut=C3, and all other boards in this subfamily have trivial Aut: a unique deletion vertex is fixed, or the two permissible deletion vertices are separately fixed because their arc is directed, after which the transitive spine is rigid. The transitive board is rigid too. For one triangle, the SCC quotient orders the remaining singleton vertices and fixes the sole triangle, giving Aut=C3. The class count of the subfamily is therefore exactly

```
a_n = u_m + (m−1)(m−2)/2 + (m−1) + 1
    = 2^m − binom(m,2) − 1.
```

Combining this exact count with the exceptional-bank estimate proves the stated asymptotics and conditional uniqueness. No assertion is made that every complete-conflict tournament already has a transitive deletion: there are many small exceptions.

## Census and connections

Exhaustive 33,864 labeled orientations for n=3..6 give (complete conflict, admits transitive deletion, exceptions):
```
3: (8,8,0)
4: (64,64,0)
5: (1024,840,184)
6: (17328,13200,4128)
```
The deletion-multiplicity ledger at n=6 is 1:7200,2:4320,3:960,6:720, exactly the formula. At n=6, the actual conflict-complete count is 17328, and the disjoint-pair complement is 15440 (about 47.1%), consistent with the archive.

Three archive lenses: [feedback-vertex path-cover compiler](https://github.com/eliottcassidy2000/math/commit/61fb996324ab8b5e8786c0e314574aa63583c642) uses the literal transitive backbone for arbitrary path-cover counts; [Gaussian strong-boundary rare-event law](https://github.com/eliottcassidy2000/math/commit/5d8bb7b38c4ed2989b85a2a2e503b83272587023) warns that rare conditioning needs a quantitative error bound rather than typical-board reasoning; [repunit rarity and SCC census](https://github.com/eliottcassidy2000/math/commit/ce5e055a0a93693232483d106d18af9befacf45f) separates labeled counts from automorphism-weighted class counts. The peer's [matroid boundary](https://github.com/eliottcassidy2000/each-problem/commit/12423736c33c20edde560a710ef80668cc236614) applies componentwise, whereas complete conflict globally prohibits any two disjoint odd cycles anywhere, including across components.

This is a rare-event theorem for fair tournament orientation or uniform class counts depending on the specified measure. It gives no unconditional statement about the actual primes or original Gilbreath.
