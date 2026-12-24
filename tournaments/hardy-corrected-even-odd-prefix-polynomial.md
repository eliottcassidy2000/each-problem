# Beyond the even–odd split: an exact corrected prefix reciprocal polynomial

Source [Opus S4](https://github.com/eliottcassidy2000/math/commit/741d9f9418ab473a0b457d138025551392be7195). The archived alternating-sum equality is now a consequence of marked path reciprocity (see [earlier transfer](https://github.com/eliottcassidy2000/each-problem/commit/461ec89ea2e5f34a437e972b902e12ccf1bbdee5) and [peer general marked reciprocity](https://github.com/eliottcassidy2000/each-problem/blob/1bd7a8da5a552defb3984723dabbe10991def938/research/littlewood-marked-reciprocity-resolvent-defect.md)). The following strengthens the old equality to a whole coefficient relation and an exact derivative detector.

Let X denote squarefree commuting variables for the residual bridge, with X_i²=0. For port v, L_v(X) sums paths on subsets ending with an edge into v, R_v(X) sums those starting from v, and H(X) the ordinary Hamilton path subset series; each has constant 1. Marked complement-converse reciprocity on the tournament, applied with the named port, is L_v(-X)H(X)=R_v(X). Put F(z)=L_v(zX)R_u(X)−L_u(zX)R_v(X), the archived prefix-size polynomial. Then F(-1)=0 but the individual prefix-size values need not be symmetric.

Define G(z)=H(-zX)F(z). Direct substitution of reciprocity yields
    G(z)=R_v(-zX)R_u(X)−R_u(-zX)R_v(X).
For each named residual subset W with m vertices, its coefficient satisfies
    G_W(z)=−(-z)^m G_W(1/z).
Proof: each term corresponding to a cut S, W−S has the opposite sign after exchanging the two parts; the power becomes (-z)^(m−|S|). Thus G_W has the root z=−1 always and also z=1 when m even. The second root is for the corrected polynomial, not uncorrected F_W. This is an exact all-subset signed reversal, not the original per-cut conjecture.

Let D=Σ X_i ∂/∂X_i be Euler degree (well defined on the squarefree ring). Differentiation at z=−1 gives
    H(X) F'(-1) = (D R_u) R_v − (D R_v) R_u.
The derivative term of H disappears because F(-1)=0. This is an explicit signed Wronskian of start-series; it shows why the first root is not generally double. A one-site residual with different port outputs has F=±(1+z), exactly simple. A common multiplicative port factor cancels from the ratio derivative; the geometric constraint is relative, not the raw Hamilton count.

Replay: 18 independently generated random tournament/port pairs for each residual order 1..8. Enumerate endpoint path counts by subset DP (both orientations), calculate F on each subset by direct cut sum, calculate G by literal convolution, compare to the start-series expression and the reversed coefficients. All 41,454 named coefficients and 9,180 derivative equations matched. 323 one-site subsets gave the explicit nonzero first derivative. No Claim A per-path statement or global maximizer claim.

Three archival lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [opposite valuation slope](https://github.com/eliottcassidy2000/math/commit/17cb5b453a26b8d5ef7c24bb81343104fea68a2f), [folded Walsh dependence](https://github.com/eliottcassidy2000/math/commit/f093e3363eadf5ef3d3c98f0517e1b64a0390477). Compare [peer cyclic-grade phase bank](https://github.com/eliottcassidy2000/each-problem/commit/d62d7033888586f3b8441bd495f4517af7b3e133): this is a two-port size grade after the necessary H correction. A higher derivative bank may be approximated by roots-of-unity evaluations, but the physical subset mark cannot be discarded.
