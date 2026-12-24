# S257: exact positivity threshold for every square-sum seam count

Pass 163/5413, 2026-12-24. Source [S257 square-path ports and first negative seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session257_permutohedron_squares_20261111/gram/PROOF.md), sections1–3 and open gate2/5. That source finds an actual four-port matching counterexample to positivity for the connected-cycle observer. We extend it to every seam count and identify exactly which nonnegative loop weight repairs positivity, on real induced square-sum blocks as well as on arbitrary pairing profiles. No claim of general square-sum Hamiltonicity or Chan–Pak coverage.

## 1. All matchings on one small induced square-sum block

For r>=1 take the arithmetic vertices

    {2r²-i, 2r²+i : i=1,...,r}.

All are positive and distinct. Every distinct pair sum lies between 4r²−(2r−1) and 4r²+(2r−1). The neighboring squares (2r−1)² and (2r+1)² lie strictly outside that interval. Thus a pair sum is a square precisely when the two offsets cancel. The induced square-sum graph is exactly r disjoint edges, with maximum arithmetic label 2r²+r. This is a quadratic-height extension of the archived four-port square block.

Injectively label all 2r vertices by named seam ports. Every perfect matching of the port set is realized by a relabelling of this SAME arithmetic graph. The external seam edges still need not be square sums, just as in S257; port names are not arithmetic labels.

When two such blocks are glued at all 2r equal port names, their union has a unique spanning 2-regular subgraph, which after contracting seam edges is exactly the alternating union of the two matchings (allowing two parallel edges between equal matched pairs). Let c(M,N) be its number of components, 1<=c<=r. The connected-cycle observer is 1[c=1].

It is indefinite for EVERY r>=2: take the bipartite matchings of left/right r-sets given by the identity and a single r-cycle respectively. Their union is connected across all ports, but each diagonal union has r cycles. The principal matrix is [[0,1],[1,0]]. For r=1 it is the single positive two-seam pairing. Thus there is no upper seam cutoff after which positivity returns.

## 2. The exact positive loop deformation

For a real t>=0 define

    K_t(M,N) = t^c(M,N),

with 0^c=0 since c>=1. For 2r ports:

    K_t is positive semidefinite
       iff t is a nonnegative integer OR t>=r−1.

    K_t is positive definite iff t>r−1.

In particular, the positive interval starts at r−1, not at some exponential number of colors. The integer exceptional points below it are singular. Both directions hold on literal induced square-sum blocks from Section1, not merely a formal pairing space.

### Sufficiency: an exact positive feature expansion

For each j=1,...,r let B_j be the zero-one matrix whose rows are perfect matchings and columns are partitions of the 2r named ports into j nonempty blocks. Entry1 means every edge of the matching lies within one partition block. A partition compatible with both M and N is exactly a partition of their c alternating components into j nonempty groups. Therefore

    (B_j B_j^t)(M,N) = S(c(M,N),j),

where S is the Stirling number of the second kind. The elementary falling-factorial identity t^c=sum_j S(c,j)(t)_j gives an exact decomposition

    K_t = sum_(j=1)^r (t)_j B_j B_j^t.

All coefficients are nonnegative when t>=r−1. They are also nonnegative at nonnegative integer t: above its integral value they vanish. Every summand is a genuine Gram matrix. For j=r, only equal matchings are compatible with a partition into r blocks, since every block must contain at least one complete pair. Thus B_r B_r^t=I. If t>r−1, its coefficient (t)_r is positive, proving positive definiteness.

For integer t this is also the direct color feature: assign t colors to named ports, constant on each matching edge. The inner product counts colorings constant on the alternating components, namely t^c. This is a real equality of finite feature spaces, not just a symbolic continuation to fractional palettes.

### Necessity: a small signed physical bank

