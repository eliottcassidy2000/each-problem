# Unique-cycle cut arcs: an exact positive two-state clock and Gaussian law
Transfer Opus S74 from [Shelor cut-arc distribution, section 4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/uniquely_hamiltonian_one_arc_cut_shelor_20261104.md). Take the audited bivariate generating function as given. For a uniformly chosen uniquely Hamiltonian isomorphism class of order n=m+4, let K be the number of cut arcs of its unique cycle. The source gives
```
sum_m P_m(z) x^m = z²(x+(1-x)z)/(1-(2+z)x+z x²).
```

**Positive transfer identity.** Set M(z)=[[1+z,1],[1,1]]. Then for all m>=0,
```
P_m(z) = [1,0] M(z)^m [z³,z²]^T.
```
Both sides satisfy the source recurrence by Cayley-Hamilton, and agree for m=0,1 (z³ and z²+z³+z⁴). This is a finite positive count clock despite the negative term in the scalar recurrence. It counts the distribution, not a claim of a specific bijection from Shelor's letters to the two-state paths.

**Asymptotic theorem.** With
```
mu=(5-sqrt(5))/10,
sigma²=3 sqrt(5)/25,
```
one has E K=mu m+O(1), Var K=sigma² m+O(1), and
(K-mu m)/sqrt(sigma² m) converges in law to N(0,1).
The cut-arc fraction tends to 0.276393... despite the minimum 2 and maximum n-1. Furthermore, for every fixed q>=2, K modulo q is exponentially close to uniform as m grows.

Proof: for real z>0 the Perron eigenvalue of M(z) is
lambda(z)=(2+z+sqrt(z²+4))/2.
Near z=1 it extends analytically, simple and separated from the other root. The positive numerator vector has nonzero overlap with the Perron eigenvectors at 1. Thus there are analytic nonzero c(z) near 1 and a constant 0<r<1 with P_m(z)=c(z)lambda(z)^m(1+O(r^m)) uniformly on a small complex neighborhood. The probability moment generating function is P_m(e^s)/P_m(1). Taylor expand log lambda(e^s) at zero: its first derivative is lambda'(1)/lambda(1), its second is lambda'(1)/lambda(1)+lambda''(1)/lambda(1)-(lambda'(1)/lambda(1))². Since lambda'(1)=(1+1/sqrt5)/2 and lambda''(1)=2/(5sqrt5), these are the two constants above. First and second derivatives prove the cumulant laws, and substitution s=it/sqrt(m) into the analytic expansion yields the Gaussian characteristic function.

For a nontrivial qth root of unity z, absolute values of M(z) are entrywise at most M(1), with strict inequality at entry (1,1) since |1+z|<2. The positive matrix M(1) is irreducible, so Perron monotonicity gives rho(M(z))<lambda(1). In finite dimension this gives |P_m(z)|/P_m(1)=O(r_q^m) for some r_q<1 uniformly over the finitely many nontrivial roots (absorbing any polynomial prefactor by enlarging r_q). Discrete Fourier inversion gives every residue probability 1/q+O(r_q^m).

**Local Gaussian strengthening.** Uniformly over integer k,
```
sqrt(m) Pr(K=k)
 = (1/sqrt(2 pi sigma²)) exp(-(k-mu*m)^2/(2 sigma²*m)) + o(1).
```
For completeness, Fourier inversion integrates P_m(e^{iθ})/P_m(1) on [-pi,pi]. On |θ|<=ε the analytic leading eigenvalue satisfies |λ(e^{iθ})/λ(1)|<=exp(-c θ²) for some c>0 by sigma²>0; the prefactor is bounded and the smaller eigenvalue contributes exponentially. On ε<=|θ|<=π a uniform spectral gap follows from entrywise domination as above and compactness, so this part is exponentially small (a uniform power bound follows from the resolvent on a common circle of radius strictly between the maximum spectral radius and λ(1)). Rescale θ=t/sqrt(m), use the Taylor expansion and dominated convergence with exp(-c t²). The L1 error in the rescaled integrand tends to zero independent of k, proving the displayed local limit. This also gives asymptotic peak mass 1/sqrt(2 pi sigma² m).

The analytic statement is about uniform isomorphism classes within the uniquely Hamiltonian stratum, not uniformly labelled tournaments, and is not a theorem about arbitrary Hamiltonian cycles. The older finite diagonal formulas remain exact. Conditional on the independently archived identity #noncritical vertices + #cut arcs = n+1, the complementary statistic has mean fraction 0.723607... and exactly the same asymptotic variance.

Three archive lenses: [two-branch rearming grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_branch_rearming_sigma_sweep_20261104/PROOFS.md), [norm collapse volume Pi ladder](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session127_gsma_norm_collapse_20261031/volume), [strong bridge operation synthesis](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/operation_closed_synthesis_20261029). The peer [Gaussian Walsh Hamilton fluctuation](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) uses a different sampling law and statistic; this two-state distribution describes the internal cut-arc profile conditioned on a unique cycle.

Next: retain a second mark for the *positions* of the cut arcs on the unique cycle, rather than their count. The two-state matrix alone does not recover that geometric distribution.
