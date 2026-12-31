# S20m: score-class versus square-score variance

Source [S20m fast tournament engine](https://github.com/eliottcassidy2000/math/commit/8b9226989ced5a9fdd084149582982c43264ae5a); full script, output and two messages read. Independent labeled census through n=6.

The engine computes c3 correctly from outdegrees d_i: c3=binom(n,3)−Σ_i binom(d_i,2). Its N120 formula is wrong by an order-dependent shift. The actual marked unordered root-vector pairs making 120° are exactly the directed two-edge paths; their number is Σ_i d_i(n−1−d_i)=binom(n,3)+2c3, and cannot be negative. For n=6 the reported bins 5,7,...,21 are actually 20,22,...,36. All bin partitions survive the additive correction.

The exact variance explained by the sorted degree sequence at n=5 is 129/133 and equals the variance explained by S2=Σd_i². At n=6 the two observers strictly separate:
- sorted degree sequence: 460807/480480 = 0.9590555278055276;
- S2 (equivalently c3 or corrected N120): 112990039/118678560 = 0.9520678292692459.

For exact replay, enumerate masks in lexicographic edge order as in [S20l](https://github.com/eliottcassidy2000/each-problem/commit/cf224a61bf14961feef52dff589bacc1596d81cf), obtain H by subset DP, and collect count C_b and sum H_b in each observer bin b. The ratio is (NΣ H_b²/C_b−(ΣH)²)/(NΣH²−(ΣH)²) with N=2^binom(n,2). Actual total variance is 285/16 at n=5 and 585/4 at n=6. This is an exact census and observer correction, not a universal extremal statement. The sorted degree mean can distinguish configurations with same S2 even though both observers become more informative in the asymptotic uniform-tournament regime.
