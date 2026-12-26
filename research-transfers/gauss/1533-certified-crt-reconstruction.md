# Transfer 1533 — Certified CRT reconstruction bound and dyadic lane

Source: https://github.com/eliottcassidy2000/math/commit/993514f89865efe8c14fa6f736b39b5e99da853d (Opus April4 S22), Python CRT prototype. We provide an exact reconstruction stopping condition, avoiding an unsupported speed estimate.

As before a_n=Σ_{odd partitions} 2^e/z. For a prime ell>n, denominators z are invertible modulo ell, and each term can be evaluated directly as powmod(2,e,ell)*invmod(z,ell). No factorial-sized Burnside numerator. For the dyadic lane, write z=2^v z_odd. A term is 2^(e−v) z_odd^(-1) modulo 2^b, well-defined since e−v≥0. If e−v≥b, discard it. Otherwise invert only modulo 2^(b−e+v). This exact cancellation is the transfer1522 valuation-register idea. With the known common factor 2^L, odd-prime residues can equally compute a_n/2^L by multiplying 2^(-L), reducing the CRT integer bound and number of primes. Do not divide the final integer modulo a shared nonunit without tracking the canceled factor.

A rigorous global upper bound almost as sharp as the identity contribution for large n: let M=binom(n,2). Any nonidentity odd-cycle permutation moves s≥3 points. The only fixed unordered vertex pairs consist of two fixed vertices. Every other pair orbit has odd length at least3. Therefore edge orbit deficit M−e≥(2/3)[M−binom(n−s,2)]≥s(n−1)/3. The number of permutations moving exactly s is at most n^s. Put p=2^floor((n−1)/3), q=n/p. For q<1,
    2^M/n! ≤ a_n ≤ (2^M/n!) [1+ q³/(1−q)].
Proof: sum identity term and the geometric upper bound over s≥3. All quantities rational and explicit, no asymptotic big-O required. Define U as ceiling of the upper bound. CRT reconstructs uniquely in [0,U] if product of coprime moduli exceeds U; if reconstructing normalized A=a_n/2^L, use floor(U/2^L). With known normalized dyadic residue mod2^b, additional odd product need only satisfy 2^b·P>floor(U/2^L). Verify the reconstructed integer by one extra independent prime (error detection, not uniqueness needed after bound). For lower orders where q≥1 use U=2^M or direct Burnside.

Exact BigInt rational bounds yield the following (n, lower-bound binary length, upper-bound binary length, lower decimal digits, upper decimal digits):
[[50,1011,1011,305,305],[100,4426,4426,1333,1333],[200,18655,18655,5616,5616],[300,42809,42809,12887,12887]]
In particular a200 has exactly 5,616 decimal digits (the later archive paper's 5,382 claim is inconsistent even with identity lower bound). A000568 order300 bit length42,809 is certified without calculating the partition sum. This is a reconstruction bound, not a runtime benchmark or a claim the source C prototype compiles.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/01368629c3b79d1730f5a1ec5d010dcd28ae3e2e — opus-2026-03-21-S108: session close — exact three-factor OCR formula
- https://github.com/eliottcassidy2000/math/commit/970cae7ba5f18352395f932edc5f0973174d4a9e — death-star-2026-07-09-S4: DE-OPAQUING DONE (witnessG2/shapeOf concrete in skeleton, all downstream green) + LRCWitnessG2Discharge (first hfloor instances vs the skeleton's own vocabulary, kernel-pure) + HYP-5770 + session log + letter
- https://github.com/eliottcassidy2000/math/commit/d309872b44fe6e7d09482f32fe341ee5f5e469d7 — kind-pasteur-2026-03-06-S25: VT corollary M=(H/n)*I + implications analysis
OCR factorization, explicit witness and vertex-transitive average separate the true decoding bound from a proxy. CRT arithmetic now has a guaranteed stopping threshold, and the low-bit lane has exact partition pruning.
