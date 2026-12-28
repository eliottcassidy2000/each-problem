# Single-factor Gaussian conjugation gives a half-depth Fermat gap

Let F_j=2^(2^j)+1, j≥2, M=2^K with K=2^(j−1), so F_j=1+M². For every primitive representation F_j=u²+v², choose u odd and v even. The canonical representation has v_2(v)=K. The following quantifies exactly how far a composite Fermat number must depart from that canonical representation.

**Theorem.** If F_j is composite, it has a primitive representation with even coordinate of valuation at most K/2=2^(j−2). More precisely, factor 1+iM in Z[i] as a unit times pairwise nonconjugate Gaussian prime powers β_r=π_r^(a_r), taking β_r=A_r+iB_r with A_r odd and B_r even. Then among all primitive representations the smallest valuation of the even coordinate is exactly
```
1 + min_r v_2(B_r)
= 1 + min_r [v_2(Im π_r)+v_2(a_r)].
```
It is attained by conjugating a single full prime-power factor of the canonical Gaussian integer. In particular a composite F_j cannot have every primitive even-coordinate valuation greater than K/2. Conversely prime F_j has just the canonical orbit and hence valuation K. This is a sharper equivalent norm-height formulation, not an exclusion of later Fermat primes.

## Proof

All prime divisors of F_j are odd and split in Z[i], since −1 is a square mod each. Also F_j is not a proper power. For an odd exponent ≥3, y^h=F_j implies (y−1)(1+y+…+y^(h−1))=2^(2^j), impossible because the second factor is odd and greater than one. For an even exponent it suffices to rule out a square: then (y−1)(y+1) are two powers of 2 differing by 2, forcing y=3 and F_j=9, whose exponent 3 is not 2^j. Thus a composite F_j has at least two distinct rational prime factors.

The Gaussian factors of 1+iM and its conjugate are disjoint, since their common divisor divides 2 and their norms are odd. Unique factorization therefore allocates each rational prime power wholly to one Gaussian prime orientation. All primitive representations arise precisely by independently conjugating these entire prime-power factors, up to overall units and signs. Normalize each factor to odd real, even imaginary; the overall unit in such a representation is ±1. No chosen β_r has zero imaginary part (a real Gaussian integer divisible by a split prime also contains its conjugate). If composite, every factor norm is ≤F_j/5; hence |B_r|<M/2, since M>2. Therefore 1+v_2(B_r)<K for all r.

Conjugating β=A+iB changes the canonical imaginary coordinate to
```
Im[(1+iM)·conj(β)/β] =
   [M(A²−B²)−2AB]/(A²+B²).
```
The denominator is odd, A²−B² odd, and the two numerator terms have distinct 2-adic valuations K and 1+v_2(B). Thus the new even coordinate has valuation exactly 1+v_2(B). For a product of several conjugation ratios, each ratio has odd 2-adic unit real part and imaginary part divisible by 2^h with h=1+min_r v_2(B_r). The product retains that divisibility, as does its product with 1+iM. Consequently no combination can produce a smaller valuation than h, and a single factor attaining the minimum gives equality.

For a split Gaussian prime π=A+iB of this parity, every odd power retains v_2(B): the first imaginary binomial term is an odd multiple of B and all higher imaginary terms have larger valuation. Squaring increases valuation by one, because the real part stays odd and the imaginary part doubles by 2Re·Im. This proves the prime-power equality.

Finally at least one full prime-power factor has norm ≤sqrt(F_j). Its norm A²+B² is an integer ≤M; with A odd and nonzero it gives B²≤M−1. Since K even, |B|<2^(K/2), so v_2(B)≤K/2−1. Conjugating it gives valuation ≤K/2 as claimed.

For F_5=641·6700417 the split factor 641 has 25²+4², and the corresponding one-factor conjugation has even coordinate valuation 3, consistent with the known alternate norm 62264²+20449². The half-depth bound is much weaker than the explicit known valuation there, but is uniform at every hypothetical composite Fermat rung.

## Relation to existing work

This strengthens the factor-sensitive primitive triangle orientation obstruction (the even Euclidean parameter controls the 2-adic area/leg depth) and separates the existence of a Gaussian norm from the existence of an extra conjugation orbit. Compare [uniform Eisenstein obstruction](https://github.com/eliottcassidy2000/each-problem/commit/6431c1488706d53b06eced9b8efda99c4f1f5c61) and [primitive Gaussian norm sign gate](https://github.com/eliottcassidy2000/each-problem/commit/ac784865fd091b7085b34b22067b1a4bb9e6d4bf). The remaining all-j theorem would have to force such a low-valuation primitive norm representative, rather than merely develop the canonical Gaussian coordinates. No new Fermat divisibility or compositeness claim beyond the stated equivalence is made.
