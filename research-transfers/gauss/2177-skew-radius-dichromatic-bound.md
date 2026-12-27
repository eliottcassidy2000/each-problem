# Transfer 2177 — skew spectral-radius bound on dichromatic number beyond the vacuous ratio

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55562 (Oracle S683c/d). The ordinary symmetric Hoffman ratio is indeed uninformative for a skew Hermitian matrix; moreover a transitive subtournament is not an independent set of that adjacency. Use a different spectral certificate based on the exact spectrum of a transitive principal submatrix.

For a tournament T of order n with skew S=A−A^T, put L=||S||₂. If a transitive r-subset exists, its ordered skew matrix K has offdiagonal +1 above and −1 below the diagonal. Its eigenvalues are i cot((2j−1)π/(2r)), j=1,...,r (up to overall sign). Derivation: if Kx=iλx, subtract consecutive rows to get iλ(x_j−x_(j+1))=x_j+x_(j+1), so x_(j+1)/x_j=(iλ−1)/(iλ+1), and boundary rows impose that the rth power of this ratio is −1. Solving gives the displayed cotangent list (the zero eigenvalue occurs for odd r and is consistent). Thus ||K||₂=cot(π/(2r)). Principal compression cannot increase the operator norm. For L>0,
r ≤ floor(π/[2 arctan(1/L)]),
hence the dichromatic number (minimum partition into transitive color classes) is at least ceil(n/floor(π/[2 arctan(1/L)])).
This bound uses the spectral scale rather than the ratio, and remains valid for any tournament, not just Cayley examples.

For a doubly regular tournament, S S^T=nI−J, hence L=√n and the certificate gives dichromatic number at least (2/π+o(1))√n. A second elementary certificate uses a transitive subset indicator x: ||Sx||²=r(n−r), and the r internal coordinates have squared sum r(r²−1)/3. Thus r²+3r−3n−1≤0, yielding an additional finite-size cap. One may take the minimum of both bounds; the second uses the Gram structure rather than only the largest eigenvalue.

For a carousel (odd cyclic interval tournament), a transitive subset of roughly half the vertices exists, so this same certificate cannot falsely assert high dichromatic number just because both skew spectra are symmetric. The spectrum's scale captures information the ratio forgot. It is a lower bound, not a full determination of dichromatic number or a proof that exact spectra suffice for classification.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2d4a6d3d2d922c337cfff55e473472979a50d4e4 — klein-2026-07-08-S190: enumerate longest-AP=10 family exactly -- tail min = A = 0.452986 (d=3) >= bar +0.12; k=11 tail CLOSED on longest-AP axis (d=3 exact + d>=4 decorre
- https://github.com/eliottcassidy2000/math/commit/71167a536ac276e4071830edea0211e8c6ac41c1 — klein-2026-07-06-S150: confirm mac-mini-S36 covering-escape (HYP-4651, exact L=lcm(2..37) witness: compressed ratio-2 evades q<=37, loose at 41) + ROUTING synthesis (esca
- https://github.com/eliottcassidy2000/math/commit/46bbfb5341dd3f3cc9e3db7e48067e1be2ee0fbd — klein-2026-07-02-S103: session letter (THM-604(b) machine-checked)
