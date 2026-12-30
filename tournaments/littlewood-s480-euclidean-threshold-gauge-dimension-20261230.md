# S480 transfer: exact Euclidean threshold dimension and sphere obstruction

Source [S480 metric lifts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/tournament-analysis-metric-lifts-s480.md). A tournament is obtained by reversing a fixed Hamilton baseline on unordered pairs whose chosen distance exceeds a threshold. S480 distinguished vertex ranking gauges from rich pairwise switches. Here is an exact dimensional theorem for the latter.

Fix n labelled sites, baseline orientation, and symmetric 0/1 adjacency A of the desired flipped pairs, with zero diagonal. Let H=I-J/n, and let M=HAH restricted to 1-perp. Write lambda=max eigenvalue of M. Normalize the two squared distances as 1 on unflipped pairs and 1+gamma on flipped pairs, gamma>0. Their squared distance matrix is D=J-I+gamma A. Its centered Gram matrix is

    B=-HDH/2=(H-gamma HAH)/2.

This characterization is elementary: for any real coordinate matrix X with rows x_i centered at zero, D_ij=B_ii+B_jj-2B_ij where B=XX^T, so centering gives the formula. Conversely if B is positive semidefinite, its spectral factorization reconstructs D (it is symmetric hollow, and double centering is injective on hollow matrices). Distances are positive throughout.

## Exact two-distance dimension

If lambda>0, then the allowed interval is 0<gamma<=1/lambda, and the minimal embedding dimension with these two distances is n-1-mult(lambda), attained at gamma=1/lambda. For gamma strictly inside the interval, all n-1 nontrivial Gram eigenvalues are positive. If lambda<=0, every gamma>0 is allowed but the Gram rank remains n-1.

The exception lambda<=0 has a concrete combinatorial classification: A is complete multipartite (including complete and empty). Indeed if a pair i,j has A_ij=0 then x=e_i-e_j has x^T M x=0. Negative semidefiniteness forces Mx=0, hence A(e_i-e_j) is constant. The i and j coordinates vanish, so A(e_i-e_j)=0 and every nonedge joins identical rows. Nonadjacency including equality is therefore an equivalence relation, and cross-part pairs are all edges. Conversely for such a partition, on 1-perp we have x^T A x=-sum_parts(sum_in_part x_i)^2<=0.

Thus for fixed baseline precisely 2^(n choose 2)-Bell(n) labelled tournament masks have a finite two-distance rank-reducing threshold. The remainder are exactly the complete-multipartite flip masks. This says nothing about Hamilton counts. At n=3,4,5,6 the counts of rank-reducing masks are 3,49,972,32565 respectively.

## Arbitrary lengths, and sharp universal Euclidean improvement

Every n>=3 desired labelled tournament threshold switch can be realized in dimension <=n-2 with distinct sites and strict threshold. For non-complete-multipartite A use the spectral boundary above. For a complete multipartite flip graph of k parts with 2<=k<=n-1, take the k vertices of a large regular simplex of dimension k-1 and place the named sites in sufficiently small mutually distinct clusters around those vertices. Intrapart distances are below one common threshold and interpart distances above it. Complete and empty A work on a line with sufficiently separated or closely packed points. This is a universal realization construction, not a claim of minimum dimension when arbitrary lengths are permitted.

The bound n-2 is sharp for the *two-distance rank-drop* family: a graph with one flipped edge has HAH on 1-perp eigenvalues (n-2)/n once, -1 once, and 0 otherwise. Hence gamma*=n/(n-2) and rank n-2. In contrast the same one-edge threshold alone has a one-dimensional realization: put its two endpoints farther than a threshold and all remaining distinct points near their midpoint. The distinction between exact two-distance data and mere threshold labels is real.

## Sphere constraint at the critical rank

The centered point cloud is cospherical iff H diag(B) belongs to range(B). Indeed a center c would obey 2Xc=diag(B)-mean(diag B), where the rows of X realize B. Conversely solve this linear equation and all squared radii agree. For the Gram matrix above,

    H diag(B)=(gamma/n) H d,

where d=A1 is the marked degree vector. Thus at the rank-dropping boundary the exact cosphericity test is orthogonality of d to the top eigenspace of HAH on 1-perp. A regular flip graph always passes. The single-long-edge example fails (the top eigenspace is spanned by H(e1+e2), which pairs nontrivially with d). It cannot fit one sphere in its minimal affine dimension, despite the valid Euclidean metric. If sphere is required, the minimum sphere radius squared in the affine span, when it exists, is

    mean(diag B) + (1/4) (H diag B)^T B^+ (H diag B),

where B^+ is the Moore-Penrose inverse. This follows by the least-norm solution for c. At gamma strictly below critical the affine span is full n-1 and the sphere always exists. So the dimension jump can be a genuine marked-degree obstruction, not merely a spectral count.

## Exact checks and connections

Enumerated every 0/1 symmetric adjacency at n=3..6 (33,864 masks). Complete multipartite counts 5,15,52,203 agree with Bell numbers. For each of the 33,589 others, a nonedge with differing rows supplied an exact positive rational Rayleigh direction: x=e_i-e_j, z=e_k-e_i on a distinguishing coordinate, and 4x+sign(x^TAz)z has positive quadratic form. This verifies the combinatorial dichotomy without numerical eigensolver dependence.

Connections: [S470 circle inverse](https://github.com/eliottcassidy2000/each-problem/commit/5c8e188f9e7e255751fa42acf1695d3cc2f6de30) distinguishes physical circle order from unrestricted Euclidean distances; [S453 dyadic twin spectrum](https://github.com/eliottcassidy2000/each-problem/commit/89ea6d8ba28f51f41f7fae4f6b318cdbf87a094e) illustrates the difference between exact spectral recovery and erased coarse degree data; [prior marked Smith boundary](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) likewise retains a named direction forgotten by invariant factors. Hadamard's Euclidean pressure inverse prompted the comparison, but the present construction concerns a different gauge (pairwise threshold flips, not nearest-neighbor pressure). No LRC or unit-distance chromatic theorem follows.
