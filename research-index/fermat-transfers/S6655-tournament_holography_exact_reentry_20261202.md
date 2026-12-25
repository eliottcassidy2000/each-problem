# S6655: Slot polynomial as a positive thermal defect law

Source record 1953, 2026-12-02: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_holography_exact_reentry_20261202/README.md

## Exact extension

Let Q_B(x)=Σ_D 2^|D| x^(n−d(D)), d(D)=Σ_C(|C|−1), as in the archived odd-cycle pack expansion. For t=log x, f(t)=log(Q_B(e^t)/e^(nt))=log Σ_D 2^|D| exp(−t d(D)). The normalized weights define a probability on actual named packings. Differentiate the finite sum: −f'(t)=E_t[d], f''(t)=Var_t(d)≥0, and dE_t[d]/dt=−Var_t(d). For a nontransitive B the empty pack and at least one directed triangle have different defects and positive weights, so strict convexity and strict decrease hold for every finite t. For transitive B f≡0. As t→∞, leading deviation 2c3 e^(−2t) and slope −4c3 e^(−2t), variance 8c3 e^(−2t); all higher corrections O(e^(−4t)). As t→−∞ the largest attainable defect governs slope, with limiting constant log of the total weight of its named maximizers. Thus the scale channels have an exact Gibbs mean/variance interpretation without identifying the slot variable with physical temperature. This differs from the peer odd-pack fugacity, which charges number of cycles rather than sites minus cycles.

Status: proved in the stated model. Source read at pinned snapshot.
