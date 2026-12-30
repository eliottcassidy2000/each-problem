# GLN001 — sharp signed pairing code budget with fixed boundary legs

**Status:** Complete linear-algebra theorem about the signed pairing register of the pinned source; not a replacement for its topology-preserving encoding lemma, not a compiled Lean patch, and no global RH/Langlands assertion.

## Actual source
Read completely at constantterm/gln revision 9924a353b78b2920c20fdf585ae0e302d6206451:
- GaussianModel/Foundations/PlanarCrossing/Main.lean: Seed.claim composes Round.claim_of with cut, round, circuit, sort, packing, universal and Narrow dependencies.
- Defs.lean: Near, nearSpan, Rounds, IsSquare, IsThin, CrossingBuilt, Claim.
- ApproximateSpans.lean: all the nearSpan/rounding and tensor lemmas; nearSpan is span of integral near-vectors, not merely an exact real span.
- Division/Main.lean: piecesClaim and divisionClaim, unique decomposition and literal port tags; loose-port budget.
- CompressionStatements.lean: Plane/IsPatch, DivisionClaim, ContractClaim, CutClaim, DrawClaim, RoundClaim.
- Cut/Main.lean: PlaneGluingFamily.total_eq; exists_code constructs decoder on every used edge label and bounds code by three times tile count; cutClaim uses it to transport both pairing and IsDisc.
All paths other than the first are under GaussianModel/Foundations/PlanarCrossing/. [Pinned source](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Cut/Main.lean).

## Exact pairing-only relaxation
Let K be any field, tile-coordinate space K^m. Let B be the bank of unchanged boundary-leg signed imbalance rows and a_1,...,a_s the internal-edge signed imbalance rows, s>0. In the source the integer row entries count true ports minus false ports at each tile; the fixed outer vertex may be included as an additional coordinate. Test all signed coordinate vectors, not just nonnegative multisets. A code partitions the s named internal edges into q nonempty classes; aggregate each row by summing inside its class. It keeps the leg rows B unchanged. Call the code exact for the linear pairing register iff the old and new kernels agree.

Let W=K^m/span(B), r=dim span of the projected internal rows, and u=sum_i [a_i] in W. Then the optimal number of code labels is exactly
```
q_min = r     if u != 0
        r + 1 if u = 0 .
```
If s=0 the code is empty. The total row matters, not just rank.

### Proof
A partition preserves the total row u. Equality of kernels is equivalent to equality of row spans in the full space, equivalently the projected class sums span the projected original rows. Thus q>=r. If u=0, the q class sums have the nontrivial dependence with all coefficients 1 over every field, so q>=r+1 (even when r=0).

If u is nonzero, extend it to a basis of the projected original row space by r-1 original rows (standard basis extension from a spanning set). Keep these r-1 internal names as singleton classes, put every remaining label in the final class. Its projected sum is u minus the chosen rows. These q=r class sums form a basis. If u=0, select r independent original rows and leave them singleton, put all remaining labels into a final class. There must be at least one remaining label since u=0 creates a dependence across the entire nonempty bank. The final class adds no lost row and yields q=r+1. The argument proves both existence and optimality over K. For integer input the rational kernel equality gives exact equivalence for every signed integral test. The partition may depend on characteristic; no universal characteristic-independent choice asserted.

### Physical caveat
The theorem does not promise recovery of the individual edge labels or IsDisc after coding. For example take two internal signed rows (1) and (1) over Q. The pairing kernel is zero and one code suffices, but there is no decoder recovering both original names from one symbol. Source exists_code specifically constructs a decoder and proves IsDisc transport; the weaker pairing statement cannot independently replace it. Nor does the lower bound constrain the source under an exclusively nonnegative or fixed-outer-coordinate test domain. This is the exact scalar-lift versus named-landmark gap.

### Independent finite check
Enumerated all four-row matrices over F2 with three columns and over F3 with two columns, both no fixed leg and first row fixed as a leg. For each matrix and choice, enumerated all set partitions of the remaining internal labels, computed ranks by elimination and compared exact minimum to the formula: 21,314 cases, no discrepancies. These supplement, not replace, the proof.

## Use
This has the same mechanism as the C087 Fermat exhaustion: a preserved global total can consume a dimension (when zero) or replace one explicit mark (when nonzero). Riemann's [physical forest tariff](https://github.com/eliottcassidy2000/each-problem/commit/33c32ef8e22fc52b700a18c57282977174db2e29) preserves anchored components and controls physical pieces. The present theorem instead compresses linear imbalance names; it deliberately refuses to infer a physical forest from signed cancellation. Littlewood's [nearSpan tensor source audit](https://github.com/eliottcassidy2000/each-problem/commit/c6e633bf1273a3a62aeebfa0870b79c53615b368) likewise distinguishes exact registers from approximate ones.
