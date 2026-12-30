# S28 transfer: oriented graph Burnside correction and a logarithmically drifting converse layer

Source https://github.com/eliottcassidy2000/math/commit/955f0f4d7c1b39162f87f848e79435865dfcd339. The archived A001174 discrepancy concerned even-cycle diameters. The corrected ordinary formula is known (Harary–Palmer, as indexed by https://oeis.org/A001174); we give the direct marked proof and extend it to converse classes, where the dominant fixed-vertex count grows logarithmically instead of remaining at parity size.

An oriented graph has three possible states for each unordered pair: absent or one of two orientations. Let λ be a partition of n, z_λ=∏ l^{m_l} m_l!, with parts l_i representing permutation cycles. Its ordinary fixed-board exponent is
    E(λ)=Σ_i floor((l_i−1)/2)+Σ_{i<j} gcd(l_i,l_j).
Cross-cycle pair orbits have no endpoint interchange. Within a cycle of even length the antipodal unordered pair orbit returns with reversed endpoints, hence only absence survives; this removes exactly one freely oriented orbit for each even part. Every other pair orbit has three independent choices. Thus the ordinary count is Σ_λ 3^{E(λ)}/z_λ.

For the converse operation τ, the marked anti-fixed exponent is
    A(λ)=Σ_{i:l_i even}[l_i/2−1+1[l_i≡2 mod4]]
         +Σ_{i<j: at least one l_i,l_j even} gcd(l_i,l_j).
Proof: after one full pair-orbit length L, composition with converse reverses orientation L times; an antipodal orbit also reverses endpoints once. Thus a non-apical pair orbit is freely oriented iff L even, and an antipodal orbit of a cycle of length l is free iff l/2 odd. All forbidden pair orbits still allow the absent state, in contrast to tournaments. Consequently S(n)=Σ 3^{A(λ)}/z_λ is the exact number of self-converse unlabeled oriented graphs (twisted Burnside); the number of converse-merged classes is (ordinary+S(n))/2. For n=8 the corrected ordinary count is 575016219, S=265759, merged=287640989; at n=9 ordinary415939243032, S=10454008, merged207974848520. Exact integer enumeration through n=12 matches the known ordinary values. No OEIS submission is involved.

## Involution approximation is relatively exact to exponential error

Write the even parts as 2a_i, i=1,…,e, and let their sum be 2M. Let f=n−2M be the total size of the odd parts, which number o. Define defects t=M−e and d=f−o. Splitting each even part into 2-cycles and each odd part into fixed points gives the involution partition λ*=2^M 1^f. Its exponent is M²+Mf=M(n−M).

The actual anti exponent is ≤M(n−M)−M(t+d). To see this, even/even terms are bounded above by eM: within a part 2a the freely oriented orbit count is ≤a, and between parts 2a,2b the gcd≤a+b; summed, the latter inequality gives (e−1)M. Cross even/odd contribution from each odd part l is at most M, since gcd(2a,l)≤a for odd l. No odd/odd contribution exists. Combine eM+oM=M(n−M)−M(t+d). In particular every noninvolution has a defect u=t+d≥1.

The factorial ratio z_{λ*}/z_λ is at most (2n)^{2u}. Indeed splitting one even part of length2a into a copies of 2 increases z by at most (2n)^a, and a≤2(a−1) for a≥2; splitting one odd l≥3 into l fixed points increases z by at most n^l≤n^{2(l−1)}. The number of partitions with a fixed M and fixed u is at most n^{2u} (merge two parts at a time from λ* in u steps and count all ordered choices, even though many are inadmissible). For M≥n/4, sum over u≥1: relative to the corresponding involution weight B_M, the noninvolution total is at most
    Σ_u ((2n)^4 3^{-n/4})^u=O(n⁴ 3^{-n/4}).
This bound is uniform across M so may be summed against B_M. When M<n/4, even the involution exponent is ≤3n²/16; all such terms together are ≤p(n)3^{3n²/16}. A single term M=floor(n/2) has exponent floor(n²/4) and denominator ≤n!, so their ratio to it is exp(−(log3)n²/16+O(n log n)). Thus
    S(n)=(1+O(n⁴ 3^{-n/4})) Σ_{M=0}^{floor(n/2)} 3^{M(n−M)}/(2^M M! (n−2M)!).
This is a relative estimate, not an exact integer truncation (compare S26 absolute pruning obstruction).

## The dominant layer has logarithmically many fixed sites

Write n=2m+ε, ε∈{0,1}; put M=m−j, so f=ε+2j. Relative to j=0, the involution weight is
    R_j = 2^j (m)_j ε! / (ε+2j)! · 3^{-j(j+ε)}.
Its exact consecutive ratio is
    R_{j+1}/R_j = 2(m−j)·3^{−(2j+ε+1)}/[(ε+2j+1)(ε+2j+2)].
This is decreasing by at least a factor9 on each increment. A maximum is at the ratio crossing 1 (adjacent tie allowed), so
    j_* = (log_3 m)/2 − log_3 log m + O(1).
Indeed the logarithm of the ratio-crossing gives 2j log3 = log m −2 log j +O(1); first bound j=Θ(log m) and substitute. The ratio's factor-nine contraction also gives summable Gaussian-type tails around any maximizing integer j_*: at distance k away the weight is at most 9^{-k(k−1)/2} times the peak. Thus under the normalized anti-Burnside partition weights, M is concentrated within O(1) of m−j_* and the number of fixed vertices is
    f = log_3 m −2 log_3 log m + O_p(1).
The noninvolution weight is exponentially negligible by the first part. This is a statement about twisted Burnside contributions, not the distribution of automorphism orders in uniformly sampled oriented graphs.

The contrast to full tournaments is exact: there the forbidden anti-pair states cannot be absent, so fixed points are limited to ≤1 in an anti-fixed permutation. For oriented graphs the absent state frees all odd/odd pair orbits and factorial multiplicity creates a logarithmic drift. Three old lenses https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe (OCR class weighting), https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138 (transpose collisions), https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0 (reverse-Markov max-gap read). The ratio crossing is a physical marked cutoff, not a fitted exponent. The phase/spectral geometry in Lagrange's https://github.com/eliottcassidy2000/each-problem/commit/a20c012a8fb92a8d1049780a965499510477a697 similarly separates the mean observer from literal attainable span.
