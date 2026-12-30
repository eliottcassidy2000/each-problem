# Marked irrational jump sampling: a sharp subsequence tariff

[Hadamard's integrating-factor observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798673868948359) and [physical ballot phase law](https://github.com/eliottcassidy2000/each-problem/commit/e11a718bde76adb907da8f647cc23fa96030538a).

Let F be the right-continuous positive periodic solution of dF=λF dx−Σ j_s δ_{x_s}, λ>0, x_s={sθ}, θ irrational, j_s≥0. Assume j_s≤B(s+1)^−3/2. In the actual shortcut ballot phase θ=log_3 2, λ=−log((1−θ)/θ), the bound follows from the established jump formula j_s=K(1−a)f_s. Put M=Σ j_s; variation is 2M since the rising variation integrates to λ∫F=M. Sampling means exact oracle access to F; no claim about deciding convergence of an integer.

**Theorem.** At most m strategically placed phase samples give a certified interval for M of width O_{λ,B}(m^−3/2). No exact jump weights are needed. The exponent is sharp along m=floor(q/4) for continued-fraction denominators q of θ, in the envelope model where weights vary independently between (s+1)^−3/2/2 and 3(s+1)^−3/2/2, even for deterministic adaptive sampling. This lower bound concerns the envelope class, not the single explicitly specified ballot function.

## Upper bound

For m≥12 take K=floor(m/6), r=m−2K. Start with r equally spaced circular points. For each s<K add x_s and x_s−δ modulo 1, δ=m^−2. Sort all the distinct probes circularly, interpreting the final interval cyclically. Every interval (u,v] has length ℓ≤1/r; any interval containing a named large jump x_s has length ≤δ (because x_s is itself a probe and x_s−δ is a probe). Coincident probes cost nothing extra.

For each interval compute C_i=F(u)−exp(−λℓ) F(v)≥0. The exact differential law gives C_i=Σ_{x_s∈(u,v]} exp(−λ(x_s−u))j_s. Thus [Σ C_i, Σ exp(λℓ_i) C_i] contains M. Its width is bounded by Σ (exp(λℓ_i)−1) times the actual mass in each interval (since C_i≤mass). Charge the first K atoms by δ and the rest by 1/r. As M≤B Σ(s+1)^−3/2 and Σ_{s≥K}j_s≤2B/√K, the width is at most (exp(λδ)−1) M + (exp(λ/r)−1)·2B/√K = O(m^−3/2). Multiplying by two gives the variation certificate. Because the large atoms are covered even if dense smaller jumps coexist in the same short arc, no separation assumption is needed.

One can instead sample actual orbit phases {nθ}: choose a pair bracketing each marked x_s within δ/2, with right probe strictly after it, and choose each uniform grid probe within 1/(10r) of its desired position. Density of irrational rotation permits arbitrarily large n. Such probes give the same order (maximum gap ≤1.2/r; marked gap ≤δ). If measured sample values have guaranteed error η, interval estimates can be widened by O_λ(mη) in total; η=o(m^−5/2) suffices to retain the rate. The finite-clock asymptotic alone does not supply a numerical finite n error certificate.

## Lower bound for the envelope class

Fix q a convergent denominator, and m=floor(q/4). Run any deterministic adaptive algorithm on baseline j_s=(s+1)^−3/2. Record its m sample positions; they partition the circle into at most m half-open arcs. Focus on the q named atoms s=q,...,2q−1. Any two have circular separation at least 1/(2q): their index difference is <q, and the continued-fraction best-approximation bound gives ||hθ|| ≥ ||q_prev θ|| > 1/(q+q_prev). Inside each arc pair the atoms consecutively in circular order, leaving at most one unmatched. There are at least (q−m)/2 disjoint pairs.

For a pair at positions a<b in the unwrapped interval (u,v], perturb the weighted charges by +ε at a and −ε at b; i.e. change j_a by +ε exp(λ(a−u)) and j_b by −ε exp(λ(b−u)), with ε=(2q)^−3/2 exp(−λ)/4. Here j_a,j_b mean weights at the named atom positions. Both altered weights remain inside the stated envelope, since baseline weights for these indices are ≥(2q)^−3/2. Every interval's transformed charge C_i is unchanged. The periodic ODE forces all the observed endpoint values to coincide: their difference propagates by exp(λℓ) around the whole circle and hence is zero. The adaptive transcript, including subsequent queried positions, is therefore identical.

But each pair reduces ordinary mass by ε(exp(λ(b−u))−exp(λ(a−u)))≥ελ/(2q). All pairs have the same sign. Hence total masses differ by Ω_λ(q^−3/2)=Ω_λ(m^−3/2); any certified interval or uniform error bound for this class must pay this scale along the subsequence. This does not assert the lower bound for every m, or for algorithms allowed to compute the exact ballot f_s from its defining series rather than query F.

## Mechanism parallels

- [Marked Pell cusp quadrature](https://github.com/eliottcassidy2000/math/commit/b427f65083570aec85f816bcd8c1f7440cc8e682): isolate singular cells before applying a smooth approximation estimate.
- [e=2 dyadic completion discrepancy](https://github.com/eliottcassidy2000/math/commit/f32792afbc1bd01343803c02b3b5cfa5fd283f5b): preserve individual first-hit progressions, then charge the remaining tail geometrically.
- [Gilbreath three-deletion threshold](https://github.com/eliottcassidy2000/math/commit/6943fc0deb9e0d101674fb9420459f418e8eb429): named boundary reads beat an unmarked full-array tariff. Here the reduction is quantitative rather than a yes/no obstruction.
