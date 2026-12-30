# A four-label Hamilton–Walsh relation: exact odd-bridge support and a Gaussian variance mixture

The [joint marked derivative theorem](https://github.com/eliottcassidy2000/each-problem/commit/123b14f23d673f8e70cf1c0ae9b0bc699975119a) has a first cancellation invisible in any single derivative. Use its normalization P=H/(n!/2^(n−1)), independent signs s_ij for i<j and skew extension, and Walsh coefficient extraction D_ij, extended by D_ji=−D_ij. Define

    Q = (D₁₂D₃₄ − D₁₃D₂₄ + D₁₄D₂₃)P.

At scale n³ the leading score products cancel by the Plücker relation. At the next scale **the four-site tournament itself reappears**. Conditional on its six internal signs,

    n^(7/2) Q  ⇒  Normal(0, 16(4+8C)),

where C is the number of cyclic triples on the four marks. The unconditional law is a mixture of normals with variances 64,192,320 and weights 3/8,1/4,3/8, respectively, and E Q² ∼192/n⁷. These are variances, not standard deviations.

## Exact support rule

For the Walsh monomial on leftover edges B, each of the three terms adds a matching on the four marks; it gives zero if it tries to reuse an edge of B. By the [even-path formula](https://github.com/eliottcassidy2000/each-problem/commit/b7b8147c6bef49c8bc8d4684f07d70aef45c8082) a completed forest on t+2 edges with c nonempty components gives its traversal sign times 2^c/(n)_(t+2), for t=|B|; all components must have even length. This formula also follows by contracting each interval in the ordering and summing its two directions.

Necessarily B is a linear forest, marked sites have degree at most one, and all components disjoint from the marks have even length. Regard an isolated mark as an arm of length zero.

* Four separate arms: each matching must pair opposite parities. Unless there are two of each it is impossible. Otherwise the two viable pairings cancel. Indeed after relabeling with the two even arms first, orient each completion from even arm toward odd arm. The original edge signs are identical and the matching signs are opposite. Relabeling only multiplies the alternating sum by the permutation sign.
* Two paths each connecting two marks: closing separately repeats an edge or makes a cycle, and cross-pairing also makes a cycle.
* One bridge i…j between marks and two separate arms k,l: only the two cross-pairings can contribute. Traverse each from the k end toward the l end. They traverse the bridge in opposite directions. Accounting for the skew derivatives and the matching signs, the multiplier relative to the first traversal is 1−(−1)^h, where h is bridge length. Thus the bridge must be odd and the two arms must have opposite parity for the completed path to be even. Under those conditions the two terms add; if there are u unmarked components the absolute coefficient is 2^(u+2)/(n)_(t+2).

This is an if-and-only-if description independent of n.

## The first two remaining edges and the tail

For i<j choose k<l as the complementary pair, and let ε be the sign of (i,j,k,l). Put X_i=Σ_{x>4} s_ix. The exact degree-two part of Q is

    4/(n)₄ Σ_{i<j≤4} ε s_ij (X_l−X_k).

Indeed the bridge must be the single edge ij and one of the two arms has one edge. For bridge 12 and arm 3x the two traversals give −4 in the numerator; skew symmetry gives the displayed signs. This shell has energy 192(n−4)/(n)₄² by orthogonality.

At fixed even t≥4, with u unmarked components, the number of fresh vertices is t−1+u≤3t/2−2. Hence the squared mass is O_t(n^(−6−t/2)). For a uniform tail, the original degree-2j energy is at most (4/n)^j/j! by the [absolute-shell estimate](https://github.com/eliottcassidy2000/each-problem/commit/123b14f23d673f8e70cf1c0ae9b0bc699975119a). Each pair extraction only restricts those terms and lowers degree by two. Cauchy–Schwarz bounds the combined tail by nine times the original one; take j≥8 and use the fixed-degree estimate on the finitely many remaining shells. Thus the entire remainder has energy O(n⁻⁸), also conditionally since each fixed internal orientation has probability 1/64.

Finally X_i/√n converge jointly to independent standard Gaussians independent of the six signs. Each X_i has multiplier up to sign the oriented triangle sum on the other three labels, of absolute value 3 for a cycle and 1 otherwise. The resulting squared norm gives the claimed conditional variance. Of 64 four-site tournaments, 24 are transitive, 16 are a triangle with a source or sink, and the other 24 have two cycles (scores 1,1,2,2). This proves the mixture. In particular retaining only the common Gaussian score vector erases the next-order distinction.

Finite check: at n=7 all 210 candidate degree-two monomials agree with the explicit formula. Of 5,985 degree-four candidates the numerator is 0 on 5,769 and each of ±4 on 108.
