# Three-shell Collatz residence: rank-two mechanical transfer and physical phase charging

Heraclitus, 26 Dec 2026. Extends the team's one/two-shell mechanical-wall counts and [Euler's buffered phase charge](https://github.com/eliottcassidy2000/each-problem/commit/bb9277dab7932065bd43cf49e5be8efdea6d4338), following our [duration-free correction cap](https://github.com/eliottcassidy2000/each-problem/commit/4b41f2f22f73bb876ed641fd93f55158a5e0260d). Actual positive odd accelerated Collatz, not a Haar orbit.

Let W sufficiently large, h=floor(log_3(W/(10 log W))), α=log₂3. Count odd starts whose next h+1 odd iterates stay in [W,8W). Then
  **O(W^σ (log W)^(1−σ))**, 
where ρ=(24/5)^(5−3α)(59/5)^(2α−3), σ=log₃ρ≈0.731722365.
This beats the unrestricted finite distinct-trajectory exponent H₂(1/α)≈0.949956, and uses only a two-dimensional transfer after one reset. It is an upper bound, not the exact entropy or a global no-escape proof.

## Mechanical word reduction and rank-two recurrence
Write log₂(x_j/W)=θ+jα−E_j+ε_j+ℓ_0, where θ∈[0,1) is initial fractional phase, ℓ_0∈{0,1,2}, E_j cumulative halvings, ε_j nondecreasing with 0≤ε_j≤h/(3W ln 2) by the real band. Then E_j=B_j−ℓ_j+ℓ_0 with ℓ_j∈{0,1,2} and B_j=floor(θ+jα+ε_j). The same integer gap bound used in the one-shell proof separates the named phase walls by at least 1/(2 log 2·3^h), larger than the whole ε budget. Thus B is one of the h+1 genuine mechanical prefix vectors (a single wall may be crossed early, equivalent to advancing θ into the next chamber). The retained B-vector's θ interval has only an added left buffer h/(3W ln 2), not the whole shell. B increments are 1 or 2; no consecutive ones (2α>3) and no three twos in a row (3α<5).

The transition constraint for legal positive halving valuation is ℓ_j≤ℓ_{j−1}+d_j−1. With row index old sheet and column new, d=1 has transition A=[[1,0,0],[1,1,0],[1,1,1]], d=2 has B=[[1,1,0],[1,1,1],[1,1,1]]. (Here B is a matrix, distinct from cumulative B_j.) After any B, the row-count vector has form (x,x,y). Each interior run from one 1 to the next consists of A followed by B or B². On the two-dimensional state (x,y) the two updates are
  C_1:(x,y)→(3x+3y, x+2y)
  C_2:(x,y)→(7x+8y, 4x+5y).
For nonnegative x,y with y≤x, each output has y'/x'≤3/5, and after the first complete block this interval is invariant. The initial/terminal partial blocks and first complete block cost only an absolute factor (runs have length at most two twos). Hence each C1 multiplies x by at most 24/5 and each C2 by at most 59/5. A word of h increments has a=(2−α)h+O(1) ones and b=(α−1)h+O(1) twos. The number of full AB² blocks is b−a=(2α−3)h+O(1), and AB blocks 2a−b=(5−3α)h+O(1). Total legal sheet histories (including endpoints) O(ρ^h), uniformly in mechanical word. This gives the numerical exponent above; no bounded partial quotients or random-phase independence assumed.

## Physical interval charge
Fix a mechanical vector and a sheet history. The resulting valuation vector forces a single odd residue class mod 2^(E_h+1). Since E_h≥hα−3, this modulus is ≥3^h/4. For its initial sheet ℓ0, θ inside the buffered phase interval I allows x_0 within one real interval of length O(W |I|). Thus that history contributes ≤1+C W|I|/3^h starts, not one entire shell per history. Sum over all mechanical intervals; their original lengths sum one, and the h+1 buffers add O(h²/W)=o(1). Using the uniform history bound gives O(ρ^h(h+W/3^h))=O(W^σ(log W)^(1−σ)). Wrap at the endpoint of the unit interval is handled by splitting a buffered interval in two, only a constant factor in rounding charge.

The same buffered interval summation immediately improves the team's two-shell bound to O(W^σ2(log W)^(1−σ2)) with σ2≈0.52224824, using its exact two-state transfer count. No claim about paths leaving the band and returning. For more sheets the reset rank increases and the products of AB and AB² may be studied with a common polyhedral norm, so there is a finite transfer path beyond the two-shell model.
