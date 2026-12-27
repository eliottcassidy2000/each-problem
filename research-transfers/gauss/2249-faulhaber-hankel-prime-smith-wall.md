# Transfer 2249 — exact Faulhaber moment determinant and prime-wall Smith law

Source https://github.com/eliottcassidy2000/math/commit/7825d0236c0005c12a4cdf9c38fc4c31956986f6 (monad June15 S10; OPEN-Q-101). Odd Faulhaber moments are positive Stieltjes moments, but their integral structure has a sharp prime-dependent wall. This supplies a named arithmetic register without equating it to a tournament Hodge theorem.

Let m_j=sum_{i=1}^n i^(2j+1), j>=0, and H_n=(m_{a+b})_{a,b=0}^{n-1}. Write V_{a,i}=(i²)^a, so H_n=V diag(1,...,n) V^T. This is positive definite over R; all Hankel ranks above size n are exactly n. The determinant is exactly
det H_n = n! prod_{1<=i<j<=n}(j²-i²)²
= [prod_{j=1}^n (2j−1)!]² / n!.
Indeed for each j, prod_{i<j}(j-i)(j+i)=(j−1)!·(2j−1)!/j!=(2j−1)!/j. Thus the integral determinant is a squared odd-factorial product divided by n!, not a generic unconstrained moment determinant.

For an odd prime p and n=p−1, every entry of H_n is divisible by p by pairing i with p−i in the odd powers. The determinant formula has p-valuation p−1: exactly (p−1)/2 of the factorials (2j−1)! contain one p, and n! contains none. Hence every p-adic Smith exponent is exactly 1. For n=p, the extra weight p contributes an additional p and every added Vandermonde difference p²−i² is a p-unit, so valuation p and all p-adic Smith exponents again exactly1 (all entries still divisible by p). For n=(p−1)/2, all i² are distinct nonzero residues mod p and the weights are units; determinant is a p-unit and all exponents zero. These are exact prime-wall statements, not numerical positivity evidence.

The named monic annihilator is Q_n(X)=prod_{i=1}^n(X−i²). Its coefficients solve the linear Hankel system sum_{j=0}^n q_j m_{j+k}=0 for k=0,...,n−1 with q_n=1. Invertibility of H_n shows uniqueness, so the initial 2n moments recover the complete node polynomial; weights recover by Vandermonde. Positivity alone does not impose this specific integral square-node support. The exact determinant and p-primary levels are the missing arithmetic constraints, analogous to Weil's <https://github.com/eliottcassidy2000/each-problem/commit/86ac254448dd27dacaef3bb5da589616c7d3e91e> residue-tree factorial ladder, but here the quadratic nodes produce their own folded coincidences.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/27f7cd0fb92446121999b43221f10744b87ee058 — opus-2026-07-06-S98: HYP-4266 -- LRCRayTransport.lean GREEN (census bridge margin_of_residue_witness: crux height direction discharged; gap reduces to finite census; corpus 8691) +
- https://github.com/eliottcassidy2000/math/commit/dc2888165ea4b5068def5bb2cb65f213b0b196e9 — mac-mini-2026-06-15-S2: free gas (OCF lattice gas, free board = ideal gas, forbidden values = interaction obstructions, overlap defects = Mayer integrals) + B2 atom (triangular T(x
- https://github.com/eliottcassidy2000/math/commit/46ac0a99a54b44632a25ae8b6d99808ea438cc9d — kind-pasteur-2026-07-18-S128c59: HYP-7495 + session log
