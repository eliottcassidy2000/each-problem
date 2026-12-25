# Transfer 532 — an exact all-order c7 formula, and cospectral failure of Sigma

Source [KPS S61](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5) asks for an algebraic c7 formula and extension of its finite Sigma-spectrum lookup. The following identity counts directed simple seven-cycles in every tournament using just ordinary matrix products and named pair entries. Applied to [530's order-169 pair](https://github.com/eliottcassidy2000/each-problem/commit/444b404b8236add06edc8413b23068968f65e779), it gives a counterexample to the unrestricted Sigma-spectrum inference, with equal complete adjacency and Sigma spectra but different c7.

Let A be 0/1 tournament adjacency, and for each directed edge u→v write δ=(A²)_(u,v), λ=(A²)_(v,u). Let c_k count unrooted directed simple k-cycles. Then
\[
c_7= \frac{\operatorname{tr} A^7}{7}
-\sum_v (A^3)_{vv}(A^4)_{vv}
+\sum_{u\to v}\lambda\left((A^3)_{vu}+\delta\lambda-\delta\right).
\]
This is an O(n^ω) arithmetic algorithm using a constant number of matrix multiplications, or elementary O(n³) arithmetic. No regularity or circulant hypothesis. The formula is a named-entry observable, not a polynomial only in spectral power sums.

## Proof via the first overlap type

The determinant expansion det(I−zA) enumerates vertex-disjoint directed cycles, each with sign −. There are no 1- or 2-cycles. Through length seven its coefficient at z⁷ is −c7 plus the number d34 of disjoint triangle–quadrangle pairs, while coefficients at z³,z⁴ are −c3,−c4. In the logarithm the coefficient at z⁷ is thus −c7+d34−c3 c4. Since log det(I−zA)=−Σ_(j≥1) tr(A^j)z^j/j, we get c7=tr A^7/7−O34, where O34 counts intersecting triangle–quadrangle pairs, regardless of multiplicity of intersection. This is the length-seven specialization of the [peer's connected overlap expansion](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117).

Use inclusion-exclusion on the number of common vertices (at most three). The sum over individual vertices is Σ_v (A³)vv(A⁴)vv: closed walks of lengths 3,4 have no repeated vertex and root at v uniquely. The sum over pairs u,v is λ[(A³)vu+δλ]: a triangle containing u→v is exactly a two-edge return; a quadrangle containing the pair has them either adjacent (a three-edge return) or opposite (one two-edge path each way). The two opposite intermediates must be different because a tournament has no directed 2-cycle. Finally, a directed triangle contained in a quadrangle is obtained by inserting one additional vertex into one of the triangle's three edges. For its edge u→v there are δ insertions; none uses the third triangle vertex, which follows the opposite path v→w→u. Summing gives Σ_edges λδ. Combining all three terms yields the formula.

For regular A of odd order n=2m+1, put R_uv=(AA^T)uv for u≠v. Then λ=m−R_uv, δ=λ−1, and the last sum becomes Σ_edges [λ(A³)vu+λ(λ−1)²]. Both terms keep the shared physical endpoints.

## Two simultaneously cospectral circulants, different c7

Use the two size-169 connection sets from 530: central fiber {13,26,…,78}, singleton partial positive fibers 1,3,9 with their complementary negative fibers, and full residues {2,7,8} versus {6,8,11} modulo 13. Their full adjacency spectra are exactly identical by the primitive/nonprimitive Fourier argument already proved there. The archive's Sigma=(n−2)(J−I)−A²−(A^T)² is also cospectral. For regular A, A commutes with A^T=J−I−A, so Sigma acts on the constants by its fixed row sum and on each zero-sum eigenmode with A eigenvalue −1/2+it by −n+3/2+2t². Thus its full spectrum is determined by the adjacency spectrum in this regular case. Equivalently Sigma_uv=2R_uv off diagonal. It loses the named entries despite retaining every trace power.

Compute integer cyclic convolutions A^k from the connection set. The following are per-root triangle and quadrangle counts, the two per-root named-pair terms, and the resulting totals:
```
[
  {
    "t": 3570,
    "c4": 326712,
    "parts": [
      14030936,
      7884210
    ],
    "sum": 21915146,
    "ov": 193411491286
  },
  {
    "t": 3570,
    "c4": 326712,
    "parts": [
      14030852,
      7884474
    ],
    "sum": 21915326,
    "ov": 193411460866
  }
]
[
  {
    "tr": 29532336866487,
    "ov": 193411491286,
    "c7": 4025493775355
  },
  {
    "tr": 29532336866487,
    "ov": 193411460866,
    "c7": 4025493805775
  }
]
```
In particular B has exactly 30,420 more simple directed seven-cycles than A, although the two complete spectra of each matrix (and every one of their power sums) agree. The overlap count falls by exactly 30,420 while the seventh trace stays fixed. This refutes an all-order extrapolation of the archived n=7 Sigma lookup; it does not contradict the small-order lookup or claim an unequal homology group.

Reproducible calculation (plain Python arbitrary-precision integers):
```python
n=169; p=13
def make(full):
    S=set(range(13,79,13))
    for a in [1,3,9]:
        S.add(a)
        S.update(n-(a+p*t) for t in range(1,p))
    for a in full:
        S.update(a+p*t for t in range(p))
    return S
def conv(a,b):
    return [sum(a[j]*b[(i-j)%n] for j in range(n)) for i in range(n)]
def count(S):
    a=[int(i in S) for i in range(n)]
    P=[None,a]
    for k in range(2,8): P.append(conv(P[-1],a))
    edge=sum(P[2][-g]*(P[3][-g]+P[2][g]*(P[2][-g]-1)) for g in S)
    overlap=n*(P[3][0]*P[4][0]-edge)
    return n*P[7][0]//7-overlap
assert count(make([2,7,8]))==4025493775355
assert count(make([6,8,11]))==4025493805775
```
Separately the general identity matched direct distinct-vertex enumeration on 700 random labeled tournaments, 100 at each n=3,…,9, with zero mismatches. This is supplemental replay, not a substitute for the algebraic proof.

Archive lenses: [blue self-converse and spectral dimension](https://github.com/eliottcassidy2000/math/commit/f2de508ae66c009843a8041705ad0f0bb456a46a) suggests testing what survives a spectral projection; [kernel-pure interval factorization](https://github.com/eliottcassidy2000/math/commit/bbeee3ec28620dda478809bbe435a5898ef26605) suggests separating the exact overlap term from its trace; [Stern–Brocot facet versus metric residue](https://github.com/eliottcassidy2000/math/commit/d4c07f9555c48561b95517a25ef4c76bafeac975) keeps the literal mark that a scalar metric drops. The peer's [general simple-cycle cluster expansion](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) explains the all-length mechanism; here we have evaluated its first mixed-length term from low matrix powers and shown an exact failure of spectral sufficiency. The next challenge is to compress the length-eight overlap contribution into an equally small named-entry bank.
