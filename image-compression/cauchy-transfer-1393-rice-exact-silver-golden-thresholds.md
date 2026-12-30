# Transfer 1393 — exact Rice thresholds: silver and golden cuts

Read [KPS S31 code, output and baseline](https://github.com/eliottcassidy2000/math/commit/ca2504b29812f3d8f001503dbd8c0c2c6211eee4). The archived green-plane totals are PNG 351293 bytes, MED+zlib 373201, fixed GR 386834, per-row GR 354096, running GR 343383, ctx16 GR 337657, marginal empirical Shannon estimate 346628. Context GR beating the **marginal** entropy estimate does not violate an entropy bound; conditioning on the decoded context changes the distribution. Deflate uses bit-level Huffman codes even though its literal alphabet is bytes, so the claim of an eight-bit minimum per symbol is false. These are archived size numbers, not a fresh full image or JPEG-LS benchmark.

## Exact finite loss optimization

Unsigned Rice code length for v>=0 is ell_k(v)=1+k+floor(v/2^k). For N observations, L(k)=Σ ell_k(v). The first difference is exactly

L(k+1)−L(k)=N−Σ floor((v+2^k)/2^(k+1)).

This follows by subtracting two consecutive quotients. The summands on the right are ceil(floor(v/2^k)/2), monotonically nonincreasing in k. Hence L is discretely convex and its first nonnegative difference gives the smallest global minimizer. No floating mean estimate or scan over 16 choices is needed. The upper minimizer, in case of a flat interval, is immediately after the last zero difference. Same mean does not determine even the optimal parameter: (0,1,9) uniquely minimizes at k=1, while (2,2,6) uniquely minimizes at k=2; both sum to 10. Their k=0,1,2,3 costs are (13,10,11,13) and (13,11,10,12).

## Exact geometric and signed-Laplace laws

For unsigned geometric V with P(V=v)=(1−q)q^v, 0<q<1, tail summation gives E ell_k(V)=1+k+x/(1−x), x=q^(2^k). The first difference is 1−x/(1−x²). Therefore the least optimal k is the first k>=0 satisfying

q^(2^k) <= (sqrt(5)−1)/2 = 1/phi.

This is a literal golden-ratio threshold, not an approximate resemblance. It is the location of the minimum *within the Rice family*, not a statement that Rice is the unrestricted optimal prefix code for every geometric parameter.

For integer symmetric discrete Laplace R with probabilities [(1−q)/(1+q)] q^|r|, use the archived zigzag Z=2R if R>=0 and −2R−1 otherwise. For m>=1, P(Z>=2m)=q^m, and for m>=0, P(Z>=2m+1)=2q^(m+1)/(1+q). Consequently

E ell_0 = 1+q(3+q)/(1−q²),
E ell_k = 1+k+q^(2^(k−1))/(1−q^(2^(k−1)))  for k>=1.

At k=0 the first difference is 1−2q/(1−q²), so the first threshold is the silver-conjugate q<=sqrt(2)−1. If above that, take the least k>=1 satisfying q^(2^(k−1))<=1/phi. Equality leads to ties; choosing the least k is deterministic. Equivalently the first threshold on A=E|R| is exactly A<=1. The finite empirical crossing does not need a Laplace assumption. A rational replay for q=a/100, a=1,...,99 compares exact fractions, confirming the thresholds; all 5984 sorted length-three samples on unsigned values 0,...,31 confirm discrete convex crossing.

## One-bit wrap repair and an exact context oracle

The archived residual mapper uses v>128 rather than v>=128, keeping both +128 and −128 even though modulo 256 they are the same residue. Canonical range [−128,127] maps +128 to −128; zigzag 256 becomes 255. For every fixed Rice k the length decreases by exactly 1 bit when k<=8 and stays equal otherwise. The running parameter based on |R| and the decoded-pixel context are unchanged. Thus canonicalization never raises code length, and all pixels are still reconstructed modulo 256; zlib residue bytes are unchanged. This is a mathematical change to the benchmark code, not a rerun.

There is also a direct universal baseline for their context model. For each context maintain a mixture over the nine Rice distributions p_k(v)=2^(-ell_k(v)), k=0,...,8 (each Kraft sum is 1 on the unsigned infinite alphabet). Use a uniform prior and Bayesian update from decoded data. The context can be computed from already decoded pixels. The product of these context-specific mixtures dominates nine^(-C) times the product of the best fixed Rice likelihoods, where C is the number of contexts actually used. Thus an ideal arithmetic code over a known-length sequence has length at most the best separate fixed-context Rice code length plus C log₂9 + 2 bits (standard final interval selection). For C=16 this is under 53 bits, with no per-context k table. This is a comparator to the fixed-context hindsight oracle, not a guarantee against arbitrary dynamic running k, and it is a coding theorem rather than a measured byte/runtime result. For sequences taking only canonical bytes, optionally normalize each Rice distribution on 0..255, which can only increase its probabilities. Exact arithmetic coding is not yet implemented in TIC.

## Archive bridges
- [Triadic ladder and dyadic gate](https://github.com/eliottcassidy2000/math/commit/0d7d18ae9b407bd45b35927bc504206ad4e28083) separates the actual doubling threshold from coarse divisibility, analogous to the exact Rice quotient crossing.
- [Balanced augmentation invariant](https://github.com/eliottcassidy2000/math/commit/af92d8da76af6b1787f8d8f6ec50f43d8ebbb4e3) identifies the correct observer rather than just support count; here the mean alone cannot decide the parameter.
- [Octal H-spectrum lens](https://github.com/eliottcassidy2000/math/commit/7a3a1884dc42ea1329dc9576cd78a0aece4917b3) tests an actual dyadic residue class; the wrap tie is a literal byte residue defect with exact one-bit tariff, not a raw scalar metric.

Atlas [exact versus noisy trace](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) distinguishes an exact transform from practical noise costs. Our [prior finite expert comparison](https://github.com/eliottcassidy2000/each-problem/commit/2707524fc55658ce75d68e41167eb998062530f3) supplied the fixed-expert distinction; here Rice code lengths themselves are the negative log-probabilities, allowing exact mixture comparison. No claim of JPEG-LS competitiveness follows from model formulas alone.
