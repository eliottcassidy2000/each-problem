# All fixed Walsh degrees on regular tournaments: a spectral determinant asymptotic

Transfer 295/5413, index 31, [Opus S11](https://github.com/eliottcassidy2000/math/commit/b14bb211a7696fb529c6e023beeee8f94b8ce539). The old ratios suggested e for Paley, but numerical convergence does not prove the full asymptotic. We can now identify every fixed degree and the precise missing tail issue.

Let S be the signed skew adjacency of an n-site regular tournament; S1=0. Put
  F_n(t) = (1/n!) Σ_{π} ∏_{i=1}^{n−1}(1+t S_{π_i,π_{i+1}}).
Thus F_n(1)=H/(n!/2^{n−1}), odd coefficients vanish. For every fixed j, uniformly over regular tournaments,
  [t^{2j}] F_n(t) = [t^{2j}] sqrt(det(I−t² S²/n²)/det(I+t² S²/n²)) + O_j(1/n).
The square root is formal with constant 1, or equivalently the determinant ratio over one of each conjugate pair of eigenvalues. In particular the asymptotic log is
  − Σ_{l≥1 odd} tr((S/n)^{2l}) t^{2l}/l
coefficientwise. This is not a finite-n equality and cannot replace the subleading theta terms in the [degree-six cospectral theorem](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613).

## Proof: leading partitions are pure endpoint pairings

Select 2j adjacent factors in a permutation. They form k nonempty runs, each of even length 2l_i, since reversing an odd-length run pairs opposite signs. The ordered compositions l_1+...+l_k=j run over positive parts. For a given composition, the number of placements is binom(n−2j,k): the internal unselected gaps cost one edge each. Its normalized signed sum is the sum over injective labelings of the disjoint paths divided by (n)_{2j+k}. The placement-to-denominator ratio is 1/(k! n^{2j})·(1+O_j(1/n)).

Use partition-lattice Möbius inversion on the path vertices to express the injective sum as a sum of unrestricted homomorphism weights for quotient multigraphs. Terms with loops vanish. Any quotient having a degree-one vertex vanishes by S1=0, summing the leaf label first. The total multidegree is 4j, so every other quotient has at most 2j vertices. All terms having at most 2j−1 vertices contribute O_j(n^{2j−1}) since each entry has modulus at most one. After normalization, the error is uniformly O_j(1/n); there are finitely many partitions depending only on j.

For a surviving quotient with exactly 2j vertices, every vertex has degree two. Thus the original internal vertices are each singleton, and the 2k end vertices are paired into k pairs. The Möbius weight is (−1)^k. The pairing joins the original paths into disjoint cycles; a path of even length can be reversed with sign +1, so a cycle of total length 2l contributes tr(S^{2l}) (including the negative trace of a doubled one-edge cycle). No requirement that labels in different quotient components be distinct remains after inversion.

On r labelled runs there are 2^{r−1}(r−1)! cyclic endpoint pairings joining them into one connected cycle (also valid at r=1,2). For total half-length l, the possible ordered positive lengths have count binom(l−1,r−1). Incorporating the signs and factorial denominator, the connected-cycle weight for total half-length l is
  (tr(S^{2l})/n^{2l}) Σ_{r=1}^l [ (−1)^r 2^{r−1}/r · binom(l−1,r−1)]
 = (tr(S^{2l})/n^{2l}) [((−1)^l−1)/(2l)].
Disjoint cycles multiply; the labelled-component exponential formula exactly accounts for the global 1/k! and assignment of labelled runs across components. Hence even l cancels identically at leading order, odd l has weight −tr((S/n)^{2l})/l, yielding the stated determinant formula. All errors above use only |S_ij|≤1 and zero row sums.

## Consequences

For every sequence of regular tournaments with ||S||op=o(n), all fixed coefficients converge to 1/j!: tr(S²)/n²=−(1−1/n), and for l≥2, |tr(S^{2l})|/n^{2l}≤(||S||op/n)^{2l−2}·(n−1)/n. In particular Paley S Sᵀ=nI−J gives the e^{t²} coefficientwise limit. No full evaluation at t=1 is claimed: uniform control of the high-degree sum remains necessary.

For regular cyclic interval tournaments of odd order, the Fourier eigenvalue magnitudes after division by n converge, at each end of the spectrum, to 2/(πk) for positive odd k (geometric-series evaluation of the step sign symbol). The inequalities |cot x|≤1/x on (0,π/2] and |tan x|≤1/(π/2−x) give summable bounds for their squared magnitudes. Therefore by dominated convergence the limiting formal determinant ratio is
  Π_{k≥1 odd} (1+4t²/(π²k²))/(1−4t²/(π²k²)) = cosh(t)/cos(t).
In particular the limiting degree-six coefficient is 19/90, not the quasirandom value 1/6. The normalized sixth trace tends to −2/15; the quartic trace coefficient cancels. The degree-eight coefficient is 31/360, rather than 1/24. Again this is coefficientwise; it does not imply that the full Hamilton ratio tends to cosh(1)/cos(1) or beats Paley.

## Finite controls

For vertex-transitive tournaments, fix the first vertex and compute the product polynomial by endpoint subset DP through degree six, dividing by (n−1)!. Here are actual [t²,t⁴,t⁶] and the degree-six leading determinant approximation (small-n errors are expected, not a numerical test of an exact equality):
* Interval 7: 1.000000000, 0.200000000, 0.022222222; approximation 0.145058607, numerator 720, 720, 144, 16
* Interval 9: 1.000000000, 0.285714286, 0.025396825; approximation 0.158828544, numerator 40320, 40320, 11520, 1024
* Interval 11: 1.000000000, 0.333333333, 0.049735450; approximation 0.167859870, numerator 3628800, 3628800, 1209600, 180480
* Interval 13: 1.000000000, 0.363636364, 0.071380471; approximation 0.174234365, numerator 479001600, 479001600, 174182400, 34191360
* Interval 15: 1.000000000, 0.384615385, 0.088733489; approximation 0.178972620, numerator 87178291200, 87178291200, 33530112000, 7735633920
* Interval 17: 1.000000000, 0.400000000, 0.102564103; approximation 0.182632476, numerator 20922789888000, 20922789888000, 8369115955200, 2145927168000
* Paley 7: 1.000000000, 0.200000000, 0.200000000; approximation 0.110787172, numerator 720, 720, 144, 144
* Paley 11: 1.000000000, 0.333333333, 0.079365079; approximation 0.127723516, numerator 3628800, 3628800, 1209600, 288000

The degree-six leading formula is a³/6−tr(S^6)/(3n^6), a=(n−1)/n. It explains why the leading asymptotic depends on the sixth trace while equal spectra at finite n still differ in the endpoint-shared theta terms. This is complementary to [the four-core exact formula](https://github.com/eliottcassidy2000/each-problem/commit/c8bdfc3011715500f336a9401a37aee73f655d4d).

Three archive lenses: [Paley e conjecture](https://github.com/eliottcassidy2000/math/commit/b14bb211a7696fb529c6e023beeee8f94b8ce539), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [finite Fredholm logarithm](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The endpoint pairing is the shared seam; the loss of subleading partitions explains why the determinant ratio cannot read finite cospectral differences. No Szele upper bound or general maximizer theorem.

## Subsequent December 24 literature connection

Eliott identified [Divoux–Wang, The Maximum Number of Hamiltonian Cycles in Tournaments, Proposition 5.1](https://arxiv.org/html/2610.23755v1#S5.Prop1), and gave the [weighted-apex normalization](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6). The cited preprint gives uniform real-|t|≤1 determinant evaluation via a weighted cycle count, filling the tail gap left by the coefficientwise argument above. Its Theorem 1.4 establishes the extremal ratio cosh(1)/cos(1) for Hamilton paths, distinct from the quasirandom Paley limit e. These are deductions from that preprint, not new extremal results of this packet. The coefficientwise elementary proof remains valid, and the first subleading named-theta term remains a separate problem.
