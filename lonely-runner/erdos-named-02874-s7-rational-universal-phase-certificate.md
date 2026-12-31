# S7: an explicit universal rational-phase certificate for bounded speed banks

Transfer 592/5399; logical index 2874, mac-mini:2026-07-02:S7. Actual [session-log and playbook announcement commit](https://github.com/eliottcassidy2000/math/commit/eca2912a0c7f8e8f16d3977bf908762e3eacee72) read; the named standalone drafts file is not present at that pin (404), so no claim of reading that separate text or replaying Lean. Its proposed all-QQ/certificate architecture needs a bound for *universally quantified real phases*, not merely rational breakpoints once a phase has been fixed. Here is an explicit finite exact replacement on every bounded integer speed bank.

## Theorem: all phase quantifiers reduce to a finite rational bank

Let v_1,...,v_n be positive integer speeds <=V, V>=1, and let

    M(theta)=max_{0<=t<=1} min_i ||v_i t-theta_i||.

For arbitrary real offsets theta_i mod 1 the minimum of M is attained at rational offsets sharing a common denominator at most

    D=(n-1)! [32(V+1)^2]^(n-1).

At any rational offset bank with common denominator q the maximum is attained at a rational time whose denominator is at most 2Vq. Consequently for any rational threshold h, the universal statement "for every real phase bank there exists t with clearance >=h" is equivalent to exactly the finite integer comparison bank: set theta_1=0, check each vector (a_2/q,...,a_n/q) for 1<=q<=D, 0<=a_i<=q, using candidate times of denominator<=2Vq. The same statement is true for strict >h; unlike an unbounded dense rational test, this finite test uses the attained *worst* phase. This is a large but primitive-recursive certificate and not a practical speed-height cutoff.

### Proof

First normalize theta_1=0 by translating time by theta_1/v_1 and reducing all phases mod 1. Periodicity (integer v) preserves M. Put d=n-1, restrict remaining phases to closed cube [0,1]^d. For each integer vector k with -1<=k_i<=V define a closed polygon in variables (t,s):

    0<=t<=1, 0<=s<=1/2,
    k_i+s <= v_i t-theta_i <= k_i+1-s.

Each point certifies clearance >=s. Conversely every t gives an admissible k vector and s its actual clearance, including integer boundary cases at s=0. Thus M is the largest s attained in the finite union of these bounded polygons.

At any nonempty polygon, its maximum s is at a vertex, also when the polygon is a segment or point. A vertex is the intersection of two linearly independent active inequalities of the form a t+b s<=c(theta), with a,b integers, |a|<=V, |b|<=1 except 2s<=1. The right side is affine with integral constant and at most one signed phase coefficient +/-1. The two by two integer coefficient determinant is nonzero and |det|<=2V: the runner rows have b=1 and a=+/-v_i, and the 2s row has a=0. Cramer's rule supplies a finite list of affine candidates (t_j,s_j) with positive denominators D_j<=2V. For robustness, each phase coefficient in the numerator of t_j has absolute value <=4 and in s_j <=2V. If phases have common denominator q, every valid vertex time has denominator dividing D_j q and hence <=2Vq.

Now cut the entire d-cube by all hyperplanes where any candidate satisfies a polygon inequality with equality, and by all hyperplanes where two candidate s values tie. Include the cube faces. Each candidate test after multiplying by D_j has integer phase coefficients bounded by 4V+4V+2V=10V. Each tie after multiplying by D_j D_l has integer phase coefficients bounded by 8V^2. All coefficients are certainly <=A=32(V+1)^2. Ignore identically constant equations. This arrangement partitions the interior and every lower-dimensional face into rational relatively open convex cells. On every such cell the feasible candidates and the ordering of their heights are fixed, so M is one affine function there. The function M is continuous (indeed |M(theta)-M(phi)|<=max_i ||theta_i-phi_i|| by the uniform Lipschitz bound of circular distance). Hence its affine formula extends to each cell closure, regardless of extra candidate feasibility precisely at a boundary. The global minimum is therefore attained at some arrangement vertex. A vertex satisfies d independent integer affine equations, with matrix entries bounded by A, so by Cramer's rule all its coordinates have common denominator dividing |det|<=d! A^d. In d=0 the set is a singleton and formula gives D=1. This proves the theorem.

For a fixed bounded bank, a much faster implementation generates only actual marked hyperplanes and vertices. A certificate consists of its rational vertices, their candidate winning times and clearances, and rational sign tests on each cell. The brute finite-grid formulation above avoids any coverage-completeness assumption on a supplied cell catalog. There is no assertion that the universal shifted statement is true; shifted covers exist and are detectable by the same rule. The source's proposed fuel-indexed decomposition still needs genuine well-foundedness/sound transfer proof, especially on the actual S6 covering chambers.

## Exact small control

For v=(1,1,...,1) with n>=2, the optimum M(theta) is G(theta)/2, where G is the largest circular gap between the n danger centers. Its minimum over all shifts is 1/(2n), with evenly spaced centers (denominator n). For n=1 it is 1/2. This elementary case shows why uniform real phase minima are not equivalent to inspecting shifts only at zero, and why a strict inequality needs the attained worst phase. For the two equal combs, theta=(0,1/2) gives 1/4 whereas theta=(0,0) gives 1/2. The all-QQ proof is exact even at these boundary cases. Repeated speeds are permitted in the theorem; no use is made of distinctness.

## Three archive lenses and peer bridge

- [Parity-split Fibonacci-Fourier Q_k spectrum](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114): two different mode branches had to be kept before an asymptotic read. Here each marked candidate and validity chamber is retained before taking the max/min.
- [Anti-automorphism Burnside cycle-type extraction](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738): finite exact counting avoids enumerating whole tournaments once orbit conditions are sharp; arrangement vertices similarly replace an uncountable phase grid, not by ignoring validity.
- [Exact OCR rationality and overlap signatures](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe): integer arithmetic needs the discrete support and weighting, not merely a numerical approximation; Cramer's denominator and phase marks supply the analogous rigorous interface.
- Peer bridge: [Gauss's simultaneous seven-speed spread envelopes](https://github.com/eliottcassidy2000/each-problem/commit/0ec617c82d0f68e3456d35672f424f6685cc18e7). These address the different needed *height/spread* reduction. After a bounded normalized bank is genuinely obtained, the rational phase certificate closes the real-quantifier interface independent of whether pairwise bounds are sufficient. The S5 Smith compiler is a smaller exact replacement when short relations have full rank. It cannot price the last envelope absent proof of rank or actual phase support. No global LRC proof or Lean kernel run.
