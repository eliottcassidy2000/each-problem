# GLn router: logarithmic state threshold and exact broadcast layout capacity

Actual complete modules read at constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451:
- AbcConjecture/Foundations/DiagonalArgument/Splitting/CrossingRouterGadget/RouterSizes.lean
- AbcConjecture/Foundations/DiagonalArgument/Splitting/CrossingRouterGadget/RouterTables.lean
- AbcConjecture/Foundations/DiagonalArgument/Splitting/CrossingRouterGadget/RouterUniversalTable.lean
- AbcConjecture/Foundations/DiagonalArgument/Splitting/CrossingRouterGadget/RouterWords.lean
Source interpretation and mathematical refinement, no Lean rebuild.

RouterSizes counts local code/slot/payload bits in Fit and uses unit=m(R+sigma+1)(sigma+1)^2. RouterTables sets a distinguished v0 monomial tariff only on one vertex, with unused wires forced zero; RouterWords transports between block and word coordinates via the named equivalence and uses Conn for simultaneous broadcast. RouterUniversalTable combines these and has two elementary size estimates which can be sharpened without touching the normal form premise.

## State threshold
The statement exists_state_count_le_two_pow uses n0*S^3 to guarantee
(S+b)n+3(bn+1)+1 = A n+4 <=2^floor(n/4), A=S+4b.
For S>=1 let L=ceil(log2(A+4)), R=ceil(log2(L+1)), U=L+R+4. Then every n>=4U works. Indeed U>=1, R<=L, and at u=U, 2^u>=16(A+4)(L+1), whereas A(4u+3)+4<=A(8L+19)+4. Since L>=1 the former dominates the latter. The inequality propagates from u to u+1 because doubling A(4u+3)+4 exceeds A(4u+7)+4 for u>=1. Set u=floor(n/4), n<=4u+3. Conversely any n satisfying the inequality has u>=log2 A+log2 u+2 for u>0, so the exact eventual threshold is 4log2 A+4log2 log2 A+O(1) as A grows. This is a genuine logarithmic replacement for the state-count cutoff alone, not a replacement for the separate NormalForm, bounded-values, or n>=2K hypotheses.

## Exact layout capacity
For c=card H*(2 beta)>0 the literal injection budget checked in layout_le is
m(5+floor(n/4))+2 kappa c n <= mn.
The maximum integer kappa is therefore floor(m(n-5-floor(n/4))/(2 c n)) provided n>=20. For n>=60, 5+floor(n/4)<=n/3, so floor(m/(3c)) is always admissible (rather than floor(m/(4c))). In this regime the source's two_mul_le lemma requires only K>=9c instead of K>=12c to ensure 2m<=K*kappa, by applying it with 3c. The original source constant cK includes many larger cost terms; this is a layout-only improvement and no claim of a new global asymptotic exponent. The actual broadcast name injection must still be used, not merely cardinality of the chosen code. Exact upper capacity tends to 3m/(8c) for large n, before integer rounding.

Archive connections:
- [LCM packing capacity](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/lcm_packing_capacity_macmini_20260703.out): a finite packing upper cutoff differs from a witness theorem.
- [Berggren shared cutoff](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/berggren-two-twist-shared-cutoff-regulator-ratio.md): separately synchronized clock and physical height constraints.
- [perfect label packing](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/masked-gauge-perfect-label-packing-and-binary-horner-radicals.md): sharp disjoint label costs, not a general shared-layout bound.
