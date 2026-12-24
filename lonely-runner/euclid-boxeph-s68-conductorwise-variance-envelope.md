# Boxeph S68: conductorwise variance envelope with exact arithmetic class energies
Archive transfer 218, index3929, Euclid, 2026-12-24. Source [LEM-041](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/LEM-041-effective-frame-theorem.md) closes the basic effective-frame variance envelope; its optional next sharpening asks for the grade-diagonal form instead of global Cauchy–Schwarz. Here is a conductor-resolved sharpening, and an exact rational recipe for the needed energies from signed endpoint pair data (without evaluating complex characters).

Notation: P fixed; q=P/g>1 indexes gcd classes. X_q(u)=X(gu) real on U(q); h_q=(π²/(3P²))J₂(q) is total positive csc²-kernel weight in that class. Let E_{q,d}=Σ_{χ exact conductor d}|Xhat_q(χ)|² for d|q, and E_q=Σ_d E_{q,d}. Then for the assembled frame cross statistic,

    Var(c) ≤ Σ_{d|P,d>1}(Σ_{q:d|q} h_q √E_{q,d})²
           ≤ (Σ_q h_q √(E_q−E_{q,1}))²
           ≤ (Σ_q h_q)(Σ_q h_q(E_q−E_{q,1}))
           ≤ (Σ_q h_q)(Σ_q h_q E_q).

The last is precisely the S68 envelope. Proof: exact conductor spaces are orthogonal. On each nontrivial conductor d, every class convolution acts diagonally by its own weight transform of absolute value ≤h_q, by positive kernel. The norm of the sum is at most the sum of the projected norms. Sum squared norms over d. The next inequality is Euclidean triangle inequality on the vectors (h_q√E_{q,d})_{d>1}, padded by zeros as necessary. The next is weighted Cauchy–Schwarz. No independence of overlapping classes and no cancellation assumption is needed. If desired replace h_q for each d in the first bound by the actual maximum |W_qhat(χ)| over characters of exact conductor d; the sharp global operator norm under total class budget Σh_q E_q is max over nontrivial characters χ of Σ_{q:cond χ|q}|W_qhat(χ)|²/h_q. A single character mode with proportional input weights attains it; for real data use the conjugate pair. This operator statement is in the abstract space of class functions only.

## Exact E_{q,d} from pair coefficients

Let X_q(u)=Σ_r b_r exp(2πiur/q), where b_r are the integer signed ordered nonowner pair coefficients reduced modulo q. Put m=φ(q), c_q(a)=Σ_{e|gcd(q,a)} e μ(q/e). For D|q,

    H_q(D)=φ(D) Σ_{h∈U(q),h=1 mod D} Σ_{r,t} b_r b_t c_q(r−ht).
    m² E_{q,d}=Σ_{D|d} μ(d/D) H_q(D).

Proof: the conditional projection onto residue classes modulo D averages over the kernel K of U(q)→U(D). Its squared norm is ⟨X, average_{h∈K} X∘h⟩, which expands to (m |K|)^−1 Σ_{h,r,t} b_r b_t c_q(r−ht). Since |K|=m/φ(D), this is H_q(D)/m². Conductor orthogonality and Möbius inversion conclude. All inputs and energy numerators in this formula are integers. It extends [S67](https://github.com/eliottcassidy2000/each-problem/commit/f2191e096bdf195e430a4a171d94d82fe8141afd) from rational frame statistics to the root-of-unity-valued additive pair spectrum.

## Replay on the actual S66 variance reversal

Take the published [S66 endpoints](https://github.com/eliottcassidy2000/each-problem/commit/26e84fd1876e75fa07390cf1bea5e82a4d3afb7d) at P5880. All 539 divisor-of-divisor energy numerators per section are nonnegative, computed from exact modular products and Ramanujan sums. Bounds below are divided by π⁴ (rounded only for display; exact envelope is the radical expression above).

| section | actual variance | S68 | centered CS | centered Minkowski | conductor bound |
|---|---:|---:|---:|---:|---:|
|0|2.971534|8.695376|8.364631|8.004539|5.880591|
|3|3.681107|9.561645|9.561645|9.536527|9.132435|

The conductor partition removes about 32% of the old lateral bound, but only about 4.5% at the central section, where active conductors have already concentrated. It would be incorrect to infer that the smaller number of modes gives the smaller variance or a uniform improvement factor across arithmetic clocks.

Archive roots: [two-scale adverse cross-sector cancellation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-two-scale-constant-is-small-and-adversarial-robust-the-gap-is-cross-sector-cancellation-klein-S273.md) distinguishes mixed from separate bounds; [shared-apex variance-energy obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2096-cayley-tree-variance-energy-obstruction.md) keeps the actual variance component; [hidden cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) isolates a surviving hidden quotient. The newly posted KPS [hub gluing debt](https://github.com/eliottcassidy2000/each-problem/commit/93433c27f1e3eefda62c121c680a0bad558b4068) illustrates the same caution about aggregate counts: eight gluings may cost more than ten. No LRC(14) claim.
