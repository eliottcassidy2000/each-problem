# The forward-edge Fourier contrast at every odd prime root
This extends the [filed cubic-root theorem](https://github.com/eliottcassidy2000/each-problem/commit/9e3d57360e3cea68e470cc999569609db4c136a8). Let p be an odd prime, d=p−1, ζ a primitive p-th root and π=ζ−1. Normalize v_π(π)=1. For the forward-edge polynomial F_T of tournaments on n vertices, the exact minimum of v_π(F_T(ζ)) is
`n−max_{1≤m≤n, m≡n (mod 2)} [(m mod d)+d·v_p(m+1)]`.
Dividing by d and rounding down gives the strongest guaranteed rational-prime power. This is divisibility of a Fourier contrast, not equidistribution.

## The Eulerian atom and a literal sharp witness
For the Eulerian polynomial E_m of a transitive order and q=m+1, take the m-th derivative at zero of Σ_(a=1..p) ζ^a exp(at)/(1−exp(pt)), grouping the positive integers by their residue modulo p. The poles cancel because Σζ^a=0. The Bernoulli-polynomial generating function and the ordinary Eulerian identity give
`ζ E_m(ζ)/(1−ζ)^q = − Σ_(a=1..p) ζ^a p^q B_q(a/p)/(pq)`.
By the [von Staudt–Clausen denominator theorem](https://dlmf.nist.gov/24.10#E1), p^j B_j≡0 mod p for j≥1 and odd p, including j=1 separately. Thus the numerator sum is congruent to Σζ^a a^q mod p. Expand ζ=1+π; the coefficient of π^j is Σ a^q binom(a,j). For j up to the least nonnegative j₀≡−q mod d, this is a finite-field power sum with first nonzero coefficient −1/j₀!, at j₀. Because j₀<d=v_π(p), the discarded terms are harmless. Consequently v_π(E_m(ζ))=d(floor(m/d)−v_p(m+1)).

A packing with h odd cycles and m atoms contributes 2^h(1−ζ)^(n−m)E_m(ζ) by the [Worpitzky packing identity](https://github.com/eliottcassidy2000/each-problem/commit/a2882374a477cdaeb1269e69ccb15fbaf5ec1fec). It therefore contributes at valuation n−R(m), where R(m)=(m mod d)+d·v_p(m+1). Let m be the largest maximizer. If m=n, the transitive board attains the bound. Otherwise use the transitive board with just one arc reversed over a contiguous interval of size n−m+1. Every cycle uses the exceptional arc. The unique cycle using the entire interval contributes at the minimum valuation; shorter cycles and the empty packing have strictly larger atom count and strictly larger valuation. This proves sharpness on actual tournaments, not just on the span of packing vectors.

## Exact eventual threshold for every k
Let N_p(k) be the first order beyond which p^k universally divides the trace for all orders, including that first order. Write q=m+1=p^a λ with p∤λ. A particular m can cause failure only for eligible orders n=m,m+2,… strictly less than dk+R(m). Since the latter boundary has the same parity as m, its last failing order is dk+R(m)−2, and it exists iff
`p^a λ ≤ d(k+a),   λ≥1,   p∤λ,   p^a λ≥2.`
Indeed the inequality m≤dk+R(m)−2 rearranges to q+1≤d(k+a)+(λ−1 mod d). For λ not a multiple of d write λ=hd+j with 1≤j≤d−1; for multiples take j=d. This makes the right side d(k+a)+j−1. The largest admissible q under this latter bound is determined by the same inequality q≤d(k+a): q≡j mod d, and there is no integer congruent to j in (d(k+a),d(k+a)+j−2]. Thus the two bounds are equivalent. Taking the latest failure yields
`N_p(k)=dk−1+max [da+((λ−1) mod d)]`
over the above finite domain. To evaluate, take the largest a with p^a≤d(k+a), then the largest attainable residue. These dominate all smaller a. At a=0 use q≥2. For 1≤k≤p−1 the largest a is 1 and the largest available λ is k, giving maximum d+k−1. At k=p the largest a is 2 because p²≤d(p+2) for p≥3; only λ=1 is available, giving maximum 2d. These combine as N_p(k)=(k+1)p−3 for 1≤k≤p.

Exact independent Eulerian evaluation: for each p∈{3,5,7,11,13,17,19} and m≤125, form Eulerian coefficients by the integer recurrence, reduce to powers ζ⁰,…,ζ^(p−2), substitute ζ=1+π, and read the minimum d·v_p(coefficient)+degree. All 875 values agreed. The threshold formula was also checked against the parity-specific running maximum at p=3,5,7,11 through k=p+4.
