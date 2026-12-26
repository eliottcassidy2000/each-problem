# At eight vertices the frozen mode sees the Hamilton cube: exact rank 317

Transfer 854/5413, index590. The [S90dx final broadcast](https://github.com/eliottcassidy2000/math/commit/504e6967c58b3a193a15f88493c0163fde558be8) asserted that the zero mode is orthogonal to all powers of Hamilton count, and used that as an explanation of an absent count. Its n=5 observation is correct under the stationary normalization because the frozen degree is odd and H is converse-even; [the preceding transfer](https://github.com/eliottcassidy2000/each-problem/commit/8bf754dcf067544eefa356e33002bd5945c3265b) explains the normalization and disproves the flat-eigenvector extrapolation. This packet tests the general frozen-mode assertion itself.

## Result

For n=8, let H count directed Hamilton paths, B=28P be the integer multiplicity adjacency of the one-arc flip quotient, and E_0 be the stationary-orthogonal projector onto ker B. There are 6880 ordinary classes and 320 distinct H values. Then
```
E_0 1 = E_0 H = E_0 H^2 = 0,
(E_0 H^3)(transitive) = -13644075/32.
```
In fact the cubic projection is nonzero at every one of the 6880 classes. The H-only observation space (functions constant on each H fiber) projects to *exactly 317* independent frozen directions. Its kernel under E_0 consists precisely of quadratic polynomials in H, evaluated on this finite class set. The frozen eigenspace has dimension 1027, so its invisible subspace under **all** functions of H has dimension exactly 710, not 1027.

Proof of the first three zeros: each named path indicator is a product of n-1 affine arc forms in the Boolean cube. Reversing all arcs preserves H, so only even Fourier grades occur, and H has degree at most 6 at n=8. Squaring cannot exceed degree 12. The zero eigenvalue of P is precisely Walsh grade 14. Thus the cubic is the first possible power to detect it. At all smaller orders with a nontrivial zero eigenvalue (4,5), the zero grade is odd and all powers of H are converse-even. Consequently n=8 is the first ordinary order at which the archived universal zero-mode blindness fails.

## Exact projection and class construction

The raw class matrix counts every flip, including self-loops and repeated target classes. From the labeled cube, the spectrum is contained in {28-2j : j=0,...,28}; its restriction to invariant functions is diagonalizable over Q, whether or not each listed grade occurs. Therefore
```
C E_0 = product over j=0..28, j!=14 of (B-(28-2j)I),
C=2^28*(14!)^2=2040124083669367620517232640000.
```
No floating eigenvector normalization occurs. Apply the entire product to H^3 using arbitrary-precision integers. The transitive coordinate is
```
-869862687715347719278395654144000000
```
which divided by C gives the claimed rational. Each coordinate of the resulting vector is nonzero and its image under B vanishes exactly. At the first canonical mask 2301055 (H=175) the normalized coordinate is 1721937/16. The transitive mask in the increasing-score canonical scheme is 268435455.

Generate all classes inductively by adjoining a single vertex to each smaller class in every possible orientation against the existing vertices. Canonicalize by partitioning vertices by outdegree in increasing order, then refining each group by the vector of out-neighbor counts to the ordered current groups, sorting these vectors lexicographically within each group. Repeat until no split. Minimize the lexicographically numeric arc bit mask over all permutations *within* the final groups, using that canonical group order. This is invariant under isomorphism, and equal masks imply actual isomorphism. It is exhaustive because every tournament has a vertex deletion. Counts at n=1,...,8: 1,1,2,4,12,56,456,6880. Arc masks use bit 1 for a higher-index-to-lower-index arc, indexed by pairs i<j in lexicographic order. Sort the 6880 representative masks numerically. Build 192,640 literal transitions by flipping each of the 28 bits and canonicalizing. Hamilton counts are computed by the subset/end-vertex path DP (initialize singleton paths to one and extend by each outgoing arc to an unused vertex).

Replay the projection by the following integer algorithm, with optional modular reduction:
```
project(v):
  for j=0..28 excluding 14:
    u[i] = sum(v[row[i][k]] for k=0..27) - (28-2*j)*v[i]
    v = u
  return v
```

## Exact observable rank

There are 320 distinct H, ranging from 1 to 661. Their named indicator functions form a basis of the H-only space. The three independent functions 1,H,H^2 lie in its projection kernel, so the rank is at most 317. For the lower bound compute the integer matrix C E_0 evaluated on each of the 320 indicators, modulo prime 1000003 (larger than all prime factors of C). Retain the 640 rows at indices floor(i*6880/640), i=0,...,639, in the sorted representative order. The full row bank is not necessary. In increasing H-value column order, ordinary modular Gaussian elimination gives 317 pivots, skipping exactly the last three columns (H=657,659,661). Thus a rank-317 minor survives modulo that prime, giving the rational lower bound and closing equality; it is not a floating-rank estimate. The projection of the 320 columns used 1,726,054,400 neighbor additions. In the implemented loop, each u-coordinate uses exactly 28 neighbor terms; over 28 factors and 6880 rows the count is 320*28*6880*28. All intermediate modular integers fit exactly in JavaScript Number (multiplication of two residues is below 10^12).

The frozen eigenspace dimension follows from the signed Burnside grade count. For a vertex cycle partition lambda, let z_lambda be the usual centralizer size. Between vertex cycles of lengths a,b, there are gcd(a,b) positive edge orbits of length lcm(a,b). Within a cycle of length a, there are floor((a-1)/2) positive length-a orbits and, for even a, a negative orbit of length a/2. An edge orbit of length l and sign s contributes (1+s*t^l) to the graded trace. Averaging these products with weights 1/z_lambda yields the rank at each degree. At n=8 the full row is
```
1,0,1,1,5,6,26,44,115,197,390,562,825,941,1027,917,755,504,310,154,66,24,6,2,1,0,0,0,0
```
and sums to 6880. This is the same exact trace mechanism as [the negative-edge signed-component transfer](https://github.com/eliottcassidy2000/each-problem/commit/ef44a8a2775ad5d12b1ffc03e9fd919d3eefd013). Since E_0 is self-adjoint for stationary weights, the orthogonal complement of the 317-dimensional image inside its 1027-dimensional range is exactly the zero eigenfunctions orthogonal to all H-polynomials. This gives 710. Since grade 14 is even, the same frozen subspace and H projection are unchanged on the converse-merged quotient.

## Archive lenses and limit

- [Carousel sheet exact p-adic precision](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/carousel-hamilton-sheet-exact-padic-precision.md) treats residue precision and real uniqueness separately. Here a nonvanishing minor modulo a prime supplies a rigorous rational lower rank.
- [Scalar H=1 physical-source theorem](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/session198/pair-obstructions/PROOF.md) pins the transitive read; the cubic projector at precisely this unique H=1 class is nonzero.
- [Modular spectral moment positivity and inversion](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session28_modular_spectral_20261022/EXPLORATION.md) motivates separating exact integral evaluation from a numerical spectrum.
- [Lagrange's unbalanced two-cell obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798317833654509) likewise separates admissible spectral grade from a physically realized binary observer. Here the frozen directions are not all blind, but they do not yield a proof of the Hamilton count spectrum either.

The archived claim fails at the first even frozen grade. The exact 317 is a finite rank, not a conjectural general formula for n=9 and beyond; the next test is whether the H-polynomial kernel remains precisely the low-degree forced kernel whenever the zero grade is even and the zero eigenspace is larger than the H-value bank.
