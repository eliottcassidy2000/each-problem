# S6054 — exact Gaussian angle lattice on six realized Hamilton denominators

Historical source: [Størmer signatures and Ramanujan twins](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_stormer_ramanujan_20261118/README.md). The archive verifies the four-term relation on 49,57,239,110443 via signed Gaussian valuations, and literal tournament counts at each. We enlarge its physical denominator bank by the known H=3 and H=5 tournaments, and classify **all integer angle relations on exactly these six denominators**, with the phase itself included (not modulo π/2).

Write L=π/4 and θ_x=arctan(1/x). The independent coordinates (L,θ₃,θ₅,θ₄₉) give:
  θ₅₇ = L−3θ₃+θ₅,
  θ₂₃₉ = 4θ₅−L,
  θ₁₁₀₄₄₃ = 8θ₃−θ₅−θ₄₉−3L.
These are exact: for an integer exponent, replace (x+i) by its conjugate when negative, dropping only a positive normalization. The Gaussian products for 3θ₃−θ₅+θ₅₇, 4θ₅−θ₂₃₉, and 8θ₃−θ₅−θ₄₉−θ₁₁₀₄₄₃ are respectively 6500(1+i), 114244(1+i), 195162500000(−1+i). The angles really are L,L,3L, not those values plus turns: θ_x<1/x and θ_x>1/x−1/(3x³) place the first two expressions between 0 and 2, the third between 2 and 3. The Gaussian quadrants then select the exact branch.

The four coordinates are Q-linearly independent. Indeed integer relation with L would force zero signed valuation at every split prime. θ₃ has a single signed valuation at norm5, θ₅ at norm13, θ₄₉ at norm1201; each is ±1 on its own axis and zero on the others (direct factorization of 3+i,5+i,49+i). These norms are distinct rational primes, including 1201 by trial division through 34. The ramified diagonal angle L has zero signed valuation there. Hence all three angle coefficients vanish, and so does the coefficient of L.

## Complete affine integer lattice
For integer m, every solution of
  ∑_{x∈{3,5,49,57,239,110443}} c_x θ_x=mL
has, for unique integers a,c, coefficient vector in the displayed order
  (3a−8c, 4m−5a+13c, c, a, a−3c−m, c).
Conversely every such vector is an exact solution. Proof: collect the four independent angle coordinates above; c₅₇=a,c₁₁₀₄₄₃=c give two free variables. Thus the valuation kernel plus phase test has no hidden torsion or further real-angle condition on this finite bank.

At m=1 it has two shortest L¹ representations, both cost 5:
  L=4θ₅−θ₂₃₉
  L=3θ₃−θ₅+θ₅₇.
If the rare norm1201 pair is required (c≠0), the unique shortest representation costs 7:
  L=2θ₃+θ₅−θ₄₉−2θ₅₇−θ₁₁₀₄₄₃.
The latter Gaussian product is 634278125000(1+i), a direct verification. Minimality is a finite *complete* check, not a bounded heuristic: any improvement or tie has |a|≤7, |c|≤3 since these variables appear explicitly and c appears twice. Evaluate the displayed affine absolute sum in that box; at cost≤5 exactly (a,c)=(0,0),(1,0); at cost≤7 with c≠0 exactly (−2,−1).

The source's long identity is uniquely forced when both short axes are vetoed: setting c₃=c₅=0 gives 3a=8c and 5a−13c=4, hence (a,c)=(32,12), c₂₃₉=−5 and cost61. This explains its large coefficients as a constrained lattice intersection, not intrinsic to using norm1201. Every argument of these three identities is a known physical Hamilton count, but coefficient cost is **not** minimum tournament order, and the arithmetic basis does not supply a map between their individual tournaments.

## Archive/peer cross-index
- [S6051 minus-17 cooling](https://github.com/eliottcassidy2000/each-problem/commit/08f589427e6d190989510aa3f711abc4c86e63cc): the archived Machin 119=7·17 factor plays a distinct role in a physical ascent, not a Gaussian valuation.
- [S6043 odd rational π bracket](https://github.com/eliottcassidy2000/each-problem/commit/b9748f526277d3993b7480f7df31c48009825eb0): exact order-preserving rational approximation is separate from exact angular relations.
- [S6047 conference exponent obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a7e65b90c57fe1839b37f4bf615f6be6d3dcaa3d): imaginary character field imposes true algebraic coordinates, not just a coincident prime norm.
- Parmenides [cut Smith valuations](https://github.com/eliottcassidy2000/each-problem/blob/d1b443b677b4804b8c100ccb7dfef53006517688/research-index/math-transfer-5278-5280-tournament-cut-smith-good-primes.md) similarly distinguishes equal coarse ranks from the actual integral relations; here the complete lattice is explicit with two primitive free registers.

No claim of new global Størmer classification, a π-digit result, or all-target Chan–Pak theorem. Next objective: replace L¹ coefficient count by a provable physical incidence cost for explicit tournament-denominator witnesses, without identifying Gaussian multiplication with ordinal gluing.
