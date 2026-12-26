# Third-order antithetic cube designs: exact support cutoff and Hadamard equivalence

26 Dec 2026. Pure finite probability/combinatorics prompted by the antithetic Monte Carlo sampling citation in the [pinned credits reading](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/credits.md). No signing, hidden-state, security or attack mechanism is considered. This is a mathematical cube/matrix transfer to the archive's Hadamard and paired-tournament themes.

Let X∈{−1,+1}^n have an arbitrary probability law with finite support. Write μ(S)=E∏_{i∈S}X_i. Call it a third-order exact design if μ(S)=0 for 1≤|S|≤3. (This is precisely uniformity of all marginals of at most three distinct coordinates.)

**Theorem.** Every such design on n≥1 coordinates needs at least 2n distinct support points, even allowing arbitrary positive real atom weights. A design on exactly 2n points exists iff a real Hadamard matrix of order n exists. At equality the measure is uniform. In particular when n>2 is not divisible by four the support size is at least 2n+2. At powers of two, the Sylvester matrices give actual tight designs.

**Proof.** Condition on X₁=±1, each of mass 1/2. Third-order orthogonality implies the conditional means and pair moments of (X₂,…,X_n) vanish on each slice separately: use both μ(S)=0 and μ(S∪{1})=0 for |S|=1,2. Thus on each slice the n functions 1,X₂,…,X_n are mutually orthonormal in the finite weighted L². At least n atoms are required in each slice. If exactly n atoms occur there, the square matrix of their function evaluations multiplied in each row by the square root of that atom's conditional weight has orthonormal columns. Its rows are also orthonormal; their squared norms are n times their weights, forcing every weight=1/n. Unweighting gives a ±1 Hadamard matrix of order n. If no such matrix exists neither slice can attain n atoms. The familiar divisibility condition follows by normalizing three rows: two nonconstant rows each have half their signs positive, and orthogonality forces each of their four pair-sign blocks to have n/4 entries.

Conversely normalize a Hadamard matrix's first column to +1. Use its n rows as the slice X₁=+1 and add the antipodes of all rows as the slice X₁=−1. Odd-degree moments cancel by antipodality; every pair moment vanishes by column orthogonality. This is an exact equality construction, not merely a bound.

## Robust third-order moment tariff

Without assuming exactness, let m be the number of support atoms and let F={∅,{2},…,{n}} ∪ {{1},{1,2},…,{1,n}}. Its 2n feature monomials have Gram entries G_{A,B}=μ(A△B), trace 2n, rank≤m. Thus tr(G²)≥(2n)²/m by Cauchy–Schwarz on its nonzero eigenvalues. Count the off-diagonal symmetric differences:
    2n μ({1})²
    +4 Σ_{S⊂{2,…,n},1≤|S|≤2} [μ(S)²+μ(S∪{1})²]
    ≥ 4n²/m−2n.
This deficit is an exact single distinguished-coordinate information budget. Averaging the identical inequality over the distinguished coordinate gives the symmetric tariff
    (6−4/n) Σ_{|S|=1} μ(S)²
    +4 Σ_{|S|=2} μ(S)²
    +(12/n) Σ_{|S|=3} μ(S)² ≥ 4n²/m−2n.
For the first coefficient, a singleton is distinguished once with weight 2n, and in the other n−1 choices with weight 4. The second coefficient is always 4, either from a two-element subset or from its one-element remainder when distinguished. The third occurs for the three choices of distinguished coordinate belonging to it. The right side is positive precisely when m<2n. This quantifies a tradeoff without assuming that any near-design is uniformly weighted.

The equality statement for exact designs gives a precise bridge to the open all-orders Hadamard existence question at n divisible by four. The target here is third-order cube marginals, not the ordinary tournament Hamilton attainable-count problem. The first follower question is whether the symmetric deficit inequality is sharp at non-Hadamard orders under additional antipodal symmetry, or whether the two conditional slices force a stronger obstruction. No cryptographic applicability is asserted.
