# Mass seven: all-arity coverage ledger and exact integration gate

30 December 2026. This is an exhaustive *support partition* for the cumulative benchmark H_3(7), with the sharp numerical value contingent on review of the linked arithmetic shell proofs. It does not assert a primitive-recursive solver as the coefficient mass grows.

For an integer polynomial of degree at most three let S be its coefficient L1 mass after collecting like terms, and height be the maximum of absolute reduced numerators and positive reduced denominators of the affine coordinates. H_3(S) is the largest least witness height over soluble polynomials of mass at most S (arbitrary finite arity).

## 1. Elementary gates account for all omitted supports

The reviewed [mass-six theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e8f598eb54b073ba4a33d74e8f4d887eab87f44) gives H_3(6)=63. For exact S=7:

- If the collected constant is zero, return the origin. A nonzero constant polynomial is insoluble.
- Negate to make the constant C positive; set unused variables to zero. If a variable occurs only to the first power in every monomial that contains it, write F=xG(y)+B(y). G is nonzero and has degree at most two. Successive univariate root bounds guarantee a point y in {-1,0,1}^r where G is nonzero. Both G and B have nonempty disjoint collected coefficient banks (B contains C); their masses sum to seven, so each integer evaluation has magnitude at most six. Set x=-B/G. This covers even arbitrarily many active variables. No assumptions about a nonempty solution set are needed.
- If exactly one active variable remains, the rational-root theorem with nonzero constant and leading term bounds both reduced numerator and denominator by six.
- Otherwise every active variable is marked by a monomial having its exponent at least two. Since degree is at most three, different marked variables need different monomials. At least r mass units are required beyond C, hence r≤7-C≤6. A linear polynomial cannot occur in this hard support.

Thus every nontrivial residual is in exactly one of the following rows. The counts are normalized positive-constant forms on *named* variables unless the row explicitly says canonical classes.

