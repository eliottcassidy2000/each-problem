# Finite Cayley compression: exact residue readout and every fiber size

Archive transfer 775/5413, index511, [Opus S90an](https://github.com/eliottcassidy2000/math/commit/87c9147fc8dbd4e6d70ca1796aa8c9d3ca9e8faa). The algebraic Cayley address tanh(log n/2)=(n−1)/(n+1) is correct and invertible at exact precision. Bounded range is not finite information. We quantify the loss when using an actual finite grid and a named modular table register.

## Exact finite readout

Let M≥2, take uniform n in {1,...,M−1}, y=n+1, and observe the integer grid coordinate

    Q= floor((M/2)(1−tanh(log n/2))) = floor(M/y).

For M=2^b this is literally a dyadic b-bit grid of (1−x)/2. Also keep R=y mod r for an arbitrary positive integer r (equivalently n mod r). Multiple residue observers have effective r=lcm(moduli), not the product unless coprime. Define D(M,r) as the number of realized (Q,R) pairs. Put K=max{k≥0:r k(k+1)≤M}. Then

    D(M,r) = rK + floor(M/(K+1)) − 1.

**Proof.** Temporarily include y=1. The names with Q=k are precisely the contiguous interval floor(M/(k+1))+1 through floor(M/k), length L_k=floor(M/k)−floor(M/(k+1)). A residue read distinguishes exactly min(r,L_k) names in this interval. Its unrounded length is M/[k(k+1)]. Since the difference of floors lies between floor and ceil of the difference, for k≤K we have L_k≥r; for k>K we have L_k≤r. Thus

    Σ_k min(r,L_k)=rK+Σ_(k>K) L_k = rK+floor(M/(K+1)).

Removing y=1 removes exactly one observation (the unique Q=M site). No estimation of divisor distribution or factorization is required.

This yields the optimal success probability for *any* decoder under the uniform prior: D(M,r)/(M−1), as each nonempty observation can contribute at most one correct name and choosing any representative attains it. If r=o(M),

    D(M,r) = 2 sqrt(Mr)+O(r+1),
    Pr(optimal exact recovery) ∼ 2 sqrt(r/M).

Use K=floor((sqrt(1+4M/r)−1)/2)=sqrt(M/r)+O(1) and substitute. Without a residue register, a b-bit coordinate on this range yields only about 2^(b/2+1) distinct labels; for typical names the inversion remains highly ambiguous. Exact injectivity on the whole range is possible iff r≥ceil(M/2), the largest Q fiber (Q=1; other floor-difference fibers have at most that size). This is a worst-case statement, not typical-case entropy.

## Full fiber histogram by three quotient counts

Keep r fixed. For j≥1, the number of realized readouts with at least j compatible names is exactly

    A_j = D(M,jr) − D(M,(j−1)r),     D(M,0):=0.

Therefore exactly j names are compatible with

    B_j = 2D(M,jr)−D(M,(j−1)r)−D(M,(j+1)r)

readouts. To prove this, within a Q interval of length L the residue loads are floor(L/r) and ceil(L/r), with the excess distributed to precisely L mod r residues. Consequently the sum over residue loads m_s of min(j,m_s) is min(jr,L). Summing over Q intervals and then taking first and second differences gives the formulas. The excluded y=1 interval contributes one for every j≥1 and none at j=0, as required. These formulas read multiplicities, not merely occupied grid points.

If r=o(M) and j stays fixed, then among uniformly chosen **distinct observation pairs**

    Pr(fiber size ≥ j) → sqrt(j)−sqrt(j−1).
    Pr(fiber size = 1) → 2−sqrt(2).

In contrast, a uniformly chosen **integer** is uniquely decoded with probability B_1/(M−1)∼(4−2sqrt(2)) sqrt(r/M), which tends to zero. Hence selecting a chart uniformly and selecting a physical name uniformly are radically different experiments. The full limiting observation-size law has a tail of order 1/sqrt(j); this is not a statement about a typical physical integer. For a physical integer the rescaled fiber size r times its load /M converges in distribution to 1/[J(J+1)], where Pr(J=k)=1/[k(k+1)]. Indeed Q has that limit law, and conditional on any fixed Q=k the residue load differs from L_k/r by at most one.

## Entropy and the missing information capacity

Without residues, Q has limiting law p(k)=1/[k(k+1)], k≥1. The entropy converges to the finite constant

    C=Σ_(k≥1) log₂(k(k+1))/(k(k+1)),  C≈2.952 bits.

Proof: for fixed k the exact floor-difference count divided by M−1 converges to p(k). Uniform tail Pr(Q≥k)≤2/k for M≥2 implies uniformly summable expectation tails of log(1+Q) (by summation by parts, O(log J/J) above J). To bound the entropy tail itself, normalize the distribution on k>J and compare by nonnegative relative entropy with the probability law proportional to p(k) there. This gives tail entropy at most the tail cross-entropy plus a vanishing term −t log t, t=Pr(Q>J). The cross-entropy is dominated by 2 log(k+1), whose tail just shown vanishes uniformly. Finite partial sums then establish entropy convergence. Direct summation to10^6 gives 2.952111585..., omitted entropy <0.000045 bits by elementary integral comparison; the displayed value is rounded.

In fact if r=o(M), the joint entropy obeys

    H(Q,R) = log₂ r + C + o(1),
    H(Y | Q,R) = log₂((M−1)/r) − C + o(1).

For each fixed k, the largest conditional residue probability is at most 1/r+1/L_k. Its entropy deficiency relative to uniform on r residues is at most log₂(1+r/L_k). For k≤J fixed this tends to zero since r/M→0. For the tail, as r≤M−1 eventually, each deficiency is bounded by log₂(1+1/p_M(k))≤1+log₂(1/p_M(k)), where p_M(k)=L_k/(M−1) for the actual interval. The preceding uniform entropy tail bound controls the average. Let J grow after M to conclude H(R|Q)=log₂ r+o(1). The joint observation is deterministic from Y, hence the conditional entropy equality.

This places a precise cost on “boundedness”: even though Q requires a grid of order M, it asymptotically conveys about three Shannon bits on a uniform integer range, plus whatever finite residue sidecar was truly retained. No physical bound on matter or temperature follows. Extra modular residues are a genuine additional information resource, not a recovery of bits by changing notation alone.

## Exact replay and archive links

For all M=2..300 and r=1..min(M,40), enumerated actual distinct pairs for y=2..M and compared the formula (11,219 exact tests). The histogram identity follows from the integer load argument, not numerical fitting. The entropy constant uses a separately bounded convergent positive series.

- [Marked dyadic range-reduction precision carry](https://github.com/eliottcassidy2000/math/blob/9ee7bd83f4b42ba92c96a292bc96c1a871baae91/research/cayley-range-reduction-marked-projective-precision-carry.md) retains a true exponent to avoid losing arithmetic precision; here the residue sidecar has an explicit decoding tariff.
- [Cayley residue pencil high-lag window](https://github.com/eliottcassidy2000/math/blob/9ee7bd83f4b42ba92c96a292bc96c1a871baae91/research/heraclitus_grh_cayley_residue_pencil_sharp_sparse_fault_window.md) distinguishes recovery of literal poles from one coefficient; this scalar address compression is another exact ambiguity mechanism, not a GRH test.
- [Tanh packing Smith staircase](https://github.com/eliottcassidy2000/math/blob/9ee7bd83f4b42ba92c96a292bc96c1a871baae91/07-reflections/tanh-path-packing-smith-staircase-20261225.md) shows where finite precision hides an integral coefficient even when a formal inverse exists.
- [Peer common-cleanup obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c7fb7479df8f1e850c1f74cf06b999a40ef7cd4d) similarly distinguishes local modulus recovery from common recovery. Here all retained residues share a single named lcm and can be jointly decoded only up to the exact above fibers. No analogous exact bound on prime gaps, Collatz descent, or Erdős extremizers is asserted.
