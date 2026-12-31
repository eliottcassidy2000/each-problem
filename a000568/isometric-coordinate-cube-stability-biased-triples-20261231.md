# Near-maximal metric cubes must have balanced rows

In the [coordinate cube theorem](https://github.com/eliottcassidy2000/each-problem/commit/9cb1f307c41a5467fecaee1bb2ad0a4a0519c7c9), asymptotically attaining the optimal density α forces both asymptotically regular free degrees and balanced frozen in/out degrees, **without a regularity hypothesis**. Also, a macroscopic vertex cut cannot carry excess free-edge density. This does not say the support is quasirandom.

Let F be the symmetric indicator of free slots, S the antisymmetric signed orientation of frozen slots (zero on free slots). Both have diagonal zero. Write r(x)=E_y F(x,y), d(x)=E_y S(x,y), and p=E r using uniform vertices. Thus p differs from the free fraction by O(1/n). Put ε=|α−p|+1/n. For an isometric chart in either quotient,

    E|r−p| + E|d| = O(ε^{1/6}).
    E[h(x) F(x,y) h(y)] ≥ −O(ε^{1/3})   for every h=1_A−|A|/n.

In particular with t=|A|/n the number of free edges across that cut is at most n²[p t(1−t)+O(ε^{1/6})]. The first conclusion controls incident counts normalized by n, not an unweighted ratio at a vertex with few frozen neighbors.

## A biased test with uniform single-site marginals

Partition the vertices into A and its complement; h=1_A−t. Let P be the distribution of ordered triples with density 1+u H relative to three independent uniform vertices. We use either H=h₁h₂h₃ or H=(h₁h₂+h₂h₃+h₃h₁)/3, |u|≤1. Both leave each individual marginal uniform and are invariant under cyclic shift.

For two independent triples X,Y of law P, write f_i=F(X_i,Y_i), s_i=S(X_i,Y_i), b_i=1−f_i. The minimum distance surplus on their three cross slots under rotation is

    G = (3/2)b₁b₂b₃ − (1/2)Σ_cyc s₁s₂ b₃
        − 2 Σ_cyc f₁f₂ + 4 f₁f₂f₃.

Indeed with zero free slots this counts sign changes, with one free it vanishes, and with two or three it is −2 by the signed-cycle calculation. Use the same polynomial to extend across coincident vertices.

**Claim:** E G ≥ −O(1/n) uniformly in A,u. For each of eight ordered membership patterns with probability P_j take floor(nP_j/3) triples of that pattern. Uniform marginals ensure neither cell is overdrawn. Assign distinct vertices uniformly within each cell and fix the O(1) leftovers. The permutation rotating all triples has nonnegative total minimum by isometry. All internal and leftover comparisons cost O(n) in total. Each pair of triples makes three cross orbits, from cyclic shifts of the second triple. Two distinct uniformly sampled triples have membership patterns within O(1/n) in total variation of two independent draws, by rounding and sampling without replacement. Conditional on matching patterns, the independent within-cell draws can be coupled to the distinct labels except on collision. The unconditional collision probability is O(1/n): two draws hit the same vertex in a cell of size l with probability (l/n)^2/l, omitting empty cells. Shift invariance now proves the claim after dividing by the number of cross orbits. This argument does not require a lower bound on the smaller cell size.

## Cubic perturbation detects free-row imbalance

Use expectations with respect to independent uniform labels below. By symmetry exchanging X,Y the tested mean is

    G₀+2uL+u²Q,   L=E[H(X)G],  Q=E[H(X)H(Y)G].

At u=0 it equals (3−9p−3p²+5p³)/2 = O(ε). Since Q is bounded, testing both signs at |u|=√ε gives |L|=O(√ε) for small ε. Write R=E[h r], D=E[h d], Z=E[h(x)F(x,y)h(y)]. For H=h₁h₂h₃, independence and centering give exactly

    L=(5/2)R³+(3/2)D² R,    Q=(5/2)Z³.

For Q the orientation terms vanish by antisymmetry. The two terms of L cannot cancel. Hence |R|=O(ε^{1/6}) for every cut. Take A={r≥p} to get the first row bound. Adding the tests at u=±1 gives Q≥−O(ε), hence the asserted lower bound on Z.

## Pair perturbation detects orientation bias

With the other H, the same computation gives

    L=((5p−1)/2) R² − ((1−p)/2) D².

Since p stays bounded away from one near α, we have |D|=O(ε^{1/6}) uniformly. Taking A={d≥0} and using E d=0 gives the other row claim. Finally the normalized cross-edge count is p t(1−t)+(1−2t)R−Z, proving the cut inequality. Outside a fixed neighborhood of α enlarge the constants.

The key is to vary how the vertices are put into triples, not just average single three-cycles. The marginal distribution of each vertex is preserved while the correlations among the three labels test the rows.