Suppose t lies strictly between integers k and k+1, with 0<=k<r−1. Set s=k+2<=r. Fix r−s matched pairs, and vary only the remaining 2s ports in bipartite matchings M_sigma indexed by permutations sigma of s letters. The cycle number of M_sigma,M_tau is r−s plus the number of cycles in sigma^(-1)tau. The sign vector v_sigma=sgn(sigma) has exact eigenvalue

    t^(r−s) sum_(pi in S_s) sgn(pi) t^#cycles(pi)
       = t^(r−s)(t)_s.

Indeed start at s=1 and insert the new letter either as a fixed point (multiplier t) or after one of the s−1 previous letters (each toggles sign while preserving cycle count). This proves the signed cycle polynomial (t)_s by induction. For t in (k,k+1), precisely its last factor t−k−1 is negative, and all others are positive. Therefore the principal physical bank has a negative quadratic direction. It needs only s! different port renamings, at most (floor(t)+2)!, regardless of the total r; the rest of the block is frozen.

For integer 1<=t=d<r, take s=d+1. The same nonzero sign vector has zero quadratic form; the full matrix is already PSD by the feature decomposition, so the extended vector is in its kernel. At t=0 the matrix is zero. This proves the exact strictness criterion as well.

## 3. Transfer to general actual path-cover seam sectors

In a general pair of port-labelled undirected graphs G,H, require all selected 2r seam edges and no other seam edges in the spanning 2-regular graph. Removing the seams leaves path pieces pairing the selected port endpoints inside each half, and possibly closed internal components. Let f_G(M;t) be the sum of t^d over spanning half-configurations with pairing M and d closed internal cycles; every selected endpoint has internal degree1, other vertices internal degree2. No artificial endpoints or dummy seam ports are inserted.

Gluing two configurations yields c(M,N)+d_G+d_H total cycles. Thus the loop-weighted count is exactly

    L_t(G,H)= sum_(M,N) f_G(M;t) K_t(M,N) f_H(N;t).

If internal closed cycles are disallowed, simply use the unweighted number of path covers per matching for f. The matrix on any collection of actual sources is PSD whenever K_t is PSD, and the matching graphs in Section1 show the same condition is necessary for the universal statement. When t=1 all matchings are invisible (rank1 on matching blocks); at t>r−1 the whole pairing vector is faithfully represented as a positive Gram space. For the ordinary connected Hamiltonian-cycle count, with internal cycles absent, take [t^1] of the polynomial instead. That operation is NOT positivity preserving; Section1 supplies the counterexample at every r>=2. Nothing here changes which individual cycles are Hamiltonian.

This locates exactly the information-theoretic price for replacing a connectedness test by a positive palette-weighted kernel: positivity is bought by counting ALL loop covers with known weight, not by a legal graph operation that forces connectedness. In particular, integer t=0 or1 is cheap but unfaithful.

## 4. Literal controls and archival dictionary

For r=1..4, all 11,260 ordered pairs of perfect matchings verified the exact B_j Gram features: enumerate partitions of the r edges of M into blocks, lift to named ports, count those compatible with N, and compare with partitions of the alternating components. The sign polynomial was checked at half-integer points through s=7 (21 exact integer-cleared evaluations). In the explicit square embedding for all r=1..100, checked 5,050 intended square edges and 666,600 nonedges, no exceptions. Proofs are all-order and do not rely on the census.

Three archive connections: S257 named endpoint Gram and four-seam negative matrix, THM-4510 primitive reflection carriers versus induced matching carriers, S256 physical cyclic Gram and Stirling Newton inversion. In S257 the weighted permutohedral map forgets endpoint labels; here the set-partition features retain precisely their joint loop classes, so the same Stirling transform changes what is observable. Parmenides' S335–337 simultaneous circuit splitting uses actual permutation cycle lengths; our signed bipartite bank uses the SAME cycle count but measures its signed polynomial to certify impossibility of a positive kernel. This is a complementary exact map, not an unrestricted physical seam-permutation implementation.

Open: smallest faithful palette implementation for restricted physical seam hosts, exact ranks at integer weights for those hosts, and any implication for square-sum Hamiltonicity. No global conjecture solved.
