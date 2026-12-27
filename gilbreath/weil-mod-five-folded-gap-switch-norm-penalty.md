# Exact mod-five switch charge for folded gap tapes

Extends [the endpoint-fixed folded sign loss](https://github.com/eliottcassidy2000/each-problem/commit/c5dee93b2f1c2ce8e51ef94a3738a25671acdb5d). For primes >5, work on residue states {1,2,3,4} and folded nonzero gaps h∈{1,2}, allowing either sign provided the next residue is nonzero. A zero gap is the identity and can be deleted. Let A1,A2 be the symmetric 0/1 transition matrices. A1 is the path 1-2-3-4, A2 is the path 2-4-1-3. Each has Euclidean operator norm phi=(1+sqrt5)/2.

There is an exact strict penalty for a switch:
||A1 A2||_2=||A2 A1||_2=1+sqrt2 < phi².

Proof. Both matrices commute with reflection r->5-r. In the orthonormal plus basis (e1+e4,e2+e3)/sqrt2, A1=[[0,1],[1,1]], A2=[[1,1],[1,0]]. Their product is [[1,0],[2,1]], whose singular values are sqrt2+1 and sqrt2-1. In the orthonormal minus basis (e1-e4,e2-e3)/sqrt2, A1=[[0,1],[1,-1]], A2=[[-1,-1],[-1,0]], product=-I. The reverse product is the transpose, giving the same norm.

Thus if a folded tape of k nonzero mod-five gaps has s switches between folded classes 1 and 2, its number of signed lifts consistent with two prescribed endpoint residues is at most
phi^k ((1+sqrt2)/phi²)^ceil(s/2).
Indeed the marked switches form a subgraph of a path, so it has a matching of at least ceil(s/2) edges (each connected component is a path; choose alternate edges). Group these disjoint pairs as adjacent factors and apply operator-norm submultiplicativity. This provides a strict exponential gain over the uniform phi rate whenever switch density is positive. On the fully alternating tape the exact asymptotic rate is 1, not sqrt(1+sqrt2): A1A2 is unipotent in plus and -I in minus, and the number of endpoint-fixed lifts grows at most linearly. Hence one local norm penalty does not recover full long-range order.

This is solely a bound on the mod-five signed-residue completion problem; it counts a relaxation of real prime adjacency and does not force a Gilbreath leading one. The next natural test is a run-length product of these two 2x2 unimodular plus matrices, retaining exact boundary labels rather than just switch density.