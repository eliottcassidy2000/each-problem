# S6096 — exact residual cofactor tariff after other SCC duties

**Proved.** Fix odd prime p≠3,7 and a literal tournament T, with H(T)=p^r 7^e m, gcd(m,7p)=1. Let K be its number of p-bearing SCCs, Z the number carrying p and exactly one 7 (the source's marked carriers), W the number with exactly one 7 and no p, and U all nontrivial SCCs with neither p nor7. Write c=v3(m), o=Ω(m)−c. Known absent counts 7 and21 spend distinct cofactor resources before they can rescue the marked Z carriers. Set
L=max(0,W−o), R=c+o−U−W−L.
Every actual host must have c≥2L, R≥0, and the number of SCCs with height exactly 7p is at least
max(0,Z−(r−K)−R).
Thus a positive number here forces an actual 7p component. This strictly strengthens the archived aggregate charge Z≤r−K+Ω(m) by respecting the other SCC duties and the scarce non-3 cofactor class.

Source [November 23 cofactor absence witnesses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_cofactor_contradiction_20261123/COFACTOR-TEST.md).

## Proof

Each W component has local count 7 times an odd factor coprime to 7p. It cannot equal 7 or21. Therefore each W component either uses at least one non-3 cofactor prime or, if it uses none, at least two copies of 3. At most o of them can take the first option. At least L require the second, so c≥2L and the total cofactor cost of W is at least W+L. Each U component uses at least one cofactor prime since its nontrivial strong height is an odd integer >1. These components are disjoint, so at most R cofactors remain for Z.

A Z component that is not precisely 7p must contain an additional p or a cofactor prime. Extra p supply across all p-bearing components is r−K; remaining cofactor supply at most R. Hence at most r−K+R Z components can differ from 7p, proving the bound. The proof counts the named physical blocks; it is not a division of a scalar tournament count.

## Sharpness of the resource-only relaxation

Ignore whether any allocated count has a strong realization and allow unused resources. For W duties, choose as many non-3 factors as possible (min(W,o)); charge two 3s to all remaining. This minimizes total prime-factor expense while using available 3s iff c≥2L. U duties use any U remaining factors, possible iff R≥0. Spend up to r−K extra copies of p and then remaining R cofactors to spoil distinct Z carriers; the rest must remain exact. Thus the formula is the **exact optimum** of this named relaxed allocation problem. Exact optimality of the actual tournament SCC supply is not inferred.

For example Z=3, r−K=0, c=2, o=1, W=2, U=0. The old cofactor test permits all three Z carriers to be spoiled (Ω(m)=3). New W duties exhaust the one non-3 and both 3s, leaving R=0 and forcing all three 7p components in any actual witness. This is an abstract feasible resource instance, not an asserted constructed tournament.

## Replay

Enumerated 11,520 small resource configurations (Z=0..4, W,U,extra-p=0..3, c,o=0..5). Independent recursion chooses for each W either one non-3 or two 3s, for U either cofactor, and for Z either an extra p, either cofactor, or exact. All feasibility and minimum exact-count outputs agree.

The same principle gives an easy strengthened prime lane at any p≠7: if V counts other nontrivial SCCs not bearing p, and N_p is the number of actual components of height p, then N_p≥max(0,2K+V−r−Ω(m_p)), m_p=H/p^r. This removes the already committed non-p cofactor costs before paying the p-bearing carriers.

Three roots: separate 63/105 charges in the old known-absent 21 controls, the 7(40Q+D) arbitrary filler rail, and first-hole square-root pressure. [Erdős's sharp joint physical capacitor dual](https://github.com/eliottcassidy2000/each-problem/commit/f508842b5d7cd13e39da28a8d2bcbe0174042479) also prices positivity and pair duties simultaneously; here the dual is exact elementary resource accounting with a non-3/3 tariff, not a phase-probe bank. This gives a stronger sufficient witness criterion; constructing actual compatible hosts for every suspect prime, and Chan–Pak itself, remain open.
