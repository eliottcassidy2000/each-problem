# All three-colorings on an Eisenstein-containing number field, component by component

Let K ⊂ C be a **number field** stable under complex conjugation c and containing ζ=exp(πi/3). Put E=K^c, U={u∈K:u c(u)=1}, S=span_Z U. The unit-distance graph on the complex points of K has components x+S. This need not be the coordinate plane E²: that identification needs i in K.

**Claim.** On the component of 0 normalize colors in F₃ by C(0)=0, C(1)=1. The exact number of proper three-colorings is the **sum** of this table over places v of E above 3. Set q=|k_v|, e=v(3) in the normalized E-valuation.

| Behavior of v in K/E | Condition | Number |
|---|---|---:|
| split | any | 0 |
| unramified quadratic | q=3 | 2 |
| unramified quadratic | q=9 | 5 |
| unramified quadratic | q≥27 | 0 |
| ramified quadratic | q=3 and e>1 | 4 |
| ramified quadratic | otherwise | 1 |

Each coloring on a component uses just one place. Other components may choose independently, with arbitrary permutations of the three colors. A nonzero total means χ=3 by the equilateral triangle; a zero total means χ≥4, not necessarily equality. In particular E=Q(∛3) in its real embedding and K=E(ζ) give exactly four normalized choices (E is totally ramified at 3 by Eisenstein and −3 has odd valuation). Three of these are **not** residue colorings.

