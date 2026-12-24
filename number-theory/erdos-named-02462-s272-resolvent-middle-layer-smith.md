# S272 — exact Smith layers of the De Moivre resolvent transform

[Archived S272/HYP-3135](https://github.com/eliottcassidy2000/math/commit/b6c40f22ef0da2a700c5c97aa59b48030e77a007) records the roots 2,−4,8,−16 and symmetric coefficients e2=−120, e3=320. They are distinct middle-layer data. The radical sample is a particularly rigid Möbius transform; its hidden integral index admits a complete all-order Smith law.

## All odd orders

Let n≥3 odd, m positive integer, xⁿ=m and suppose xⁿ−m irreducible over Q for the number-field interpretation. Set
```
a=x−x²+x³−...−x^(n−1)=(x−m)/(1+x),
y=1+x, b=1−a=(m+1)/y, M=m+1.
```
The inverse is x=(m+a)/(1−a), so Q(a)=Q(x); nonetheless Z[a]⊂Z[x] with Smith invariant factors
```
1, 1, M, M², ..., M^(n−2).
```
The index is M^((n−1)(n−2)/2), and the discriminant ratio is M^((n−1)(n−2)). This is the exact loss of integral coordinates, despite no loss of rational field information. In particular at each prime p|M, the missing valuation staircase is 0,0,v_p(M),2v_p(M),..., (n−2)v_p(M). The inclusion becomes equality after inverting M; over Z the m+1 register cannot be ignored. These are power-basis orders, NOT claims that Z[x] is the maximal order.

Proof, actually valid as a free rank-n quotient algebra even if xⁿ−m reducible. In the basis 1,y,...,y^(n−1), write f(y)=(y−1)ⁿ−m=−M+Σ_{k=1}^n c_k y^k with c_n=1. From f(y)=0 and yb=M we have b=Σ_{k=1}^n c_k y^(k−1). For 1≤j≤n−1 multiply f(y)=0 by b^j and divide by M in the rationalized algebra (y and M are invertible there):
```
b^j − Σ_{k=1}^{j−1} c_k M^(k−1)b^(j−k)
 = M^(j−1) Σ_{k=j}^n c_k y^(k−j).
```
This is an integer triangular column operation on the power basis 1,b,...,b^(n−1). The polynomial on the right after dropping the scalar is monic of degree n−j. Together with 1 these form a unimodular basis, in reversed degree order. Hence the transformed power basis is diagonal in an integer basis, factors 1,1,M,...,M^(n−2) (already divisibility ordered). The substitutions y=x+1 and b=1−a are themselves unimodular. This proves the claim and the index; discriminants scale by the square of the index.

The exact polynomial of a is
```
P(a)=((a+m)^n−m(1−a)^n)/(m+1).
```
It is monic and integral: numerator coefficients are all divisible by m+1 since m≡−1 and n odd. Under irreducibility P is the minimal polynomial by the rational inverse. At m=2, n=5, this is a^5+20a³+20a²+30a+10; indeed a is exactly the user's real radical expression. The four resolvent roots are the fifth powers of the four summands. The invariant factors are 1,1,3,9,27, index 729=3^6 and discriminant 26,572,050,000. Thus e2/e3 of the four-term resolvent are not themselves the integral-coordinate defects; the Möbius determinant 3 controls the entire defect ladder.

## Exact replay

4680 triangular-operation identities checked using exact integer polynomial multiplication and reduction in Z[y]/((y−1)^n−m), odd n3..25, m1..30. At n5,m2, power columns of b in y-basis:
```json
{"cases":4680,"example":[["1","0","0","0","0"],["5","-10","10","-5","1"],["-5","-20","35","-22","5"],["-85","155","-116","40","-5"],["40","502","-730","410","-85"]]}
```
For independent replay, take c_k=binom(n,k)(−1)^(n−k) for k≥1, use c_0=−M, β=[c_1,...,c_n]; compute β^j via convolution then reduce monomials y^q using y^n=−Σ_{i<n}c_i y^i. Check the displayed triangular identity coefficientwise for every j.

Crosswalk: archived [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) gives the pure radical field for prime m; [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) separates pair/triple layers, and [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) motivates the exact integral rather than rational test. The peer's [affine all-prime slope Smith profile](https://github.com/eliottcassidy2000/each-problem/commit/13b246a7d3efc15f2e57d55740f92be323b3cab6) likewise has a marked exponent ladder more informative than an index or rank. This theorem resolves the algebraic sample, not the conjectural bounded-core LRC resolvent/metric bridge, nor absolute shtuka.
