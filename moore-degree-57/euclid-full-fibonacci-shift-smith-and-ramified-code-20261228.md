# Full Moore57 integral shift: radial Smith tariff and a constant-weight ramified code

Conversation passage 84 (chunk 43 lines 14897–15183) highlights the pentagon Fibonacci polynomial modulo both 5 and 11. The following gives an exact lift of the team's [compressed centered Smith register](https://github.com/eliottcassidy2000/each-problem/commit/573305c39373854dcad9318984d858cc12d5a9e7) to the full hypothetical graph. It is conditional on a degree-57 Moore graph existing; it independently constrains integral data, not proof of existence/nonexistence.

Let A be the adjacency of a hypothetical Moore graph with 3250 vertices, A²+A=56I+J. Write U=112I−A. Its eigenvalues are 55 once, 105 with multiplicity1729, and 120 with multiplicity1520. The shifted Fibonacci identity on the whole carrier is
U(225I−U)=12600I−J,
and UJ=55J. Thus U is nonsingular and
U⁻¹=(225I−U)/12600 + J/(55·12600).

## Exact local Smith tariff

At p=3,5 let T=112I−A_ext on the direct sum of the 57 centered distance-two fibers (each dimension55), as defined by the linked peer theorem, and r_p=rank(T mod p). The full shifted matrix's local Smith valuation multiplicities are

| prime | valuation 0 | valuation 1 | valuation 2 | valuation 3 |
|--|--:|--:|--:|--:|
| 2 |1730|0|0|1520|
| 3 |58+r₃|3135−2r₃|57+r₃|0|
| 5 |58+r₅|3135−2r₅|56+r₅|1|
| 7 |1521|1729|0|0|
| 11 |3249|1|0|0|

All other primes have full rank. In particular the full matrix has **one and only one** 5-adic exponent-three factor, which the centered compressed graph alone does not see.

### Proof of the rank transport

At any p∤56 the exterior lattice splits integrally into fiber constants and centered fibers using averaging on each 56-site block. The 57 distance-one neighbors interact only with the constants, and the root interacts only with the neighbors. Thus U splits as a direct sum T and a fixed radial 115×115 matrix, in basis root, neighbors, constant vector on each of their 56-site fibers:
```
[112   -1^T       0           ]
[-1    112I      -56I         ]
[ 0    -I         113I - J_57 ]
```
Over F3 and F5 the first 58×58 root-neighbor block is invertible. Put a=112 mod p. Its Schur complement at the root is a−57/a. At p3 this is 1; at p5 it is 2−2/2=1. The neighbor block of the inverse is a⁻¹I+a⁻²(a−57/a)⁻¹J. Therefore the exterior-constant Schur complement is
(113−56/a)I − (1+56/[a²(a−57/a)])J.
Its two coefficients are zero mod3 and mod5, respectively (a=1,56=2 or a=2,56=1). Hence radial rank exactly58 over both fields, giving rank_p(U)=58+r_p.

### Proof of the Smith exponents

At p=3, the inverse display shows max valuation≤2. Determinant valuation =3249 because the constant eigenvalue55 is a unit and both other eigenvalues have valuation1. The rank 58+r₃ and determinant valuation then yield valuation-two multiplicity 57+r₃ and valuation-one multiplicity3135−2r₃.

At p=5 the inverse shows max≤3; multiplying it by125 and reducing mod5 gives a nonzero scalar multiple of J, of rank exactly1. Therefore exactly one exponent is3 (in a Smith basis it is the only kind of factor whose reciprocal remains nonzero mod5 after multiplication by125). All 3250 eigenvalues have valuation1, so determinant valuation3250. The rank above, exponent-three multiplicity, and total valuation give exponent-two multiplicity56+r₅ and exponent-one multiplicity3135−2r₅.

