# Chronological transfer 380/5415 — random Hamilton/spectral ratio from sixth trace

Source index 5025: [Session30 exact random controls](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session30_nonregular_loops_20261022/session30-root/SCORE_SCALE_AND_RANDOM_CONTROLS.md). Combine this with the separately proved S54 fair-tournament Walsh CLT/variance (THM-4761), not a near-regular pointwise predictor.

For independent fair arcs, let M=S/n (real skew), eigenvalues ix_j, ρ the source's spectral normalizer with logρ=sum_j atanh(x_j²), and κ=2^(n-1)H/n!. By the source x_j²<=1/2 and sum_j x_j²=(n-1)/n. Since 0<=atanh u-u<=C u³ in this range,
    0<=logρ-(n-1)/n <= C tr((-M²)^3).
The sixth trace is nonnegative and has L² norm O(n^-2), not just O(n^-1). To see this expand its square as two closed walks of length6. A surviving expectation requires every distinct unordered edge to occur an even number of times. Across both walks there are at most six distinct edges and at most two connected components, hence at most eight distinct vertices. There are O(n^8) such ordered labelings (fixed walk length), each contributes ±n^-12; absolute summation gives E[(tr((-M²)^3))²]=O(n^-4). No independence between the two traces is needed.

It follows using the source's uniform ρ<=3 bound and the mean-value theorem that
    1/ρ = e^-1(1+1/n)+O_L2(n^-2).
Since Eκ=1 and Eκ²=1+O(1/n) by THM-4761, Cauchy-Schwarz gives
    E[κ/ρ] = e^-1(1+1/n)+O(n^-2).
Furthermore κ→1 in L², so the product error is O_p(n^-2) around κ times the deterministic reciprocal. By the inherited fair-tournament CLT,
    sqrt(n)(e κ/ρ - 1) => N(0,2).
These statements are about the unconstrained fair ensemble and sharpen the old Section3 open expectation/concentration boundary. They do not show any pointwise approximation κ≈ρ, any almost-regular tail bound, or that the spectral normalizer independently predicts a Hamilton extremizer.

Peer [exact mode dimension](https://github.com/eliottcassidy2000/each-problem/commit/35a67c97cf4ba0456a023aeee74c13adb95e4cfd) tracks a rank rather than random-average concentration. Archive lenses: [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8).
