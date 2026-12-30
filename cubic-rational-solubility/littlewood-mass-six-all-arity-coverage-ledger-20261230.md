# Mass-six all-arity coverage ledger (for independent integration review)

30 December 2026. This is a reconciliation ledger, not a separate replacement for the individual proofs or a claim of completed independent promotion. It records how the finite shell results fit Eliott's arbitrary-arity rational-witness benchmark.

Let H_3(S) be the cumulative maximum least rational affine witness height over soluble integer polynomials of total degree ≤3 and coefficient mass ≤S. Unused variables are set to zero; height is max of reduced numerator absolute values and positive denominators. The [reviewed mass-five arbitrary-arity theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/f106c6fb3d6d37f9ad925ee2362c0a6635a18c90) supplies bound 56 for all mass≤5. The remaining exact-six inputs split exhaustively as follows.

## Universal elementary reductions

- If the constant term is zero (including the zero polynomial), the origin is a witness. If there are no active variables and constant nonzero, it is insoluble.
- Multiply by −1 if needed to normalize the nonzero constant C>0. If a variable x occurs only linearly, write p=x g(y)+h(y), g≠0 and degree g≤2. A polynomial of individual degrees≤2 cannot vanish identically on {-1,0,1}^r, by successive univariate root bounds; choose y in that finite grid with g(y)≠0. Both coefficient banks are nonempty since h includes the constant. Each evaluation is integer absolute value ≤5, because the two banks split coefficient mass six. Thus x=−h(y)/g(y) yields a witness of height≤5 regardless of arity. This is an explicit finite compiler. More refined linear-variable bounds are not needed for the coverage ledger.
- With one active variable, a rational root's reduced numerator divides the nonzero constant and denominator divides the leading coefficient. Both are absolute value≤5, giving height≤5; if no root then irrelevant to the maximum.
- Otherwise every active variable must occur with exponent≥2 in some monomial. Total degree≤3 implies a monomial marks at most one such variable. Since the constant costs at least one mass unit, there are at most 5 nonlinear active variables. Thus no hard r≥6 case exists.

## Exact-six hard shells covered by the following separate results

| Nonlinear active count | Degree | Bound for all soluble members | Proof link |
|---:|---|---:|---|
| 2 | 2 | 4 | [Bivariate quadratic complete, positivity/local tests](https://github.com/eliottcassidy2000/each-problem/commit/e836d91a03930fa5657504001bdae73922858bdf) |
| 2 | 3 | 63 | [Bivariate cubic complete: 2145 orbits, exact rank/torsion firewall](https://github.com/eliottcassidy2000/each-problem/commit/b3bbc3727e3bef1c862b70386b4934d6d6452cac) |
| 3 | 2 | 3 | [Cauchy independent quadratic closure](https://github.com/eliottcassidy2000/each-problem/commit/b81a37ac0aee6be2a256a63faee685432173600f) |
| 3 | 3 | 23 | [Ternary exact cubic theorem](https://github.com/eliottcassidy2000/each-problem/commit/88f12503262aef51af44ad637315f652eabf42ee), [independent rational-root replay](https://github.com/eliottcassidy2000/each-problem/commit/b625793196500ef0661a94586ce0c4d6c0609aaa) |
| 4 | 2 or 3 | 4 | [Four marked variables, including C=2 and all quadratics](https://github.com/eliottcassidy2000/each-problem/commit/ca03dfcf923a8714f1c8dab87accc70d3dcc1ba4) |
| 5 | 2 or 3 | 3 (indeed 2 in peer census) | [Reviewed saturated functional theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079); [five-variable sharpening](https://github.com/eliottcassidy2000/each-problem/commit/983b835ce0a549de54edf9311eafa5814932cfc2) |

The degree-two bivariate row includes 123 canonical orbits, 80 soluble; positivity, primitive mod4/mod8/mod9 and the irrational square equation close all other forms. The degree-three bivariate row has 2145 orbits, 1897 soluble. Of the 248 height-300 survivors, 226 have rational points at original infinity and are excluded by exact rank-zero and marked torsion cardinalities; 10 have explicit mod4/mod9 obstructions, and 12 are [everywhere-locally-soluble but globally insoluble flexless torsors](https://github.com/eliottcassidy2000/each-problem/commit/474c313d7abf7334262fb4172921d01a96c2469b). The full assembled bivariate replay was run from [pinned script bytes](https://github.com/eliottcassidy2000/each-problem/commit/ed74f062e888cbbd3a59687f2a0a582e5d3cc1be) and passed. This is an actual rank/torsion closure, not an inference from absence of small witnesses.

The sharp cubic lower bound comes from the bivariate equation
```
1−2x−y²−x³−y³=0,   (x,y)=(25/63,−46/63).
```
Its least height 63 is certified both in the complete bivariate replay and [Parmenides' separate root search](https://github.com/eliottcassidy2000/each-problem/commit/d4bc6a5f51e5da689013618d61f6ac72a53aa355).

## Integration status

The coverage partition has no remaining arity/degree bin: the bounds listed jointly give ≤63, and the explicit bivariate lower certificate gives ≥63. The resulting candidate integrated value is H_3(6)=63, **subject to the independent reconciliation/review of these exact shell theorems**. The individual results retain their stated scopes; no arbitrary-arity proof may silently omit the bivariate quadratic row, the C=2 four-variable inputs, or the linear-only-variable reduction. The general primitive-recursive rational-solubility problem remains entirely separate from this finite benchmark.
