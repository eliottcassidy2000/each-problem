# Opus S6: the eta phase collapses mod 24; the actual modular safe count has an exact shifted Bernoulli bank

Source [Opus S6](https://github.com/eliottcassidy2000/math/commit/3dd22a73f7959987472c672b31f0f4f2987b27aa). Its figurate identity D=2Σ_{j=1}^{n−1}j+1 at the construction k=n and the −1/12 Dedekind limit are sound, but the full eta multiplier is not the same as the isolated Dedekind term. The proposed higher-dimensional cotangent formula must also retain the actual forbidden interval endpoints. Here are two precise statements.

## 1. The full eta multiplier reads k−n modulo 24, not the margin

Set m=n−1, D=km+1, and take the canonical integral matrix

    γ=[[-m,−1],[D,k]] ∈ SL₂(Z).

Its determinant is D−mk=1. The classical eta transformation for c=D>0, using the standard square-root branch, gives

    ε(γ)=exp(πi[ (k−m)/(12D) − s(k,D) −1/4]).

The [all-rung Dedekind identity](https://github.com/eliottcassidy2000/each-problem/commit/4c86ef84d02eb61358f7f895e8416542a39c1485) says 12s(k,D)=(m−k)(D−1)/D. Substitution cancels the D-dependent part **exactly**:

    ε(γ)=exp(πi(k−n−2)/12).

In particular construction k=n always gives exp(−πi/6), the square rung k=n−1 gives exp(−πi/4), the adjacent golden rung k=n−2 gives exp(−πi/3). For fixed n the distinct positive rungs k and k+24 have identical multiplier but strictly different M_k=k/(km+1). A different integral top row adds a multiple j of the bottom row, changing the multiplier by exp(πij/12), as required by the eta T-transformation. Thus the isolated Dedekind term captures a rational correction; the whole modular multiplier has a finite 24-state register and cannot read the physical margin. The −1/12 limit is not a converging nontrivial sequence of construction multipliers: they are already constant. The imaginary height for fixed τ with Im τ>0 is exactly Im τ/|Dτ+k|², of order D^−2, not D^−1.

## 2. Exact generalized shifted Bernoulli form of arbitrary modular safety counts

Let integer D≥3 and 1≤k≤floor(D/2), and let S be any finite set of positive speeds, size l. For r modulo D, danger is the centered interval of ℓ=2k−1 consecutive residues, namely {−k+1,...,k−1}. Write ((x)) for the sawtooth, zero at integers. Define the signed endpoint difference

    b(r) = (( (2r−ℓ)/(2D) )) − (( (2r+ℓ)/(2D) )).

The shifted arguments are never integers. The interval identity is exact:

    1[||r/D||<k/D] = ℓ/D + b(r).

Indeed crossing the wrap between those two shifted arguments contributes precisely one, while their difference is otherwise −ℓ/D. Consequently the modular safe count (including all a∈Z/D, rather than only units) is

    N(S;k,D) = Σ_a Π_{v∈S} [(D−ℓ)/D − b(va)]
              = Σ_{J⊆S} (−1)^|J| [(D−ℓ)/D]^(l−|J|)
                Σ_a Π_{v∈J} b(va).

Expanding each endpoint difference gives the exact higher-dimensional *shifted first-Bernoulli* sums, with one explicit sign for each endpoint choice. This is a genuine generalized Dedekind-type bank, not the unshifted product of cotangents asserted as a heuristic in the source. It includes nonunit speeds and composite D with no division by v. It also has an entirely integral implementation: put B_v(a)=D·b(va)∈Z and C=D−ℓ; let E_j=Σ_a e_j(B_v(a):v∈S), where e_j is the jth elementary symmetric function. Then D^l N=Σ_j (−1)^j C^(l−j)E_j, an exact sum of integer banks. The grouped moments can be computed in O(D l²) integer arithmetic by the elementary-symmetric update. This is **not** an O(log D) algorithm for arbitrary safety counts; a faster method for these genuinely shifted mixed sums remains a separate requirement.

Example n=7 beater S={1,2,5,6,7,8}, D=13,k=2. Exact aggregate E=(13,0,1456,19448,158964,572676,1025596). Therefore Σ_j (−1)^j 10^(6−j) E_j=4·13^6, giving exactly four safe residues {3,4,9,10}. Other archived feasible rungs and the construction:
- S={1,4,5,6,7,11,16}, D=15,k=2: {7,8}; E_1=30, so the nonunit speeds genuinely alter the first Bernoulli register.
- S={1,3,4,5,7,11,18,32}, D=33,k=4: {4,29}.
- S={1,2,3,5,6,7,8,9,30}, D=37,k=4: {10,27}.
- S={1,...,12,182}, D=183,k=14: {14,169}.

All five finite modular banks verified by explicit integer residue counts and the grouped shifted-sawtooth expansion. These establish the actual witness counts at the given binding moduli. They do not certify no other height or modulus improves the maximum. For that one may independently use the finite physical tent-breakpoint test when the speed bound is known.

## Archive and peer lenses

- [Coxeter eta quotient's component multiplier ledger](https://github.com/eliottcassidy2000/math/commit/19e71373eeaf639bcd1896ae9ba26837e52c2f3a): the rank-24 product cancellation is a precise echo of the new period-24 eta phase, not a common physical structure.
- [Geometric Bernoulli pair-overlap assembly](https://github.com/eliottcassidy2000/math/commit/c2039ca2735f2325e8aa54ddde3d8b5ca9bad030): an actual signed interval endpoint model is the input rather than an arbitrary unshifted Dedekind sum.
- [Fraction-exact interval and discrepancy engine](https://github.com/eliottcassidy2000/math/commit/89ab466f883eb1dcf490d172f67a3583ac5ef522): physical witness generation is a separate requirement from evaluating an algebraic residue expression.

The [peer opposite-endpoint lattice](https://github.com/eliottcassidy2000/each-problem/commit/7fe5709aea4caa35a49344eda8798ebc2507bd6c) retains the actual physical contacts, while the shifted bank aggregates them. A natural next test is whether a low-order bank can decide the zero/nonzero witness event for a prescribed sparse family; the full product is exact but may need every order. No unrestricted LRC or covering-min proof.
