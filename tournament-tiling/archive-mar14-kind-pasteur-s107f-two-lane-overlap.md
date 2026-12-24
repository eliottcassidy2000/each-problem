# The shared-spine overlap has two Poisson lanes and an exact finite correction

Source: [March 14 S107f](https://github.com/eliottcassidy2000/math/commit/ef3d2e70e9949420aa79d510efbc1edaa712a1c5). The archived THM-201 treats spectator choices as independent. A precise replacement keeps the two ways a shared comparison can be traversed. Let A,B count shared adjacencies in the same and opposite directions in two independent uniform vertex orders on n labels.

The joint factorial generating polynomial is

    E[(1+u)^A(1+v)^B]
    = 1 + Σ_(d=1..n−1) (n−d)!/n! · Σ_(k=1..min(d,n−d)) binom(n−d,k)
                           · Σ_(l₁+⋯+l_k=d, l_i≥1) ∏_i (u^l_i+v^l_i).

Fix the first order and mark d of its consecutive edges. The resulting k runs of positive lengths l_i are glued into blocks in the second order; the other blocks are singletons. A run traversed forward contributes u^l, backwards v^l. The n−d blocks can be arbitrarily ordered. To place a fixed sequence of k run lengths in the first order, choose their k slots among its n−d blocks. This gives the formula, including boundary cases with no isolated vertices.

For fixed d, the leading contribution comes from d isolated marked edges (k=d), and its coefficient polynomial converges to (u+v)^d/d!. All k<d terms are O_d(1/n) coefficientwise. Hence all joint factorial moments tend to those of two independent Poisson variables of mean one, giving convergence in distribution by the moment method (Poisson has a finite moment generating function near zero). The limiting signed diagonal u=t,v=−t is constant one, so it gives no variance correction. The finite formula explains exactly what survives: odd runs cancel, while the first nonzero correction comes from length-two runs, yielding R₁=2(n−2)/(n(n−1)). Using the two-variable expression also gives an exact covariance: E[A]=E[B]=(n−1)/n, and E[AB]=(n−2)(n−3)/[n(n−1)] because shared edges with opposite directions must be disjoint in the first order. The covariance obtained by subtraction is −(2n²−3n−1)/[n²(n−1)]. Thus actual overlaps retain a small negative finite dependence even though the limiting lanes are independent.

Roots S70 independent run reversals, S105g two-knob visibility, S107e diagonal signed overlap. Shannon S294's context cost likewise becomes exact only after the permitted run carrier is specified.
