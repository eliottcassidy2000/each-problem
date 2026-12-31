# Folded endpoint cancellation on the entire S36 detuned first-stage region

Use the [exact physical first stage](https://github.com/eliottcassidy2000/each-problem/commit/a0487a05671a79d267d94d2e453ff90e5f0926b4): x in W=[7/20,3/8], velocities w=48,49,50, h=1/14, D=3679/25200000. In the common phase coordinate the three forbidden dwell arcs are disjoint throughout W. Use a half-open endpoint convention for counting, as in [the folded multiplicity compiler](https://github.com/eliottcassidy2000/each-problem/commit/884ce8feaa1f69a02df1af3da3b12b3ecb9bd382). Their lifted left and right ends are L_w(x)=−wx−h−wD and R_w(x)=−wx+h. The physical safe-window theorem itself keeps its original closed-safe convention; the exact constancy below is for half-open counts, or for phase away from walls if using open bad arcs.

A folding order q has a phase-independent multiplicity at x precisely as follows:

- If 25200000 divides q, it works at **every** x in W.
- If q=8400000 k with 3 not dividing k, it works exactly when qx≡k/3 mod 1.
- Otherwise it works at no x.

In particular the least conductor for an interval of x is 25200000, while 8400000 already works at an isolated lattice of x. The distinction is exact, not a perturbation estimate.

## Proof

Folded endpoint multisets agree exactly when there is a permutation σ of the three speeds matching left to right. Its equations, modulo 1, are
```
(σ(w)−w) qx ≡ q(2h+wD).
```
The sum of widths is 11340813/25200000 of reduced denominator 8400000, so integrating the supposedly constant integer lift count forces q divisible by 8400000. For q=8400000 k the residues on the right for w=48,49,50 are respectively 0,k/3,2k/3. If 3 divides k the identity matching works everywhere. Otherwise neither 49 nor 50 can be fixed. The transposition exchanging them gives exactly the condition qx≡k/3. The cycle 48→49→50→48 would require qx≡0 and qx≡k/3; the other 3-cycle would require 2qx≡0 and −qx≡2k/3. Both are impossible. No other permutation remains.

More generally for affine endpoints on any one fixed cell, phase-uniform folding on a parameter interval forces one whole endpoint matching with equal slopes and congruent scaled intercepts. A matching with an unequal slope can hold only at finitely many parameters on a compact interval; finitely many such matchings cannot cover an interval. This gives an exact obstruction to robust cancellation and applies separately on each piecewise-affine cell.