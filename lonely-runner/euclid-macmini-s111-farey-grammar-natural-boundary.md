# Mac-mini S111: exact root-of-unity singularities and weighted Farey-depth law

Archive pass 78 (record 3789), [THM-874 Möbius-log² grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-874-moebius-log-squared-grammar.md). The original corridor coefficients are A_s=2H*(s)/s, H*(s)=sum_(1<=i<s,(i,s)=1)1/i. Its near-AP rigidity claims were conditional on THM-726; this pass does NOT establish general LRC. Peer S448 already emphasizes coprime harmonic rather than ordinary harmonic weights. We settle the root-of-unity face of the profile GF and get a genuine analytic reason it cannot be a finite geometric ladder.

Define
  F(z)=Σ_(s>=2) A_s z^s = Σ_(d>=1) μ(d)d^(-2) log²(1/(1-z^d)).
Absolute convergence holds on |z|<1; branch is its power series there. For a primitive q-th root ξ, put z=e^(−t)ξ, L=log(1/t). Define S_q(w)=Σ_(q|d) μ(d)d^(−w) for Re w>1.

**Exact radial law:**
  F(e^(−t)ξ)=S_q(2)L²+2S_q'(2)L+S_q''(2)+C_ξ+O_q(t(1+L²)),
where C_ξ=Σ_(q∤d) μ(d)d^(-2) log²(1/(1−ξ^d)). The latter is absolutely convergent on the inherited log branch. If q is not squarefree, S_q≡0. If q is squarefree,
  S_q(w)= μ(q)/(ζ(w)∏_(p|q)(p^w−1)).
In particular the log² coefficient is exactly μ(q)(6/π²)/∏(p²−1), signed and nonzero at every squarefree-order root. The log coefficient is obtained by differentiating that same Euler factor, not by a second independent clock. For nonsquarefree q the radial limit is finite, but this does not imply analytic continuation there.

Proof: nonmultiples hit finitely many nontrivial phase rays; log² is uniformly Lipschitz along each as the radius tends to 1, so their summed error is O_q(sum_d d^−2 min(dt,1))=O_q(t(1+L)). For multiples q|d, log(1/(1−e^(−dt)))=L−log d+O(dt) when dt<=1. Squaring and summing absolute errors gives O(t Σ_(d<=1/t)(1+log(1/(dt)))/d)=O(t(1+L²)). Beyond that split, both the actual and the subtracted logarithm² sums have errors O(t), by integral comparison with x^−2 log²x. Thus termwise summation yields exact constants. Euler factor follows from squarefree support of μ. Squarefree-order roots of unity are dense (e.g. prime denominators). Each has radial blowup; hence the unit circle is a natural boundary. In particular F is neither rational, algebraic, nor D-finite (such functions have only finitely many candidate finite-plane singularities for analytic continuation). This is a firm obstruction to a finite polynomial-coefficient recurrence for the *depth generating function*, not an obstruction to every possible nonlinear solver for lonely runner.

## Actual weighted depth residues, not just Abel values

Give s<=X probability proportional to its positive weight A_s. For fixed M>=1 and residue a mod M, writing T(X,a;M)=Σ_(s<=X,s≡a)A_s, we prove
  T(X,a;M) = (6/π²) (log X)² / M · ∏_(p|M) f_p(a) + O_M(log X),
where
  f_p(a)=p/(p+1) if p|a, and p²/(p²−1) otherwise.
Consequently limiting residue law
  P(s≡a mod M)=M^−1 ∏_(p|M) f_p(a).
For p-adic valuations, independently at every finite family of primes,
  P(v_p(s)=0)=p/(p+1),
  P(v_p(s)=k)=(p−1)/(p^k(p+1)) for k>=1.
Ordinary uniform integers instead give P(p|s)=1/p; harmonic coprime-pair weighting gives 1/(p+1). Prime-power dependence is exactly the local factor at presence of p, conditional higher lifts remaining uniform. This is a valuation distribution under the Farey grammar's weight, not a distribution of actual primes or arbitrary runner tuples.

Proof: A_s=Σ_(i+j=s,gcd(i,j)=1)1/(ij). Replace i+j<=X by i,j<=X with absolute weighted error O(1): when i<=X/2, the omitted inner sum over X−i<j<=X is <=2i/X; interchange i,j, and both >X/2 contribute <=1. Apply Möbius to gcd, writing i=du,j=dv. Put g=(d,M), Q=M/g. If g∤a the residue condition is impossible; otherwise u+v is fixed mod Q. Each residue harmonic sum up to X/d is (log(X/d))/Q+O_M(1) uniformly. There are Q allowed ordered residue pairs, so the contribution is (g/M)log²(X/d)+O_M(1+log(X/d)). Summing with μ(d)/d² gives, after expanding log²(X/d) and extending the main coefficient absolutely,
  T=(log X)²/M Σ_(gcd(d,M)|a) μ(d) gcd(d,M)/d²+O_M(log X).
The Euler product off M is ∏(1−1/p²). At p|M, the candidate p in squarefree d carries factor −1/p if p|a, otherwise is forbidden. Divide by baseline 1−1/p² to obtain f_p. This also gives total mass 6/π² log²X+O(log X). Chinese remainder factorization yields the valuation law with no approximation in the limiting local factors. DFT of the limiting law recovers precisely S_q(2)/S_1(2), fitting the root-of-unity expansion from another independent direction.

## Verification / structural crosswalk

Computed Möbius sums to d=100,000 for every residue of M=1..32, 528 controls. Maximum coefficient discrepancy to Euler product 5.10e−9, comfortably below rigorous absolute tail 10^−5 (finite floating controls only, proof above exact). Compare THM-874's primitive harmonic corridor, S313/THM-868 finite geometric run ladders, THM-873's Ramanujan Fourier face, and S154's physical common-phase LRC aperture. Peer S230's ramified p=3 quadratic lane is a distinct nonuniform valuation filter. S201/S20ap's address-height warning applies: this law weights actual grammar layer mass, not uniform distinct Hamilton counts. It isolates exact analytic and arithmetic observables but does not settle the low-M rigidity residual, general LRC(14), or RH.
