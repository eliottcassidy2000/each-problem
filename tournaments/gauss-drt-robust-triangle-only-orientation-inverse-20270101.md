# Doubly regular tournament: robust triangle-only orientation inverse
2027-01-01. Extends Euclid's full edge-marked zeta inverse and Shannon's directed-triangle design (and provides a triangle-only counterpart to Hadamard's Paley flip investigation). This does not establish the local Hamilton Morse sign.

Let T be a doubly regular tournament of order n=4k+3. Every vertex has m=(n-1)/2=2k+1 in- and out-neighbors. The directed triangles through a fixed vertex v define its bipartite link G_v on those two shores, with an edge x--y when v→x→y→v. Both shores have size m and link degree lambda=(n+1)/4=k+1=(m+1)/2: for an arc v→x, the number of v→x→y→v triangles follows by subtracting the k common out-neighbors from x's m out-neighbors, and the reverse-shore case is identical.

**Theorem.** The full named directed-triangle support recovers T up to converse, even after arbitrary deletions of t vertices satisfying
    t < min(lambda, 2 sqrt(lambda-1)).
More precisely, for every surviving vertex the remaining bipartite triangle link is connected, hence the edge graph whose vertices are unordered surviving edges and which joins co-occurrences in a directed triangle is connected. Any tournament on those surviving vertices containing all the same named directed triangle supports is either the restricted T or its converse. No negative triangle query is required.

## Link expansion with deleted sites
We prove a graph lemma: in any lambda-regular bipartite graph with two shores of size m=2lambda-1, deleting a vertices from one shore and b from the other cannot disconnect it when a,b<lambda and ab+1<lambda.

Every surviving vertex has a neighbor because fewer than lambda vertices were removed from the opposite shore. If disconnected, partition remaining components into two nonempty unions, with respective shore sizes x_1,x_2 and y_1,y_2. Both unions meet both shores. Each x_i>=lambda-a and each y_i>=lambda-b by degree. Since x_1+x_2=m-a, y_1+y_2=m-b, this also gives x_i,y_i<=lambda-1. Put X_i=lambda-x_i>=1, Y_i=lambda-y_i>=1, so X_1+X_2=a+1, Y_1+Y_2=b+1.

Every surviving vertex on the second shore in union i needs at least X_i edges to removed first-shore vertices, because no cross-component surviving edge exists. The total of these required edges is sum y_i X_i = lambda(a+1)-sum X_iY_i, and the removed first-shore vertices can supply at most a lambda such edges. Thus sum X_iY_i>=lambda. But for two positive integer pairs with the displayed sums, the maximum dot product is ab+1, achieved by pairing extreme vectors (a,1),(b,1); this follows by linearity at each endpoint. Contradiction. Cases a=0 or b=0 already contradict positive X_i or Y_i totals. This proves the lemma.

On deleting t vertices of a DRT, for each surviving v split deletions as a+b=t between its two shores. The stated inequality gives a,b<lambda and ab<=t²/4<lambda-1. Apply the lemma to G_v.

## Orientation consequence
In the original orientation any named directed triangle has exactly two cyclic orientations on its three unordered edges, so any other tournament containing that triangle gives the same reversal bit on all three edges. Connectedness of the remaining link at v identifies the bits of all edges incident to v, because each link edge represents a triangle containing those two incident edges. Completeness of the surviving underlying graph propagates those equality classes to every edge. Therefore the whole orientation agrees or is reversed. The inverse is constructive by union-find on triangle supports; in this regime every arc is in a surviving triangle (a connected nontrivial link cannot isolate a shore vertex).

At n=7 lambda=2 this guarantees both the full board and single deletions. The bound grows like sqrt(n) at large doubly regular orders. We make no sharpness claim for arbitrary DRTs or larger deletions, nor do we assert that an arbitrary tournament's directed triangles alone identify it (lexicographic triangle modules give straightforward counterexamples).

Archive lenses: Landau score identity 12de24f9d0d44d083644bb8d4d8cb7e560ff475d; paired indicator spans fcbab37127c5d3e2469ebd12d5738eca618a7633; shared endpoints 15fcf38e15836b9bcb7b661e0f108e28ec0ae943.
