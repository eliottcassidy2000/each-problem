# Pochhammer flip fraction measures a boundary, not compression entropy

Archive source: https://github.com/eliottcassidy2000/math/commit/c852b9fb7b006907191b440d1cea24d80f9a1db0 (S196).

Let a uniform labeled tournament have M=binom(n,2) independent fair bits and sorted score multiset D. A flip preserves D exactly when the winner's outdegree is one larger than the loser's: otherwise replacing the pair (a,b) by (a−1,b+1) changes its multiset. Conditional on the named arc orientation, this is equality of independent Bin(n−2,1/2) external scores. Thus the exact probability is f_k=binom(2k,k)/4^k, k=n−2. Expected number of preserving flips is M f_k.

This does NOT measure the bits conditioned on D. The entropy identity H(T|D)=M−H(D) is exact. There are at most binom(2n−1,n) sorted multisets of n integers in [0,n−1], via stars and bars; hence H(D)≤log₂ binom(2n−1,n)<2n. In particular H(T|D)≥M−2n and its fraction tends to ONE, not zero. Every uniquely decodable representation preserving the uniform labeled board given its score class has expected conditional length ≥H(T|D). Even for unlabeled boards, H([T]|D)≥M−log₂(n!)−2n because each isomorphism class has at most n! members. The implication of the archived boundary asymptotic for near-optimal lossless compression is therefore false, without changing its exact Wallis count.

A named score vector also carries at most n log₂ n bits, so even retaining all named scores cannot compress a uniform tournament by an asymptotically nonzero fraction. This distinguishes local neutral moves, global fibers and information content. No claim about lossy Hamilton observer compression.
