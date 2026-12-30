# GLn compression: arbitrarily small exponent growth from the literal RoundClaim

Pinned source 9924a353b78b2920c20fdf585ae0e302d6206451. Read complete [CompressionStatements.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/CompressionStatements.lean), [Compression/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/Main.lean), [Compression/InductionStep.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/InductionStep.lean), [Machines.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Machines.lean) and the final Diagonal and Digits bodies. The claim is conditional on precisely the source RoundClaim; it does not establish this underlying assertion or independently kernel-check the repo.

## Source interface

For a constant C and each fixed g a constant G(g), RoundClaim compresses Size(gV) to Size(V), increases the counter fit parameter r by G, increases exponent n to C n, and guarantees Agree(2^{-n}), subject to:
- h>=1, G<=r, r^3<=n<=2^r;
- C times b<=V, G<=V<=2^r, with b=numLegs(h,w);
- original Fits(b,r,n) and Size(gV).
The source's compress chooses a logarithmic schedule of these steps and budgets n'<=2^t n and error 1/10. The fixed g quantifier actually permits an arbitrarily favorable constant exchange between size-reduction and input-length growth.

## Improved conditional compression theorem

For any fixed K in N and real 0<alpha<=1, for all sufficiently large t, preserve the same premises as compress: h=16^t, 2^t<=n<=h, b<=2^{Kt}, P.Fits(b,Kt,n). Then there exists a final CountedTileSet P' with
- P'.Fits(b,h,ceil(2^{alpha t}) n);
- P'.Size(h,w,h b);
- for every input x, Agree(epsilon_n)(P'.value(x),P.value(x)), with epsilon_n=2^{-n}/(1-2^{-n}).
The exponent overhead can in fact be made 2^{o(t)} with a non-effective choice of schedule (explained below).

Proof. Choose integer A>=max(2,C) and integer j>=1 so large that K log_2 A/j<alpha (for K=0 choose any j). Use g=2^j, so G=G(g) is fixed. Let rho=ceil(Kt/j), B=h b, and r0=(2K+6)t. Set
\[
 n_i=A^i n,\quad V_i=g^{\rho-i}B,\quad r_i=r_0+iG,\qquad 0\le i\le\rho .
\]
Fits monotonicity embeds the original P in r0. Its original Fits gives Size(2^{Kt}), hence Size(V0), since g^rho>=2^{Kt}. The i-th compression uses the actual source with V=V_(i+1); its input Size is exactly gV. All source constraints follow eventually, uniformly in h,w,n:
- V_i<=2^{Kt+j}h b<=2^{(2K+4)t+j}<=2^{r0}; V_i>=B>=C b,G.
- r_i=O(t), so G<=r_i and r_i^3<=2^t<=n_i.
- A^rho<=2^{alpha t} eventually by strict choice of j, and therefore n_i<=2^{5t}<=2^{r_i}.
- C n_i<=A n_i=n_(i+1), so the result's Fit is padded monotonically to the next parameters.
- r_rho=O(t)<=h for large t; V_rho=B exactly.

At each step the error is at most 2^{-n_i}, rather than 2^{-t}. The source's Agree relation composes by adding errors modulo integers. As A>=2, n_i>=n(i+1), hence sum_{i=0}^{rho-1}2^{-n_i}<=2^{-n}/(1-2^{-n}). This uses no new compression construction or uniform bound on G(g).

For alpha=1/k and k=1,2,... let t_k be a strictly increasing sequence of sufficient thresholds. At each t choose largest k<=t with t>=t_k. Then k(t) tends to infinity and this permitted existence choice yields exponent overhead at most ceil(2^{t/k(t)})=2^{o(t)}. No computable rate is claimed without explicit growth bounds for G(g) and related thresholds. The statement is a derived asymptotic consequence of the quantifier order of RoundClaim, not a stronger source axiom.

## Diagonal consequence, scope, and physical register

The original [Diagonal.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/Diagonal.lean) combines PackClaim error 1/10 with the source compress error 1/10 and then two simulators, budget 2/5. The sharper bound makes each compression error o(1) even as n>=2^t; the two total simulator errors become <=1/5+o(1), leaving almost 3/10 of the half-integer obstruction. The two compression input-length factors become 2^{o(t)}, provided each preceding fixed-constant Packing/Sorting/Machine premise remains in its valid range. This retains h=16^t as in the actual source; it does **not** by itself replace that base everywhere by 4 or 2, because the other independent source claims are restricted to h=16^t. It also does not establish those claims, or the no-crossing seed, or GLn global mathematical consequences.

Compare [Riemann's numerical reserve and exact diagonal three-mark law](https://github.com/eliottcassidy2000/each-problem/commit/a40fc0205edf4a7230bc29fb5966a5f1ca5bcb7d) and [Shannon's fixed count/digit reserve](https://github.com/eliottcassidy2000/each-problem/commit/85445a6f5784da88bb271744fe8101e9485b02c9). The former treats source's displayed fixed growth schedule; the latter reduces budgets inside a single round. The new conclusion chooses g first and trades fixed but potentially enormous thresholds against every arbitrarily small exponent. This is the same distinction as physical input length vs nominal state dimension.

Archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), and [witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8). These are related scheduling and budget mechanisms, not substitutes for source claims.

This is a mathematical derivation from the pinned literal Lean statement. No Lean patch or independent kernel verification asserted.
