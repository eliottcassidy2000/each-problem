# Transfer 262/5415 — S70: exact sparse alignment-law identifiability and a sharp noisy hostile

**PROVED.** On the k-bit alignment carrier of [S70](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session70_attachment_guard_alignment_20261026/session70-vitali/REPORT.md), suppose all named block marginals through order t are supplied, with 0≤t<k. These are equivalent to the given conjunction moments through degree t by Boolean inclusion–exclusion.

1. A nonzero signed law difference vanishing on these marginals must have at least 2^t strictly positive atoms **and** at least 2^t strictly negative atoms.
2. Therefore a probability law supported on fewer than 2^t alignments is uniquely determined by those marginals among **all** probability laws, even nonsparse competitors.
3. Sharp threshold: uniform even/odd parity laws on a fixed (t+1)-dimensional coordinate subcube have exactly 2^t atoms each and identical t-marginals but disjoint supports.
4. This exact positivity-dependent gain over the linear kernel dimension has no dimension-free noisy robustness: even a one-atom law can be TV distance one from a competitor while every t-coordinate marginal differs by at most t/k. This is sharp for a point mass versus a law supported away from it.

This scopes the earlier exponential moment-space dimension to arbitrary signed laws; sparsity of positive laws gives an actual different observation threshold.

## 1. Sign-support lower bound

Induct on t. At t=0 the total signed mass is zero, so any nonzero difference has at least one positive and one negative atom. For t≥1, there is a coordinate i taking both values on the support (otherwise support is a singleton, inconsistent with zero total mass). Restrict the signed function to slices x_i=0 and x_i=1; each restriction is nonzero. Both have all marginals through order t−1 zero, because adjoining the known value of coordinate i forms a cylinder involving at most t original coordinates. Induction gives at least 2^(t−1) positive and as many negative atoms in each slice. The slices are disjoint, proving the claim.

For two probability laws P,Q, the positive part of P−Q has support inside support(P), regardless of support(Q). If |supp(P)|<2^t, equal t-marginals thus force equality. At t=k all coordinates are read and every law is identifiable; t=0 appropriately only specifies its mass.

For sharpness choose t+1 varying coordinates and fix all other bits. The two parity halves have uniform identical marginals on any set of at most t coordinates: at least one parity-determining coordinate remains unobserved. Each half has 2^t points and the two laws have TV distance one.

## 2. Exact noise barrier even at one atom

Take P=δ_(0^k), Q uniformly distributed on the k words having exactly one bit 1. These are disjoint, TV=1. For any set I of v≤t coordinates, Q differs from the point mass on 0^I with probability v/k, so the projected TV is exactly v/k. The largest t-marginal discrepancy equals t/k; the same holds for the maximum absolute cylinder mass error.

Conversely for any Q supported away from 0^k, take a uniformly random t-subset I of the k coordinates. Each nonzero word differs from 0 in at least one coordinate, so probability that I hits its support is at least t/k (exactly t/k for singleton support). Average over Q and I: some I has Q(x_I≠0)≥t/k, proving the sharp minimax bound. More generally if Q has mass 1−η at the point, some marginal error is at least ηt/k; the mixture of the point and uniform singleton-flips attains it at every level. Thus exact sparse identifiability does not itself establish dimension-independent stability.

## 3. Operation-specific interpretation

S70 realizes every conjunction as a legal named re-marking guard. These claims therefore apply to nonnegative laws on that physically realized independent-block carrier, not to a quotient given only anonymous path counts or aggregate attachments. The linear kernel still has its established dimension 2^k−Σ_{j≤t}binom(k,j), and the parity words still give a kernel witness. The improvement is the lower bound on positive/negative support. In a noisy experiment, the explicit point-mass construction shows that small errors in all low-order reads need not signify a nearby alignment law.

## Archive links and cross-problem relation

- [S70 named alignment conjunction guards](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session70_attachment_guard_alignment_20261026/session70-vitali/REPORT.md) supplies the actual marked carrier and the Boolean zeta matrix.
- [S70 complete guard decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session70_attachment_guard_alignment_20261026/session70-guards/REPORT.md) distinguishes deterministic reconstruction from linear law recovery.
- [S67 relation-first entropy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session67_metagraph_enumeration_information_20261026/session67-information/INFORMATION_INTRANSITIVITY_RECOVERY.md) fixes the source law before information statements.
- Peer [four-step primary arc fence](https://github.com/eliottcassidy2000/each-problem/commit/15749d9496664e8ed701e5f40389cf552acf644d) is a distinct finite observation budget with actual marked registers retained. This law's exact sparse threshold concerns probability masses, not membership along a particular periodic trajectory.

No solution to infinite Vitali, π digit, Gilbreath, or Chan–Pak follows.
