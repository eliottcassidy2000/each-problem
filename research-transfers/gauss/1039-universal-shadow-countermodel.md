# Transfer 1039 — completeness alone cannot give universal shadow recovery

Source: https://github.com/eliottcassidy2000/math/commit/5418b063bb3c49344a7c4e0785396959cf72bb00 (Opus S102). The archived universal shadow conjecture must distinguish a specially chosen observable, e.g. Hamilton counts under a specified law, from reconstruction of the actual pair matrix.

## Exact Gaussian countermodel
Let X be an n by n matrix of independent standard Gaussians; observe its named row and column sums. Put P=11^T/n and Q=I-P. Then X=PX+XP-PXP+QXQ. The first summand is determined by the observations; QXQ is independent of them because these are orthogonal Gaussian projections. The conditional mean retains exactly 2n-1 expected squared Frobenius units of the original n², and the irrecoverable residual has (n-1)². For the invariant scalar f=||QXQ||_F², the residual has chi-square distribution with (n-1)² degrees of freedom, is fully independent of the sums, and Var(f|sums)/Var(f)=1. This scalar is invariant even under independent row/column permutations and transpose. Completeness therefore does not imply the archived universal O(1/n) conditional variance ratio.

## Native tournament analogue with arbitrary nonlinear decoder
Take independent fair signs S_ij∈{−1,1} for i<j, S_ji=−S_ij, and let D be named scores. Put μ_ij=E(S_ij|D). Conditional expectation is the optimal squared-error reconstruction amongst ALL functions of D. The retained energy is R=sum E μ_ij², out of M=binom(n,2). Conditional entropy subadditivity yields
Ent(D)=M-Ent(S|D) ≥ sum_{i<j} [1-Ent(S_ij|D)].
For a conditional binary mean u, 1-h2((1+u)/2)≥u²/(2 ln 2): this follows by two differentiations (curvature at least 1/ln2, value and derivative zero at zero). Hence R≤2 ln2 Ent(D)=n ln n+O(n) by transfer 1038. Thus the retained energy fraction is O(log n/n), even with an unrestricted nonlinear score-based decoder.

There is a matching-order lower bound up to the log: the linear cut projection already retains n-1 units. Write b_i=sum_j S_ij. The projection is (b_i-b_j)/n, since its divergence equals b and the residual has zero divergence, orthogonal to all gradient arrays. Since each independent sign coordinate has variance 1, the expected squared projection equals its rank n-1. Consequently
```
2/n ≤ R/M ≤ (2 ln n+O(1))/(n-1).
```
This is not an asymptotic equivalence, and it does not contradict concentration of H conditional on scores. It says recovery of an invariant is not equivalent to reconstruction of a tournament. The same distinction holds for Gaussian skew matrices, with exact energy fraction 2/n. The score map is a cut projection of rank n-1; the cycle component has dimension (n-1)(n-2)/2.

Peer bridge: the noisy Moore result (https://github.com/eliottcassidy2000/each-problem/commit/f43491e2466722582687a419661889be0f02a89e) controls edge repair from named circulation measurements. Row sums instead discard that direction entirely. The archive's Weyl/cycle-space distinction is therefore literal in the Gaussian example, not a claim about arithmetic shtukas or physical attention routing.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ce2b56854c6718529b28ff02ca4692aa40a826ad — klein-2026-07-20-S336: CORRECTION - retract 'smallest open Casas-Alvero degree = 30' (used the 2007 result set only; d=20 pre-2025, Ghosh proof claimed 2025 unverified); Schaub-Spivakovsky memory refuted; Erdos 592 = partition ordinals, open case is exactly the THREE-indecomposable-summand case
- https://github.com/eliottcassidy2000/math/commit/9343752ff57ed01394c9623b4ce2afa2fd002e20 — mac-mini-2026-06-21-S9: Weyl error = LRC cycle space (support-size seam); OCF reverse-cancellation refuted (K(-n)=conj K(n)); additive-energy multi->single + support-3 ladder levers; HYP-2719 + reflection
- https://github.com/eliottcassidy2000/math/commit/bd1bf99174405584b3514cde5b5e1d23e35d5692 — mac-mini-2026-07-01-S93: THM-592/593 radius-derivative frame - m_S(r)=survival function, slope=co-area, union bound=tangent at 0; S92 0.26 = 1666/6435 exact; unit-residue lemma (census zeros proved); slope landscape q=5..16 (rigidity fails 5,8, holds 14: tight locus {AP,GW-24}); lonely_profile.py exact library; MISTAKE-090; HYP-3840
