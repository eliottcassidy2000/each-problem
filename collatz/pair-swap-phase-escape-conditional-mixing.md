# Modular phase escape for the Collatz adjacent-pair swap

This extends the [unit-swap Gaussian estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798348289313819) in a different regime from the [deep-modulus last-block bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798348498361149). The latter gives small absolute atom probability for linear valuation depths; here we get relative equidistribution throughout a stretched-exponential range, including after the total odd count is fixed.

Let q≥3 be fixed odd (q=3 for Collatz). For an m-letter tape put C_0=0; at location i append 0 by C↦C, or 1 by C↦qC+2^i. Let K be the total number of ones. For odd D≥3 coprime to q and every fixed central proportion ε≤k/m≤1−ε,
```
sup_a |D Pr(C_m=a mod D | K=k)−1|
 ≤ O_ε(√m D) exp(−c_(q,ε) m/log(2D)).
```
In particular relative equidistribution holds uniformly when log D=o(√m), and even for log D≤c'_(q,ε)√m with sufficiently small positive c'. The unconditional fair-tape bound drops the √m factor. No conclusion about infinite-time convergence follows.

## Proof: a nonzero frequency cannot stay small for a whole block

First give the letters independent Bernoulli(p) laws, and form J=floor(m/2) disjoint pairs starting from index zero. If m is odd, condition on the last letter. Write K_i for the number of ones in pair i. Condition on all K_i. At each mixed pair 01 and 10 are independent fair choices. Their additive contributions differ by 4^i q^(sum_(j>i) K_j), times q to the fixed last-letter bit if present. For a nonzero Fourier frequency h mod D let r_i be the least signed residue of h times that swap difference. It is nonzero even when h is a nonunit. After taking conditional absolute values the corresponding cosine factor is |cos(π r_i/D)| for each mixed pair, 1 otherwise.

Read pair counts from right to left. The current r_i is determined before exposing K_i, and the passage to the next residue is 4r_(i−1)≡q^K_i r_i (mod D). If two successive residues satisfy |r|<D/(4+q²), then |4r_(i−1)−q^K_i r_i|<D, so this is equality over the integers. Across L such transitions it follows, since q is odd, that 4^L divides the rightmost residue. Choose L as the smallest positive integer with 4^L>D/2. This is impossible for a nonzero residue of least absolute value. Therefore every block of L+1 pair positions has a first large phase in the right-to-left exploration.

At that stopping position the pair has not yet been read and is mixed with probability 2p(1−p), independent of the suffix and of the event of stopping there. Its cosine is at most cos(π/(4+q²)). Drop all other factors in that block for the upper bound. Each complete block has conditional expected product at most
```
λ=1−2p(1−p)(1−cos(π/(4+q²)))<1 .
```
The conditional bound holds for every suffix, so iteration bounds the expected full product by λ^floor(J/(L+1)). This proves the absolute nontrivial Fourier bound. It holds also for the joint transform E[e_D(h C_m)e^(itK)] since e^(itK) is fixed in the pair-count conditioning and has unit modulus. Integrate against e^(−itk) over the circle, and divide by Pr_p(K=k). Taking p=k/m gives Pr_p(K=k)≫_ε1/√m by Stirling; conditioning on K=k gives the same law as for fair bits. Invert the finite Fourier transform. This proves the bound.

For literal shortcut parity words on a length-X interval of positive integer starts, each m-bit word is one class mod 2^m, so the unconditional residue probability differs from the fair-tape probability by at most 2^m/X. Conditioning on a common odd-count class additionally costs its reciprocal mass (unless one samples complete periods). This is a finite-time transfer, not an assertion about selected checkpoints or a specific positive orbit.

Finite smoke check: explored the signed-residue recursion at q=3 over D=5,7,11,13,17,25,35,43,77,121,211,343,641. From each nonzero residue, no branch stays inside the strict D/13 window for L+1 positions. The proof covers every eligible D, including composite moduli; no numerical cosine bound is used.

Archive analogies:
- [Opposing Newton edges](https://github.com/eliottcassidy2000/math/blob/6aa19cc3fc452d78b3d5fe143192aa30043c9215/01-canon/theorems/THM-1650-newton-polygon-of-the-effective-dvdk-bound.md): the branch budget follows only after keeping the two integer valuations distinct; here exact small-phase equality accumulates the denominator 4^L rather than an averaged slope.
- [Dihedral chord modes](https://github.com/eliottcassidy2000/math/blob/f7a3a3cf9756721ce1fded3894deeb71eb14180f/04-computation/dihedral_tournament_geometry.py): mode-by-mode bounds matter; nonzero but nonunit Fourier labels must not be discarded at composite D.
- [Type-A simple roots and staircase](https://github.com/eliottcassidy2000/math/blob/3a5a993ae67be7d3c9f200a37c21310a0f067d7e/03-artifacts/explainers/14-bessis-connections.md): the elementary edits are literal adjacent moves, not free global reassignments. Here their suffix-dependent weights are kept all the way through the stopping position.
