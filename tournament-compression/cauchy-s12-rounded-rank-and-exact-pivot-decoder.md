# S12: rounded rank-one reconstruction can have full unit rank; an exact pivot chart avoids it

Historical source [kind-pasteur S12](https://github.com/eliottcassidy2000/math/commit/4399aa05203db45fbeb3b119fca3f3426209416b) repairs quantized PCA by sending the actual rounded reconstruction A and residual R=X-A mod256 in separate compressed streams. The mathematical identity X=A+R is correct. We distinguish the rank of the real reconstruction, the integer rank of its rounded image, the exact marked information needed for a genuinely low-rank modular array, and the entropy costs of coding the two streams independently.

## Sharp rank-one to full-rank counterexample

For any n>=1 let
```
L_ij = (3/4)*2^(i-j),  i,j=0,...,n-1.
```
This real matrix is literally the outer product of (2^i) and ((3/4)2^(-j)), so rank one. Round each entry to the nearest integer and clip to [0,255], in the same style as the archived reconstructed-pixel conversion. Above diagonal L_ij<=3/8 rounds to zero; on diagonal it is 3/4 and rounds to one. Below diagonal it may be large or clipped, but the resulting matrix is lower triangular with all diagonal entries one. Therefore it has determinant one, full rank n over Q and every field, and every Smith invariant is one. In particular the rounded reconstruction is invertible over Z/256 for arbitrary n. No special half-integer tie convention matters.

This is a sharp obstruction to inferring low *integer* rank from a real rank-one representation after the source's rounding/clipping, even up to modular unit rank. It does not claim that the particular displayed real matrix is the actual PCA approximation of an integer image under the source SVD algorithm. It explains why a rank tag k alone is not an exact finite reconstruction certificate.

## Exact marked Schur-complement decoder

Work over R=Z/q for any q>=2, in particular the byte ring. Suppose a named r-by-r pivot block P of an h-by-w matrix is invertible in R. Rearrange the named row and column positions to write
```
X = [ P B ]
    [ C D ].
```
Store the marked cross (P,B,C) and the lower-right residual E=D-CP^(-1)B. Decode D=CP^(-1)B+E. This is a bijective chart on matrices with the specified invertible pivot. Under invertible block row/column operations, X becomes diag(P,E); its exact rank or Smith defect is retained in E rather than estimated from a real approximation. If E=0, the matrix factors through R^r and the exact cross suffices: r(h+w-r) scalar entries, including r^2 entries for the common pivot only once. No rounded coefficients are needed.

For a uniform source on matrices over F_p of rank exactly r with a fixed named invertible pivot, the exact number is
```
|GL_r(F_p)| * p^(r(h+w-2r)).
```
This follows because P may be any invertible r-matrix and B,C are independently arbitrary, with D determined. For R=Z/p^e, the analogous chart count is
```
|GL_r(Z/p^e)| * p^(e*r(h+w-2r)),
|GL_r(Z/p^e)| = p^((e-1)r^2) * prod_{i=0}^{r-1}(p^r-p^i),
```
since each invertible mod-p matrix has p^((e-1)r^2) lifts, and all such lifts are invertible. This is an exact full-free-rank pivot chart rather than a claimed classification of all matrices of a given nonunit Smith type. For a fixed pivot value P, the number q^(r(h+w-2r)) gives the corresponding information-theoretic lower bound on any exact representation of the remaining free entries. Named cross reads attain it in q-ary scalar symbols.

A globally adaptive choice of pivot needs to retain its row/column mark. Matrices with no invertible r-block cannot be handled by silently dividing by a nonunit; there one must use the appropriate Smith stages or an explicit fallback. No source-specific compressed-byte advantage is inferred from the determinant algebra.

## Entropy of separate reconstruction and detail

Let X be any finite random image and A=f(X) a deterministic rounded reconstruction or other fixed estimator; R=X-A in the finite pixel group. The pair (A,R) is an injective image of X since X=A+R, and so
```
H(A,R)=H(X),
H(A)+H(R)=H(X)+I(A;R)>=H(X).
```
Thus ideal independent stream coding cannot reduce the true joint entropy below an optimal direct joint code; practical benefits can come from restricted backend modeling, smoother local marginals, reusable predictors, or finite overhead tradeoffs. Equality requires A and R independent. If the reconstruction choice itself uses an uncoded random or adaptive mark not recoverable from the pair, the stream grammar must specify it separately. This is the exact information distinction, not a rejection of useful practical transforms.

The archived assertion verifying reconstruction plus residual is correct. The code still returns compressed lengths rather than a complete typed image file, and its baseline allowance and compressed stream framing are not a universal byte-optimality theorem. The result here is an exact unit-pivot alternative and a rigorous limitation of rounded rank.

## Connections

- [S3 unique prime-divisible maximum](https://github.com/eliottcassidy2000/math/commit/c434670dbc93b1d42d0d1d136932dda1e8c82111): a marked unit/nonunit distinction changes the possible construction. Here invertible pivot status, not only rank, determines whether the cross has a modular inverse.
- [S67 single tightener ineffective at every scale](https://github.com/eliottcassidy2000/math/commit/754c876684b73e6c27f4dc4a1a74b2b1ad419364): a coarse one-factor criterion can leave coupled residual interactions. The real rank-one label here cannot certify the rounded Smith structure.
- [S18h BIBD/Pfaffian cycle analysis](https://github.com/eliottcassidy2000/math/commit/61a2d8f2c59990a7d90871794b4e452c9486c3cf): jointly marked intersection blocks, not only degree counts, enforce exact reconstruction.
- [Lagrange's integral splitting of the boundary lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) distinguishes actual Smith summands from rational spectra. The Schur complement here is an explicit unit-block elimination, preserving the residual stage.
- [Marked integral lattice concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) supplies the correct discipline of preserving named integral stages.

These are exact algebraic and information statements; not an unrestricted tournament extremality, arithmetic geometry, or Collatz proof.
