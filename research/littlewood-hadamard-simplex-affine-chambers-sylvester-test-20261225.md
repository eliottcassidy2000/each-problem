# Hadamard simplex complement: the signed chamber complex, and a one-coefficient Sylvester test

Transfer 595/5413, reconciled index 331. Source: [Opus S71j](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa). The archive observed the tetrahedron's four corner pieces, and extrapolated the number of unused cube vertices to larger Hadamard dimensions. The following is an exact replacement for the *facet-sign subdivision* (not a minimum triangulation).

## Theorem 1. Full chamber criterion

Let H be a real Hadamard matrix of order N, normalized to have first column and first row +1. Remove the first column; its N rows are vertices of a regular simplex in [-1,1]^(N-1). Write lambda_i for barycentric coordinates, so sum lambda_i=1 and the physical coordinate x_j=sum_i H_ij lambda_i, j>0. Let S be the set of strictly negative barycentric coordinates and P its complement. The full-dimensional open chamber with this sign pattern and all cube coordinates strictly between -1 and 1 exists iff **P sees both signs in every nonconstant column**.

Necessity: x_j=1-2 sum_{i:H_ij=-1}lambda_i, so each of the two half-column masses must be strictly positive. A half-column containing no positive coordinate cannot meet this condition. Sufficiency: first give equal positive mass to P and zero to S. Each column then has both positive half-masses; perturb by giving every member of S the same sufficiently small negative mass and rescaling the positives to sum to one. Strict inequalities persist. Every feasible open sign region is convex and full-dimensional, so this is a count of actual chambers. Their closures cover the cube: the complement of the finite hyperplanes and cube boundary is dense. S=empty is the simplex interior.

Consequently the allowed negative sets are exactly those containing none of the 2(N-1) half-columns as a subset. All these minimal forbidden sets have size N/2. They are distinct by column orthogonality. No smaller support detects a forbidden mask. The number of chambers is not the number of unused cube vertices. Indeed N=8 has 149 chambers (148 outside the simplex), whereas the cube has 120 unused vertices. These are *convex polytopes*, not claimed corner simplices. The volume ratio in the unit cube is N^(N/2)/(2^(N-1)(N-1)!), by the augmented determinant; this corrects the archive's numerical continuation that inadvertently kept edge length sqrt(2) fixed.

## Theorem 2. First nonuniversal coefficient

Let a_r count forbidden negative r-sets and L be the number of unordered triples of distinct nonconstant columns whose pointwise product is constant. For N>=4 (hence N divisible by 4):
- a_r=0 for r<N/2.
- For N/2<=r<3N/4, a_r=2(N-1) binom(N/2,r-N/2).
- At r=3N/4,
  a_r=2(N-1) binom(N/2,N/4) - 4 binom(N-1,2) + 4L.

Proof: two different half-columns from the same column have union N. Two from different columns have intersection N/4 by balance and orthogonality; their union is 3N/4. Thus no upper-cone overlaps until exactly this rung. At the rung, there are 4 binom(N-1,2) unordered pair incidences. To compute the correction, let K be the complement of such a union, a size-N/4 quadrant defined by two columns a,b and two signs. If K is contained in t half-columns (each from a distinct nonconstant column), Bessel's identity for its indicator in the orthogonal column basis gives (1+t)|K|^2/N<=|K|, hence t<=3. A third column c is constant on K iff a*b*c is constant: use 1_K=(1+s a)(1+t b)/4, take its inner product with c, and note the first three terms vanish. Thus each closed triple gives four distinct quadrants with exactly three containing half-columns. A union hit three times was over-subtracted by one after the pair correction, so restore 4L. No fourfold correction occurs.

In particular L<=(N-1)(N-2)/6, since each unordered nonconstant column pair has at most one nonconstant product column up to sign. Equality iff the normalized column set is closed under entrywise multiplication (the first row removes sign ambiguity). It is then a finite elementary abelian 2-group, N=2^k. The rows give N distinct characters, hence all characters: this is exactly the Sylvester character table up to permutations. Therefore, **among Hadamard matrices of order 2^k the single chamber coefficient at 3N/4 recognizes Sylvester equivalence**. No spectrum or whole deck needed. For N=12, L=0: another column orthogonal to 1,a,b,ab would have zero sum separately in each quadrant of odd size 3, impossible. This does not resolve Hadamard existence at other orders.

## Theorem 3. Sylvester / affine matroid correspondence

Index rows and columns by F_2^k and use H_ij=(-1)^(i dot j). Every half-column is an affine hyperplane. Thus P sees both signs exactly when it affinely spans F_2^k. The negative sets are exactly the independent sets of the dual of the affine binary matroid: the primal full rank is k+1, and the dual rank formula is r*(S)=|S|-(k+1)+r(P). Hence the largest negative set has size N-k-1, and there are N|GL(k,2)|/(k+1)! such sets, by counting ordered affine bases. The chamber generating polynomial is a literal independence polynomial of this dual matroid, not the independent-set polynomial of a tournament's odd-cycle graph.

