# GLn iteration: geometric resource tariff in place of a uniform depth charge

Actual full source read at pin 9924a353b78b2920c20fdf585ae0e302d6206451:
- [ThickPairConditions/AcrossCopies.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/ThickPairConditions/AcrossCopies.lean)
- [ThickPairConditions/ClosStages.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/ThickPairConditions/ClosStages.lean)
- [ThickPairConditions/Levels.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/ThickPairConditions/Levels.lean)
- [Boxes/ThinConsistency.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/ThinConsistency.lean)
- [ThinConsistency/Iteration.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/ThinConsistency/Iteration.lean)

AcrossCopies.lean rounds the payload to a divisible multiple in [u,2u] and splits the cross-copy Clos stage into two progressively halved tags. ClosStages.lean gives the monotonicity lemmas and actual overhead for each reduction, including flatness. Levels.lean's level_numbers uses c>0, c₂>0, c₂<=G, 64c<=x and bounds one level's volume by 12v, with the next payload reduced. ThinConsistency.lean constructs a parameter C'' using separate powers, ratio choice and a recursive consistency box, conditional on BatchInductiveStep and Thick. Iteration.lean has an exact r-fold pricing improvement.

## Arithmetic refinement of iter

Use precisely the source's hypotheses in ThinAux.iter, including c>=1, x>=c, c₂>=1, all BoxEnv, epoch, divisibility, padding and capacity conditions. Define the initial total volume
```
V = c₂^r U N x^r w <= R.
```
The source's conclusion charges r C K R Λ for each of cm,s and r x R for storage S. In its actual inductive proof the outermost BatchInductiveStep uses volume c₂^r U N x^(r−1) w, and its recursive call replaces (r,U,N) by (r−1,cU,c₂N), leaving w fixed. Hence the j-th actual BatchInductiveStep volume is exactly
```
V_j = c₂^r U N c^j x^(r−1−j) w = (V/x)(c/x)^j, 0<=j<r.
```
This holds by substitution, not by assuming equality in a monotonicity bound. At each step the actual added epoch cost is 3, each of cm,s costs C K V_j lg(x^(r−1−j)w), and storage costs x V_j. All original inductive hypotheses still hold by the source's same comparisons: moving one stage inward multiplies the total-volume expression by c/x<=1. The log bound Λ remains valid since the local payload only decreases. Add the per-step parameters entrywise, using the same flat subframe at each step.

Thus the original iterative certificate can use:
```
epochs = 3r
cm = s = C K sum_j V_j lg(x^(r−1−j)w)
       <= C K Λ c₂^r U N w * sum_{j=0}^{r−1} c^j x^(r−1−j),
S = x sum_j V_j.
```
All displayed exact sums are natural numbers. For x>c the geometric sum is (x^r−c^r)/(x−c), and consequently
```
cm,s <= C K Λ R/(x−c),
S <= x R/(x−c).
```
For x=c the exact sum is r x^(r−1), giving cm,s<=r C K Λ R/x and S<=r R. Take ceilings only when choosing a uniform integer parameter; the exact sums need no rounding. There is no depth factor in the resource charge when the width growth x outpaces c, even though the number of epochs is still linear in r.

Under the earlier thick-lane condition x>=64c, c/x<=1/64. In that regime storage is bounded by 64R/63 instead of r x R, and cm,s by 64 C K Λ R/(63x). This conclusion is just a refinement of iter's cost ledger; the calling lemmas also add other costs and may require their original capacity premises, so it is NOT a global improved theorem about Thin or arithmetic geometry. The source expresses conditional boxes, not a proved unconditional realization of all those boxes.

## Why the charge matters

This is the same distinction as the [joint dyadic group capacity](https://github.com/eliottcassidy2000/each-problem/commit/31bd9aa14b6b5bd1bca8daca122f327d75eb55d9) and [Collatz sibling-rail union](https://github.com/eliottcassidy2000/each-problem/commit/90f57dc8f01395a3e357e8a7d77c78ee2920be6d): a uniform maximum paid again at every level hides geometric decay and joint overlap. Here each cost is an actual iteration volume, not a probability or measure in a conjectural limit. This is a direct reading of the Lean proof and a mathematical parameter refinement, not a rebuilt Lean proof term or transitive axiom audit.
