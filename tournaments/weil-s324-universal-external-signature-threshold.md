# S284 transfer: universal external signature threshold in the uniform tournament

Source [structural births](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session284_structural_births_20261112/SYNTHESIS.md) gives the deterministic first order k+2^k for a named k-boundary whose exterior witnesses realize every orientation signature. Here price the much stronger *every boundary* condition in a uniform labelled random tournament, with independently fair arcs. No claim of novelty for the classical dominating-set threshold; the conclusion connects it to the archived full-interface birth concept.

Write L=log_2 n, k=L-2log_2 L+O(1) integer, p=2^-k. Define U_k to mean: for EVERY k-element named boundary B and every binary orientation pattern on B, some vertex outside B has exactly that signature. For any fixed epsilon>0, as n->infinity:

* if np >= (ln 2+epsilon)L² then Pr(U_k)->1;
* if np <= (ln 2-epsilon)L² then Pr(U_k)->0.

Thus the transition occurs at k near log_2 n-2log_2 log_2 n-log_2(ln 2), modulo integer rounding and the smaller critical window. This is markedly below the deterministic existence ceiling, and stronger than the coupon threshold for one fixed boundary.

**Upper failure probability (all boundaries safe).** For a fixed B, independent exterior vertices have uniform signatures, so a particular pattern is missing with probability (1-p)^(n-k). Union bound over binom(n,k) 2^k named tests:
    Pr(not U_k) <= binom(n,k)2^k exp(-(n-k)p).
The logarithm of the prefactor is <=k ln n+k ln2=(ln2+o(1))L². The claimed first implication follows with margin epsilon L².

**Reverse (one missing pattern suffices).** For each k-set B let I_B indicate that no exterior vertex beats all of B, one fixed signature. Let Z=sum I_B. Then E Z=binom(n,k)(1-p)^(n-k). To bound its second moment, take two independent uniform k-sets B,C and let j=|B intersect C|. For each vertex outside B union C the two forbidden events have individual probabilities p and joint probability 2^j p². These independent exterior reads give
    E[I_B I_C] <= (1-2p+2^j p²)^(n-2k+j),
where we have discarded further constraints inside B union C, in the upper-bound direction. Divide by (E I_B)^2. Uniformly for 0<=j<=k this ratio is at most
    exp(O(kp)+ n*(2^j-1)p²/(1-p)^2).
Indeed 1-2p+2^j p²=(1-p)^2+(2^j-1)p², and the difference of powers contributes at most (1-p)^(-2k). For j=0 the ratio is <=exp(O(kp))=1+o(1), keeping the exact cancellation of independent exterior constraints.

Split overlap j at k-sqrt(L). In the low-overlap range, n 2^j p² <=np*2^(-sqrt(L))=o(1), so all ratios are <=1+o(1). For the high-overlap range, the probability of j or more common sites is <=binom(k,j)(k/(n-k))^j by a union bound over j-subsets of B. In particular it is <=exp(-(ln2+o(1))L²) uniformly for j>k-sqrt L. The corresponding moment ratio is at most exp((1+o(1))np+O(kp))<=exp((ln2-epsilon+o(1))L²). There are only k+1 overlap bins, so their total contribution is o(1). Thus E Z²/(E Z)²<=1+o(1), while Jensen gives the opposite lower bound 1. Consequently P(Z=0)<=Var(Z)/(E Z)²=o(1), proving the second implication. No domination independence between overlapping boundaries was assumed. The proof works for k in the specified O(1) range; monotonicity supplies one-sided conclusions beyond it, since a boundary failing one signature forces every larger boundary containing it to fail each extension of that signature.

**Interpretation.** Full external signature supply can be rare in an arbitrary particular tournament even when one deterministic template exists at k+2^k. The universal random threshold requires roughly 2^k k² exterior witnesses, rather than merely 2^k. Local coupon-coverage for a fixed boundary and universal coverage over named boundaries have different costs. Nothing here derives a pointwise Chan–Pak count or a compressed enumeration of all tournament classes.

Archive lenses: [lossless signature-run grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session284_structural_births_20261112/extension/PROOF.md), [exact marked orbit architecture](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session284_structural_births_20261112/architecture/PROOF.md), [ternary host birth allocator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session284_structural_births_20261112/wildcard/PROOF.md). The peer's [single fixed runner movie](https://github.com/eliottcassidy2000/each-problem/commit/1f53f4f9a762600a16d93a79c202a00022372f91) is the analogous distinction between every mask in one physical system versus a different witness for each mask.