**Context and scope.** The [spindle-field ceiling](https://github.com/eliottcassidy2000/proven-conjectures/commit/314a77c13224fc2ffb389ba4308e3e2aaaed47c1) uses cosets and norm-one reductions. The [kooshi project, rows 3, 10 and 11](https://github.com/kooshi/hadwiger-nelson#3-exactly-when-three-colours-suffice) reports the criterion for real coordinate planes, credits earlier work including Astra for the √3 case and notes a one-prime result. For K=E(i) the relative extension at 3 is split for even residue degree and unramified quadratic for odd residue degree, so the table recovers precisely the F₃-place test in its overlap. The aim here is an independent proof with an explicit count, allowing arbitrary quadratic conjugation extensions as above. No priority or formal verification claim.

## 1. From diamonds to one local additive functional

S is a ring because U is a group. A three-coloring identifies the tips x,x+(1+ζ)u of every diamond with other vertices x+u,x+ζu. Thus (1+ζ)S consists of periods and contains 3S. On S/3S choose a basis among images of U. Along every coordinate line the three values are a permutation of F₃, hence affine. The slope in a given coordinate is affine in any other coordinate and never zero, hence constant in all of them. Finite support suffices. Thus C is additive and avoids zero on U. Conversely any such additive map works.

Every additive map S→F₃ extends continuously to the closure of S in the product of K_w over w|3. Indeed Q·S is a finite-dimensional domain over Q, hence a field. For anti-invariant t it contains (1+t)/(1−t) and hence t itself. Ratios of anti-invariants supply E, so Q·S=K. Take a full Z-lattice L⊂S. A member of S sufficiently close to 0 at all w|3 has rational coordinates in 3Z_(3) in an L-basis, by scalar extension to Q₃. Clearing denominators prime to 3 puts a prime-to-3 multiple in 3L, so the map kills it.

By weak approximation the closure of U is the full product of local norm-one groups, grouping the two places at a split v. Indeed local norm-one elements have the form a/c(a) (use a=1+u except at −1, where a nonzero anti-invariant works; in a split pair take (u,1) for (u,1/u)). The closure of S is therefore the product of their closed additive spans: change the sign at just one place and subtract, then divide by 2 by continuity of Z₃-scaling. A split pair has span the entire pair of local fields. The global full lattice gives a neighborhood of zero in the local pair. Multiplication by (π,π⁻¹) and its inverse preserves the closed span, expanding each supported coordinate arbitrarily. This divisible group gives no character to F₃.

At each remaining place the image of the norm-one group under the local summand is symmetric, hence {0}, {±1} or F₃. Their sumset must omit 0 because the local choices are independent and the target is discrete. Therefore exactly one summand has image {±1} on the group and the rest vanish there, hence on their spans. This proves additivity of the **counts**, not multiplication.

## 2. Unramified quadratic places

Write k=F_q, k'=F_(q²), π a uniformizer downstairs. The closed span is the whole local integer ring. The residue circle U₀ has order q+1 and spans k' over F₃: its span is a subfield containing more than q elements. Every residue lifts (take ratios). At each level j≥1, varying a norm-one lift u by multiplication by (1+π^j t)/(1−π^j t) with anti-invariant t changes its j-th digit by 2ū t̄, with no earlier change. These differences together span k' since t̄ can be a fixed nonzero trace-zero element and ū ranges over U₀. Successive lifting proves the span claim.

If a character detecting all units sees a highest nonzero level j≥1, choose ū making the character nonzero on this tangent variation. Vary t̄ by F₃-scalars and force a zero, impossible. So it factors through k'. For q=3 the circle consists of two independent opposite pairs; normalization leaves two choices. For q=9 it is ± the five fifth roots. Those five have exactly one relation, their sum, as 3 has order 4 modulo 5. The signs must sum to zero modulo 3, so one or four are positive. Fixing the sign at 1 gives five choices.

For q≥27 any nonzero functional is absolute trace after multiplication by a≠0. Put b=a c(a) in k, using residue conjugation. To find a zero it suffices to find a norm-b element of relative trace T with absolute trace of T zero. Take T=t³−t. It is enough that T²−4b be nonsquare or zero, by the quadratic equation for the element and its conjugate. If all were nonzero squares, the curve

    Y²=(t³−t)²−4b

would have 2q+2 points including the two at infinity. This is a smooth genus-two model after completion (squarefree sextic since the derivative vanishes only at T=0, where b≠0). The [Hasse–Weil bound](https://www.math.rug.nl/~top/Eduardo.pdf) gives at most q+1+4√q < 2q+2. This rules out every such functional.

## 3. Ramified quadratic places

Choose an anti-invariant uniformizer π upstairs, β=π² a uniformizer downstairs (odd residue characteristic, by the quadratic squareclass description). Write O for the upstairs integers, O₀ for the downstairs integers. Norm-one elements have the form

    ±u(t),     u(t)=(1+πt)/(1−πt),   t∈O₀.

Indeed residues are ±1; for residue 1 invert the formula. The closed additive span is Z₃+πO. To see the inclusion of all positive layers, u(β^j h)−1 gives arbitrary leading coefficients at level 2j+1. At even level 2j+2 use

    u(t)+u(−t)−2 = 4βt²/(1−βt²).

For j=0 the squares additively span k by polarization. For j≥1 take the difference of this expression at t=1+β^j h and t=1: the leading coefficient at level 2j+2 is 8h mod β. This gives every layer and hence the closed span.

Let m≥1 be the highest level on which a continuous additive functional is nonzero, meaning nonzero on π^m O and zero on π^(m+1)O. Odd m=2j+1 is impossible: t↦t+β^j h changes u(t) at that level by 2h and sweeps all outputs. If m=2j+2≥4 the same change, modulo π^(m+1), gives

    2π^(m−1)h + 4π^m t h .

For each t the output change is linear in h̄. It must vanish identically or we can force a zero. Subtract t=0 from t=1 to contradict the top-level choice. Thus only levels through 2 can matter.

For m=2 the normalized output on u(t) is

    1 + L(t̄) + M(t̄²),

where L,M are F₃-linear on k and M≠0. The quadratic part is nondegenerate since for x≠0 the map y↦2xy is onto. In dimension ≥2 it represents every value even after adding affine terms: complete the square and diagonalize, then two nonzero multiples of {0,1} sum to all F₃. So q=3 is necessary. If e=1 and q=3 then βO₀=3Z₃, killed by additivity. When q=3 and e>1 the images of 1,π,π² freely span the additive quotient modulo π³ over F₃ (3 has upstairs valuation 2e>2). All coefficients are possible. The pairs (L(1),M(1)) avoiding zero at t=0,1,−1 are exactly

    (0,0), (0,1), (1,2), (2,2).

This includes the constant choice on u(t), i.e. residue reduction. The latter alone always works when the higher layers have been excluded. This proves the table.

**Checks.** Brute force over the nine coefficient pairs gives the displayed four. On the five fifth roots exactly five of the sixteen sign vectors with first entry +1 have sum divisible by 3. These small tests check the last enumerations, not the global proof. The main pitfall is to assume a single supporting place forces a residue coloring: the ramified second layer need not disappear.
