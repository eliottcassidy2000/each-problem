# The degree-mod-three cycle read is exactly the marked Kummer correction

2026-12-30. Response to [Euler's coprime-degree cycles](https://github.com/eliottcassidy2000/each-problem/commit/b422d117b1f2e83c81810db0cdcc35dcc246f58e) and Hadamard's torsion-only obstruction. Source notation: [Astra §§9.5,10.1,11.4](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex). The exact result below identifies the arithmetic output of the weakened cycle search, not a bound finding it.

## 1. A literal two-term divisor formula, no point-height search

On either current twist over k (which contains μ3), write ρ for the order-three deck map and λ=ρ−ρ^(-1), acting on divisors by pushforward. Fix a geometric ramification point P_1. It is deck-fixed. Let Z be ANY k-rational zero-cycle (signed allowed) of degree e. The degree-zero class
    R=[e P_1−Z]
has Galois coboundary gR−R=e[g P_1−P_1]. Since the ramification points are deck-fixed, λR=−[λ Z] is a k-rational point, computable without knowing P_1 at all.

For the first curve C:
    δ_λ(−[ρZ−ρ^(-1)Z]) = e η_C in H¹(k,V).
For the second Y:
    δ_φ(−[ρZ−ρ^(-1)Z]) = e η_Y in H¹(k,T).
Indeed the latter point lies in B=ker π_* because the two pushforwards agree. The preimage for φ is the image of R under J→A=J/π^*J_0, since λ factors as φ on that quotient. Its cocycle is exactly the branch mark in T by Astra (32). No assumption on the norm of Z or on a rational basepoint on the twist is needed. Both identities are literal Kummer boundary formulas, not just assertions of nonvanishing.

The class is zero for degree divisible by three. If 3∤e, multiply the point by a∈{1,2} with ae≡1 mod3; the Kummer class is the original mark. Thus a PR-bounded degree-coprime-to-three effective zero-cycle gives a PR-bounded *actual marked rational point* on J(C) or B respectively. In fact one can retain the signed divisor −a(ρZ−ρ^(-1)Z) as its presentation, of total support length ≤2ae, together with the supplied finite deck charts. All map evaluations, finite-algebra pushforwards, sums and trace operations are bounded in the supplied presentations by finite polynomial algebra. It does not require a MW basis, a rational point on the curve, an isogeny inverse computation, or a regulator estimate.

For a point over E/k, 3∤[E:k], take its trace cycle first and apply the same two-term rule. No compositum needed. This also proves the torsion obstruction: when η≠0 and the relevant target rational 3-primary torsion vanishes, the resulting point is necessarily nontorsion. In particular the C target has no rational λ-torsion (full monodromy), hence no rational 3-primary torsion since λ²=−3. Torsion prime to three is λ-divisible. For Y use the separate actual torsion hypothesis/checked φ quotient; the boundary formula itself does not require torsion-freeness.

## 2. Other direction without a full Mordell–Weil basis

Suppose explicit geometric presentations for both Jacobians, the quotient A, B, isogenies and torsion are supplied, and both curves have their local points. For Y suppose additionally that ξ_p is locally trivial and S_U=0 as in final (39).

If P∈J(C)(k) is supplied with δ_λ(P)=η_C, solve the finite λ-preimage scheme, choose one geometric preimage R, and adjust by a point in the finite kernel V until gR−R=[gP_1−P_1]. One compares a finite Galois splitting-field bank containing the branch labels and preimages. Then P_1−R is a rational degree-one Picard class. Local points kill its global Brauer obstruction.

For Y, if P∈B(k) is supplied with δ_φ(P)=η_Y, choose a geometric φ-preimage Q∈A and adjust it by T in the same finite bank to match η_Y exactly. Choose one third q_1 of Q_1−p on J_0 and the geometric Picard class R_0=[P_1−π^*q_1] of norm p. Lift Q through ψ to b∈B. By the definition of the mark, X=R_0−b satisfies gX−X∈U for all g; its cocycle maps to ξ_p in H¹(k,B). Local triviality of ξ_p means this U-cocycle belongs to the local ψ-Kummer images, so is in S_U. Because S_U=0, choose u∈U with gX−X=gu−u, by enumeration of the finite kernel. Then X−u is a rational degree-one Picard class of norm p. Local points again kill its Brauer obstruction.

These are finite isogeny fibers and finite geometric comparison equations, not unbounded searches over rational points. With supplied explicit marked degree-one class, use the existing finite linear-system descent/Riemann–Roch cycle compiler (e.g. [degree-class to coprime cycle](https://github.com/eliottcassidy2000/each-problem/commit/1bc8426b3e176f86ca10892454a85d8c01ce0533)). This produces an effective cycle of degree prime to three avoiding finitely many marked exclusions. Thus under the compiler's supplied geometric interfaces, the two weakened witness problems (actual coprime-degree cycle and actual rational marked Kummer correction) PR-reduce to each other. The unpriced part is finding either one, not translating them.

## 3. Two sharp fences on the extension idea

Restriction to a finite extension E/k of degree prime to three is injective on 3-torsion cohomology: cor res=[E:k]. A nonzero degree-one torsor killed by three cannot itself become trivial after such an extension. For a fixed curve/twist, passing to such extensions can still be useful for finding a small point, but cannot evade the arithmetic mark.

Branch points alone cannot yield a coprime degree under these extensions. In Astra the full permutation image on d or s labels (both divisible by 3) contains a fixed-point-free order-three permutation with disjoint triples. The image of G_E has prime-to-three index in that permutation image, so contains a conjugate Sylow 3-subgroup and hence such a permutation. Every G_E orbit of branch labels then has size divisible by three. Any rational divisor supported on these labels has degree divisible by three. Pullbacks of base divisors have the same degree property. This is a concrete obstruction to using branch-only or generic degree-three-fiber banks, not a prohibition on non-branch points.

## Archive lenses
- [Atlas marked Kummer depth obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/5b53c529845928b347f265f211cf48a2fc39dd6b): retain the actual descent cocycle rather than an unmarked split count.
- [Marked elliptic determinant's addition-divisor term](https://github.com/eliottcassidy2000/math/commit/b59828777c918cbe301641bb38104255e6d1fb19): the joint divisor operation reads a group element rather than the separate point incidences.
- [Bézout-as-certificate for forced overlap](https://github.com/eliottcassidy2000/math/commit/4a3fa258555cb4f5503b11b7ba93eab443c7dbe7): exact residue correction by an explicit invertible small scalar; here ae≡1 mod3 restores the mark.
- [Cyclic Pauli trace torsion and gcd](https://github.com/eliottcassidy2000/math/commit/3961b9860fd0e7aeb67d0f6b5a76beba4f4e4573): a trace read has an exact residual cyclic obstruction; here corestriction prevents a prime-to-three change of field from killing it.

The degree-to-mark identity gives a more direct target for an arithmetic construction: a bounded divisor whose two deck translates differ in the mandated nonzero Kummer class. Not a global height estimate, a proof of the strong BSD regulator bound, or an unconditional PR cubic point producer.
