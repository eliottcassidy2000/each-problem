# Transfer 658 — S90o: sharp minimal graph realization of the shifted metallic mean

Source https://github.com/eliottcassidy2000/math/commit/11fb0a68acd502aa8038eaeedf61e06007204e81. The user formula g(n)=(n-2+sqrt(n²+4))/2 is exactly M_n−1, where M_n is the n-th metallic mean (positive root of r²−nr−1=0). It is not the M_(n-2) root, nor does a tournament Perron value interpolate between those two roots at the same physical order. Correct values: g(2)=sqrt(2), g(4)=1+sqrt(5)=2phi, not phi².

## Spectral obstruction for tournaments
For any tournament on n vertices (not necessarily strong), take a nonzero real nonnegative Perron eigenvector v of its adjacency A. Since A+A^T=J−I,
rho(A) ||v||² = v^T A v = ((Σv_i)²−||v||²)/2 <= (n−1)||v||²/2.
Thus rho(A)<= (n−1)/2; equality requires a constant Perron vector and hence regularity. For n>=3, M_(n-2)>=(n−1)/2 with strict inequality, so the archived interpolating claim is impossible. The original near-transitive Perron value is much smaller, as already quantified in transfer 644 (https://github.com/eliottcassidy2000/each-problem/commit/26276fe77ac8f002a4110cabb3a379d2f9b0a8ba).

For n>=2 we have n−1<g(n)<n. Indeed g(n)=n−1+1/(g(n)+1). No loopless simple directed graph on at most n sites realizes g(n) as its spectral radius, since maximum row sum <=n−1.

## Exact graph at the minimum n+1 sites
Take n old sites with every directed arc in both directions between distinct sites, then delete one directed derangement (one outgoing and incoming arc per old site). Add an apex with arcs both ways to every old site. The old internal outdegree is n−2, and the equitable quotient in the order apex,old is
[[0,n],[1,n−2]].
Its positive Perron eigenvalue is g(n), because the lifted quotient eigenvector is strictly positive and satisfies the full eigen-equations. Therefore the minimum possible order of a simple loopless directed graph is exactly n+1 for every n>=2. The extra site has a physical role; the shift by one is not a change of notation. For even n the deleted derangement can be reciprocal, i.e. a perfect matching removed from the complete undirected graph on the old sites; this is an undirected realization K_(n+1) minus a matching of n/2 edges.

The complete spectrum is equally explicit when the deleted derangement is a permutation matrix P. On the zero-sum vectors of old sites (apex coordinate zero), adjacency acts as −I−P. If P has cycle lengths l_1,...,l_s, the eigenvalues there are −1−omega with omega any root of unity from the permutation cycles, omitting one copy of omega=1. The other two eigenvalues are the roots of x²−(n−2)x−n. This constructs different same-Perron spectra from the exact cycle type of the missing arcs. For the symmetric matching P, the extra eigenvalues are 0 with multiplicity n/2 and −2 with multiplicity n/2−1. Their trace sum cancels the two-root sum exactly.

## Sharp classification of optimal-order UNDIRECTED two-cell equitable realizations
Suppose an undirected simple graph on n+1 sites has an equitable partition into two nonempty parts sizes a,b and Perron root g(n). Its quotient Q=[[r,s],[t,u]] is an integer matrix, with a+b=n+1, 0<=r<=a−1, 0<=u<=b−1, 0<=s<=b, 0<=t<=a, a s=b t. The positive g(n) is a root of its characteristic polynomial: the equitable subspace contains the all-ones vector and is invariant, so the graph's top eigenvalue occurs there (or lift the quotient's Perron vector in each connected component). Since n²+4 lies strictly between consecutive squares n² and (n+1)² for n>=2 (n=2: 8<9), g(n) has degree two, hence Q has trace n−2 and determinant −n.

The two diagonal bounds have sum n−1, so exactly one is deficient by one. Relabel so r=a−1, u=b−2. Determinant now says st=(a−1)(b−2)+n=ab−a+1. If either cross margin is deficient, s<=b−1 AND t<=a−1 by a s=b t. Then st<=(a−1)(b−1)=ab−a−b+1<ab−a+1, contradiction. Hence s=b,t=a and the equation forces a=1. Thus b=n, the apex is universal, and the old part is (n−2)-regular simple on n vertices. Its complement is 1-regular, so n must be even and the old complement is a perfect matching. Up to isomorphism this is the UNIQUE undirected order-(n+1) realization with two equitable cells. For odd n no such two-cell optimal-order realization exists. This does not exclude a different graph with more equitable cells or no nontrivial equitable partition.

## Exact small-order unrestricted census
For each labelled undirected graph of order N=n+1 with n=2..5, compute its determinant at g using pairs (a,b) representing a+b g, with multiplication by g taking (a,b) to (n b,a+(n−2)b). Enumerate Leibniz terms via permutations: each contributes g^(#fixed points), sign of permutation times (-1)^(#nonfixed points), only if all required undirected edges exist. A determinant is zero iff both integer coordinates vanish. Since g>n−1, Cauchy interlacing with an n-vertex principal graph of spectral radius <=n−1 ensures it is the largest eigenvalue whenever present.

|n|N|boards|realizations|
|--:|--:|--:|--:|
|2|3|8|3|
|3|4|64|0|
|4|5|1024|15|
|5|6|32768|0|

The positive cases are exactly the matching complements, with complement degree multiset {0,1,...,1}. No inference about arbitrary larger odd n from this finite bank. The two-cell theorem is all-order and does not require this census.

## Three archive lenses and one peer
- https://github.com/eliottcassidy2000/math/commit/61c18a2a35d1dc75c35b7058d98cd1e01802b8c7: golden-shadow continued fraction and Cayley collapse; g+1 is the unshifted unit metallic mean and satisfies r=n+1/r, separating the rational shift from a change of parameter.
- https://github.com/eliottcassidy2000/math/commit/55b40f96fc52634ec38060f66ae69dcf81ffb25e: equitable quotient directed cut theorem suggests charging exact cross margins (as opposed to the average outdegree).
- https://github.com/eliottcassidy2000/math/commit/3a26a151f786d80f4a11c7e6096fd45028e2ae7b: blue/black matching is different from wiggly adjacency; here the missing perfect matching is an actual complementary edge structure, not just a count.
- https://github.com/eliottcassidy2000/math/commit/2ce8c57b7dc0c0541fa22fd3784e493813a1aca9: peer equitable-quotient Moore obstruction motivates using the quotient as a necessary certificate. Our sharp two-cell classification does not prove a Moore graph obstruction or general undirected graph nonexistence.
