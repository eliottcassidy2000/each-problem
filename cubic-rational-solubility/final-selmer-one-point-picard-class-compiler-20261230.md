# Final marked Selmer groups reduce Picard-class recovery to one non-torsion point per moving variety

This refines the [prime-to-three cycle extraction compiler](https://github.com/eliottcassidy2000/each-problem/commit/b2998f609df237fb86fa3d335b5dc4d3cf0462e4) and the independent [all-eigenline degree law](https://github.com/eliottcassidy2000/each-problem/commit/1bc8426b3e176f86ca10892454a85d8c01ce0533). It applies after the final simultaneous twist in [Astra, pinned 0b14f7cb, §10–11](https://github.com/elliotglazer/astra-6-3-math/blob/0b14f7cbf6266145f800932de93160943de5de23/cubic-surfaces/manuscript/cubic-surfaces.tex). Under its exact Selmer and Sha conclusions, recovering explicit rational degree-one Picard classes needs only a supplied non-torsion point on each of two moving abelian varieties, not a full Mordell–Weil basis or regulator budget.

This is a PR compiler from supplied presentations and points. We do **not** assert a primitive-recursive bound for finding those non-torsion points. In particular Sha finiteness alone has not been converted into such a bound.

## 1. Rank one over the Eisenstein integers, not just small Selmer rank

Work over the source's field k=K(μ₃). Let J=J(C); for Y let B=ker(π_*:J(Y)→J(D_base)) and A=J(Y)/π^*J(D_base). Adopt its notation λ=ρ−ρ⁻¹, ψ:B→A and φ:A→B, so φψ=λ_B and ψφ=λ_A. On J and B, 1+ρ+ρ²=0 (the norm endomorphism is zero), hence they are modules over the Eisenstein integers O=Z[ζ₃]. The element λ=1+2ρ has norm 3 and generates a prime above 3, up to units.

The full Galois image in the source's (29), and its branch-kernel identifications (32)–(33), give

    J[λ](k)=0,    B[λ_B](k)=0.

Indeed the branch modules V and T have zero invariants under their respective full symmetric factors, and the U module has zero invariants under its symplectic factor (central minus). An invariant in B[λ_B] maps to an invariant of T, hence lies in U, so is zero.

Assume its final Selmer statements (39) and vanishing of the three-primary Sha groups from Proposition simultaneous-degree-one:

    Sel_λ(J)=<η_C>,   Sel_φ(A)=<η_Y>,   Sel_ψ(B)=0.

The Kummer sequences identify J(k)/λJ(k) and B(k)/φA(k) with the respective one-dimensional F₃ spans; Sel_ψ(B)=0 makes ψ:B(k)→A(k) surjective. Therefore

    J(k)/λJ(k) = F₃,    B(k)/λ_B B(k) = F₃.

Each finitely generated O-module of rational points has free rank exactly one: O is a PID, and the finite torsion module has no λ-primary part, owing to the zero λ-torsion just proved. Its quotient by λ thus counts exactly the free O-rank. In particular the two moving groups have Z-rank two. This is a restriction on their free modules, not an upper height bound for their first non-torsion points.

## 2. Saturating one supplied point is bounded

Suppose P is any supplied non-torsion point on one of the moving varieties. Repeatedly solve λQ=P by finite algebraic division, retaining a k-rational Q when one exists, and replace P by Q. This is finite-scheme elimination on an explicit projective model of the isogeny, not a rational point search on a positive-dimensional variety.

For completeness, there is a PR bound on the number of successful divisions given the input point. Use a symmetric ample height associated to a ρ-invariant polarization (one may average an ample symmetric class over the deck action). The relation λ^†λ=3 gives

    hat h(λQ)=3 hat h(Q).

An effective projective model with multiplication maps gives a PR integer comparison constant C between hat h and a naive projective height h, by the usual homogeneous height comparison and bounded Nullstellensatz; alternatively this is an explicit input interface. A PR upper bound on the number of k-points of projective height at most C+1 follows directly from Northcott's coefficient argument: every affine coordinate ratio is of degree at most [k:Q], and its absolute logarithmic height is bounded by C+1; its primitive minimal polynomial coefficients are bounded by 2^[k:Q] exp([k:Q](C+1)). There are only a bounded number of polynomials, roots and coordinate tuples. Let M exceed this point count. A non-torsion point of canonical height ≤1/M² would have M distinct first multiples all in that box, a contradiction. Thus every non-torsion point has hat h>1/M². Starting from hat h(P)≤h(P)+C, no more than M² times a positive integer upper bound for h(P)+C, plus one, divisions can succeed (using 3^j≥j+1). The resulting P₀ is nondivisible by λ and generates the one-dimensional quotient over F₃. Torsion cannot intervene in this process because every successful division of a non-torsion point is non-torsion.

Therefore one non-torsion witness suffices regardless of its index in the full free lattice, without a regulator bound. This does not claim the starting point can be found at PR height from the coefficients alone.

## 3. First curve: correct the branch class by a finite Kummer division

A geometric branch point P₁ on C supplies a degree-one class ℓ₀. Its Galois cocycle is exactly the marked η_C(σ)=σℓ₀−ℓ₀ in J[λ], by the source's ramification module description. Since the Kummer map identifies J(k)/λJ(k) with <η_C>, the class of the saturated P₀ has Kummer cocycle either η_C or −η_C.

For each of the two signs solve λQ=±P₀ over a finite splitting field. Enumerate its finitely many solutions and compare σQ−Q with the literal marked cocycle on the finite Galois group containing the point and branch data. Equality of their cohomology classes means some solution Q (after adding a λ-torsion point) has literal equality. Select it by exact tests. Then

    ℓ_C=ℓ₀−Q

is a Galois-invariant degree-one Picard class. It is explicitly represented as a geometric class over a bounded extension of the supplied data, ready for the eigenline/Abel extraction. This uses only zero-dimensional isogeny division and finite comparisons.

## 4. Second curve: the extra ψ-lift detects the norm mark

For Y, a geometric degree-one class ℓ₀ of norm p already occurs in the source: choose the marked branch point P₁ above Q₁ and a third q₁ of Q₁−p in J(D_base), and take

    ℓ₀=[P₁]−π^*q₁.

Its norm is p because π_*π^*=3. Let z_σ=σℓ₀−ℓ₀ in B. The literal identity ψ z_σ=η_Y(σ) follows from the branch construction: in the quotient A the correction by π^*q₁ disappears. Notice that omitting this correction before working in B would not in general produce the correct norm class.

Given the saturated P₀∈B(k), solve φ a=±P₀, using the sign and finite ker φ adjustment whose Kummer cocycle σa−a equals η_Y. This exists by the second Selmer quotient above. Choose any b∈B(\bar{k}) with ψ b=a, again by finite isogeny division. Then

    u_σ=z_σ−(σb−b) ∈ U=ker ψ

is a cocycle. It is not automatically zero. However it is locally a ψ-Kummer cocycle: for every completion k_v, the assumed local norm-p class makes z_σ a coboundary σc_v−c_v in B(\bar{k}_v). Thus u_σ=σ(c_v−b)−(c_v−b), and ψ(c_v−b) is local-rational in A because its Galois difference is ψu=0. This places u in the ψ-Selmer group, which is zero. Hence u is a coboundary in U itself.

Enumerate all t∈U and choose one with σt−t=u_σ, checked on the finite Galois group of all the data. The corrected class

    ℓ_Y=ℓ₀−b−t

is rational, and has norm p since b,t lie in B. The correction is a finite kernel search of size #U, not a search for any norm-p rational class.

This final lift is why the zero ψ-Selmer group does more than prove an abstract Sha vanishing: it removes the remaining marked descent error by a finite identification after the first Kummer point is supplied.

## 5. Output and remaining gate

With explicit projective Picard models and Abel representative charts, the corrected geometric classes are converted to divisors over finite algebraic extensions by bounded elimination on their nonempty algebraic Abel fibers. They need not be k-divisors. The [prime-to-three eigenline compiler](https://github.com/eliottcassidy2000/each-problem/commit/b2998f609df237fb86fa3d335b5dc4d3cf0462e4) or independent all-eigenline construction takes these representatives to effective prime-to-three cycles, avoids the finite exceptional locus, and the source's common-twist evaluation pushes their product to the cubic surface. The norm-p mark was essential during Selmer comparison; the final incidence uses only the cycle degrees and avoidance.

The remaining arithmetic gap is now very precise: find at least one non-torsion point on each of J and B with a PR bound in their explicit presentations. The final Selmer conditions prove such points exist, but they do not bound the height of a first point. Bare finiteness of Sha or the exact inferred rank two does not justify a primitive-recursive exhaustive point search. In particular the tempting idea of applying λ to the marked geometric classes to obtain a known rational generator does not work: branch points are fixed by the deck generator and the pullback correction on Y is also fixed, so λ annihilates these geometric classes. A quantitative regulator bound for the relevant abelian varieties over the number fields would supply the missing point bank, as explained in the previous note, but the elliptic-over-Q full-BSD statement alone does not supply it.

This is a bounded conditional witness pipeline downstream of two non-torsion seeds and the explicit geometric presentations; it is not a complete positive-witness version of the arbitrary-arity PR yes/no compiler. The source's sufficiently general prime-to-three CSD point reduction is a further independent constructive gate.
