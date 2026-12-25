# Closed formula for every odd-perspective return of a balanced bundle

Source: [two-perspective zeta](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_two_perspective_zeta_20261202/README.md). Transfer 666/7425, base1899.

Restrict to a bundle (a,b) between two distinct paired owners, degree d=a+b>=2. On each sheet-sign two-dimensional class space D=dI and adjacency is offdiagonal weight d (even) or a−b (odd); each dart sign has d paired line orbits. The source Ihara determinant gives
 det(I-uK_-)= (1-u²)^(d−2)[(1+(d−1)u²)²−(a−b)²u²].
For a balanced bundle a=b>=1 this specializes to the product of (1-u²)^(d−2) and (1+(d−1)u²)². Hence for every m>=1,
 tr(K_-^(2m)) = 2(d−2)+4(−(d−1))^m,
 tr(K_-^(2m−1))=0.
This follows directly from the roots: ±1 each multiplicity d−2 and ±i sqrt(d−1) each multiplicity two (over C). For 4+4, m=1 gives −16 as inherited; m=2 gives 208, m=3 gives −1360. Thus every even moment detects the balanced physical bundle erased by the one-step odd adjacency, except accidental zero values (none for d>=2). The even factor similarly uses d instead of a−b. If d is known the u² coefficient of the odd determinant recovers (a−b)² and the unordered split exactly; if d>=2 unknown, degree 2d gives d because leading coefficient (d−1)² is nonzero. Hence this isolated bundle full odd determinant reconstructs the split up to sheet switch, whereas a zero operator alone does not. Lagrange's moving Fourier observer records a different log mark; the common lesson is retaining transport before averaging. No general metagraph reconstruction or Chan–Pak result.
