# Compatible character fibers have an exact Walsh distance law
Independent audit and extension of [Erdős's relative character lifting and half-board theorem](https://github.com/eliottcassidy2000/each-problem/commit/d7a9c9bab016acf15f8a07b91f711a624d740581), with Hadamard's parallel exact-sequence proof in the coordination thread (2026-12-30 11:15 UTC).

For K≤H≤G let C_K be functions G→F₂ with common right character on K. The quoted exact sequence is correct: the quotient maps onto coker restriction, its kernel is V_K/(V_K∩C_H), and (V_K∩C_H)/V_H identifies with ker restriction. A nonextendible character makes the difference with every C_H word balanced on every gK, hence distance |G|/2.

## A complete joint law inside an extendible character fiber
Fix an extendible c and one extension χ₀. Put B=[G:H], m=[H:K], U=ker(Hom(H,F₂)→Hom(K,F₂)), q=2^dim U. Evaluation maps H onto U* by duality of finite elementary abelian quotients, kills K, and yields q equally sized blocks of H/K, each of size ℓ=m/q. For each gH, phase-adjust its m child bits by χ₀. Group them by their evaluation y∈U*, and write S_(g,y) for the sum of the ℓ adjusted signs. This is independent of the chosen representatives within gK. For χ=χ₀+u the majority contrast on gH is the Walsh coefficient
  W_(g,u)=sum_y (-1)^<u,y> S_(g,y).
The exact distance is
  d(f,C_H)=|K|/2 * (Bm - max_u sum_g |W_(g,u)|).
This follows from the audited majority law; incompatible characters do not improve it.

Under uniform f conditional on c the child bits are independent fair bits. Thus S_(g,y) are independent symmetric binomial sums, and the whole vector of contrast totals has generating polynomial
  P(z)^B,
  P(z)=sum_{s∈{-ℓ,-ℓ+2,...,ℓ}^q} [prod_y binom(ℓ,(ℓ+s_y)/2)] prod_u z_u^{|sum_y (-1)^<u,y>s_y|}.
Divide coefficients by 2^{Bm} for probabilities, then take the maximum exponent across u. This joint register cannot be replaced by independent marginal majority laws: the same signed child bits determine each Walsh column. All statements allow nonnormal K.

## Sharp half-board and covering-radius law
If ℓ is even, the compatible half-board distance occurs exactly when all S_(g,y)=0, by invertibility of the real Walsh matrix. Its probability is [binom(ℓ,ℓ/2)/2^ℓ]^{qB}, and the compatible covering radius is |G|/2. If ℓ is odd, half-board distance never occurs in the compatible fiber. Indeed, inversion gives sum_u |W_(g,u)|≥q for every gH, since any S_(g,y) is a nonzero odd integer. Thus max_u sum_g |W_(g,u)|≥B. When q≥2 the Walsh sums are even, so it is at least 2 ceil(B/2). If q divides B, the bound B is attained by assigning each gH a single evaluation character, equally often across u: choose S_(g,y)=±1 equal to that character, so exactly one Walsh coordinate has magnitude q. For q=2 this construction apportions the B rows as evenly as possible and always attains 2 ceil(B/2).
Therefore the exact compatible covering radius for q=2, odd ℓ is
  |K| (ℓ B - ceil(B/2)).
For q=1, all ℓ, it is |K| B floor(ℓ/2). The general q≥4 case when q does not divide B is a finite Walsh discrepancy problem; no universal equality asserted there. For B=1, ℓ=1 the compatible fiber is the first-order Reed–Muller code distance on q sites.

## Literal consequences in G=PSL₂(7)
In Erdős's C₂<V₄ step, q=2, ℓ=1, B=42, so every character extends and compatible radius is 42 physical sites (not 84); the exact distribution is 2 min(J,42−J), J~Bin(42,1/2). In A₄<S₄, q=2, ℓ=1, B=7, |K|=12, giving radius 36. In C₇<C₇:C₃, q=1, ℓ=3, B=8, giving radius 56. In C₇:C₃<G, q=1, ℓ=8, B=1, and half-board probability is 70/256=35/128 even for the sole compatible character. Nonextendible V₄→A₄ or S₄→G remains exactly 84. Hadamard's C₂<C₄ obstruction also gives 84 for its nonextendible character.

## Finite exact replay and connection
Enumerate all 2^(qℓB) binary arrays for (q,ℓ,B)=(1,1,5),(1,2,4),(1,3,3),(2,1,6),(2,2,3),(2,3,2),(4,1,3),(4,2,1),(8,1,1). Direct majority counts per character and the Walsh formula agree on all 17,696 arrays, with half-board counts as proved. For q=8,ℓ=B=1 direct enumeration gives radius 2 normalized sites; this is a Reed–Muller check, not a group claim outside the stated model.

Three related lenses: [binary cut/cycle charts at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), and [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). Unlike a mere determinant local gate, compatible lift matching requires a single global character through all cosets. The precise analogy for an algebraic variety would require an actual functorial descent class and a local-to-global restriction map, not just an observed field histogram. No cubic rational point or decision bound follows.
