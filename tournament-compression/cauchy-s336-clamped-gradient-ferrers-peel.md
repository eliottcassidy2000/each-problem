# S336: binary clamped-gradient filter is an exact Ferrers peel

Source [S336 HIC v3](https://github.com/eliottcassidy2000/math/commit/a5ef4487c6c7ef03b212589f52281812354f2a2f). Its clamped gradient predictor uses left + top - top-left, clipped at the alphabet endpoints. This is not the same as the additive mixed derivative over a cyclic ring. Its zero-residual dynamics at binary alphabet have a remarkably precise staircase.

## Exact transition deletion
Write a binary rectangle with prescribed top row u and first column c, with u_0=c_0. Fill each interior cell by
A_ij=clip_[0,1](A_(i,j-1)+A_(i-1,j)-A_(i-1,j-1)).
For a previous row u and a new row v, if u_j=u_(j-1), then v_j=v_(j-1). If u rises, v_j=1; if it falls, v_j=0, regardless of the preceding v. Hence at the first actual top-row cut v rejoins u exactly and agrees forever after it. If v_0=u_0 the entire row is unchanged. If v_0!=u_0, the first constant run is flipped to merge with the second: exactly the first cut disappears. When there is no cut the entire new row is constant.

Let the original top cut positions be d_1<...<d_t; let f_i count first-column flips through row i. The row-i cut set is exactly {d_j:j>f_i} (empty when f_i>=t). This follows by iteration of the preceding one-row law. Each original cut dies at the row of its correspondingly ranked boundary flip, never earlier. No new cuts can be born. The deleted-cut array in coordinates (i,j) is the Ferrers region j<=f_i. Every monotone deletion path attainable from unit/zero depth increments is realized by a first-column bit word. Unlike an unmarked row count this also recovers which named cut dies, and its first-hit time.

The full binary zero-residual rectangle is exactly prescribed by H+W-1 boundary bits; its cardinality is 2^(H+W-1). The proof has no probabilistic hypothesis. This contrasts with the same cardinality of cyclic mixed-difference zero arrays, which instead flip all entries on a changed row and preserve every horizontal cut.

## Exact random boundary
Under independent uniform boundary bits, the top cut indicators and vertical boundary flip indicators are mutually independent fair bits (the inverse is XOR prefix sum from the common corner). Write T~Bin(W-1,1/2), F_i~Bin(i,1/2). Remaining row cuts are max(T-F_i,0). For a square N=m+1, the last-row probability of being constant is
(1+binom(2m,m)/4^m)/2.
Its expected number of cuts is m*binom(2m,m)/(2*4^m). Indeed T-F_m equals Bin(2m,1/2)-m in law, symmetric about zero. The central absolute binomial deviation is m*binom(2m,m)/4^m by telescoping k*binom(2m,k)=2m*binom(2m-1,k-1), then take half. Thus the expected last-row remaining cuts grow like sqrt(m)/(2sqrt(pi)), despite the deterministic zero chance of new cuts. This is a finite exact absorbing-prefix comparison, not the absolute-difference rule of Gilbreath prime gaps.

## Check
Exhaustively enumerated every top-row/left-column boundary at every H,W in 1..8, 130050 rectangles, and compared the actual clipped fill with the named cut-set law at every row. No exceptions. The experiment can be reproduced by enumerating the H+W-1 bits, extracting the top cuts, counting first-column flips and applying the local recurrence above.

## Connection and limitations
- [S307 one-step peel](https://github.com/eliottcassidy2000/math/commit/9cf54ad0a6a0292e97479e96ca6674b6e9130cc1) distinguishes genuine one-step removal from an asymptotic bound; the binary gradient filter actually carries a named cut deletion operation at each row.
- [S67 generating involution](https://github.com/eliottcassidy2000/math/commit/942574ef2e8e0e06bff570ff2e3fc435962ad9a9) suggests retaining the involution: complementing every bit commutes with clipping and flips the corner but leaves every cut and its death time invariant.
- [S592 regular orbit vs physical geometry](https://github.com/eliottcassidy2000/math/commit/673f7631d81c148413f2bd96bdaa79fe5a7d5d11) warns that a quotient loses ownership. Here the cut count alone does not retain physical column locations, but the sorted original cut labels plus the boundary-clock prefix recover all of them.
- The team's Gilbreath first-hit wall and coarse tape seed certification likewise require an address and a survival label, not just the final step count. In this artificially clipped recurrence the strong no-birth property follows exactly from its local truth table. For prime absolute differences that property fails, so the theorem gives a useful target for a modified potential, not a proof of Gilbreath or an equivalence.
- The historical reported PNG comparisons concern two grayscale cases and a particular filter/backend implementation; this theorem claims no universal compression advantage.

