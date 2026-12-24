# Parseval's physical square energy raises the conditional Moore sheet fence

Extends [Fermat's zero-sum signed cubic traces](https://github.com/eliottcassidy2000/each-problem/commit/75119c0484a9437ce7a599b38e6c3c5e895bc9bb) and the [cubic trace scalar tariff](https://github.com/eliottcassidy2000/each-problem/commit/c281f9168c33ab3b99067ba54181460520134f80). Same model only: exact unsigned loads in a reciprocal perfect-matching chart with common free binary sheet group q=2,4,8, fixed root/heads, triangle-free physical graph. The new physical-square lower bounds are **160, 388, 720** respectively. No conclusion for an arbitrary degree-57 Moore graph or existence at the new boundary.

## Energy is exact, and the spectral error pays per squared defect

For nontrivial χ retain Aχ, Eχ=Aχ²+Aχ−56I, Pχ=tr(AχEχ), dimension d=3192/q. Write S for physical square-orbit count. At an unordered base-slot pair with displacement load r_g, sum r_g=q, and Eχ_ij=Σ_g χ(g)r_g. Same-branch blocks and diagonal are zero by reciprocal strip matching. Parseval on the finite sheet group gives
    Σ_(χ≠1) (Eχ_ij)² = q Σ_g r_g²−q² = 2q Σ_g binom(r_g,2).
Because each physical square orbit contributes to two diagonals, summing unordered pairs and the two symmetric entries gives the **exact** identity
    Σ_(χ≠1) tr(Eχ²)=8qS.
This is the binary-sector version of the archived actual short-cycle energy law, not a nuclear-norm estimate.

The scalar identity from the previous trace proof is valid beyond the small-eigenvalue region: for a simultaneous eigenvalue λ of A and e=λ²+λ−56 of E, e≥−225/4 automatically. The integral symmetric A cannot have rational nonintegral eigenvalue −1/2. Choose s=sign(2λ+1), r=(15s−1)/2, δ=λ−r, Dχ=Σδ=8d−15mχ where mχ counts the positive root choices. Since tr E=0,
    Pχ=(225/2)Dχ+Σ[(45/2)sδ²+δ³].
If e≥0 put p=|δ|≥0; the ratio of the absolute error summand to e² is (22.5+p)/(15+p)²≤1/10. If e<0 put c=|δ|≤7.5; the ratio is (22.5−c)/(15−c)²≤4/15. These follow by differentiating the two monotone rational functions, and include zero by continuity. Hence for every signed sector, with no small-T assumption,
    |Pχ−(225/2)Dχ|≤(4/15) tr(Eχ²).
In particular the sum of these absolute errors is at most (32q/15)S. This improves the previous nuclear-transport error bound when many transport units are spread across entries.

## Aggregate sign ledger

There are h=q−1 nontrivial sectors. Let k be the number with Dχ>0 and split all sectors into the signs of Dχ (zero is impossible in these dimensions). Fermat's orthogonality proof gives Σχ Pχ=0, because no transport surplus/hole uses the unique direct displacement in a triangle-free chart.

For any unit count Tχ, |Pχ|≤4Tχ. The total number of transported units is at most 2S and each unit is detected by q/2 characters; hence Tχ≤2S and Σχ Tχ≤qS. If P_+=Σ_(Dχ>0)Pχ, its negative is the sum over the other sign group. Therefore
    |P_+| ≤ min(8k,8(h−k),2q) S = C_k S.
Sum the two signed scalar identities, taking the positive side minus the negative side. This yields
    (225/2) Σχ |Dχ| ≤ 2 C_k S + (32q/15) S.
Now Dχ≡8d mod15. For q=8 the smallest absolute negative/positive values are 3/12, for q=4 they are 6/9, and q=2 they are 12/3. Consequently the following integer thresholds follow directly (S≥ceil[3375 A_k/(2(30 C_k+32q))], A_k the minimum Σ|Dχ| at k):

|q|k|A_k|C_k|minimum S|
|---:|---:|---:|---:|---:|
|2|0|12|0|317|
|2|1|3|0|80|
|4|0|18|0|238|
|4|1|21|8|97|
|4|2|24|8|111|
|4|3|27|0|356|
|8|0|21|0|139|
|8|1|30|8|103|
|8|2|39|16|90|
|8|3|48|16|111|
|8|4|57|16|131|
|8|5|66|16|152|
|8|6|75|8|256|
|8|7|84|0|554|

Minimizing over k gives S≥80,97,90 at q=2,4,8 respectively. The physical-square counts qS are at least 160,388,720. At the lowest eight-sheet threshold the sign budget must use exactly two positive-root discrepancies, rather than all seven sectors having the smallest absolute discrepancy. All-positive and all-negative sectors have much larger thresholds. This only prices the conditional chart. Stronger work should constrain joint eigenspace sign multiplicities and actual diagonal transport allocations, not assert equality is feasible.

## Archive links
- [Exact simultaneous-edit short-cycle energy](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/moore57_metagraph_seams_20261124/moore57-multiedit-energy.md): the full graph's fixed-edge defect energy equals its weighted short-cycle count; the new proof transfers that exact price to nontrivial Fourier sectors under sheet equivariance.
- [Moore cut-projection cumulants](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/hadamard-moore-cut-projection-four-cumulants-degree-seven-20261223.md): squared row mass and signed cubic trace retain different information and must be combined before weakening either.
- [Permutation-valued Wilson action](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/moore57_quadratic_tensors_20261125/WILSON-ACTION-AND-RIGID-MOORE-CHARTS.md): physical loop/contact registers provide nonnegative defect budgets without a continuum or completion claim.
