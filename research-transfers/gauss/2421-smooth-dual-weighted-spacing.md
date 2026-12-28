# Transfer 2421 — smooth-dual-specific endpoint charge halves the spacing again

Source: https://github.com/eliottcassidy2000/math/commit/6da5f7a17a257c4e7255e6378be60cd1f2a9bdc5 (mac-mini S22), unifying bound g=(1,0,0,1/10,0,0,1). Instead of coupling the complete joint law, directly compare its scalar expectation under independent replacements.

Let u_j(t)=v_j(t)/(10*7^j), where v_0=(10,0,0,1,0,0,10) and v_(j+1)(t)=(7-t)v_j(t)+t*v_j(t-1), as in transfer 2419. This is expected g after j independent future uniform labels. On an earlier physical cell I where t sectors are missed, the next added clock's contribution to that scalar is u_j(t)+(u_j(t-1)-u_j(t))*1[label belongs to the missed set]. The missed-set measure per full period is mu=t/7. The integral on I differs from averaging by at most
|u_j(t-1)-u_j(t)|*t(7-t)/(49e)
by the interval lemma in 2420. At t=0 the contribution is zero. Thus telescoping in order from the last actual clock backwards (replace later clocks first) bounds the total expectation error by sum_j C_j W_(r-j)/e_(r-j), where
C_j=max_{1<=t<=6}|u_j(t-1)-u_j(t)|t(7-t)/49.
This hybrid is valid with the actual earlier configuration and only later labels independently modeled; no assumption of independence among the actual fast clocks is made.

Exact constants [j,maximizing t,numerator,denominator]:
[[0,1,6,49],[1,1,36,343],[2,1,216,2401],[3,1,1296,16807],[4,1,7776,117649],[5,1,46656,823543],[6,2,44330,823543],[7,2,2018110,40353607],[8,2,12889910,282475249],[9,2,11606530,282475249],[10,2,507005510,13841287201]]
For j<=5, the displayed maximum is attained at t=1 and C_j=(6/49)(6/7)^j. For j=0 another tie occurs at t=6. This gives a much smaller charge than uniform TV, e.g. for r=2, sum 7C_j=78/49. For any base of six sites, if every additional speed exceeds K times the sum of all prior frequencies, the error is <=7 sum_j C_j/K. The exact independent-family base caps and slacks of transfer 2419 yield K=14,18,20,18,15 at total sizes 8,9,10,11,12. At k8, 78/(49*14)=39/343 <683/5880; at 13 the same sufficient bound fails. These thresholds (within this scalar bound) result by exact integer comparisons of the displayed constants against the archived slacks; they replace the full-TV thresholds in 2420, not the global assumption that every wide shape has such spacing.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3de780ec155c490463654b5cd644a7b256228c43 — opus-2026-04-02-S2: full-size benchmarks, ablation study, production codec
- https://github.com/eliottcassidy2000/math/commit/950405800c2c5e2b5ab8d065555085f752271253 — opus-2026-03-24-S281: session close — complement symmetry of sub-flows, flat fiber bundle
- https://github.com/eliottcassidy2000/math/commit/af50d0502c128aae2e696144944bb53896960187 — klein-2026-06-30-S46: HYP-3748 -- rigorize step 3 of the lowness lemma. Replace the exhaustive search by (R1) |L|=2 normal form (max small core + 2 large speeds), (R2) 2-parameter optimization, (R3 RIGOROUS FINITE CHECK) bounded min M>14/183 verified n=14 all k (tightest k=12->7/89, margin 35/16287), (R4) unbounded->HYP-3745 (CRT-invariant count + punctured-core wide hole). Bounded case rigorous; unbounded reduced; residual = hard-direction wide hole
Peer connection: Euler's spacing criterion treats all labels; Parmenides' K4 contraction isolates the one required weighted residual. The present scalar hybrid similarly pays only the live two-valued dual response on each cell. No unrestricted LRC14 result.