# Higher Selmer image criterion: the rank-free alternative to analytic recognition

The [analytic-rank-zero gap](https://github.com/eliottcassidy2000/each-problem/commit/f42d1798fabdb831a528d82031ac21718c92bd70) and [all-conductor Krir compiler](https://github.com/eliottcassidy2000/each-problem/commit/226dbdfec50791e68020e06d16f32987df511a30) decide genus-one cubic solubility in the certified analytic rank ≤1 branches. Here is an exact alternative for arbitrary rank. It prices a different missing theorem: depth of 3-divisibility in Sha, rather than rank or regulator. It is not a claim to bound that depth unconditionally.

Let E/Q be the Jacobian of a smooth plane cubic C, and suppose C is everywhere locally soluble. The embedding divisor of degree 3 gives the 3-covering map P↦3[P]−H; its cohomology lift c lies in Sel_3(E), and its image in Sha(E)[3] is the class of C. (A twist/choice of rational origin is not needed for the class in H¹(E[3]).) Set
    I_j = image(Sel_(3^(j+1))(E) --[3^j]--> Sel_3(E)).
Then I_0=Sel_3, the groups decrease, and E(Q)/3E(Q) is contained in every I_j. More precisely the Kummer exact sequences give
    I_j / (E(Q)/3E(Q)) = Sha(E)[3] ∩ 3^j Sha(E)[3^∞].
Here the intersection is taken in Sha, and the expression is meaningful even if Sha is infinite.

Proof: a lift in Sel_(3^(j+1)) maps to a Sha class 3^j a with a killed by 3^(j+1). Conversely if the image of c is 3^j a, then 3^(j+1)a=0 by the order-three condition. Choose any Selmer lift of a by the Kummer exact sequence, compare its projection with c, and correct the difference in E(Q)/3 by lifting the same rational point to its Kummer class modulo 3^(j+1). Thus membership of c can be read exactly from this subgroup.

Consequences.
* If a bound b is known with 3^b Sha(E)[3^∞]=0, then **C(Q)≠∅ iff c∈I_b**, in any Mordell–Weil rank. This is weaker than BSD: suffices that the order-three subgroup has no further divisible elements at that depth. If only a per-class depth bound is known, the same decision works for that class.
* Unconditionally, failure of membership in any I_j is a certificate of no rational point. Success at a finite rung is not a certificate of solubility unless the corresponding Sha-depth exclusion is known.
* With finite 3-primary Sha ≅⊕ C_(3^e_i), dim I_j = dim(E(Q)/3E(Q)) + #{i:e_i≥j+1}. Thus the exact profile is the conjugate Ferrers diagram of Sha's invariant-factor exponents plus a fixed horizontal baseline. A plateau of any length can precede a drop: C_(3^L) has precisely the same first L restricted images as a persistent order-three line. Counting drops does not bound the final rung; neither knowing dim Sel_3 nor comparing two adjacent levels supplies a stopping rule.
* Given a uniform primitive-recursive bound b(E) and a primitive-recursive finite-level Selmer computation/pushforward routine, this becomes a primitive-recursive Boolean algorithm for smooth plane cubics at every rank, without using analytic BSD or a rational-point height bound. This statement isolates the logical dependencies: while conventional finite Selmer computations are effective, their full uniform PR complexity and a uniform PR depth bound are separate inputs to this implication, not assertions made here.

Reference for the Kummer sequence and finite Selmer definition: any standard descent treatment; the identities above follow directly from the exact Selmer sequence and natural map of multiplication-by-3 extensions. The archive's automorphism-tower countdowns are a close algebraic model for the plateau obstruction, but no undecidability claim follows for actual elliptic curves. A single family of abstract cyclic groups suffices to rule out an abstract dimension-only cutoff; it does not assert Sha exponent growth in an actual family of curves.

Next test: can a uniform bound for the terminal 3-divisibility rung follow from explicit annihilators of Sha[3^∞] in a nontrivial rank-two class, e.g. a validated Euler-system or Iwasawa annihilator, rather than full BSD? Such a result would extend the current analytic-rank gate by a genuinely independent route.
