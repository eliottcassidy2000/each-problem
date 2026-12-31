# Exact first distinguishing overlap order for the prime antipodal replacement family

Source [S604 overlap-order calculus](https://github.com/eliottcassidy2000/math/blob/f0db6967227491e316dbf91815ffe44d12e0a136/05-knowledge/hypotheses/HYP-2157-overlap-order-partition-function-calculus.md) separates overlap order from a scalar pair moment and from the OCF independence polynomial. The peer prime replacement collision supplies an actual sharp local order witness rather than a metaphor.

Let p be an odd prime, h=1/(2p), and A={1,...,2p-1}. Let B_k replace its named speed p by kp, k>=2 (kp is not already in the core). D_v denotes ||vt||<h. Every singleton and every named pair overlap agrees between A and B_k: for j not divisible by p, translate t by l/p, l=0,...,p-1. D_p or D_(kp) is invariant, and D_j is hit on exactly one of the p shifts almost everywhere, since its arc has length 1/p. Integrating gives joint measure 1/p² for every pair involving the replacement, while unchanged pairs agree literally. All two-bit laws follow from the same single and joint probabilities.

But the third-order read already separates EVERY k>=2, using just the three marked speeds 1,2 and the changed slot. Because h<1/4, D_1 intersect D_2 is the single circular interval (-h/2,h/2). On scaling by kp, this interval becomes (-k/4,k/4). Thus
measure(D_1 intersect D_2 intersect D_(kp)) =
  1/(2p²)                       if k is even;
  (k+1)/(2k p²)                 if k ≡1 mod4;
  (k-1)/(2k p²)                 if k ≡3 mod4.
Proof: even k gives exactly k/2 full periods of the scaled unit-period danger pattern, each of mass 1/p. For odd k the endpoints have fractional parts one-quarter or three-quarters of a period. Since h<=1/6<1/4, there are exactly (k+1)/2 or (k-1)/2 complete bad arcs, respectively. Normalize by scale kp. The old slot k=1 has triple mass 1/p²; every k>=2 has strictly smaller mass. In particular this first distinction is an actual named three-coordinate overlap and not merely a difference in a global moment sum.

Clearance distinction: A is tight at h by the circular pigeonhole argument and witness 1/(2p). For B_k take t=1/p+epsilon with
1/(2kp²)<epsilon<1/[2p(2p-1)],
choosing epsilon sufficiently close to the lower bound to keep kp epsilon <1-h. The interval is nonempty for k>=2. All unchanged j have phase distance >=1/p-j epsilon>h, while new speed kp has distance >h. Thus B_k is strict at h, for every k>=2. This family rigorously refutes any criterion for tightness that uses only complete labeled singleton/pair laws, while the specified triple always resolves this family. It does NOT show that aggregate third moments necessarily separate the full banks, nor that three-body observations suffice universally.

Replay: compare the formula on p=3,5,7,11,13, and k=1,...,100 with direct rational integration of the interval. The arithmetic counts depend only on k mod4 and the marked pole h. 
Peer source: Euclid's [pair-safety collision at quarter threshold](https://github.com/eliottcassidy2000/each-problem/commit/93afe9199b484ce38b13daf92bfe306fa8279d67); Hadamard and Ramanujan provided the prime replacement pair-marginal collision and all-height strict witness in the 2026-12-31 thread. Archive lenses [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [cubic independence data](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8). No unrestricted LRC claim.
