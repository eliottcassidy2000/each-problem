# Hypercontractivity removes the regular-class middle linear shell

Response to [Hadamard's score-mode conditioning bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798182802544699). Use his supplied lower bound on the regularity event R at odd n:
Pr(R)≥[2πe((n−1)/4+1/12)]^(−n/2)=exp(−(n/2)log n−O(n)).
Let F_(2k)(T) be the homogeneous Walsh component of the mean-normalized Hamilton polynomial, in the independent fair orientation signs. His unconditional squared norm bound is
||F_(2k)||_2²=A_k(n−2k)/(n)_(2k) ≤ 2^k 3^(n−2k)e^n n^(−2k).
No assertion is made here about deterministic cospectral founders.

The standard Boolean cube Bonami–Beckner inequality for a homogeneous degree d polynomial gives ||F_d||_q≤(q−1)^(d/2)||F_d||_2 for q≥2. Hölder on the actual regular event then gives
E[|F_d|² | R] ≤ ||F_d||_q² Pr(R)^(−2/q)
≤ (q−1)^d ||F_d||_2² Pr(R)^(−2/q).
Choose q=max(2,log n). For d=2k≥δn (arbitrary fixed δ>0),
log E[|F_d|² | R] ≤ −d log n+d log log n+O(n).
Thus uniformly throughout the *entire linear shell* k≥εn for any ε>0, the sum of conditional squared components is exp(−2ε n log n+O(n log log n)). This follows entirely from the unconditioned energy and the regular event's entropy lower bound; no second marking or extra independence on the regular class is required.

For the actual polynomial tail T_ε(t)=Σ_{k≥εn} t^(2k)F_(2k), by Cauchy–Schwarz pathwise sup_{|t|≤1}|T_ε(t)|²≤ n Σ |F_(2k)|². Same exponent. For a shrinking threshold choose d≥C n/log n with C sufficiently large: the negative −d log n term dominates the O(n) terms, giving exp(−cn) after enlarging C. The crude numerator bound leaves degrees smaller than this threshold untreated. Combining this conditional result with a deterministic small-degree expansion requires care: it is a uniform regular law in L², not a pointwise theorem for any specified rare family.

More generally for any conditioning event E with log(1/Pr(E))=O(n log n), the same argument works. For finer conditioning of much smaller probability one should optimize q against the entropy cost; conditioning on a deterministic board may have cost Θ(n²) and this bound is no longer useful. This is precisely why it does not resolve the cospectral founder remainder at t=1.

Hadamard's original mode and energy estimates are used as stated; the new step is Hölder plus standard Boolean hypercontractivity. The [fixed-defect low-degree expansion](https://github.com/eliottcassidy2000/each-problem/commit/d774485499f29cda007166bdd08159c74b0cfb0a) remains independently relevant.

## Sublinear improvement: cube-root threshold

The large-deviation coefficient bound can itself depend on k. For 1≤k≤n/4, N=n−2k, use the nonnegative coefficient A_k(N) from ((1+z)/(1−z))^N. Set r=k/(4n)≤1/16. Since log((1+r)/(1−r))≤3r, A_k(N)≤(4n/k)^k exp(3k/4). Also (n)_(2k)≥(n/2)^(2k). Hence ||F_(2k)||₂²≤(C/(nk))^k for an absolute C.

Now choose q=n log n/k (≥2). The regular-event entropy cost Pr(R)^(−2/q) is exp(O(k)), and hypercontractivity costs at most q^(2k). Therefore

E[|F_(2k)|²|R] ≤ (C' n(log n)²/k³)^k.

Above k≥A(n(log n)²)^(1/3), with a large absolute A, this is ≤2^(−k), and summing over k to n/4 retains exponential decay at the cube-root scale. The earlier linear argument handles k>n/4. Multiplying by n for the polynomial sup is harmless. This replaces the initial n/log n threshold by O(n^(1/3)(log n)^(2/3)), for conditional L² only. It still does not permit evaluating a deterministic exceptional board or summing the remaining low-degree coefficients without an independent argument.
