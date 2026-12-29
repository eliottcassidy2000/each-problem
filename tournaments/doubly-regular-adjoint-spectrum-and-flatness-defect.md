# Transfer 1131 — DRT adjoint spectrum and integer flatness fence
Source https://github.com/eliottcassidy2000/math/commit/4fd7e4a75aa0500c6bc9ac457b837b1965cf845a (S96).

Let B be the skew adjacency of an odd-order tournament, n=2m+1. Its rank is n−1: any principal even-order submatrix has determinant odd, since modulo 2 it is J+I, invertible in even order (J²=0 in F₂, so (I+J)²=I). If regular, ker B=span(1). In that case flat nonzero spectral magnitudes imply B²=−nI+J: trace B²=−n(n−1) fixes common magnitude √n and the kernel projection is J/n. Conversely this equation is exactly the doubly regular condition. Also minimal polynomial degree 3 iff flat among regular tournaments. Cartan commutation [B,J]=0 merely says regular, NOT doubly regular; maximal H is not established by these equivalences.

For a DRT, over C the natural representation of so(2m+1) has eigenweights 0 once, ±i√n each m times. The adjoint representation is Λ² of the natural one, with eigenvalues sums of distinct basis weights. Its exact multiplicities:
- 0: m² (one positive paired with one negative);
- +i√n and −i√n: m each (zero paired with ±);
- +2i√n and −2i√n: C(m,2) each.
Hence the real Lie centralizer dimension is m²=(n−1)²/4, exactly 9 at n=7, 25 at n=11, 81 at n=19. The compact centralizer is isomorphic to U(m) (the nonzero orthogonal block is a complex structure, the 1-dimensional kernel is fixed in SO). This resolves S96's incomplete formula.

The exact squared spectral flatness debt for any regular B is
D=||B²+nI−J||_F²=tr(B⁴)−n²(n−1).
Indeed B1=0 and diagonal norms are fixed. For i≠j let c_ij count common outneighbors; regularity makes common inneighbor count equal c_ij, so (B²)ij=n−2−4c_ij. Thus D=sum_{i≠j}(n−3−4c_ij)². At n≡3 mod4 this is exactly 16 times the sum of squared common-neighbor deviations from (n−3)/4; at n≡1 mod4 all off-diagonal errors have magnitude at least 2, giving D≥4n(n−1). Equality iff common outneighbor counts all belong to the two integers nearest (n−3)/4. This is an exact near-DRT condition, independently of H; it is attained at n=5, not claiming all n≡1 mod4 attain it. The spectral kurtosis bound is therefore tr B⁴/[n²(n−1)²]≥(n+4)/(n(n−1)) on the latter rail. The non-DRT n=9 case has a literal positive debt; correlations cannot turn Cartan regularity into Hamilton extremality.
