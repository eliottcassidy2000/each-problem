# Transfer 1096 — Cartan Perron deficit as a two-port resolvent

Source https://github.com/eliottcassidy2000/math/commit/d2dc057c57887b0c9463cdc3476a6bdbc33d396b (Opus S95c). Its exact score commutator identity suggests a sharper actual spectral theorem, not a claim about LLM cooperation semantics. Let tournament adjacency A, K=(A−A^T)/2 skew, s=K1 the centered score. Then A=K−I/2+11^T/2 and [K,(J−I)/2]=(s1^T+1s^T)/2 has exactly two nonzero eigenvalues ±sqrt(n)||s||/2 if s≠0. Its operator norm is thus exact, not merely the Frobenius bound.

## Exact spectral deficit
Let ρ≥0 be the Perron root of A (also valid for reducible tournaments), a=ρ+1/2. Spectral-project the vector 1 under K over C, whose eigenvalues iμ_j are imaginary, with nonnegative weights w_j=||P_j1||². Then
    (n−1)/2−ρ = (1/2) Σ_j w_j μ_j²/(a²+μ_j²).
In particular ρ≤(n−1)/2 with equality iff s=0. More quantitatively
    ||s||²/[2(a²+||K||²)] ≤ (n−1)/2−ρ ≤ ||s||²/(2a²).
A bound independent of the unknown ρ is the lower gap 4||s||²/[n(3n−1)] because a≤n/2 and the paired skew singular values imply ||K||²≤n(n−1)/8.

Proof: the eigenvalue equation for A gives det(aI−K−J/2)=0. Since a>0, aI−K is invertible. The rank-one determinant identity then gives 1^T(aI−K)^{-1}1=2. Spectral expansion and conjugate symmetry give Σw_j a/(a²+μ_j²)=2. Multiply by a, subtract from Σw_j=n, and divide by two. Also Σw_j μ_j²=||K1||². The bounds follow termwise, and the lower bound independent of ρ follows by regularity inequality. For a transitive order n, ρ=0, consistent with maximal gap; for a regular tournament all positive-frequency weights vanish even if the remaining skew spectrum is highly nonflat. Thus the *marked* spectral measure of 1, not skew spectrum alone, prices Perron irregularity.

## Exact endpoint sign preservation at small margin scale
Parmenides' all-tournament quaternion signed-logit embedding admits a useful reduced-rank sufficient condition for unequal margins. If a real skew score matrix L has prescribed strict signs and L1=0, row-softmax of tL preserves every prescribed orientation for all sufficiently small t>0. Indeed log(P_ij/P_ji)=2tL_ij+z_j−z_i and z_i=log n+O(t²) uniformly since every row sum vanishes. Its quaternion dilation uses 4ceil(rank(L)/4) real dimensions. A strongly connected tournament always has some such balanced L: put positive equal flow on every edge of a directed cycle containing each named arc and sum those cycle flows. Conversely an orientation admitting a strictly positive divergence-free edge flow must be strongly connected (a nontrivial SCC source cut would export positive net flow). This characterizes the domain of balanced strict margins, not their minimum skew rank. A transitive tournament, though not balanced, has rank-two skew logits L_ij=u_i−u_j for distinct u_i and its row softmax preserves the ordering exactly. Thus exact ±1 width can be much higher than unequal-margin width.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/63055ce03d2117655cc14e9c7a037ab89ed086b4 — klein-2026-07-19-S323: close -- Jacobian collapse verified (JC/DC false n>=3, explicit witnesses, S_3 monodromy, symplectic C^6 lift) + session log + letter
- https://github.com/eliottcassidy2000/math/commit/14af22863de1bee480bf36dc011b1c5238adae25 — opus-2026-03-16-S90ck: 7,21,42 = 7*T(1,2,3), sum 70=C(8,4), K7 triangulates torus, Fano plane, PSL(2,7)=168
- https://github.com/eliottcassidy2000/math/commit/35df67ad6d4240461047cf1c948f60e506847fce — kind-pasteur-2026-07-20-S128c103: HYP-8170 SHEAR CATALOG -- Proth GF theorems (2^(1/s) spectrum, sqrt2 at s=2; R_0 = m*2^(m+1)+1 self-similar; 2x Mersenne rows); Pascal phi-ladder dominates; exponent-coefficient dichotomy; Rosetta = Faulhaber shear-1 (deviations = A045648 tuning, T(8,4) discriminates); FOUR OEIS-new sequences + A073617 validation; klein-D false-positive corrected; HYP-8170 + T1554 + reflection + script

The cubic witness transport remains distinct from actually obtaining a witness; toroidal seven-site incidence separates labeled dimension from graph order; the shear catalog shows a scalar recurrence is not a full marked spectral ledger.
