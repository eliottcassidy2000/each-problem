# Oriented succession factorial transform

Source: [S108](https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a). Let D_n(q) sum q^s over permutations of [n] having no adjacent descent i+1,i, where s is the number of adjacent ascending successions i,i+1. The archive asks for a recurrence, and proposed an energy formula at q=2 that fails starting at n=8.

Expand the multiplicative factor for each reference adjacency as 1+(q−1)·1[forward]−1[backward]. Select a subset of reference edges. Its connected components are interval runs; a selected run of length l must have a common orientation for a nonzero product. The forward weight is (q−1)^l, backward weight (−1)^l. Collapse selected runs to blocks. For m blocks, every ordering contributes m!, independently of the chosen segmentation. A singleton block has ordinary generating weight x, and a block of l+1 sites has weight x^(l+1)((q−1)^l+(−1)^l). Consequently, as a *formal* series,
D(x)=Σ D_n(q)x^n=Σ_{m≥0} m! g(x)^m,
g(x)=x(1+(q−1)x²)/[(1−(q−1)x)(1+x)].
All finite coefficients are well-defined despite zero analytic radius of the factorial series.

This gives an explicit all-q holonomic recurrence. Write R=x(1+(q−1)x²), Q=(1−(q−1)x)(1+x), P=R'Q−RQ'. The formal factorial series F satisfies z²F'=(1−z)F−1; composing with g gives
R²Q D'=P[(Q−R)D−Q].
Equating x^n coefficients recursively determines D_n(q) from a fixed finite band, since P(0)Q(0)=1 and R²Q starts at degree 2. At q=2 this becomes
x²(1+x²)²(1−x²)D'=(1+4x²−x⁴)[(1−x−x²−x³)D−(1−x²)].
At q=1, inclusion-exclusion or binomial expansion gives D_n(1)=Σ_r (−1)^r binom(n−1,r)(n−r)!, and EGF for D_{n+1}(1) = exp(−x)/(1−x)². At q=2 the run weights vanish for odd l and equal 2 for even l. Thus the exact contribution with 2k selected edges is
(n−2k)! Σ_{c≥1} 2^c binom(n−2k,c) binom(k−1,c−1),
the corrected even-block formula. In particular D_8(2)=49752, not the value 49760 from the archived scalar extrapolation.

Independent permutation replay for n=0,...,8 and q=0,1,2,3,5 (45 checks). Coefficients through n=10:
- q=0: 1, 1, 0, 0, 2, 14, 90, 646, 5242, 47622, 479306
- q=1: 1, 1, 1, 3, 11, 53, 309, 2119, 16687, 148329, 1468457
- q=2: 1, 1, 2, 8, 32, 158, 928, 6350, 49752, 439670, 4327904
- q=3: 1, 1, 3, 15, 71, 389, 2433, 17263, 138067, 1234233, 12225365
- q=5: 1, 1, 5, 35, 227, 1589, 11965, 97271, 857127, 8199497, 85126481
The block construction is an exact counterpart to the peers' periodic affine apex clock, but this is a sum over relative permutations, not an arbitrary individual tournament. No implication about all possible H values follows.