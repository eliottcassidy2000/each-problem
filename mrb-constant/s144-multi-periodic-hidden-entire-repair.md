# S144 — arbitrary finite periodic MRB observation banks have an exact hidden entire repair

Status: proved for the enlarged analytic class of S144; no arithmetic identification of the true MRB constant. The defining nth-root profile is not preserved under these perturbations.

Historical source [S144 MRB periodic filters and entire perturbations](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session144_jacobian_eth_mrb_20261103/mrb/RESEARCH.md) constructs a smooth-Laplace perturbation that changes one alternating sum while preserving branch jumps, every algebraic order of uniform right-half-plane asymptotics, and a finite sample prefix. Extend from one observation to any finite bank simultaneously. This gives a literal analytic counterpart to S130's named local components, S143's separating masks, and S138's optimal block cost: the span of tests rather than their raw number is the decisive invariant.

## Exact finite-bank theorem
Let K>=1 and let a^1,...,a^d be linearly independent real periodic sequences on positive integers (not necessarily of a common specified period). For every v in R^d there is an entire real-valued-on-R perturbation H of the form
```
P_K(z)=prod_(j=1)^K (z-j),
H(z)=P_K(z) integral_1^2 phi(t) exp(-tz) dt,
phi in C_c^infty(1,2), real (signed allowed),
```
such that sum_(n>=1) a^i_n H(n)=v_i for every i. Here H(j)=0 for j<=K, has zero branch jump, and decays faster than every inverse power uniformly throughout Re z>=0. It is exponentially flat on the positive real axis. If all a^i have mean zero, the ordinary (convergent) MRB filtered constants are altered by exactly v; for nonzero means their finite parts change by v, with divergent counterterms unchanged.

### Proof
The entire and decay claims follow from the source's integration-by-parts proof, with ||phi^(r)||_1 replacing positivity. For n>K, H(n) decays absolutely exponentially, so the linear map T: C_c^infty(1,2) -> R^d has components
```
T_i(phi)= integral_1^2 phi(t) g_i(t) dt,
g_i(t)=sum_(n>K) a^i_n P_K(n) exp(-tn).
```
Suppose a nonzero lambda annihilates its range. Then the continuous function sum_i lambda_i g_i(t) has zero integral against every real smooth compactly supported test function, hence vanishes on (1,2). Put x=exp(-t). This is an analytic power series on |x|<1 with coefficients P_K(n)sum_i lambda_i a^i_n for n>K. By the identity theorem all coefficients vanish. Every P_K(n) is nonzero there. The sequence sum_i lambda_i a^i is periodic (take the lcm of the individual periods), so vanishing for n>K forces it to vanish at every n. Independence gives lambda=0, contradiction. The range is a linear subspace of finite-dimensional R^d, so no nonzero annihilator means it is all of R^d. The absolutely summable perturbation adds the stated finite shift under either cutoff or Abel finite-part prescription; their mean-dependent conversion is unchanged.

For a dependent bank the exact attainable vectors are those satisfying the same linear relations. In particular any specified target periodic functional can be independently shifted while preserving finitely many calibration functionals iff its coefficient sequence is outside their real span. No amount of finite precision of existing measurements changes that rank.

## Counting the independent filters across moduli
For any finite set of positive moduli m_j, take all residue indicators modulo each. Their common real span has dimension
```
sum_(d divides at least one m_j) phi_Euler(d).
```
Indeed pass to a common lcm period L and use the discrete Fourier characters exp(2 pi i k n/L). The subspace for modulus m_j consists of exactly those whose order divides m_j. The union of these character banks has the displayed size, and passage from complex to real dimension preserves it because the real span complexifies to the complex span. Multiplying every sequence by (-1)^n is a linear injection (in fact an involution), so the same dimension holds for all alternating residue-filter banks. For odd m_j these are all convergent MRB filter series. Thus simultaneous mod3,5,7 residue filters have rank 1+2+4+6=13, not 15; the only common mode is the common total alternating functional. Calibrating the total and every residue except one per prime leaves no freedom on the omitted residues, whereas omitting two residues of one prime permits an exact opposite shift there keeping the other two prime boards intact. This is an algebraic obstruction/repair, not independent numerical rounding.

## Infinite reads distinguish the actual sampled tail in this perturbation carrier
Let H be of the displayed form and suppose every zero-mean periodic functional annihilates it. Fix positive integers r,s. For periods L>max(r,s), use a_n=1[n=r mod L]-1[n=s mod L], of mean zero. The absolute exponential tail implies
0=sum_(n>=1) a_n H(n) -> H(r)-H(s) as L->infty. Since H(s)->0, all sampled H(r) vanish.
This also forces phi=0 in the chosen carrier: for n>K, division by P_K(n) says the moments of the signed measure phi(-log x) dx/x on [e^-2,e^-1] vanish for all powers n>K. Multiplying the measure by x^(K+1) makes every nonnegative integer moment vanish. Polynomial density in continuous functions on that compact interval gives the zero measure, hence phi=0.

In particular genuinely all-period data, unlike every finite bank, separate the entire analytic perturbations here. This does not identify the true MRB value from its branch jump, asymptotic coefficients or finitely many modular shadows. It isolates the exact additional information that would prohibit this particular family of invisible repairs.
