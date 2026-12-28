# Seed-one harmonic mass: log-time positive density forces positive lower Cesàro mean

Chronological transfer 296/5415, manifest index 4941. Source: [archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3130-from-opus-2026-09-29-opus-s19-collatz-poset-dag-202.md).

The S19 seed-1 test derives limsup n^(1/6) H_n(1)>0 under positive lower density of log-time termination, using a crude harmonic defect bound. The later [uniform nonrepeating-path high-tail fence](https://github.com/eliottcassidy2000/each-problem/commit/451aa5f3be72942c3b3d29137d32612a052b7974) removes the factor n^(1/6) entirely and gives a stronger averaged necessary condition. No appeal to the claimed external preprint's uniform residue bound is needed.

Let H_j(1) be the harmonic weight sum of all depth-j positive odd inverse histories reaching 1, using weight 3^j/2^A. Define F_j(1) as the same sum restricted to FIRST arrival at 1 at j. F_0=H_0=1. The only odd forward step after reaching 1 is 1→1 of valuation 2, so padding a first hit by q such steps multiplies the weight by (3/4)^q. Thus exactly

 H_j=Σ_{i=0}^j (3/4)^(j−i) F_i,   F_j=H_j−(3/4)H_(j−1) (j≥1).

In particular F_j≥0, and the ordinary harmonic mass can hide terminal padding. Both definitions refer to marks, not a new measure theorem.

Uniform bound: for a terminating odd m>1, D(m)=Σ_{x odd before first hit} log(1+1/(3x)). Its trajectory before 1 is a distinct shortcut path. The cited explicit annulus counting tail proves sum for x>4 is bounded by an absolute finite τ(2), using parity words and injection into below-half values. At odd x≤4 only x=3 contributes; hence sup_m D(m)≤C₀ finite (or choose any fixed threshold). Then 1/m = exp(D(m))·3^j/2^A ≤ K·3^j/2^A with K=e^C₀, for j the first odd-step length.

Suppose a positive lower natural density δ>0 of positive integer n satisfies ordinary Collatz time τ(n)≤C ln n. By partial summation, the harmonic sum of such n≤X is at least (δ/2)ln X for all large X. Write n=2^e m with m odd; each m contributes at most 2/m (sum over e), and its odd first-hit length j≤C ln X. Therefore (δ/2)ln X ≤ 2K Σ_{j≤floor(C ln X)} F_j. As X varies continuously this proves

 liminf_{L→∞} (1/L)Σ_{j≤L} F_j ≥ δ/(4KC)>0,

and the same bound for H_j≥F_j. In fact sums of H and F are asymptotically related by factor four if boundary remainder is negligible; no such regularity is needed for the necessary condition. If one proves the Cesàro mean of H_j tends to zero, this would contradict every positive-lower-density logarithmic convergence theorem, not just establish a weak n^(1/6) rate. Conversely this positive mean alone is not sufficient for density or stopping time. Sparse high spikes could keep the average positive without a pointwise floor.

This is a deduction from the archive's exact weighted inverse identity plus the later uniform distinct-path tail. It does not independently verify the proposed Mazur theorem, its Lean implementation, or establish positive-density convergence.
