# Excess-one cubic shell: two same-sign source leaves are enough

30 December 2026. Extends [minimum coefficient-mass shell](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079), the [protected-port defect kernel](https://github.com/eliottcassidy2000/each-problem/commit/f59b787f4f02e614d5815cab49260781cd949380), and Euclid's [three-leaf Legendre shortcut](https://github.com/eliottcassidy2000/each-problem/commit/983a309091a2f1373caa67caf362223de3968491). This is a new bounded positive branch, not a full excess-one or unrestricted cubic algorithm.

Let p have coefficient norm S, r active variables, nonzero constant. Remove the already soluble cases with any variable of individual degree one or with zero constant. Normalize p(0)=C>0. Assign one selected squared/cubed monomial to each variable, costing at least one unit each. No degree≤3 monomial can serve two variables. Assume the excess-one shell r=S−2, hence δ=S−C−r=2−C≥0 and C=1 or 2.

Assume two distinct unprotected source leaves x,z have the same selected sign σ and the same target y, different from both. Explicit guard: their only monomials in p are σx²y and σz²y, respectively (unit coefficients). This is exactly the clean source-leaf condition after excluding incoming clean length-two paths and keeping every exceptional source's selected target protected. No assumption about the other monomials involving y.

Set all other variables to zero. The residual polynomial is
    C+l y+q y²+c y³+σ y(x²+z²).
Its univariate coefficient norm excluding the constant is ≤1+δ=3−C, since the chosen monomial for y costs one unit and all other possible contributions to pure y terms must be paid out of δ. The selected terms of all other variables vanish, apart from the exhibited two leaf terms. Insert y=−σ t with t>0 and rename a=−σ l,b=q,c'=−σ c. The required equation becomes
    x²+z²=C/t+a+bt+c't², |a|+|b|+|c'|≤3−C.

## Complete finite positive table

There are 25 possibilities for (a,b,c') at C=1, and seven at C=2. If C+a+b+c' is 0,1,2,4 use t=1 and the respective leaf pairs (0,0),(1,0),(1,1),(2,0). The only other values are −1 or 3. The following 15 rows give exact nonnegative rational leaf values; signs of the leaves are immaterial.

| C | a,b,c' | t | x,z | height |
|--:|---|---:|---|--:|
| 1 | -2, 0, 0 | 1/2 | 0, 0 | 2 |
| 1 | -1, -1, 0 | 1/2 | 1/2, 1/2 | 2 |
| 1 | -1, 0, -1 | 1/3 | 4/3, 1/3 | 4 |
| 1 | 0, -2, 0 | 1/2 | 1, 0 | 2 |
| 1 | 0, -1, -1 | 1/2 | 1, 1/2 | 2 |
| 1 | 0, 0, -2 | 1/3 | 1, 4/3 | 4 |
| 1 | 0, 0, 2 | 1/2 | 3/2, 1/2 | 3 |
| 1 | 0, 1, 1 | 2 | 5/2, 1/2 | 5 |
| 1 | 0, 2, 0 | 2 | 3/2, 3/2 | 3 |
| 1 | 1, 0, 1 | 1/2 | 1, 3/2 | 3 |
| 1 | 1, 1, 0 | 5/4 | 8/5, 7/10 | 10 |
| 1 | 2, 0, 0 | 1/2 | 2, 0 | 2 |
| 2 | 0, 0, 1 | 2 | 2, 1 | 2 |
| 2 | 0, 1, 0 | 1/2 | 3/2, 3/2 | 3 |
| 2 | 1, 0, 0 | 2 | 1, 1 | 2 |

All entries have height ≤10. Thus there is an explicit constant-size PR witness compiler across this whole guarded excess-one sector. If the two source leaves have opposite signs, simply use y=1, normalize the desired signed difference of squares R to an integer, and take (R+1)/2,(R−1)/2 with the appropriate ordering. On the same coefficient budget |R|≤3, giving height≤4. No Legendre theorem is needed in this shell.

The strict inverse exponent-period bound follows in the positive branch whenever q is defined: r≥3, S≥5, and the first Laver row in A_m with 2^m entries has period at most 2^{m−1} for m≥1 (it starts at 2, increases to 2^m, and period is a power of two). Therefore q_exp(S+5)≥S+6≥11>10. This does not require any quantitative large-cardinal growth estimate.

## A new exact mass-five lower bound

The table's height-10 case comes from
    p(x,y,z)=1−y+y²+yx²+yz².
The coefficient mass is 5, active variables 3, and p=0 at (8/5,−5/4,7/10). Since 1−y+y²>0 over R, necessarily y<0; writing t=−y gives x²+z²=1/t+1+t. For height ≤9, form the exact set of sums of two squares of reduced rationals of height ≤9, then test every positive rational t of height ≤9. None yields 1/t+1+t. Thus its least height is exactly 10. In particular H_3(5)≥10 (not an upper bound on the entire mass-five bank).

Replay uses integer arithmetic only: enumerate coprime numerator-denominator pairs −H≤a≤H,1≤b≤H; compute reduced sum (a²d²+c²b²)/(b²d²), keep the least height of a generating pair for each fraction. For each C,a,b,c' in the finite bank, enumerate positive t=u/v and match the reduced (Cv³+a uv²+b u²v+c' u³)/(uv²). At H=10 every case has a match; at H=9 the displayed specific C=1,a=b=1,c'=0 has none. The 15 table rows can also be directly cross-multiplied and require no search to verify.

## Next kernel question

In the excess-one shell a hard input has at most ONE unprotected source leaf at each target: two same-sign leaves now give the table witness; opposite signs already give a small difference-of-squares witness. Protected leaves must still be retained, because they may appear as targets of exceptional selected monomials. The result improves the leaf portion of the fixed-deficit kernel at δ≤1, not its general parameter bound at arbitrary δ, where coefficient triples need not belong to this table. Three archive lenses: [functional sparsity](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079), [literal path-cover port gluing](https://github.com/eliottcassidy2000/each-problem/commit/ef271b3901d1a503c9abe6d3ae40ba0ecf091360), [sparse grounded rook repair](https://github.com/eliottcassidy2000/abstract-structures/commit/3bd82d570a8d2a3771c95f467e7e7fca8f4264e1). Named support and coefficient budget are essential. No unrestricted cubic PR decision.
