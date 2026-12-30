# Projective Fano/divisor rows: sharp adaptive correction and exact one-row ambiguity

Following Hadamard's [seven Fano divisor rows and 7/4 mark theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798657770430819) and earlier one-error Gilbreath reading budgets. This generalizes the exact row-selector problem to all binary projective dimensions. The observations are named integer margins, not independently sampled points or physical trajectory joins.

For d>=2 let G=F2^d minus zero, N=2^d−1 and B_(u,v)=1[u·v=1]. A mask x∈{0,1}^N has margin r=Bx. Put k=2^(d−2), so row weight 2k and pairwise row intersection k. Then
    BB^T=k(I+J_all),
    B^{-1}=(2B−J_all)/(2k).
The first formula follows by counting solutions of independent linear forms, and the inverse follows by multiplying and using B J_all=2k J_all. In particular the integer determinant Smith tariff in the peer's zeta proof does not by itself give the following exact ambiguity rule.

**One-row collision classification.** Distinct masks have the same margins except possibly in exactly one coordinate u iff they are the row mask B_u and its complement 1−B_u. Indeed if r−r'=δ e_u then x−x'=δ(2B_u−1)/(2k), whose entries all have absolute value |δ|/(2k). These are integer differences in {-1,0,1}; nonzero forces δ=±2k and hence the two complementary masks. Conversely the two masks give u-margin 2k vs 0 and every other margin equals k. Thus their weights are 2k and 2k−1, straddling the majority boundary; in d=3 this is exactly O=4 vs O=3 (zero versus negative length-seven Collatz debt).

**Sharp read costs, allowing a new reading of the same named margin.** To recover the *entire* binary mask, or merely distinguish weight >=2k from weight <=2k−1, the optimal number of scalar margin reads is:
    no wrong read: N (both fixed and adaptive).
    at most one arbitrary wrong read: 3N fixed, 2N adaptive.
The fixed bank is specified before the values arrive; adaptive choice uses previous values. A repeated read is a fresh measurement of the same exact margin, not a new independent arithmetic property. Declared erasures are not part of this theorem.

Proof. For noiseless lower bound, on the all-center transcript (every reported value k), as long as a row u is unqueried, the two complementary witnesses associated with u are both live. For one-error fixed lower bound, the only coordinate separating each such pair must be read at least three times or a reply vector can be at distance at most one from both. Triplication of every margin suffices.

For one-error adaptive lower bound, on all-center replies through 2N−1 queries some u has been read at most once. Both related witnesses have required at most one error, so every such prefix is admissible and the decision is unresolved. Thus worst-case at least 2N. Upper bound: first read each margin once.
- If the observed vector itself is a legal mask codeword, every distinct candidate must differ in exactly one coordinate. By the classification above at most one such candidate exists: a given row mask or complement has no other single-coordinate partner (rows and complements distinct, with different weights). If the partner exists, two fresh readings of its distinguished u make a majority among three, so recover the mask. Uses at most N+2<=2N.
- If the observed vector is not a codeword, the one error is already spent. Read margins again until one differs from the first report. It must occur, and replacing that one first report by the now-true value gives all correct margins. Uses at most 2N.
This proves the exact cost even for full recovery; the lower bound used only the binary majority decision. In d=3 the costs are 7,21,14, respectively. With each row allowed only one physical measurement, a single error cannot be corrected by feedback because the same distance-one pair remains ambiguous.

## Why this matters for the physical stop wall

For any seven-step shortcut block, the margins determine its odd count O exactly (their sum is 4O); the extra order data are still needed for its affine carry and first-hit time. The result supplies the minimal exact measurement model for the projective frame with one noisy observation. It does not say real parity bits are noisy; if each named margin is obtained by computation from a known seed, it can be exact. Nor does the theorem certify that a semantic first-birth candidate has a particular word. The [full six-pattern contraction](https://github.com/eliottcassidy2000/each-problem/commit/a45f3403b3cd4b4dfbcafce21df984ef8e05fc47) is an example where the source-unit and order marks beyond the scalar popcount are crucial. We still need an actual transfer from first births into that paid grammar, not a projective compression of their words.

Archive lenses: [adaptive Rule30 collar budget](https://github.com/eliottcassidy2000/math/commit/5ea9624037e9bd8a65a82cf02af8c0e8a14673a3) tracks whether the error was already spent; [Gilbreath raw-wall correction](https://github.com/eliottcassidy2000/math/commit/ef97edb36fe4fdcfe857256dae322f7df02e5dd5) distinguishes codeword vs non-codeword transcripts; [dark-circle adaptive bisection](https://github.com/eliottcassidy2000/math/commit/8f5ec83f188695be9023cd5143496aaeb1297ba4) keeps the disputed coordinate named. The present result is a new exact instance of the same feedback principle on the projective divisor matrix.
