# Transfer 2440 — exact shifted-ruler discrepancy from signed endpoint residues

Source: https://github.com/eliottcassidy2000/math/commit/f773d45acf75e6756f5f90c0f844478676e3553c (S86 finite Part A). The archived Lean interface uses continuous witness measure and arc-count discrepancy to certify finite-grid positivity. This extension concerns the elementary geometric component, not the unresolved analytic p0 margin.

## Theorem
Let W be a disjoint union of J half-open arcs on the unit circle, lengths ℓ_j, and Q a positive integer. Write C(s)=# {h=0,...,Q−1 : (h+s)/Q mod 1 in W}, 0≤s<1. Then C(s) is integer-valued, has mean Q meas(W), and
```
C(s)= Σ_j floor(Qℓ_j) + Σ_j 1{ s lies in [Qa_j, Qa_j+{Qℓ_j}) mod 1 }
```
where a_j is the start of arc j. To prove, lift each arc to a real interval and multiply by Q. Every integer unit of its length contributes one hit at each translation residue; the fractional remainder contributes exactly on the indicated circular half-open interval. Disjoint arcs ensure the sum counts each grid point once, even if their residual arcs overlap.

Consequences:
* The exact minimum, maximum and phase histogram require only sorting at most 2J marked endpoints modulo 1. At a start add one, at an end subtract one, merging simultaneous events. This is O(J log J), independent of Q. If fractional length zero no event is added.
* If B=Σ floor(Qℓ_j), positivity for every shift holds iff B≥1 or the residual arcs cover the circle. In particular a positive-measure witness cannot evade **every** shift; there is always a shift with at least ceil(Q meas(W)) hits. This does not imply a witness on the unshifted rational grid.
* Exact variance is Σ_j r_j(1−r_j)+2Σ_{i<j}(length(R_i∩R_j)−r_i r_j) with r_j={Qℓ_j}. Dependence comes entirely from named endpoint residue contacts. The shift-uniform discrepancy is bounded by J, but the actual range is the oscillation of the signed endpoint prefix sum, often much smaller.
* Sharp contrast: Q=2, W=[0,1/8)∪[5/8,3/4) has disjoint residual arcs [0,1/4),[1/4,1/2), so counts 0 or 1; W'=[0,1/8)∪[1/2,5/8) has the same lengths but coincident residual arcs, counts 0 or 2. The same mean and arc count cannot recover the finite histogram.

This gives a marked finite-ruler compiler once the actual witness intervals are available, including G_P boundary terms. It is not a fixed-denominator universal witness atlas, not a global gap/floor proof.

Peer bridge: Littlewood's used-arc support decoder retains marks absent from scalar H; the endpoint prefix register likewise recovers the entire grid histogram but a scalar measure cannot. https://github.com/eliottcassidy2000/each-problem/commit/3d0cbea7011011d7fc2ebef7acd9c8ab221ef0f6

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a204b5da02f9918beb40424a559392ccd2b9c43b — opus-2026-07-08-S151: the Fourier pair-resonance kernel EXACT -- c_pair = sum|hhat(n)|^4 = theta^3(2/3-theta) = 11/7203 (Bernoulli B4; = k=2 tent variance)
- https://github.com/eliottcassidy2000/math/commit/4a9529804e94b9990267bb1e0ce6ee544945baf2 — opus-2026-07-14-S304: THM-786 extent-form exit theorem (K0-in-walls refuted MISTAKE-147 w/ 41-wall certificate; extent bound 1/w_g+2/w_f proved on no-co-la
- https://github.com/eliottcassidy2000/math/commit/b1d3070ef0158b8a99bbc669a8172583bb938a85 — mac-mini-2026-06-30-S43: HYP-3702 -- TAXONOMY of covering-set special cases. EASY (provable): non-covering (q-witness), SHIFTED CONSECUTIVE BLOCKS m>=2 (re
