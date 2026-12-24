# The first golden collision can already be strongly connected

This closes the follow-up in [Transfer 341–343](https://github.com/eliottcassidy2000/each-problem/commit/3060f74809fb8de4bb4c73b65338c44c13e41385). Order nine remains the sharp threshold with strong connectivity imposed.

Label vertices 0,…,8; put one bit per lexicographically ordered pair i<j, least significant first, with 1 meaning i→j, zero j→i. Use masks 7930029642 and 39188396393. Their full directed odd-cycle packing polynomials are respectively
```
1+184x+56x²+x³
1+185x+57x²
```
The difference is x(x²−x−1), giving the common golden value 58+242τ. Direct Hamilton-path counts are 601 and 599. The respective counts of directed 9-cycles (up to cyclic rotation) are 21 and 18, proving both tournaments are strongly connected. No uniqueness is claimed.

Independent direct replay: enumerate each directed simple path from each possible start. Count all length-nine vertex paths as Hamilton paths. Whenever the path has odd vertex count at least 3, its first vertex is its smallest, and the last points to the first, append the vertex mask to the cycle list. Keep duplicates with different cyclic traversals. Count disjoint unordered pairs and triples in the list. This gives (cycles,pairs,triples)=(184,56,1) and (185,57,0). A separate subset DP with the smallest start fixed found the same tuples. At sizes below nine compare full polynomials of degree at most two and constant one, so the minimal polynomial of τ cannot divide a nonzero difference.
