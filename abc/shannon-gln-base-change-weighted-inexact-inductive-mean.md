# GLN actual BaseChange / CAT inequalities: exact weighted error tariff

Source read at constantterm/gln pin 9924a353b78b2920c20fdf585ae0e302d6206451: entire AbcConjecture/Foundations/HadamardValuedLattices/BaseChange.lean (blob 7de841f063a06fbe592962415784411add0d93ce) and CatInequalities.lean (0cea66e6e86b12a5d098bcb13007fd0a4dbb37ec). BaseChange bundles length-preserving lattice maps commuting with map/comap, exact regular representation comparison, density; its proof factors through an imported completion, and extends maps and actions by dense uniqueness. CatInequalities includes the cube inequality, group inductive mean bound, commuting-set estimate, Busemann concavity and inductive mean squared bound under exact obtuse comparisons. Neither file alone verifies arithmetic descent.

## Weighted inexact inductive mean

Let X be CAT(0), p a point, x_i inputs, w_i>0, W_i=sum_{j<=i}w_j. Put m_1=x_1, m_i on the geodesic from m_(i-1) to x_i at fraction w_i/W_i. Suppose d(x_i,p)<=r_i and for i>=2
d(m_(i-1),p)^2+d(x_i,p)^2 <= d(m_(i-1),x_i)^2+e_i,
with e_i>=0. Then the exact error tariff is
W_n² d(m_n,p)^2 <= sum_{i=1}^n w_i² r_i² + sum_{i=2}^n w_i W_(i-1) e_i.

Proof: with alpha=w_i/W_i, the CAT(0) squared-distance inequality along the geodesic yields
d(m_i,p)^2 <= (1-alpha)d(m_(i-1),p)^2+alpha d(x_i,p)^2-alpha(1-alpha)d(m_(i-1),x_i)^2
<= (1-alpha)^2 d(m_(i-1),p)^2+alpha² r_i²+alpha(1-alpha)e_i.
Multiply by W_i² and telescope. At w_i=1, e_i=0, r_i=r this is exactly the source's r²/n bound, with its index shifted by one. If e_i<=C/i and r_i<=r, equal weights give d²<= (r²+C)/n. If e_i->0, bounded r_i, the Cesaro weighted sum is o(n²), so convergence follows (no rate without a modulus). Merely bounded errors do not imply convergence: x_i=p+v in a Hilbert line gives e_i=2||v||² and the inequality is equality forever. Both coefficients are sharp as algebraic coefficients in the recursion, because Hilbert geodesics have equality and one can choose e_i=2<m_(i-1)-p,x_i-p> when this is nonnegative. Independent orthogonal inputs give equality in the zero-error term.

A scalar-extension analogue follows directly from the reg identity of the actual BaseChange structure. Suppose a comparison of two source length functions for a regular-representation matrix on r named columns has error at most epsilon*r, uniformly over all literal matrices and marks. If a K'-matrix with r columns lives in a finite intermediate field of degree d, its regular-representation bank has dr columns, and the source equality divides both lengths by d. Hence the same epsilon*r bound survives algebraic base change; a hypothetical bound o(r) uniform only under additional restrictions would need the block-size dependence retained. This is a conditional error transport on supplied length systems, not an arithmetic theorem or replay of the imports.

The two results isolate a normalization that survives accumulation: in the mean it is W_i², in scalar extension it is the finite field degree. An error payment budget that is small only in absolute total does not necessarily give a usable per-name estimate. No Collatz convergence follows from these abstract inequalities.
