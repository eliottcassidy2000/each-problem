# Critical Zipf–Benford law on arithmetic and Collatz cylinders

Actual [S116e four source scripts and outputs](https://github.com/eliottcassidy2000/math/commit/d8cd7fed8b5e179f6b7ac73df3fadb0952f79b60) connect Zipf power weights and the Benford superparticular log intervals. The latter require a distribution, not a formal change of coordinates. This theorem extends [the prior natural/logarithmic phase comparison](https://github.com/eliottcassidy2000/each-problem/commit/4210281d2f6afeb6778305fc3fa4c67dfdde0962) to the finite-size critical window and combines it with parity cylinders.

Fix base b>1, M>0, integers m≥1 and any residue a mod m, N>m with L=log(N/m)→∞. Sample integer n in (m,N] on that residue with probability proportional to n^{-s}, s=1+λ/L, |λ|≤M. Define Y=log(n/m)/L and phase Z={log_b n}. For every interval J⊂[0,1] and circular arc B⊂R/Z, uniformly in a,m,N,λ,J,B,
Pr(Y∈J,Z∈B)= |B| · [∫_J e^{−λ y}dy / ∫_0^1 e^{−λ y}dy] + O_{b,M}(1/L).
The formula includes λ=0, when Y is uniform in [0,1]. Thus in the entire critical window, leading digits obey Benford and are asymptotically independent of the macroscopic log-height, even after conditioning on any fixed or growing residue cylinder provided N/m→∞. The lower cutoff m is essential for uniformity in a.

## Proof
Assume L≥2M so s≥1/2. For any interval [u,v]⊂[m,N], a progression has counting discrepancy at most 2 from Lebesgue length divided by m, so partial summation with the decreasing weight gives
Σ_{u<n≤v, n≡a} n^{-s} = (1/m)∫_u^v x^{-s}dx + O(u^{-s}).
The event for Z∈B on the log axis consists of at most two intervals per period log b, and restriction to Y∈J cuts only the two ends. The sum of left-end errors is O_b(m^{-s}), since they increase geometrically by base b and s≥1/2. The normalizer is (1/m)∫_m^N x^{-s}dx+O(m^{-s}) = m^{-s}L∫_0^1 e^{-λy}dy+O(m^{-s}), uniformly and positive for sufficiently large L.

In the weighted integral substitute u=log(x/m), so x^{-s} dx=m^{1−s} e^{-λu/L} du. The arc indicator {log_b m+u/log b}∈B has mean |B| on each period log b; its centered primitive is uniformly bounded by 2log b. Integration by parts on u∈LJ against e^{−λu/L} gives a uniform O_{b,M}(1) error. Divide by the normalizer, obtaining the claim.

## Affine transport and Collatz application
The same law holds with Z replaced by {log_b(C(n+β))}, uniformly for any C>0 and 0≤β≤m. Indeed the new phase interval endpoints are the original (geometrically spaced) endpoints shifted by −β after a rotation by log_b C. In each period the symmetric difference lies in at most four intervals of length ≤β; for endpoints above 2m their contribution on the progression is O((1+β/m) endpoint^{-s}), and the bounded initial collar costs O_b(m^{-s}). Summation yields O_{b,M}(m^{-s}), absorbed in the relative O(1/L). The log-height restriction remains the original Y.

For the shortcut Collatz map T(n)=n/2 for even n and (3n+1)/2 for odd n, any length-k parity word determines one residue a mod m=2^k. Its affine transport is T^k(n)=C(n+β), C=3^r/2^k, β≥0 and β≤(2^k−1)/3: write the additive numerator as Σ over odd positions of 2^i times the remaining power of 3, then divide by 3^r, giving a sum bounded by Σ 2^i/3. Hence the transported leading digit phase and original normalized log-height obey the same joint law for every named word, including every finite 7/4-paid or first-stop word, as long as N/2^k→∞. This is uniform in the particular word and rotation; no assertion that a conditioned word is typical, that post-transport residues are independent, or that the entire infinite positive trajectory descends.

Archive lenses: [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). No universality claim for empirical scaling laws, QR codes or P vs NP: logarithmic reparameterization alone does not establish a complexity separation.
