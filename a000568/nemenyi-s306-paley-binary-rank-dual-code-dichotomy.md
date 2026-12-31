# S306: exact Paley binary rank dichotomy and extended Type II code

[Actual S306](https://github.com/eliottcassidy2000/math/commit/0b5692a0f412a4f75e2951e6a131c4a757be5ff2) connects Paley 7/23 to the simplex and dual Golay codes. The specific parity-check interpretation is correct, but the adjacency ROW code is the larger odd-like QR code, and not all Paley primes share the same binary chart. The distinction is entirely controlled by the quadratic character of 2.

Let p≡3 mod4 be an odd prime. A is the actual 0/1 adjacency matrix of the Paley tournament, with diagonal zero and A_ij=1 iff j−i is a nonzero quadratic residue. All binary computations below are over F_2.

**Theorem.**
- p≡7 mod8: rank A=(p+1)/2, rank(A+I)=(p−1)/2. If C=rowspan A, then C^⊥ is exactly the even-weight subcode of C, and rowspan(A+I) is its coordinate reversal equivalent. C^⊥ is doubly even. Extend C by one overall parity bit: the resulting length p+1 code is doubly-even self-dual.
- p≡3 mod8: A is invertible and rowspan A is the entire F_2^p; A+I has rank p−1 and its row code is the even-weight subspace. Thus no nontrivial binary parity-check code arises from A in this branch.

## Cyclic spectral proof
Identify a row with f(X)=Σ_(a∈QR)X^a in F_2[X]/(X^p−1); shifts generate its cyclic ideal. The polynomial X^p−1 is separable because p is odd. At X=1, f(1)=(p−1)/2=1 in F_2. At a nontrivial pth root ζ in an algebraic closure, f(ζ)+g(ζ)=1, with g summing the nonresidues. Since multiplying exponents by 2 gives the Frobenius square:
- If 2 is a square, f(ζ)^2=f(ζ). Its value is 0 or 1. Multiplication by a fixed nonresidue interchanges f,g, so among the p−1 roots exactly half have each value. Therefore A and A+I have the ranks stated.
- If 2 is a nonsquare, f(ζ)^2=g(ζ)=1+f(ζ); the roots of u²+u+1 are neither 0 nor1. So A has no zero eigenvalue and A+I has only the zero at X=1.

The Legendre criterion (2/p)=(-1)^((p²−1)/8) gives the two branches.

## Literal integral signs versus the parity-check code
In the first branch A²=A and A^t=J+I+A because a tournament has exactly one arc per pair. Every row and column of A sums to 1 in F_2, and 1 is in C (sum all rows). The orthogonal complement of C consists of the row vectors annihilated by A^t, hence is rowspan(I+A^t) by idempotence. But I+A^t=A+J, whose rows are sums of rows in C and are all even (each has weight (p+1)/2). Their rank is (p−1)/2; since C contains odd words, they are precisely the even-weight subcode of C. Transposing A+I is coordinate reversal x↦−x, up to row permutation, hence A+I's row code is equivalent to C^⊥ but not literally assumed equal to it.

C^⊥ is self-orthogonal since contained in C. Each row of A+J has weight (p+1)/2 divisible by 4 when p≡7 mod8. Two words of weight divisible by4 and even intersection have sum of weight divisible by4; therefore the entire subcode is doubly even. Write any c∈C uniquely as e+ε1, e∈C^⊥, ε∈F_2. The extended vector (c,ε) has dot product zero with every other extended vector: original dot is εε' since 1·1=p=1. So the extension, of dimension (p+1)/2, is self-dual. If ε=0 its weight is divisible by4; otherwise weight p−wt(e)+1 also is. This proves Type II without relying on an unmarked tournament-fibre analogy. When p≡3 mod8, A+I has even rows and rank p−1, so it generates exactly the even-weight subspace.

## Small named code check
Exhaustive binary row-space enumeration gives:
|p| rank A | min wt(A) | rank(A+I) | min wt(A+I) |
|---:|---:|---:|---:|---:|
|3|3|1|2|2|
|7|4|3|3|4|
|11|11|1|10|2|
|19|19|1|18|2|
|23|12|7|11|8|

For p=7, A is a parity-check matrix for a [7,3,4] code (the simplex, dual Hamming); its ROW code is [7,4,3]. For p=23 these are the [23,11,8] dual Golay QR code and the [23,12,7] QR code respectively. The enumeration of minimal weights is exact (up to 4096 vectors for p=23); the p=19 minima follow from the full/even-space theorem. The Type II extension has length 8 or24 at these two primes. No claim that the tournament isomorphism class's Hamming fibre equals either linear code.

Three archive lenses: [S306 actual coding observation](https://github.com/eliottcassidy2000/math/commit/0b5692a0f412a4f75e2951e6a131c4a757be5ff2), [split/ramified/inert classes](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1), [marked modular occupancy](https://github.com/eliottcassidy2000/math/commit/ea81c64e80d9e9a5d7d9a0952f03bb1b27da5b0e). Compare [linear-distance DRT orbit codes](https://github.com/eliottcassidy2000/each-problem/commit/f78b7bea9ccf6aaee3e5a9e757bd6a99996e4b03), which use the real common Gram matrix and have a different length and code operation.
