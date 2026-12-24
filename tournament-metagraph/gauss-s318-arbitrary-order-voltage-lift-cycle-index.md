# S318: arbitrary-order signed wiring lifts and exact cycle inventories

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/VOLTAGE_LIFTS.md) solves the involution lifting question in ordinary pre-merge wiring. We extend the test to a base permutation g of **any finite order**, retaining the cycle structure on the ordinary vertices. This is a weighted signed-fibre graph theorem, not a guarantee of lifting through the literal tiling darts.

Let d_ij=a_ij−b_ij be the sign-character block of the ordinary dart matrix on double (chiral) fibres. A base automorphism g of order m preserves fibre sizes and merged weights. Require |d_ij|=|d_g(i)g(j)| and the signed diagonal equality (for every color if relevant). On the graph Γ of nonzero off-diagonal odd entries, the sign consistency constraints are
e_i+e_j = w_ij mod2,
where w_ij is the sign mismatch under g. Retain every color constraint, merging their supports into Γ including isolates. This is exactly the source's coboundary test **without** the involution-specific extra edges.

Assume every cycle constraint sums to zero, so choose any solution e_i. The resulting lift L sends a fibre label i with sheet bit s to (g(i),s+e_i). All lifts are obtained by adding constants v_C∈F₂ on each connected component C of Γ; let c be the number of components. The base g permutes the components.

## 1. Same-order versus doubled-order lifts

Put f_i=Σ_(t=0)^(m−1)e_(g^t i). Then L^m is a deck flip with bit f_i on fibre i. It covers identity and preserves the signed wiring, so f_i is constant on every component. It is also invariant under g (cyclically shift the sum), hence constant f_O on every orbit O of components. Let ℓ_O be the size of that orbit (dividing m). Changing solution by v_C changes f_O by
(m/ℓ_O mod2) Σ_(C∈O) v_C.
This identity is simply the m repeated visits, ℓ_O components at a time.

**Theorem.** A lift of order exactly m exists iff f_O=0 for every component orbit with m/ℓ_O even. There are then exactly
2^(c−#{O:m/ℓ_O odd})
such lifts. All other lifts have order 2m. If the condition fails every lift has order 2m. For g of odd order liftability always implies a same-order lift because m/ℓ_O is always odd.

Proof: a lift covers a permutation of order m, so its order is either m or 2m according to whether its mth power is identity or nontrivial deck. On an even-quotient component orbit the mth flip is unchangeable; on an odd-quotient orbit imposing f'_O=0 costs exactly one independent parity equation on its ℓ_O component bits. Different orbits involve disjoint bits. This gives the exact obstruction and multiplicity. For m=2 it explains the source's additional involution constraints in orbit-constant form. In particular an ordinary lift of an involution may still always square to deck, as in the source's C8 double cover of C4.

## 2. The full cycle-index polynomial of lifts

For each cycle K of g on double fibres let d_K be its length and let O(K) be the orbit of Γ-components it visits; ℓ_O divides d_K. Define initial parity
p_K=Σ_(i∈K)e_i.
If the final parity is zero, the ordinary lift of this fibre cycle is two cycles of length d_K; if one, it is one cycle of length 2d_K. Under a component-constant modification v, the change in that parity is (d_K/ℓ_O mod2) z_O where z_O=Σ_(C∈O)v_C. Hence all potentially changed fibre cycles within the same component orbit switch together, not independently.

Use variables X_j marking cycles of length j. Set M_d(0)=X_d², M_d(1)=X_(2d). The exact cycle-inventory over **all feasible ordinary-wiring lifts** of g is
(∏_(K singleton-fibre cycles) X_|K|)
 × ∏_O 2^(ℓ_O−1) Σ_(z=0,1) ∏_(K:O(K)=O) M_(d_K)(p_K+(d_K/ℓ_O mod2)z).
Addition in the argument of M is binary. On each component orbit exactly 2^(ℓ_O−1) choices of its component constants have either given parity. This proves the factorization. Setting X_j=1 recovers 2^c lifts. Restrict z to satisfy the order-m criterion of section 1 to enumerate only same-order lifts (and obtain zero if obstructed); the complement counts order-2m lifts. Thus ordinary cycle types can reveal correlations concealed by a fixed-point polynomial alone.

A useful corollary: if Γ is connected, every lift differs by global converse only. Every fibre cycle of even length has a forced split/join type; every fibre cycle of odd length switches type simultaneously between the two lifts. For an even-order g a connected Γ either permits exactly two lifts of order m or both have order 2m, whereas for odd m precisely one of its two lifts has order m. This addresses the all-order lift inverse *conditional on base automorphism and signed consistency*, not the rigidity of the full metagraph.

## Check and generalization boundaries
The formulas require no graph completeness: zero odd entries simply give no equations. Signed diagonals are still absolute invariants. Relative labels and the chosen initial solution may change under gauge, but the final sum over the affine solution space is invariant. A group of several base automorphisms might require compatible choices simultaneously; a pointwise same-order lift for each generator does not by itself split the full group extension.

## Cross-index
- [S115 odd-eighth affine groups](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S115.md): a split cyclic phase and an actual nonlinear lift are distinct.
- [S174 palindrome and quadratic norms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S174.md): compare ordinary and converse sectors before changing a gauge.
- [S246 periodic apex Jordan bounds](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S246.md): a repeated formal step can accumulate an additional independent register.
- [Fermat's single-twist compression](https://github.com/eliottcassidy2000/each-problem/commit/0ed31e4f77d6fc6e2b17a7be9de1199948fda765) keeps a sign character distinct from its zero mode; here the missing sign block governs whether the base order doubles. This does not establish a periodicity of the number of tournament classes, or a halting encoding in iterated automorphism groups.
