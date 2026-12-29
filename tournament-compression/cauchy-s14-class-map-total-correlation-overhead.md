# S14: class-map overhead is exactly a total-correlation budget, not a universal per-block tax

Source [kind-pasteur S14](https://github.com/eliottcassidy2000/math/commit/cebf92fcc675403a24662e5c9a365643ede0b97d) asks if block classification is fundamentally limited. The proposed B log2(k) lower bound for any map of B sites and k labels confuses a maximal entropy with a minimum. Its first benchmark also omits the means required by the flat-block residual mode. The later side-information experiment includes those means. This note gives the exact model-dependent gain rather than interpreting finite codec measurements as a theorem.

## Exact idealized routed-block budget

Let X_1,...,X_B be a finite random source of blocks. C_i is the label of block i, with k possible labels, and C=(C_1,...,C_B). Compare two explicitly specified idealized codes:
- independent marginal block coding at expected ideal length L0=sum_i H(X_i);
- class-map joint coding and conditional marginal coding at L1=H(C)+sum_i H(X_i|C_i).
These are Shannon lengths, not exact integral prefix-code or specific zlib byte sizes. The exact difference is
```
L0-L1 = sum_i I(X_i;C_i)-H(C)
      = TC(C) - sum_i H(C_i|X_i),
TC(C)=sum_i H(C_i)-H(C).
```
In particular if the classifier is deterministic and local, C_i=f_i(X_i), the gain is **exactly the total correlation of the class map**, not the number of pixels per block or an abstract entropy reduction from naming an already determined label. It is always nonnegative in this ideal marginal comparison; it vanishes iff the labels are independent. Its maximum is (B-1)log2 k because TC(C)<=sum_{i!=j}H(C_i) for any j. It is achieved by all labels being one common uniform k-valued latent variable. The label map's exact entropy then costs log2 k, not B log2 k, and the independent-block baseline repeatedly pays the information shared across blocks.

For a possibly nonlocal or randomized classifier the extra term sum H(C_i|X_i) prices information which is not determined by the individual local block; correlation gain is useful only if it exceeds that term. This formalizes the source's threshold question with explicit hypotheses. Relative to an ideal unrestricted *joint* code for X, no deterministic invertible classifier/residual representation creates entropy savings: H(C,X)=H(X) when C is determined by X. The routed restricted model incurs excess
```
L1-H(X)=sum_i I(X_i;C_{-i}|C_i) + TC(X|C)
```
for deterministic global C, where TC(X|C)=sum_i H(X_i|C)-H(X|C). This is exactly the remaining conditional correlation and the missing information from other labels. Both terms are nonnegative. A practical benefit is possible for a restricted backend, but neither "homogeneous images always lose" nor "classification always improves compression" is a distribution-free theorem.

## Physical example realizing the sharp gain

Use the source's exact four variance categories (<2, <25, <100, otherwise). For an 8x8 block choose one of four templates: all 0; half 0 and half 4; half 0 and half 12; half 0 and half 32. Their population variances are 0,4,36,256, respectively, giving all four labels exactly. Choose one uniform latent label and repeat that template in every block. Then each block has two bits marginal entropy, while the complete image and label map have only two bits joint entropy. The routed code has zero conditional-template cost; its ideal gain over marginal block coding is 2(B-1), attaining the formula. The source is even homogeneous *within each image*. If instead draw the template labels independently then both expected ideal lengths are 2B and the class map cannot produce a net gain. Thus identical single-block statistics admit sharply different routing value, much like two separate marginal reads can miss a joint CRT interaction.

## Actual flat residual omission

In S14's first "prediction gain" experiment, the flat residual is computed using the rounded block mean, but the helper returns only the sum of compressed class residual lengths and the main reported net adds only class-map cost. This is not a complete lossless payload. Consider B full 8x8 blocks, with an arbitrary constant byte m_i on each. Every class label is flat, every residual byte is zero, independently of the B different block means. The retained class and residual maps are identical for **all 256^B** images. Any fixed-length zero-error augmentation requires at least 8B bits for that fiber; transmitting the block means attains it. Under independent uniform block means the missing conditional entropy is exactly 8B bits as well. The later side-info code correctly includes the means; they are essential only for flat blocks and could be sent in that marked order. Byte overhead may be smaller on correlated means, but this is an exact worst-case/independent-uniform obstruction, not a claim about the empirical source test images.

All predictors and routing maps still need unambiguous dimensions, mode choices, byte framing, and common arithmetic. The initial helper's omission invalidates universal losslessness of that abbreviated register, not all partitioned codecs. Grouping by class also need not destroy useful locality in every source; the correlation identity gives no unconditional backend-size ordering.

## Connections

- [S67g independent modes versus no-revisit interference](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9): a product model can omit the decisive named interaction; here total correlation is exactly the missing class dependence.
- [S315 interactive compression benchmark](https://github.com/eliottcassidy2000/math/commit/ed9bf40270d6db76526a7e6a3f0226757636fbe4): observed bytes are tied to the actual implementation and source, not a universal information theorem.
- [S253 lift-and-decorrelate synthesis](https://github.com/eliottcassidy2000/math/commit/1ab7847ef4a2b9402cf7ce9bf14337571503ffb6): separating a tractable independent model from the residual interaction is the useful move.
- [Littlewood's exact 2×7 CRT interaction variance](https://github.com/eliottcassidy2000/each-problem/commit/607241b759e2be81e5b688d601859709471cd578) reports a genuinely joint statistical component; here its information analogue is a sharp total-correlation saving rather than a sum of separately minimized costs.
- [Coherence versus cost card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md): local optimal choices need not form a global optimum, and their shared labels can carry extra structure.

This is a theorem about explicitly specified source laws and ideal codes, not an empirical compression claim or a proof of an open arithmetic problem.
