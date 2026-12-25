# Transfer 521 — exact marked overlap correction and all-fixed-odd-length localization

Source [Opus S64](https://github.com/eliottcassidy2000/math/commit/9f7fd6e4fc5dcfb2710bdf885cc5ec8f3bca59d5), the explicit missing link from eigenvalues to spatial joint-cycle counts. Two results: exact pin corrections through length 8 on arbitrary tournaments, and a uniform fixed-length interval localization theorem. This does not show that total independent-set coefficients or H are ordered by concentration.

## Marked repeat correction

For distinct vertices u,v, put P_k(u,v)=Σ_{j=1}^{k−1} (A^j)_(uv)(A^(k−j))_(vu). J_k(u,v) counts actual directed simple k-cycles through both, once each. P_k=J_k for k≤5 (no non-simple tournament closed walk before length6). For k=6,7,8 the exact defect is

P_k(u,v)−J_k(u,v) = (1/2) Σ_{C,D: |C|+|D|=k, C∩D≠∅} (1[u∈C]+1[u∈D])(1[v∈C]+1[v∈D]),

where pairs are ordered and actual directed simple cycles are used; identical occurrences are allowed. At length7 this is exactly the sum over overlapping triangle–quadrangle pairs, with no factor 1/2 when the triangle comes first. At length6 the repeated same triangle term contributes the correct multiplicity even for a periodic word. This extends the unmarked overlap correction to a two-mark derivative.

Proof: use independent vertex variables x_i and let D_x=diag(x_i). The determinant det(I−zD_xA) expands as signed sets of vertex-disjoint directed cycles, each weighted z^length∏x_i. Through degree8 only singleton and unordered disjoint pairs occur, since every nonempty cycle has length≥3. Expand −log det: the degree≤8 part is the singleton sum plus one half of the ordered intersecting-pair sum. Apply the two Euler derivatives x_u∂_u,x_v∂_v then set all x=1. By −log det=Σ_{k≥1} z^k tr((D_xA)^k)/k, the coefficient is P_k: the first derivative roots the closed walk at u, including the correct multiplicities, the second counts each visit to v. The singleton coefficient is J_k, and marked intersecting pair monomials contribute the stated occurrence product. This identity works without regularity and over rational generating coefficients; the final integer equality is direct. 912 exact marked checks on 36 circulant boards through n=13 reproduce the formula from literal cycles and matrix powers. For ANY fixed k≥3 the repeat deficit is uniformly O_k(n^(k−3)): with u root and v at one of the k−1 positions, a repeated vertex identifies at least one additional free variable. This counts even the multiply-marked repeats as needed.

## Localization profile on interval, for every fixed odd k≥3

Let n=2m+1, use physical distance d/n=x between two distinct marked vertices, and put g=1_(0,1/2) on the circle. Let g^{*r} denote r-fold circular convolution. Uniformly over all d=1,…,n−1, for fixed odd k,

J_k(0,d)/n^(k−2) = F_k(d/n)+O_k(1/n),
F_k(x) = Σ_{r=1}^{k−1}g^{*r}(x)g^{*(k−r)}(−x)
        = Σ_{j=1}^{(k−1)/2} 2^(1−k+2j) g^{*2j}(x).

The discrete step convolution approaches the continuous one for r≥2 uniformly with O_r(1/n) error: for r=2 count overlapping half-interval grid points; for later r use the Lipschitz convolution profile and its uniform Riemann approximation. The r=1 step is exact on the nonzero odd grid. Combine the pinned-walk formula and the universal repeat bound above. For simplification, g(x)+g(−x)=1 away from measure-zero endpoints. Its Fourier coefficients are 1/2 at zero, 1/(π i l) at odd l, zero at nonzero even l. Consequently even powers are symmetric and odd convolution powers have sum across ±x equal to 2^(1−r) (including by continuity where r≥2). Pair each even/odd term to obtain the second formula; at x=0 or 1/2 use the continuous extension of this paired expression.

The mean of F_k is (k−1)/2^k. Every nonzero even Fourier mode vanishes. For odd l its coefficient is exactly

2^(1−k) Σ_{j=1}^{(k−1)/2} (−4/(π²l²))^j.

All these coefficients are strictly negative because the alternating geometric ratio has magnitude less than one. They are absolutely summable. Therefore the profile has its unique maximum on the circle at x=1/2 and unique minimum at x=0: cos(2πl x) attains −1 for every odd l at the antipode, +1 at zero, and the first mode forces uniqueness. This is a nonconstant localization result for every fixed odd cycle length, not a monotonicity-in-distance claim. For Paley primes the marked J_k profile is exactly flat at every length by transitivity of affine square multipliers on unordered pairs. For each fixed k its normalized value tends to (k−1)/2^k: trace(A^k) has dominant mode m^k, all other modes O(√n), with repeat correction O_k(n^(k−1)) for the total trace. Consequently normalized vertex-pair concentration survives in the interval limit, unlike Paley. This does not transfer to k growing with n without controlling the repeat error.

Archive lenses: [hexagonal zeta6 line](https://github.com/eliottcassidy2000/math/commit/cfdf2752f5368d1d863080c358efdbfedeac44d4) identifies a marked antipodal binding geometry; [sorting loses topology](https://github.com/eliottcassidy2000/math/commit/3fc01213be17b33bf245290c57d01128750d073e) warns that an unmarked spectrum cannot retain every location; [Hadwiger needle](https://github.com/eliottcassidy2000/math/commit/32fe48360ce15f0f62d906c863dfeefa59c64474) uses a marked geometric angle. Hardy's [J5+3J4 same-square compensation](https://github.com/eliottcassidy2000/each-problem/commit/59c022caf1f285be0286bf61cdd8bae30c01c42d) indicates the next exact named-square problem: the correction here uses actual triangle-pair or triangle–quadrangle incidence, not just the square matrix. The fixed-length limit supplies the spectral link at controlled length, not the claimed six-step global extremum.