| marked active variables | degree | C | bound | proof and audit scope |
|:--|:--|:--|--:|:--|
|2|2|1–5|5|[280 canonical classes, complete](https://github.com/eliottcassidy2000/each-problem/commit/b39f5cb241a166b14da6bbf07011c033f96f30f1), 1452 named, 777 soluble, 675 insoluble. Pinned replay passed.|
|2|3|1–5|3289|[6533 rational-infinity class theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/a696a07fbcc5fa6add460c0cd7b7cca1e354a045), [1256 no-infinity theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/4a4e3a6374ecd7d337189b2e022ae6684fc7e4b4). Arithmetic review in progress, see below.|
|3|2 or 3|1–4|30|[51349 signed orbits, complete](https://github.com/eliottcassidy2000/each-problem/commit/f4b84fb3cac709d48c6594f1764d04b8fb221ad5), [pinned replay](https://github.com/eliottcassidy2000/each-problem/commit/3c529be2bdf3c7336a373061686b82b2e85e21bc): 1815552 named, 1814792 soluble, 760 insoluble. Independent Sierpinski replay and Burnside count passed; sharp H30, quadratics separately ≤4.|
|4|2 or 3|1–3|7|[64540 signed orbits, complete](https://github.com/eliottcassidy2000/each-problem/commit/a22e6c992b200d44fdbb2d14585d1de265f6bf1b), [pinned replay](https://github.com/eliottcassidy2000/each-problem/commit/e81c7576e50bde595a5487dcdddd2e6d677880c1): 12190000 named, 12189693 soluble, 307 insoluble positive quadratics.|
|5|2 or 3|1|4|[Cauchy surplus-one theorem](https://github.com/eliottcassidy2000/each-problem/commit/3c81d860337fbe1dedcbee0312c502b2ca71efb0): independently replayed, 19906560 named, 35 insoluble, exact H4.|
|5|2 or 3|2|2|[Cauchy saturated constant-two theorem](https://github.com/eliottcassidy2000/each-problem/commit/5cfc596d9775bea9e389a66b5534a5840a2c8a49): independently replayed, 248832 named, one insoluble.|
|6|2 or 3|1|3|[Reviewed all-rank minimum support theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079). The constructive proof holds at every rank, not only the finite replay through rank five.|

## 2. Independent check of the five- and six-variable boundaries

For r=5,C=1 there are six remaining coefficient units. Select one marking monomial per variable, then add any one monomial (it may repeat a selected monomial). Every support and absolute coefficient vector arises this way. The 330480 distinct sorted multisets and 3521 unsigned permutation orbits include both same-monomial doubling and extra mixed or linear terms. Exact replay of the published program regenerated 19906560 inputs, 19871495 witnesses of height one, 34970 further height-two witnesses, and 40 further height-three witnesses. Of 55 residual named charts, 20 are the one cubic orbit 1+Σx_i²+x_3x_4x_5, solved at (1,0,-4,-3,-3); all other 35 are strictly positive quadratics (a single positive-square coefficient doubled, a single signed linear term, or a single signed cross term, modulo sign changes/permutation). Completing squares or the inequality |xy|≤(x²+y²)/2 proves positivity. The grid excludes height ≤3 on the cubic orbit; its H4 is exact.

For r=5,C=2 there are exactly five distinct single marking monomials with unit coefficients. Each is x_i² times 1 or one of five named variables. All 6^5·2^5 charts are included. The published enumeration replay independently returned 31 residual sign/permutation orbits after H1, 7385 further H2 witnesses and the sole all-positive-square obstruction. These two C strata exhaust r5; no hidden C≥3 case.

For r=6, C=1 and all six remaining coefficient units are exhausted by six single marking monomials. This is precisely the reviewed functional-digraph theorem, with r=6. Its proof supplies height ≤3 by explicit patterns involving a cube, a negative square, a distinct directed path, a rooted star, or combined mixed components. The only nonsoluble case for r≥3 is 1+Σx_i²; the two additional exceptions found in the theorem are **two-variable only** and cannot occur at r=6 because isolated squares repair either. In particular no new higher-rank finite search or extrapolation is needed. This row is an upper bound, not a claim that H3 is sharp at r6.

## 3. Binary arithmetic firewall and H3289 witness

The binary exact cubic bank consists of 7789 signed-swap classes. The no-infinity branch reports 913 soluble, 343 insoluble (including 120 everywhere-local insoluble affine charts, 40 projective classes). The rational-infinity branch reports 5387 soluble and 1146 insoluble. The latter correspond to 516 elliptic models with rigorous central-L nonvanishing and marked-infinity torsion cardinality certificates. This combines 6300 soluble and 1489 insoluble exact-cubic classes. The binary arithmetic proof uses modularity/Kolyvagin and explicit descent where appropriate, not an inference from a height cutoff. Independent review of the rank, torsion and descent computations is being handled separately; the ledger does not replace those proofs.

As an additional local audit, I ran the actual stage-one JavaScript from the pinned rational-infinity source with a mock file system. It reproduced 6533,2944,2131,203,1255. I then evaluated the 203 early tangent exits independently with BigInt in original homogeneous coordinates, not floating-point cubic evaluation; all were exact zeros. The tangent early-exit branch therefore has no numerical-zero ambiguity.

The two sharp candidate forms are c+(1-x)y²−(5-c)x³ with c=2,3. For x=a/b reduced and b>0, x=1 is never a root. Put D=((5-c)a³−cb³)(b−a). A rational y exists exactly when D is a nonnegative integer square, with |y|=sqrt(D)/|b(b−a)|, then reduce. The [binary sharp source](https://github.com/eliottcassidy2000/proven-conjectures/commit/a696a07fbcc5fa6add460c0cd7b7cca1e354a045) verifies all reduced a,b through 3289 and both least heights, with witnesses (291/316,3289/1580) and (316/291,3289/1455), respectively. The sibling independent Sierpinski lower-bound check also passed. Both substitutions are rational affine witnesses of height 3289, not primitive homogeneous height.

## 4. Conclusion and scope

If the separately pinned binary arithmetic classification withstands its full review, all support rows are proved and the upper bound is 3289. Together with the sharp binary lower check this gives **H_3(7)=3289**, with no unaddressed arity, degree, constant or linear-port bin. All rows other than the binary arithmetic proof have direct constructive or finite certificates above (r4/r2 quadratic independent review can still add assurance). This file is an integration ledger in each-problem, pending final review reconciliation, rather than a new global promotion to proven-conjectures. Neither H_3(7) nor any fixed finite number of H_3(S) values establishes a general primitive-recursive height function, cubic rational decidability, or a bound using the inverse Laver clock.
