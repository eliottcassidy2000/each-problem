# Gerbe-free Pfaffian cycle via the honest End bundle

The peer's End-bundle improvement eliminates the gerbe splitting step in [d165d20](https://github.com/eliottcassidy2000/each-problem/commit/d165d20dcc1a700684600f782a035ba79fc6bf6f), while keeping the actual input-specific universal-torsor mark. This audit assumes supplied bounded geometric comparison charts.

Let a rational geometric isomorphism class of an absolutely simple rank-two bundle E with determinant O(2H), deg c₂=5 be given over K. The conjugate isomorphisms may fail the cocycle law by scalars, but conjugation on End(E) kills scalars. Thus the endomorphism bundle V=End(E) descends honestly by finite semilinear algebra; no extension splitting the gerbe is needed.

Its rank is 4, c₁=0, and c₂=4c₂(E)−c₁(E)². Consequently deg c₂(V)=20−12=8. Twisting by mH gives deg c₂(V(mH))=8+binom(4,2)m²H²=8+18m², always 2 mod3.

## Bounded degeneracy cycle

After a bounded global-generation twist supplied from the actual sheaf presentation, take three generic rational sections of V(mH). This is a map O_X³→V(mH). The locus rank≤2 has expected codimension (3−2)(4−2)=2. Thom–Porteous gives its fundamental class c₂(V(mH)) (the source bundle is trivial). To justify generic expected dimension without assuming it, the universal evaluation at each point surjects from three copies of the section space onto the space of 4×3 matrices. The locus of rank≤2 there has codimension two, and rank≤1 has codimension six. On the smooth surface, the latter is avoided generically. The first incidence has expected dimension equal to the parameter dimension; nonzero c₂ ensures it dominates, and generic smoothness away from rank≤1 gives a reduced finite fibre. The nonzero number 8+18m² is its length. A closed boundary of dimension≤1 contributes an incidence of smaller dimension, so the generic fibre avoids it. Clear the chart equations and apply effective elimination and a bounded nonvanishing grid. This yields an effective rational zero-cycle without descending E itself or solving a new norm equation.

For a stable torsion-free sheaf take its reflexive hull E**. The honest End bundle descends even if the hull has a scalar gerbe. If the length ℓ of E**/E is nonzero mod3, the finite quotient's support cycle is Galois invariant even before a scalar descent is chosen: scalar changes do not alter the geometric support or local lengths. If ℓ≡0 mod3, End(E**) has c₂-degree 8−4ℓ≡2 mod3 and its generated twist yields a coprime-degree effective cycle. Thus the full proper-moduli transfer in [8cc0b29](https://github.com/eliottcassidy2000/each-problem/commit/8cc0b294ec24cedc076942d11139e699f40d6693) no longer needs the 2-gerbe splitting even in the stable case.

## Input-specific local torsor condition

Let τ be the normalized type-identity torus torsor on X with τ_*(H²)=0, as in Astra. Its evaluation on zero-cycles is a homomorphism CH₀(X)→H¹(K,T) (standard rational-equivalence invariance of torsor evaluation on a smooth proper variety). Given any local place where τ is soluble, choose five rational X-points in the locally soluble image, in general position. Such tuples can be chosen by bounded local smoothness/approximation because the image contains a nonempty analytic open and all generic-position requirements are nonzero algebraic polynomials. Tanturri's linear construction gives an actual local Pfaffian bundle whose section cycle is this tuple. Hence τ_*(c₂(E))=0.

For the honest End bundle we have
    τ_*(c₂(End E)) = 4 τ_*(c₂(E)) − 4 τ_*(H²) =0.
Twisting adds 6m² H², so the transferred degeneracy cycle evaluation is also zero. This gives a real input-dependent local condition on the moduli points:
    the codimension-two Chern cycle of the descended End bundle has trivial τ-evaluation.
Unlike a universal polarization degree, this condition retains the arithmetic torus-torsor certificate of the input. It is not an automatic global class-zero theorem, nor have we shown a local-global principle for the moduli equipped with this condition. Constructing a bounded global coarse moduli point satisfying it remains the central obstacle.

Given a global coarse point satisfying the condition the cycle is already coprime-degree and CSD applies; no extra field-extension or cochain choice is required after End descent. This is a concrete simplification of the witness interface, not a proof that the local condition can be globalized.
