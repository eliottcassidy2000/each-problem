# Top Walsh degree of Royle-even graph invariants and chirality ceiling

A graph G on n vertices is orientation-even (Royle) iff every automorphism reverses an even number of reference-oriented edges. The orbit-summed signed Walsh basis of tournament class functions is indexed by these graphs. Write M=binom(n,2), m=floor(n/2). Then:

* Maximum nonzero Walsh degree of invariant class functions is M-m.
* At that degree the unique surviving graph type is the complement of a maximum matching (one isolated vertex in its complement iff n odd).
* The highest degree of a converse-odd invariant is M-m-1 for even n>=4, and M-m-3 for odd n>=5. For n<=3 no nonzero converse-odd invariant exists.
Thus the top-degree invariant is always converse-even, and odd orders have a strict three-degree gap below it.

Proof. Let H=complement of G. For π∈Aut(H)=Aut(G), the orientation sign on all edges of K_n is sign(π), as transpositions reverse an odd number of reference directions and the map is a character. Since its edges partition into H and G, the condition on G is equivalent to sign_H(π)=sign(π). The complement H can have at most one isolated vertex (swap two isolates: odd vertex permutation, no H-edge reversals). Hence |E(H)|>=floor(n/2)=m.

We classify H with small excess. Let i=0 or1 be the number of isolates. Each connected nontrivial component of v vertices and e edges contributes 2e-v>=v-2 to the nonnegative total
sum(2e-v)=2|E(H)|-n+i.
A K2 contributes zero and is compatible; a P3 never is (swap leaves, orient both edges toward the center, sign on edges +1 but vertex sign -1). At |E(H)|=m a maximum matching is therefore the only compatible possibility: if n even and i=1 the excess1 forces a P3, and if n odd only i=1 is possible. Maximum matchings are compatible because swapping endpoints of a pair flips both characters, swapping whole pairs flips neither, and the lone isolate is fixed. This proves uniqueness and maximum degree M-m, an even number.

For even n>=4 the next complement edge count m+1 is attained compatibly by a triangle, one isolate, and a matching on the remaining vertices. All automorphisms preserve component types; on the triangle the edge-orientation sign equals its vertex sign, and the matching is compatible. Thus degree M-m-1 is realized and is the highest odd degree.

For odd n=2m+1 at |E(H)|=m+1 the excess is 1+i<=2. If i=0 this forces one P3 and matching; if i=1 it forces either two P3s or one four-vertex tree, plus matching. A four-vertex tree is P4 or K1,3. P4 path reversal is an even vertex permutation but reverses three consistently oriented edges, and a star leaf swap is odd with no edge reversal under center-out orientation. No type is compatible. Hence the degree M-m-1 is absent; M-m-2 is even. At |E(H)|=m+3, for odd n>=7 take the asymmetric seven-vertex tree with one central vertex and branches of lengths 1,2,3 (its automorphism group is trivial), plus a matching on the remaining even number of vertices. For n=5 take a triangle with a two-edge pendant path attached at a triangle vertex; its only nontrivial automorphism swaps the two other triangle vertices and reverses the triangle orientation character, equal to vertex sign. Both give compatible H with m+3 edges and hence the highest odd degree M-m-3. For n<=3 every tournament is self-converse.

Finally switching all tournament signs multiplies a Walsh monomial by (-1)^degree. Thus odd-degree invariant orbit sums are precisely the converse-odd sector; the stated spectral ceilings are exact.

An immediate information consequence: a degree-d polynomial supported on a cube has at least 2^(M-d) points in its support (induct on variables), so a single tournament-class indicator of orbit size n!/|Aut| requires degree at least M-log2(n!/|Aut|). This is a bound for linear Walsh reconstruction of an individual class, not a lower bound on nonlinear classification by several observables.

This extends the corpus Royle-even correspondence and the [older integral comparison charts], keeping the orientation character rather than confusing Royle-evenness with even vertex degree. No classification of all such graph types or Chan–Pak proof is claimed.