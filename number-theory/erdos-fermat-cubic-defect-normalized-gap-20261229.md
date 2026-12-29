# Fermat cubic-defect gap without a multiplication-cell census

Using the [three-floor primality defect](https://github.com/eliottcassidy2000/each-problem/commit/c24157dec909ef24586ce4a9c32d3c0bbef48df7), let D=2Z11−Z3, where Z11 counts pairs of nonzero residues with product zero and Z3 nonzero residues with cube zero. For N=prod p^e, valuation summation and CRT give
\[
D/N=2\prod_{p^e\parallel N}(1+e(1-1/p))-4+3/N-\prod_{p^e\parallel N}p^{-\lceil e/3\rceil}.
\]
Indeed counting all product-zero pairs at p^e gives p^e+e(p−1)p^{e−1}; exclude the 2N−1 pairs with a zero coordinate after tensoring. The cube-zero count including zero is prod p^{e−ceil(e/3)}. No multiplication-cell enumeration.

For F_j=2^{2^j}+1, j≥2, any prime p dividing F_j has ord_p(2)=2^{j+1}. Thus p≡1 mod 8, 2 is a square mod p, and the order divides (p−1)/2. Hence p≥L=2^{j+2}+1. A composite Fermat number cannot be a prime power: an even exponent would make it a square, impossible since F_j is one more than a square; an odd exponent e>1 gives p^e−1=(p−1)(1+p+...+p^{e−1}) with an odd factor >1, impossible for a power of two. Consequently every composite F_j has at least two distinct prime factors.

Thus the product in the first term is ≥(2−1/L)^2, while the last product is ≤L^−2. Every composite F_j satisfies
\[
D/F_j\ge4-8/L+1/L^2+3/F_j.
\]
At a prime F_j the defect is exactly zero. This gives a normalized gap tending to four using only the sparse factor-order chart, not a proof that any new F_j is composite. For squarefree semiprimes D=4phi(N), making the limiting constant sharp along hypothetical growing semiprimes. The missing step is a factor-independent estimate ruling out the zero branch, not a finer numerical count of the positive branch.
