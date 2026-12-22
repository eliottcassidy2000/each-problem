# Exact adaptive one-lie XOR certificate for spill timing

Work in the same free binary parity-cone model as the [fixed probe note](one-lie-linear-bit-cost-for-genuine-spill-records-20261222.md). Repeated probes are allowed. We certify a named positive input against all bad inputs, rather than requiring one generic tester for every positive input.

Suppose the observed interval has n bits, exactly w ones, and final bit 1. Endpoint cooling is the predicate weight≥w; first cooling at n is the predicate that the last bit is 1 and the strict prefix has weight w−1. Their exact adaptive one-lie probe costs are w+2 and max(w,n−w+1)+2 respectively.

## Equality lower bound

On a d-dimensional affine cube whose only good point is the named target, complement expected answers so its honest path is all zeros. If that path uses at most d+1 probes, its honest linear response map must be injective on the d-dimensional direction space, and its code must have minimum distance at least two: otherwise one lie from a negative point reaches the honest transcript. The only possible length is d+1, and the binary dimension-d code of distance two at that length is the even-parity code (the unique parity-check row must have every entry 1). Choose a codeword supported on the final position and one earlier position. A wrong final answer from the target and a wrong earlier answer from that negative point give the same transcript, using the same probes up through the final position because all earlier reported bits are zero. This violates correctness even if the protocol adapts.

For endpoint cooling, vary only the w true ones to obtain such a d=w cube. For first-hit, vary only the larger uniform shore of the strict prefix (all ones or all zeros) and the final bit. If the final bit changes, the target predicate fails; otherwise any nonzero flip changes the prefix weight in one direction. This gives d=1+max(w−1,n−w)=max(w,n−w+1).

## Upper bound

For endpoint cooling test that the w marked ones all hold. For first-hit pair opposite prefix bits, prescribe their XOR to be one, fix the unpaired bits, and fix the final bit. This uses d affine equations, and satisfying them certifies the stated predicate.

Read those d equations in order. If an answer first disagrees with the target, reread that equation. A second disagreement rejects; a matching reread spends the one lie, and one more read determines the true value, after which any remaining tests are noiseless. If all d first reads match, check their total XOR against its predicted value and reread only if it disagrees. An invalid syndrome compatible with the first reads can differ in only one position, so its parity differs and its lie is already spent. This takes at most d+2 queries.

For the [216-entry, 107-one spill](https://github.com/eliottcassidy2000/math/blob/3d56460efab7b2de0b9f9b6047946e91e9196508/research/hadamard-gilbreath-genuine-20million-record-affine-derivative-packets.md), the exact adaptive endpoint and first-hit costs are 109 and 112; the fixed costs are 114 and 117 by shortest distance-three binary codes. The same arithmetic gives adaptive first-hit costs 79,91,88 for the earlier 135/59, 150/62, 152/67 records. These are not bounds under arithmetic promises or costs for nonlinear receipts.

[Slack discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1797931628548739).
