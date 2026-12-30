# Transfer 978 / death-star S102: finite Fourier smoothing detects the tight boundary, but not the entire marked core

Read the original [S102 commit](https://github.com/eliottcassidy2000/math/commit/80bab00db2072d099a46dff6d6ed0efd3e1678d0), historical [log line 44](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/SESSION-LOG-HISTORICAL-THROUGH-2026-07-21.md#L44-L50), and exact [MISTAKE-235 corrected hypothesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-8879-lrc-gmc-weighted-fiber-analogy-corrected.md). Only the convergent relation-lattice formula survives, not identification with a fixed GMC moment or an AP-core reduction. The original raw 9-box discrepancy was not a tail bound. THM-2051's Fejer-BV sparse relation localization is independently scoped. Prior [Jackson finite relation control](https://github.com/eliottcassidy2000/each-problem/commit/aec771d29eb2d1322edc20daad88f50aaa79acc6) gives uniform O(1/m) bulk error. Here we calculate the *leading critical error itself*, with named owners.

## Exact scaling profile

Let V=(v_i) be a nonempty bank of positive integer speeds, d(t)=min_i ||v_i t|| and M=max_t d(t), with 0<M<1/2. Fix integer p≥2 and let J_{m,p}(x) be the normalized probability kernel |Σ_{j=0}^{m−1} e^{2πijx}|^(2p), of trig degree p(m−1). Put g_δ=1[||x||>δ], f_{m,δ}=J_{m,p}*g_δ and

    μ_m(δ)=∫_0^1 ∏_i f_{m,δ}(v_i t) dt.

Every μ_m is an EXACT finite signed relation sum, with each Fourier coefficient multiplied by the positive-kernel multiplier and support |k_i|≤p(m−1). No formal identification with GMC is needed.

Let φ_p(u)=c_p (sin(πu)/(πu))^(2p), normalized to integrate 1 on R, F_p its distribution function. In particular c_2=3/2. Then for each fixed λ∈R,

    lim_{m→∞} m μ_m(M+λ/m)
      = Σ_{t*:d(t*)=M} ∫_R ∏_{i active at t*} F_p(s_i v_i u−λ) du,       (1)

where active means ||v_i t*||=M and s_i=+1 when {v_i t*}=M, −1 when {v_i t*}=1−M. The maximizers are a finite set: d is piecewise affine with nonzero slopes on the finite arrangement cells. Every maximizer has at least one active slope of each sign, since otherwise it could be improved locally (M<1/2 excludes an active cusp).

Proof. On the normalized interval x∈[−1/2,1/2], the unnormalized kernel is at most min(m^(2p),(2|x|)^(-2p)). Change variables x=z/m; dominated convergence gives total integral asymptotic m^(2p−1)/c_p, and the scaled probability density m^(-1) J_{m,p}(z/m)→φ_p(z) with domination C_p min(1,|z|^(-2p)). This also proves the scaled tail ≤C'_p(1+|z|)^(-(2p−1)). For t=t*+u/m, all inactive indicators are bounded away from their bad walls and their smoothed read tends to 1. Active linear distance shifts by s_i v_i u/m; adding the random smoothing shift with scaled law φ_p gives F_p(s_i v_i u−λ) by symmetry. On a sufficiently small fixed neighborhood the two opposite active slopes imply that for large |u| at least one active smoothed factor is bounded by C(1+|u|)^(-(2p−1)), uniformly for bounded λ. This bound is integrable. Dominated convergence gives (1) locally, extending the shrinking coordinate domain to the entire line. Outside all those neighborhoods, d≤M−η for some η>0, and a bad factor has smoothed value O(m^{−(2p−1)}); multiplying by m makes its integral vanish.

In particular at fixed δ∈(0,1/2), m μ_m(δ) tends to +∞ if δ<M (ordinary positive strict mass), tends to the finite STRICTLY POSITIVE constant in (1) if δ=M, and tends to zero if δ>M. This is a true mathematical tight-boundary diagnostic from a *sequence of finite relation sums* rather than the invalid inference from strict μ=0. It is not a uniform effective bound for arbitrary unbounded speed banks. The constants depend on their distance and arrangement. The endpoint M=1/2 is excluded (g_1/2 is identically zero).

## Named interval expectation, slopes and scale

For each peak let A and B be the active positive and negative speed lists; draw independent Z_i from density φ_p. Formula (1)'s contribution is exactly

    E[( min_{b∈B}(−λ−Z_b)/b − max_{a∈A}(λ+Z_a)/a )_+].

This follows by Tonelli measuring the single interval on which all independent inequalities hold. At λ=0 with one active speed a each left and b right, this is (1/2)E|Z_1/a+Z_2/b|. By Jensen and triangle inequality it is between (E|Z|/2)max(1/a,1/b) and (E|Z|/2)(1/a+1/b). This is not the unsmoothed near-top slope: all active slopes enter rather than just the two extreme constraints, and two independent smoothing coordinates are not a single common clock shift. Scaling all speeds by integer k leaves μ_m unchanged exactly by Haar invariance. In the local formula the contribution divides by k, while the number of peaks multiplies by k; this is a marked conservation law.

## AP / non-AP identical boundary spectrum to arbitrarily high algebraic order

Exact rational phase replay proves both V_AP={1,...,13} and Goddyn–Wong V*={1,...,11,13,24} have M=1/14 and the identical six peaks t=j/14 for j=1,3,5,9,11,13, with one positive and one negative speed at each:
    (1,13), (5,9), (3,11), (11,3), (9,5), (13,1).
Thus their entire scaled profile (1) agrees for every λ and every fixed p. Indeed the **finite smoothing difference** μ_{m,AP}(M+λ/m)−μ_{m,V*}(M+λ/m) is O(m^{−(2p−1)}) uniformly on compact λ intervals. Choose common peak neighborhoods so the two changed inactive coordinates (12 and 24) stay strictly safe in both. Their smoothed values each differ from 1 by O(m^{−(2p−1)}), while the product of the common opposite active factors has integral O(1/m) there. Hence local difference O(m^{−2p}). Off those neighborhoods some factor in each bank is strictly bad, hence each entire integral is O(m^{−(2p−1)}). Summation proves the stated global comparison. By using higher fixed p one can enforce any prescribed algebraic decay rate; the Fourier degree remains finite p(m−1). This is a further obstruction to using only the leading Fourier boundary correction (or any finite order in this adjustable smoothing family) to recover the *whole* physical speed core. It does not assert exact equality of the finite relation sums.

Exact rational replay: for a bank enumerate every cusp j/(2v) and every opposite-slope crossing k/(a+b) with a,b∈V distinct, then compare exact min distances. These include every maximum. For AP n=2..13 the peak counts are 2,2,4,2,6,4,6,4,10,4,12,6 and active pairs as above at n=13. Additionally enumerate all 330 four-speed banks from 1..11, finding 700 maximum sites with M<1/2 and confirming both signs there. A multiwall example {1,2,3,5} at 1/4 has positive speeds {1,5}, negative {3}, so a two-extreme approximation would omit a genuine independent factor. The theorem, not the finite census, proves convergence for all fixed banks.

Three archive lenses: [HYP-8846 pointed-plane boundary transport](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/hypotheses/HYP-8846-lrc14-pointed-plane-transport.md) keeps physical owners, [signed interval near resonance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/continuing6_20260906_lrc_near_resonance.md) separates neighboring components, [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) marks actual heights instead of congruence alone. Peer [full second maximin signed-spine shelf](https://github.com/eliottcassidy2000/proven-conjectures/commit/7662d78126835e129ac9e64e2e639c0bd12e9589) distinguishes actual near-top heights and the two tight rows; this local boundary profile cannot distinguish those rows. No unrestricted LRC(14), GMC, or Collatz result follows.