For each positive size p>=1, the number of spanning p-sets is
sum_{d=0}^k 2^(k-d) [k choose d]_2 (-1)^(k-d) 2^binom(k-d,2) binom(2^d,p).
Indeed each nonempty set has a unique affine span, and the interval above a specified d-flat in the affine-flat poset is a linear subspace lattice; its Mobius value is the standard (-1)^r 2^binom(r,2), obtained from the Gaussian binomial theorem. Sum over p replacing the ordinary binomial by (2^(2^d)-1) for the total. The count is 2^N-2(N-1)2^(N/2)+O(N^2 2^(N/4)) by the first two Bonferroni bounds on nonspanning sets. In particular the number of chambers grows like twice the number of cube vertices, not one per unused vertex.

The graph of neighboring open chambers is the one-bit graph on the allowed negative sets. For one-bit neighbors put the changed barycentric coordinate to zero, using the spanning positive support of the larger negative set, then perturb across this interior facet. Conversely a shared codimension-one facet changes just one sign. It is an isometric partial cube: delete S\T first, then add T\S (all intermediate sets legal). Not median for k>=3: choose one affine hyperplane D and three distinct points a,b,c of D. D\{a}, D\{b}, D\{c} are individually legal; their coordinate majority D is not. For k=2 it is a four-leaf star, median. This gives a precise 3->7 transition of the cubical chamber system.

## Archive audit and lenses

- The source's projective count (1+q+...+q^(k-1)) holds for prime power q by partitioning the nonzero vectors into lines. It counts a weighted flag, not an orientation coloring of tournaments. The character of a cyclic regular representation is dimension k at the identity and zero at nonidentity; evaluating a grading polynomial at a root of unity is not the same as identifying every Walsh degree with a character. Neither this count nor the simplex gap proves a Hamilton obstruction. Transfer 594 already realizes all higher Baer cyclotomic rungs.
- [Signature simplex and Fano line code](https://github.com/eliottcassidy2000/math/blob/1465c1b526a25333f47f9ae2825af3aad44bce77/01-canon/theorems/THM-4911-the-signature-simplex-of-a-tournament-equicentric-equilateral-skew-hadamard-and-the-fano-line-code.md) provides the tournament simplex carrier; our test starts once a regular Hadamard simplex is embedded, rather than asserting all tournament signatures are Hadamard.
- [Gold32 partial cube not median](https://github.com/eliottcassidy2000/math/blob/1465c1b526a25333f47f9ae2825af3aad44bce77/research/euler-gold32-bridge-register-partial-cube-not-median.md): the obstruction here is not a cyclic comparison but a full forbidden hyperplane.
- [Tournament cube Zeckendorf Ferrers packing](https://github.com/eliottcassidy2000/math/blob/1465c1b526a25333f47f9ae2825af3aad44bce77/05-knowledge/results/tournament_cube_zeckendorf_ferrers_packing_20261209.md): the five pieces of the 3-cube are the exact k=2 case, not a general unused-vertex rule. Its interpolation partition and our facet chambers coincide in that case; higher-dimensional sign walls are a new register.
- Supporting search across each-problem, abstract-structures, numerology and translations found related but no direct match for affine-spanning negative barycentric chambers. The [affine cube all-field distance-four construction](https://github.com/eliottcassidy2000/math/blob/1465c1b526a25333f47f9ae2825af3aad44bce77/research/shannon-all-dimension-optimal-integral-distance-four-affine-cube.md) is a particularly useful peer parallel: affine rank certifies the geometry here, with no claim of all-prime integral rank.

## Exact replay

Enumerate all negative masks, accepting those containing no half-column. Sylvester N=2,4,8,16 plus Paley order 12 (verify row orthogonality). Histograms by size, trailing zeros removed:
- N=2, L=0: [1,0,0], total 1, one-bit edges 0.
- N=4, L=1: [1,4,0,0,0], total 5, one-bit edges 4.
- N=8, L=7: [1,8,28,56,56,0,0,0,0], total 149, one-bit edges 456.
- N=16, L=35: [1,16,120,560,1820,4368,8008,11440,12840,11200,7168,2688,0,0,0,0,0], total 60229, one-bit edges 463952.
- N=12, L=0: [1,12,66,220,495,792,902,660,165,0,0,0,0], total 3313, one-bit edges 18096.
69,908 masks tested in total; exact first-overlap coefficient checked at N=4,8,12,16. Replay pseudocode:

```
H = [[(-1)**popcount(i&j) for j in range(N)] for i in range(N)]
walls = [sum(1<<i for i in range(N) if H[i][j]==s)
         for j in range(1,N) for s in [-1,1]]
hist = [0]*(N+1)
for m in range(2**N):
    if not any(m&w==w for w in walls):
        hist[m.bit_count()] += 1
```
For Paley12 use indices 0..11, row/column 0 all +1, interior diagonal -1, off-diagonal +1 iff j-i is a nonzero square mod 11. No external solver was used.

Next: can skew-Hadamard tournament signatures, with their marked converse involution, be separated by the first nonuniversal chamber coefficient or by an analogous coefficient of the positive-support deletion complex? This is a finite geometry theorem, not a proof of a general open problem.
