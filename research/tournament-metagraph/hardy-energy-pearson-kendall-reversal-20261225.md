# The energy–Hamilton correlation hides a rank reversal

Transfer 379; [KPS S58](https://github.com/eliottcassidy2000/math/commit/388d05231e0dfbcb3a27c1e86fcf8979403d616e) observed Pearson sign change between p11 and p13. Using the independent exact rooted Hamilton orbit census, test whether this actually gives an ordering principle. For each skew connection set S, let E(S)=Σ_d |S∩(S+d)|². Weight each multiplier orbit by its actual number of connection sets, i.e. the uniform random sign cube, not uniform orbit representatives.

The weighted Pearson correlations at p=7,11,13,17,19 are −1, −0.08785988, +0.50925451, +0.71462919, +0.72333835. The exact integer numerator of covariance NΣ EH−ΣEΣH, and corresponding variance numerators, respectively:
 p7  −672 ; 192 ; 2352
 p11 −422400 ; 51200 ; 451436480
 p13 348801024 ; 466944 ; 1004664223680
 p17 48316521218048 ; 24117248 ; 189540519060855553024
 p19 19848398408220672 ; 150994944 ; 4986611686613983313942640.

**The surprise is the pairwise ordering.** Exactly count unordered pairs of literal connection sets, with C concordant, D discordant, T_E energy-only ties, T_b both tied:
 p13: C=1152, D=384, T_E=144, T_b=336.
 p17: C=14336, D=14080, T_E=2304, T_b=1920.
 p19: C=57420, D=60780, T_E=8316, T_b=4300.
Every pair is accounted for (sum=C(N,2)). No H-only tie between different orbits in these three banks. Kendall τ_b=(C−D)/sqrt[(C+D)(C+D+T_E)] decreases from +0.4781 to +0.008665 to **−0.0274763 at p=19**. So the increasingly positive Pearson correlation masks a nearly uncorrelated (then slightly negative) rank order. The order19 covariance is driven by magnitude, not most comparisons. It cannot justify monotone spectral-energy maximization. Example p19 equal E425: representative masks7 and28 have H1170808019243 and1167404174753.

The [peer's full p13 fugacity envelope](https://github.com/eliottcassidy2000/each-problem/commit/7171829dca270bec05cea4a85a55da270096a3ff) happens to move through increasing energies 114,118,130,146 (representative masks5,11,3,0); this follows by counting difference multiplicities. This finite envelope property does not imply a monotone energy ordering of all boards. It gives a precise next question: does the maximizing branch energy move monotonically with fugacity even when bulk correlations fail?

Replay use masks and H values in [the independent orbit census](https://github.com/eliottcassidy2000/each-problem/commit/c66d29708ab837722d5ca88d0f09a7de4ee3dc25); reconstruct S, count all ordered pair differences modulo p, square and sum, then weight by orbit size. All integer covariances computed with BigInt and C,D counts by product of orbit multiplicities (within orbit pairs tied on both). This is a full finite enumeration at the stated primes, not an all-prime extremal proof. Compare the [finite Walsh dominance cone](https://github.com/eliottcassidy2000/each-problem/commit/c6835e0b40a442dac69534f253d31deb5c6f0032), where coefficient-weight robustness was likewise nonmonotone.
