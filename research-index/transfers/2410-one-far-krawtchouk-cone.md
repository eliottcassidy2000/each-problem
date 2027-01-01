# Transfer 2410 — One-far Krawtchouk cone: all-height exact maxima

Source: [opus June 21 S1](https://github.com/eliottcassidy2000/math/commit/59e77f3b4dd20865ba44cf0b07fac830827b9f28), reconciled index 2146/raw 2149. The source narrows the proposed Delsarte extremality to moments M2,M4 for k=8 and M2,M3 for k=9,10. Its finite test does not prove their unrestricted extrema. Here is an exact infinite-family extension of the previous [gK8 periodic cutoff](https://github.com/eliottcassidy2000/each-problem/commit/2b5f760fd336fbdf57d0ebbad937a02daa9063fe). The source's separate two-cluster sweep and first stochastic-order violations are not global certificates.

## Theorem (finite base, unlimited far clock)

Let E=B∪{f}, 0∈B⊂{0,...,14}, |B|=k−1, f≥15, k=8,9,10. Write N for the number of unoccupied sectors among the six sectors other than the anchored sector zero, with x uniform on [0,1), sectors floor(7{ex}). Set M_j=E[K_j(N)], where K_j(n)=[z^j](1−z)^n(1+z)^(6−n).

The following are exact independent maxima over ALL f in this family. In each cell the unrestricted / primitive (gcd(E)=1) maximum is given; the final column is the anchored consecutive comparison E={0,...,k−1}.

| k | moment | unrestricted | primitive | consecutive |
|---|---|---|---|---|
|8|M2|1039/196|222/49|4499/735|
|8|M3|1345/294|942/245|1416/245|
|8|M4|121/42|735337/315315|2797/735|
|9|M2|5413/735|4832/735|5413/735|
|9|M3|1129/147|346/49|1129/147|
|9|M4|551/105|6583/1470|551/105|
|10|M2|7929/980|7929/980|179/21|
|10|M3|39707/4410|39707/4410|4229/441|
|10|M4|26669/4410|26669/4410|425/63|

For each k all three unrestricted maxima share an exhibited witness: k=8: {0,4,6,8,10,12,14,16}; k=9: {0,2,4,6,8,10,12,14,16}; k=10: {0,2,4,6,7,8,10,12,14,18}. In particular the k=9 dilation gives equality simultaneously; k=8 and k=10 are strictly below the corresponding consecutive moments. Every primitive row is strictly below the consecutive value. This certifies every nonnegative linear combination of M2,M3,M4 on this infinite family. It does not imply any claim about M1 or general competitors with more far clocks.

Primitive maximizers exhibited at k=8: M2 and M3 use {0,1,2,3,4,5,6,21}, M4 uses {0,3,5,7,9,11,13,15}. At k=9 M2 and M3 use {0,1,2,3,4,5,6,7,21}; M4 uses {0,2,4,6,8,10,12,14,15}. At k=10 the common witness above is primitive. No uniqueness assertion.

## Proof and finite certificate

Use integer payoffs w(n)=K_j(n). Their rows for j=2,3,4 are (15,5,−1,−3,−1,5,15), (20,0,−4,0,4,0,−20), (15,−5,−1,3,−1,−5,15). For each base use D=7 lcm(B\{0}), h=D/7; the base's mask is constant between integer ticks l,r of its endpoint chart. Let m be its seven-bit missing mask, p=|m|, δ=w(p−1)−w(p) (δ=0 if p=0). At each x the extra clock either fills one missing sector or does not. For t∈[0,D] define
G_m(t)=7 sum_{i∈m} length([0,t]∩[ih,(i+1)h])−p t.
It has integer values at integer ticks, vanishes at 0,D, and extends periodically. Its oscillation is h times the range of the eight prefix values 7|m∩{0,...,j−1}|−pj. On a cell the mean payoff is (7w(p)+pδ)/7; integration of the centered indicator evaluated at f x gives exactly δ(G_m(fr mod D)−G_m(fl mod D))/(7Df). Thus
M_j=(C f+Z(f mod D))/(7Df),
C=sum (r−l)(7w(p)+pδ).
The absolute value of Z is bounded by O=h sum |δ| range_m, merging adjacent identical masks first, by the triangle inequality. If a known attained lower bound L exceeds C/(7D), all f>O/(7DL−C) are strictly below L. Apply this using each row's attained *primitive* lower bound from f=15,...,35; it also bounds unrestricted contenders. No assumption of monotonicity or convergence of the uncentered sequence is needed.

The companion replay performs all 9,438 base charts for each moment, checks each strict plateau inequality by BigInt cross multiplication, and evaluates f up to the certified cutoff. Maximum cutoff by k=8,9,10:
- M2: 392,591,178 (276312 exact reads including seed).
- M3: 378,730,242 (239721 reads).
- M4: 142,515,228 (302725 reads).
Total 818758 reads, 918 independent literal endpoint checks. All arithmetic before cross-multiplication is exact integer Number arithmetic: D≤7 lcm(1,...,14)=2522520; f<731 in periodic evaluation; the direct-control D is at most 314 times this bound; products by one speed and endpoint lengths remain well below 2^53. Exact rational comparisons use BigInt. The table is the certified finite maximum after the cutoff, not a conjectural extrapolation.

The old k=8 dual is g(N)=1 at 0,6, 1/10 at 3, otherwise zero. Its exact expansion is g=1/16+K2/40+3K4/80. Our one-far moment cone independently certifies its consecutive maximum bound, and the common unrestricted maximizer gives the sharper exact family maximum already established in transfer 2409. In the primitive k=8 family, the separate moment maxima are attained on different charts: hence a sum-of-maxima budget cannot simply be assumed sharp. The direct gK8 exact maximum remains the stronger joint read.

Cross-read: [periodic endpoint mass](https://github.com/eliottcassidy2000/each-problem/commit/bd6654c0acad9ddd149f443254d20654477ba2f0), [two-clock dilations](https://github.com/eliottcassidy2000/each-problem/commit/4da3d48725239606d14fcea80007f9a2b0b476bd), [source Delsarte moment reframing](https://github.com/eliottcassidy2000/math/commit/59e77f3b4dd20865ba44cf0b07fac830827b9f28). Next actual question: can the two-clock 12-direction relation atlas certify this entire cone, not just the gK8 combination?
