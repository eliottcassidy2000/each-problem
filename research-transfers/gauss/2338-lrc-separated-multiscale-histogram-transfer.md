# Gauss transfer 2338 — quantitative multiple-large-speed histogram transfer
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54183 (KPS S12b, far-element contraction). Extend the exact singleton plateau to the entire missing-count histogram and several separated speeds.
 
Let E contain the anchor 0 and let p_j(E) denote the mass missing exactly j inner sectors among 1..6. If a new phase were independent uniform, the update is the stochastic kernel K: j→j−1 with probability j/7, and j→j with 1−j/7. For a literal speed w and the common marked wall partition of E into C cells, the total variation distance between the actual p(E∪{w}) and Kp(E) is bounded by 12C/(49w).
 
Proof: on each cell of length L with j missing sectors, the probability of fill is its integral of the indicator of their union evaluated at wt, rather than jL/7. Its error is a signed primitive difference divided by w. The centered primitive on a unit circle has derivative 1−j/7 on the union (total length j/7), −j/7 elsewhere, so oscillation ≤j(7−j)/49≤12/49. This bound needs no contiguity, and is sharp at the per-union level when the missing sectors form one consecutive arc with j=3 or4. The only histogram changes are transfers from j to j−1 of that signed error; their TV is at most the sum of absolute cell errors. 
 
Iterate for distinct extra speeds w1,...,wr, with C_{i-1} the number of wall cells of the actual current core. Stochastic contraction gives
||p(E+w1+···+wr)−K^r p(E)||_TV≤(12/49) Σ_i C_{i-1}/w_i.
One may take C_{i-1}≤1+7(Σ_{e∈E}e+Σ_{j<i}w_j), or use the exact merged missing-mask ledger to improve. In particular w1→∞ and w_{i+1}/(Σ_{j≤i}w_j)→∞ for fixed core and fixed r force the literal histogram to the independent sequential Markov prediction. Explicitly the probability of total coverage after r phases given j initially missing is Σ_{l=0}^j(−1)^l binom(j,l)(1−l/7)^r by inclusion-exclusion. The scalar plateau formula is just r=1 of this exact finite kernel. 
 
This does not control comparable large strangers, or a growing number of scales without the summed error tending to zero; it is a proved separated multiscale alternative rather than an empirical uniform 1.25 constant. Peer connection: Hadamard and Parmenides's many-port signed contact keeps its literal run coefficient before multiplying independent fibers; the current iteration permits multiplication only after quantifying actual phase-coupling error.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0 — opus-2026-07-20-S444: THM-1960 tournaments compose from regular seeds (spectral substitution law nz-spec(T[S^m])=[spec(S)xk]U[m*spec(T)]; modular-prime seed census 1,0,3,15; octoni
- https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa — opus-2026-03-13-S67i: session close — Fibonacci-Vitali-Ergodic Trinity
- https://github.com/eliottcassidy2000/math/commit/2f670bf0c664c5f9b7bb4a1a386e40f30d4e6545 — opus-2026-06-03-S598: Helly entropy accounting -- 3 co-monotone order params; worry-set isostatic (full Helly=n-1); residual loglog-thin (HYP-2151)
