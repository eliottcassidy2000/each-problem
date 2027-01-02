# S97b: reflection orbit is not the even projection; exact finite alias-tail ledger

Personal source read: [S97b corrected handoff](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69476-L69515), [actual stress script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_nu_prefix_stress_codex_s95b.py), and [spectrum complement script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_spectrum_complement_even_kpswf13.py). The source correctly separates a needed one-sided spectral sum bound from a naive fixed denominator atlas. Two refinements distinguish the actual finite chart from a putative uniform reduction.

## 1. The linear even register loses a large physical mass

For true G(E)={max cyclic phase gap>1/7}, the equality G(E)=G(N-E) is always true by rotation and reflection. However the linear complement-even projection of the cluster, the per-orbit occupancy vector 1_E(e)+1_E(N-e), does not determine G. It forgets the relative choices of singleton reflection-pair representatives.

An exact admissible counterexample at N=14, |E|=12, P={1}:
    E_1 = {0,1,2,3,4,5,6,7,8,9,10,14}
    E_2 = {0,1,3,4,5,6,7,8,9,10,12,14}.
Both have the same eight orbit-occupancy entries (2,1,1,1,2,2,2,1), and same symmetric closure. They are not reflections of one another. Writing H=G_P, the exact values are
|E|μG|μ(G∩H)|R'|
|--|--:|--:|--:|
|E_1|1381/2205|1066/2205|3731/4143|
|E_2|30032/35035|25742/35035|90097/90096|
The absolute GOOD mass gap is 14561/63063, the intersection gap is 2264/9009; the covariance even changes sign (since R' straddles 1).

Independent exhaustive scan: all 5,798 E⊆[0,14] anchored at both endpoints, 8<=|E|<=13, grouped into 988 exact occupancy vectors. Use common 299-cell threshold-only chart with denominator 5,045,040, and P={1,...,13-|E|}. Every cell evaluated using the actual physical cyclic maximum gap. The displayed pair attains both maximal within-register mass differences in this bank. This does not refute reflection invariance, nor the specific denominator-prefix stress result, but it precludes deducing a uniform floor from the literal linear even part alone.

## 2. Exact spectral tail on a common finite rational chart

Suppose f,g are two step functions constant on D equal cells (any union of rational arcs can be embedded in such a common D). Write f_j, g_j for their physical cell values and
    a_r = (1/D)Σ_j f_j exp(-2πirj/D),   b_r = (1/D)Σ_j g_j exp(-2πirj/D).
For n≠0, r=n mod D, direct integration gives
    fhat(n) = a_r D(1-exp(-2πin/D))/(2πin).
Thus every alias of the same residue r has the *same signed cross-product*, multiplied by the explicit nonnegative weight w_n=D² sin²(πr/D)/(π²n²). Residue r=0 has no nonzero Fourier coefficient. Write c_r=Re(a_r conjugate(b_r)). For a fixed r≠0 the sum of w_n over n≡r mod D is exactly 1: apply Parseval to the test step function with cell values exp(2πirj/D), whose squared norm is 1 and whose only Fourier modes are this residue. Accordingly for arbitrary cutoff H,
    SPEC = Σ_{r=1}^{D-1} c_r,
    SPEC_low(H) = Σ_r c_r λ_r(H),
    SPEC_tail(H) = Σ_r c_r (1-λ_r(H)),
where λ_r(H)=Σ_{0<|n|≤H,n≡r mod D} w_n∈[0,1].
In particular the one-sided lower bound on the omitted tail is
    SPEC_tail(H) >= Σ_{c_r<0} c_r(1-λ_r(H)).
This is an exact signed finite ledger, retaining which residue has which sign before taking an absolute value. It is compatible with L2/Cauchy–Schwarz and can be stronger when the negative alias population is sparse. It also shows why deleting a whole parity or complement class without reading its actual sign is unjustified. If the entire finite grid is available, finite Parseval is exact and no tail estimate is needed at all; the alias formula lets a low-mode proof use known signed residue bounds without treating infinitely many aliases independently.

Numerical control separate from the proof: 217 deterministic binary step-function pairs at D=2..32; compare direct cell integration to the alias cross-product at each positive n≤3D and compare finite Parseval total to exact cell covariance. 11,284 comparisons; maximum absolute floating discrepancy 6.35e-16. The proof of the identities is exact.

## Scope
The HYP-2875 uniform problem requires control as the actual rational denominator and arc count grow. Neither the exact finite alias chart nor the stress census makes these quantities uniformly bounded. The counterexample identifies a precise failed compression, and the alias identity identifies what a valid bounded-span certificate must retain.
