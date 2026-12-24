# Why the cocktail-party triangle graph stops at seven

Source: [S87b](https://github.com/eliottcassidy2000/math/commit/2f9891d02244a6a2637abb495cb81380862d0a65). In any doubly regular tournament on n vertices, the cyclic triples form a 2-(n,3,(n+1)/4) design: for each fixed arc u→v the common-outneighbor count is (n−3)/4, so the outneighbors of v not beaten by u number (n+1)/4 and give precisely the directed triples closing that arc. There are b=n(n²−1)/24 triples, with r=(n²−1)/8 on any vertex and λ=(n+1)/4 through any pair.

For any named directed triple the number of other triples disjoint from it is exactly
`b−3r+3λ−1 = (n−3)(n−4)(n−5)/24.`
Subtract the triples touching its vertices, restore those touching two, then subtract the triple itself in the inclusion–exclusion. At n=7 this is one, so the disjointness graph is a matching and its complement is the archived cocktail-party graph. This works without any field-coordinate symmetry. The successive admissible orders n=11,15,19,23 give degrees 14,55,140,285. Thus every larger doubly regular tournament is ruled out as a cocktail party graph on its triangle register regardless of the number parity. The formula concerns triangles; the full odd-cycle conflict graph adds longer cycles and is a different observer.
