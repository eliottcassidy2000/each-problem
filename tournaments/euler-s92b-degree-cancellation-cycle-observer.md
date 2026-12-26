# S92b: equal cancellation does not certify directed cycles

The [detector draft](https://github.com/eliottcassidy2000/math/commit/869ce0a81061eaa16a5c12badba41a0d4d22ac62) uses signed endpoint evidence to flag cancellations as likely cycles. A heuristic flag is possible, but the degree-evidence registers alone cannot decide directed acyclicity, even with named in- and outdegrees and unit weights.

Use five named vertices. The acyclic board has arcs s→a, a→b, b→c, c→t. The cyclic board has s→t and a→b→c→a. In both, s has (out,in)=(1,0), t=(0,1), and all of a,b,c have (1,1). Both have four arcs, and even the final named observation counts are identical. One is a directed path and the other contains a cycle. Thus no exact algorithm whose only retained final state is this degree-evidence ledger can distinguish them. This statement does not limit online algorithms that store further graph structure.

The [odd Klein blowup](https://github.com/eliottcassidy2000/each-problem/commit/9c7cdc753dcdd2d63cc7b4c83eecc5ff2045ae29) shows what such extra structure looks like: connected face adjacencies determine a parity obstruction absent from the marginal degrees. Neither example is a statement about prime-gap contacts.
