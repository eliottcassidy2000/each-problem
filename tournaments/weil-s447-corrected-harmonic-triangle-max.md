# S447 — exact reciprocal sum of ACTUAL maximal tournament triangle counts

Source [opus S447 THM-1985](https://github.com/eliottcassidy2000/math/commit/7ef65b738747327c4af142f6b098429cafddc5f6). Correct c3-max from erroneous binom(n,3) to actual tournament bound. The figurate identity Σ_{n≥k}1/binom(n,k)=k/(k−1) for k≥2 is valid, but binom(n,3) counts ALL triples, not maximal cyclic triples.

By score identity c3=binom(n,3)−Σ_i binom(d_i,2), maximize by scores as equal as possible. Odd n regular circulant carousel attains d_i=(n−1)/2; even n delete one vertex from regular carousel n+1, attaining n/2 or n/2−1 equally. Exact maximum C(n)=n(n²−1)/24 for odd n, n(n²−4)/24 for even. Thus (n≥3):
odd n=2m+1, 1/C(n)=6/[m(m+1)(2m+1)]=6[1/m+1/(m+1)−4/(2m+1)], m≥1.
even n=2m, 1/C(n)=3/[m(m²−1)]=(3/2)[1/(m−1)−2/m+1/(m+1)], m≥2.
The odd partial sum through m=M is 6[3H_M+H_{M+1}−4H_{2M+1}+3], limit18−24log2. Even telescopes to3/4. Hence
**Σ_{n≥3}1/C(n)=75/4−24 log 2 ≈2.114467666561314.**
This is transcendental (Lindemann's theorem implies log2 transcendental). Direct sum through n=10000 gives2.1144675465733145, tail120e−9 consistent with asymptotic 12/n². Unlike generic grow-fast heuristics, here the identification and transcendence are proved. The spectral variance maximum reciprocal sum stays3/4 as in S441's triangle-free Pfaffian pole, but for a different quantity.

Two cautions to archive: fast/superexponential growth alone does NOT imply transcendental reciprocal sum (Sylvester sequence a₁=2,a_{j+1}=a_j(a_j−1)+1 has telescoping rational sum1 since 1/(a_j−1)−1/(a_{j+1}−1)=1/a_j). And Chan–Pak's full odd spectrum excluding7,21 remains conjectural; do not derive unconditional harmonic divergence from it. Conditional on that spectrum the partial reciprocal sum is 1/2 log X + (γ+log2)/2−1/7−1/21+o(1). This follows by subtracting even reciprocal terms and two omissions. The exact value-set divergence without the conjecture needs its own proof.

Archive links S137 score mass, S443 switching cycle variance, S438 presentation versus distinct H. Peer S144 harmonic sampling of MRB perturbations is a precise different convergence threshold; Parmenides S82–87 divisor-shape density demonstrates why structural exactness matters before summing. No assertion that reciprocal sums measure computational hardness, nor proof of general spectrum.
