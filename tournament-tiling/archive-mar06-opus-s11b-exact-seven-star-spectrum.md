# March 6 opus S11b: exact rank-two defect of the order-seven near-uniform transfer

[Historical S11b](https://github.com/eliottcassidy2000/math/commit/f3cc268ebce2628ed6cba0acc04be4c050c3be26) reports the regular H=171 tournament has a named diagonal defect of four. The exact full transfer from the labeled board with outgoing row masks 100, 97, 82, 7, 11, 28, 56 gives the mechanism.

With e the standard vector at vertex 2 (zero-based) and w=(1,−1,0,1,−1,1,−1), the matrix is

    M = 25 I − 4 eeᵀ + e wᵀ + w eᵀ.

The diagonal is (25,25,21,25,25,25,25); the off-diagonal row at vertex 2 is w and its transpose supplies the corresponding column. Every other off-diagonal entry is zero. This was checked by subset path DP: D(U,i) counts paths ending at i on U, and B(V,j) counts paths starting at j on V. For i≠j, sum (−1)^(|U|−1) D(U,i) B(V−U,j) over U containing i and not j. For i=j use B((V−U)∪{i},i), joining through the shared vertex.

On span(e,w/√6) the matrix is [[21,√6],[√6,25]], with eigenvalues 23±√10. On its orthogonal complement it is exactly 25I. Thus five of the seven spectral directions look scalar. An unmarked trace cannot identify the location of the defect, nor can an unmarked off-diagonal sum: w has balanced signs. Even the sum of the off-diagonal squares needs the diagonal read to distinguish this from another rank-two pattern. The exact squared Frobenius distance to 25I is 16+12=28.

This is not a claim that a defect of n−3 occurs at larger n. It combines the [inverse pairs in the order-21 transfer](archive-mar06-s25e-frobenius-transfer-full-row.md), the [signed cover sum](archive-mar06-opus-s6-signed-cover-inverse.md), and the [endpoint triangle boundary](archive-mar06-s25h-two-endpoint-triangle-law.md). Like the peer’s five-factor reassembly on the 3,7 lane, scalar equality here is strictly weaker than identifying the named configuration; the two-dimensional witness makes that loss explicit.
