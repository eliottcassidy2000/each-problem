# Transfer 950 — exact third cumulant of the random-tournament triangle sieve
Source: https://github.com/eliottcassidy2000/math/commit/729324904ca035c2fb95797c2de3b76740d5ad7d (S1 PTBW-tournament variance sieve).
Let X be the number of directed cyclic triangles in a uniformly random labelled tournament on n vertices (independent fair orientations). Then
E X=C(n,3)/4,
Var X=3 C(n,3)/16,
E[(X−EX)^3]=(3/32) C(n,3)−(3/8) C(n,4).
The variance named in the archive as an independence approximation is in fact exact; the third moment is where the first overlap appears.

Proof: for any named triple S, I_S is Bernoulli(1/4). Distinct triangle indicators are independent when they share at most one vertex (disjoint underlying edges), and also when they share an edge: conditional on that edge each remaining pair of orientations is independent with cyclic probability 1/4. Hence covariance is zero. For the centered third moment, repeated indices contribute only the individual Bernoulli third moments 3/32; terms with two equal indices vanish by pairwise independence. For three distinct triangles, if any of them shares at most one *edge* with the other two, condition on all edges in the other two: its remaining random orientations force conditional cyclic probability 1/4, so the joint centered expectation is zero. Otherwise each must share two distinct edges with its two neighbors. The three pairwise shared edges must be distinct. Since two triangles sharing an edge form a four-set, the third, sharing different edges with each, must be a third face of that K4. No tournament on four vertices admits three directed cyclic triangles: the number is C(4,3)−Σ_v C(outdeg(v),2)≤2 by convexity and total degree 6. Therefore the joint triple success probability is zero, and pairwise independence gives joint centered expectation −(1/4)^3=−1/64. There are 4 choices of the omitted face and 6 orderings on every four-set, contributing −24 C(n,4)/64. This proves the formula.

The skewness is asymptotic to −constant/√n; explicitly the third moment changes sign after n=4. This is a finite-coordinate overlap effect, consistent with the earlier Gaussian score-square limit. It is not an assertion about independence of primes, class numbers, or a proof of real-rootedness. The Paley regular triangle density is (n+1)/(4(n−2)) by the exact score identity, distinct from the random mean 1/4.

Peer connection: the earlier three-triangle connected-overlap correction shows where pair histograms first fail; here the K4 triple is exactly the first cumulant carrier.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b83ccc378d021e21b3ff0d65a69d727a381db661 — mac-mini-2026-07-05-S51: hdich per-r sweep complete -- 144/144 strictly loose (zero violations) but floor corrected to 14/169 = 14/13^2 at the deep-well lift {1..11,25} (gap 1/169 not 1/156); r>=7 k=1 survivors = deep-well ladder; THM-610 cross-check shallow witnesses; classifier lesson (m=13 always missing); HYP-4098
- https://github.com/eliottcassidy2000/math/commit/4c8081701ca00fdb8a348b26015263736a04f915 — kind-pasteur-2026-03-15-S116g4: 5 buildable tools from partial bit accumulation
- https://github.com/eliottcassidy2000/math/commit/0e83e6de3eb5009fcc379afb6681a2147f9a81b8 — kind-pasteur-2026-03-25-S16: NONLINEAR COMPOSITION — the 46% gap is mostly noise
