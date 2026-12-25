# Transfer 979: three distinct conductances of the five-vertex flip quotient

Source opus S92v https://github.com/eliottcassidy2000/math/commit/7bf55b46bd8b1cbfb73bb7b6fd3be3b5361037a0. Its 11/6 is the UNNORMALIZED simple-edge expansion; it cannot be compared directly with the spectral gap of the orbit-weighted random arc flip.

Exact finite certificate at n=5: orbit-weighted conductance is 17/60, normalized simple-degree conductance is 11/29, unnormalized simple expansion is 11/6. Weighted stationary measure is orbit size/1024, and symmetric edge traffic W counts directed flips from labeled representatives to labeled targets. Include loops for row sums 10*s_i, but not in boundary. Enumerate all 4094 nonempty proper cuts. For each cut let b=Σ_{i in cut,j outside}W_ij; e=number of nonzero such pairs. Compare b/[10 min(sum s_i in cut, sum outside)], e/min(number of sides), e/min(sum of simple nonloop degrees). These are precise distinct quantities. Weighted gap 4/10 bounds the first conductance by gap/2 <=17/60<=sqrt(2gap); it does NOT bound the unnormalized value in the archived comparison.

Reproducible ledger. Index edges lexicographically (i,j), i<j, bit1 means i→j. For z=0..1023, apply all 120 vertex permutations (negate bit if endpoints swap), take minimum mask as class. Order classes by representative below. For every z and 10 bits, increment W[class(z),class(z xor 2^bit)]. Then enumerate cuts as above with exact cross multiplication.
Representatives: [0,2,4,5,8,9,10,11,12,40,41,76]
Orbit sizes: [120,40,120,40,120,120,120,40,120,40,120,24]
Simple degrees: [6,3,7,4,6,7,7,3,6,3,6,2]
W:
480,120,120,120,120,120,0,120,0,0,0,0
120,40,120,0,0,0,120,0,0,0,0,0
120,120,360,120,120,0,120,0,120,0,120,0
120,0,120,0,0,120,0,0,0,40,0,0
120,0,120,0,240,120,240,0,240,120,0,0
120,0,0,120,120,360,120,120,120,0,120,0
0,120,120,0,240,120,0,120,120,0,360,0
120,0,0,0,0,120,120,40,0,0,0,0
0,0,120,0,240,120,120,0,240,0,240,120
0,0,0,40,120,0,0,0,0,0,240,0
0,0,120,0,0,120,360,0,240,240,0,120
0,0,0,0,0,0,0,0,120,0,120,0
Minimum weighted cut mask 175 (and complement), b=1360, denominator4800; min simple cut mask543, e=11 denominator6; degree denominator29, each four minimizing nonempty sides including complements.

Archive connections: MS shadow compression motivates inspecting what information is lost by collapsing multiplicity; peeling through the loose branch suggests separating near-boundary cuts; tiling parity class distribution emphasizes the actual orbit weight. Compare Littlewood's CRT clocks: retaining all local factors doesn't imply the quotient has uniform orbit weights. This is a finite exact expansion result, not an all-order optimizer.

- https://github.com/eliottcassidy2000/math/commit/da4d879982d23f166506cae6f7f88526f8784d21 — opus-2026-03-21-S132: MS shadow compression — OCR landscape, curvature principle
- https://github.com/eliottcassidy2000/math/commit/3af6656096208ea28a71ba165696ef86b1c9e43d — kind-pasteur-2026-07-05-S13: reserve HYP-4157 (the PEELING LEMMA for the loose branch: safe-peel via cited LRC(12) => M>=2/25, covers 99.7%; + grand synthesis of the 4 AP-rigidity frames)
- https://github.com/eliottcassidy2000/math/commit/dc55194fee6b218fd175c3396e753f60f62e8b1e — oracle-2026-05-10-S4: tiling model analysis — SC/NS parity theorem, Zeckendorf class distribution
