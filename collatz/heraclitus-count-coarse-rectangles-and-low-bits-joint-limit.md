# Joint coarse count rectangles and low-bit registers

Follow the [uniform weighted characteristic error](https://github.com/eliottcassidy2000/each-problem/commit/4fe419d759d1ec1f2c1636f58a1e44e576f070f9) and [rectangle CLT](https://github.com/eliottcassidy2000/math/commit/86c04e00aec4918fe87be8b6a15a2fc6384a09d7) for the actual finite comparison (X,Y,X+Y). This answers the conditional coarse-count question for every fixed positive-mass coarse rectangle, not only the unconditional residue law.

Write C for the three shortcut odd counts at depth l, and B for three independent Bin(l,1/2) counts. The preceding weighted theorem gives sup over the full 3-torus |E e^(iθ·C)−E e^(iθ·B)| ≤ K l^(−1/4).

For any integer rectangle R=I₁×I₂×I₃ in [0,l]^3 and any subset S⊂(Z/M)^3, the following error is uniform in R,S:
    |Pr(C∈R, C mod M∈S)−Pr(B∈R)|S|/M³|
      ≤ K' [ l^(−1/4) (log(2+l))³ M^(3/2) + M/√l ].
In particular M=o(l^(1/6)/(log l)^2) suffices (equivalently M≤l^(1/6−ε)). For any fixed normalized coarse rectangle of positive Gaussian mass, the conditional law of the three low-bit registers given that rectangle tends in TV to uniform. The same holds jointly for any fixed finite partition into such count rectangles, with the asymptotic coarse probabilities given by independent Gaussian counts.

## Proof of simultaneous transfer

On an integer count j, the interval indicator 1_I(j) equals the integral over the unit circle of e^(itj) against the conjugate exponential polynomial D_I(t)=Σ_(r∈I)e^(itr) (normalized circle measure). Its L1 norm is ≤C log(2+l), uniformly in the interval's endpoints: |D_I(t)|≤min(|I|,1/|sin(t/2)|), and split the integral at 1/|I|. On the three-dimensional product torus the rectangle's Fourier L1 cost is the product of these three norms.

The residue indicator 1_S is the finite group character sum with normalized coefficients over (Z/M)^3. Its Fourier L1 cost is ≤M^(3/2) by Parseval and Cauchy–Schwarz, since 1_S has L2≤1 under uniform measure. Multiplying the circle expansion and modular character sum only translates their arguments; the absolute coefficient costs multiply. Applying the **uniform all-angle** characteristic error thus gives
    |Pr(C∈R,C mod M∈S)−Pr(B∈R,B mod M∈S)|
      ≤ C l^(−1/4)(log(2+l))³ M^(3/2).
No independence between C's coarse and fine data was assumed.

For a single binomial count B_i with pmf p(j), compare the mass of each residue within any integer interval I to mass(I)/M. Divide I into complete blocks of M consecutive integers and at most two residual blocks. In each complete block the deviation of the named residue from the block average is at most the variation of p on that block; the sum of these variations is at most 2 max p by unimodality. Each residual block costs at most 2 max p for any one residue. Thus for every residue j, the absolute difference is at most C max p=O(l^−1/2). Summing gives TV for the one-dimensional restricted subprobability law at most C M/√l from the uniform residues weighted by Pr(B_i∈I). Product telescoping yields the same order in dimension three for the product rectangle. This proves the displayed bound.

For conditional statements divide the uniform absolute joint-event bound by Pr(C∈R), which tends to the positive Gaussian rectangle mass by the rectangle CLT; also |Pr(C∈R)−Pr(B∈R)| tends to zero. This concludes uniform conditional TV convergence over all residue subsets for every such R. A finite partition follows by summing the finitely many errors.

This is a *mixed* scale result, stronger than combining separate marginal theorems. It does not prove local limit convergence on the entire unreduced count cube: resolving every cell of size M inside the √l bulk would entail growing numbers of rectangles or conditioning on vanishing probabilities, beyond the stated bound. Nor does it imply convergence of integer Collatz orbits. A meaningful next step is to lower the angular Fourier cost for a simultaneous family of coarse cells using an L2 bound on their Dirichlet kernels, rather than pay a separate absolute norm for every cell.