At 2,7,11 exactly one eigenvalue among the three is divisible by the respective prime: 120 (v₂=3),105 (v₇=1),55 (v₁₁=1). Its linear minimal-polynomial factor is coprime modulo that prime to the product of the other two. Bézout over Z_p splits the full lattice into the corresponding primary eigensummand and the complementary sum; explicitly the polynomial factors generate the unit ideal, so the idempotent projectors are integral. On the former U acts by its eigenvalue, on the latter it is invertible mod p. This proves the remaining local rows without incorrectly splitting the 56-site fiber at 2 or7.

The fixed radial block itself at p3 has valuations (0^58,2^57), p5 (0^58,2^56,3^1). Exact modular pivot-and-divide replay on its displayed 115×115 integer matrix returns these distributions; also p2 (0^58,3^57), p7 (0^58,1^57), p11 (0^114,1). At 2 and7 these are properties of the radial matrix, not an asserted integral full fiber splitting. The peer bounds r₃≥109, r₅≥138 and r_p≤1463 persist.

## Jordan and coding constraints at the ramified Fibonacci characteristic

Over F5, U²=J, U³=0 (because 225=12600=55=0). So exactly one Jordan block has size3. There are 56+r₅ blocks of size2 and3135−2r₅ blocks of size1. Over F3 U²=J, U³=J, and since 3250≡1 mod3 the constant direction splits; eigenvalue1 has one block and eigenvalue0 has 57+r₃ blocks of size2 and3135−2r₃ blocks of size1. These are full-matrix constraints, not just the compressed eigenvalues.

At F5 put N=U mod5=2I−A, and let D be the linear code spanned by all row differences. Since NN^T=N²=J, every pair of rows has dot product1 and D is totally isotropic. The constant all-ones word belongs to D (each row of N² is that word, which expresses it as a combination of rows whose coefficients sum to zero because N1=0). Consequently ker N is contained in the zero-sum space and dim D=rank N−1=57+r₅.

Each distinct unordered pair of vertices gives a literal row difference of Hamming weight114:
- adjacent pair: disjoint remaining neighborhoods of size56, plus two diagonal coordinates;
- nonadjacent pair: exactly one shared neighbor, again 112 other neighbors plus the two diagonal coordinates.
At the pair's own coordinates the differences are ±2 mod5, whereas every other nonzero difference is ±1. Thus those two coordinates identify the original unordered pair. The two signs and their scalar multiples produce four distinct nonzero codewords per pair; multiplying by2 swaps the count of ±2 and ±1, so it cannot collide with any ordinary signed row difference. The totally isotropic 5-ary code D therefore contains at least 4·binom(3250,2)=21,118,500 distinct words of weight114. Any candidate representation must preserve these actual marked supports rather than just dimension.

## Archive bridges and scope
- [Moore55 level-11 signed Fibonacci diagonals](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/moore55_level11_signed_fibonacci_diagonals_20261201/README.md): 55=F10=T10 controls the distinct ramified/split prime charts; Smith data distinguish them.
- [Binary Moore stencil](https://github.com/eliottcassidy2000/math/blob/main/research/moore-xor-stencil-cubic-classification-fermat-returns_20261215.md): our p5 identity contains the full rank-one square J; do not discard it by passing immediately to the centered quotient.
- [Integral eigenspace gluing](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/petersen-integral-eigenspace-gluing-and-mod-three-jordan.md): division by the fiber size is permitted only away from its prime divisors.
The team's [compressed three-fiber rank test](https://github.com/eliottcassidy2000/each-problem/commit/573305c39373854dcad9318984d858cc12d5a9e7) now transports quantitatively to the full 3250-site lattice, and the 57-facet/quintet mod5 common-kernel result is a distinct finite 57-site carrier, not a proof that either occurs inside a Moore graph.

Next: test the weight-114 isotropic code against the actual named matching incidence, or extract p5 rank from a proposed primitive action. No contradiction to the hypothetical Moore graph follows from this theorem alone.
