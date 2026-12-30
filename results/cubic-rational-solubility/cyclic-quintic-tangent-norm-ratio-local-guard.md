# Cyclic quintic two-directed-shift tangent gate: sign and local norm obstruction

Extend [the sparse identity theorem](https://github.com/eliottcassidy2000/each-problem/commit/1a8e2fbf1a41ef66736e0feca3da4a890071ba30). In the two-nonreciprocal difference-shift case of a cyclic quintic E/Q, let sigma generate Gal(E/Q), shifts a,b distinct and nonopposite. Define P_a=∏_i B_{i,i+a}, P_b similarly (both rational nonzero), and D_a=N_E/Q(α−σ^aα), D_b analogous. The determinant is P_a/D_a+P_b/D_b. Thus the exact gate is

    N_E/Q((α−σ^aα)/(α−σ^bα)) = −P_a/P_b.

This is not an arbitrary norm torus because numerator and denominator arise from one α. A necessary local condition is that −P_a/P_b belongs to the global norm group (and hence all local norm groups). At an inert prime of E/Q its valuation must be divisible by five; violating that gives an unconditional no-generator certificate. At a totally ramified tame prime p≠5, work with uniformizer π and reduction of σ(π)/π=ζ a primitive fifth root. For α with nontrivial leading $pi$-adic term outside k, after subtracting its rational part the first valuation m not divisible by five satisfies
   (α−σ^aα)/(α−σ^bα) ≡ (1−ζ^{am})/(1−ζ^{bm}) mod π.
Its norm residue mod p is the fifth power of that ratio. Therefore the right-hand side's unit residue must belong to the at-most-four values obtained by m=1,...,4 (assuming the ratio is a local unit; it is in this tame fully ramified situation). This is a stronger necessary condition than arbitrary norm membership. It uses the literal cyclic clock and no uncontrolled descent.

Proof of earliest nonrational term: over the tame extension choose π with σπ=ζπ (Kummer form, since the base local field contains μ5). Write α=Σ_{j=0}^4 a_j π^j, a_j in base. Distinct nontrivial summands have pairwise distinct valuations mod5; among j=1,...,4 one uniquely has the smallest valuation, giving m mod5. Both differences have that same valuation and the displayed residue. Norm reduces as fifth power because the extension is totally ramified.

The test does not locate a rational solution of the norm-ratio equation, and in noncyclic quintic fields these exact sigma expressions need a separate equivariant model. It supplies a cheap obstruction when that actual field/weights are available.
