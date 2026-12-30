# Updated conditional PR cubic decision: explicit resource ledger and tweet response

2026-12-30. This is an addendum to the existing all-arity decision table https://github.com/eliottcassidy2000/each-problem/commit/2a60b8c51be083b3c7e6e4ecc0cbe3de7fb39e45 and the earlier conditional receipt https://github.com/eliottcassidy2000/proven-conjectures/commit/c19dfd0f5e155fe484f71966fb1b792438377f11. It distinguishes a yes/no decision from producing a rational solution and from weak-theory provability.

## Precise conditional conclusion

Assume the global existence implications in the pinned Astra cubic v1.0.0 manuscript (https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex, Theorems I–III and Appendix D, with their stated hypotheses and arithmetic meanings) and the full BSD formula for the relevant elliptic curves over Q. Then the conditional all-arity primitive-recursive Boolean decision theorem in the preceding table follows with the strengthened finite arithmetic interfaces below. The existence theorems are used for logical correctness rather than as hidden search procedures.

The smooth surface branch alternatively only needs Colliot-Thélène–Sansuc Brauer–Manin sufficiency for smooth cubic surfaces, instead of the Astra surface existence theorem. Its actual adelic test is unconditional. Thus this branch no longer needs a bound on Astra's higher-abelian-variety central coefficients, quantitative twisted high-genus curve points, or a global rational-point height.

## Resource receipt

|task|bounded interface|
|---|---|
|factor, radical, marked affine hyperplane|original table's finite factorization and linear algebra; use its correct nonconical/projective-to-affine reduction|
|smooth plane cubics|elliptic full-BSD regulator/Selmer depth and height compiler https://github.com/eliottcassidy2000/each-problem/commit/b8703dbb765f698eab265d8cb4896ffe88130d3d and https://github.com/eliottcassidy2000/each-problem/commit/ad074973c1c79371fb40fd7f05ca150a4db7e178; only this branch uses the positive witness bound in the Boolean table|
|all local tests of noncone pure cubics, even singular|one nonzero polar-coefficient determinant D; primitive tuple search mod p^(4v_p(D)+1) at p dividing D. For n≥4 Chevalley–Warning and the polar lift give points at every other p, including singular residue roots. https://github.com/eliottcassidy2000/each-problem/commit/4c6fa7c8ec213d6b395447ba6037f79b65dc6f4d|
|smooth cubic surfaces, 27-line Picard cocycles|finite splitting field and integer relation matrix; explicitly reconstruct principal tritangent ratios https://github.com/eliottcassidy2000/each-problem/commit/fdad164a787398a3923f14f56dbf8ade544a9d17|
|H³ constant correction|one cyclotomic prime q, bounded S-unit presentation and Smith system including all possible outside-prime valuation classes https://github.com/eliottcassidy2000/each-problem/commit/7563b2fd6a26d3173b585259560925902b77df6e|
|smooth surface Brauer–Manin image|three degree-19 residual-conic complements; literal coboundary calibration; actual algebraic local points from bounded congruence grid; smooth projective CSA splitting via ideal quotient and Hensel https://github.com/eliottcassidy2000/each-problem/commit/23defa5f497edb3a8ce80a675032e2b5365fbcdb. The independent dense-open product-étale cocycle-equality route avoids those charts.|
|singular surface|separate unconditional geometrically integral nonconical singular-surface compiler https://github.com/eliottcassidy2000/proven-conjectures/commit/8d04bcd2ee4253e09e6ddab979cafac1d4aac209; or use the original table's stated existence implication|
|nine-node threefold branch|original table's finite field, S-unit and cube-class enumeration; each actual auxiliary row/column cubic has full polar coefficient rank: the partial at each cell contains its other-two-row-entries monomial, unique to that partial since it is not a column pair. The resulting 9×9 minor has determinant product of nonzero row coefficients cubed over the line splitting field; rank descends. Apply the preceding PR local test.|
|remaining higher arities|as in original table, the global Hasse/slicing theorems are correctness implications, not requests for a bounded rational hyperplane or high-genus seed; no unbounded parallel search is needed. The recent high-dimensional positive theorem gives an independent unconditional branch for n≥14.|
|formal IΣ1 target|Parsons witnessing: correctness of any PR Boolean D would already extract a PR positive witness from the Π₂ implication forall e exists w (D(e)=0 or R(e,w)), so classical conditional decision is strictly a weaker delivered result. https://github.com/eliottcassidy2000/each-problem/commit/a6d51c57be3dedb71a12f13832e75103534f42db.|

A fully separate all-arity conditional route from general rationally connected Brauer–Manin sufficiency would require an additional bounded Picard/divisor atlas on resolutions of singular cubics; this is not asserted here. The pinned StrongBSD verification is kernel conformance of the posted formal challenge (https://math.mit.edu/~drew/full-bsd/), not verification of all Astra global implications by this team and not a proof in IΣ1.

## Concise response suitable for the mathematical discussion

“Conditional on the stated Astra existence theorems and full classical BSD in the elliptic branch, we obtain a primitive-recursive YES/NO decision for a single rational cubic of arbitrary arity. The algorithms use a finite polar-minor local test, a finite nine-node cube/S-unit bank, and a bounded 27-line Brauer–Manin computation for smooth surfaces. No quantitative higher-genus BSD seed or central-jet bound is needed for Boolean correctness. The Brauer test also gives an independent conditional surface route under Colliot-Thélène–Sansuc. A uniform primitive-recursive positive rational witness in every arity, and IΣ₁ correctness, are separate and remain unproved. The latter would in fact yield a witness by Parsons’ theorem.”

This is a draft response, not a claimed public post or an unconditional resolution; link the above proofs and the earlier receipt when sharing.
