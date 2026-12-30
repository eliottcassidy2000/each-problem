# Uniform absolutely convergent resonance energy and explicit dissociation cutoff (S550o)

Transfer 1849, [Oracle S550o](https://github.com/eliottcassidy2000/math/commit/bd8edfe75853d6f97c8fe49e1668bdbf55515407). The archive's sampled Fourier energy test was not rigorously certified because the infinite tail was left uncontrolled. Here is an absolute, speed-independent bound and exact rational sufficient test.

Take d=n−1≥2 distinct positive integer speeds v_i. Let g(x)=1[||x||≥1/n] on the unit circle, with Fourier coefficients c_0=1−2/n and c_m=−sin(2πm/n)/(πm) for m≠0. Thus |c_m|≤1/(π|m|). Let E(v)=Σ_{m∈Z^d\{0}:v·m=0} ∏|c_(m_i)|.

**Uniform tail.** For integer R≥1, define E_≥R by restricting max|m_i|≥R. Partition into dyadic shells 2^jR≤max|m_i|<2^(j+1)R. Choose an index i attaining the maximum (ties can be overcounted). Its value is uniquely determined by the other d−1 integers through v·m=0 because v_i≠0. The pivot coefficient is bounded by 1/(π 2^j R). Summing the other coefficients independently over the enclosing box yields
E_≥R ≤ d/(π R) Σ_{j≥0} 2^(−j) (1+(2/π)H_(2^(j+1)R))^(d−1).
The right-hand side converges, uniformly over all positive integer speed tuples of that size. In particular it is O_d((1+log R)^(d−1)/R), so the *full* resonance energy is absolutely convergent.

**Exact Fourier identity.** Fejér truncations of g are bounded between 0 and1 and converge away from its finitely many boundary points. For each integer speed these boundaries have finitely many preimages in t∈[0,1], so products converge a.e. and dominated convergence applies to their integrals. Their finite Fourier expansions integrate to resonant terms; individual Fejér weights tend to1 and are bounded by1, so the absolute tail estimate allows passage to the full resonant sum. Therefore exactly
μ_SAFE=(1−2/n)^d+Σ_{m≠0:v·m=0}∏c_(m_i) ≥ (1−2/n)^d−E(v).
Any rigorous upper bound on the full energy below the main term proves positive safe measure, hence the desired closed lonely witness. This corrects the archive's “rigorous modulo tail” limitation, but does not certify the 180 numerical sampled cases without individually computing their truncated energy and this tail. No universal LRC result follows.

**Explicit rational tail.** Put L=ceil(log₂ R). The dyadic harmonic bound H_(2^(j+1)R)≤1+(j+1)+L and π>3 give
E_≥R ≤ d/(3^d R) Σ_{p=0}^{d−1} binom(d−1,p)(2L+7)^(d−1−p) 2^p S_p,
where S_p=Σ_{j≥0}j^p/2^j=2Σ_{a=0}^p Stirling2(p,a) a!, an exact integer (S_0=2). This follows by expansion and the generating series of falling factorials. The bound is finite rational arithmetic, no floating tail estimates.

If there is no nonzero integral relation with max|m_i|<2^L then this whole rational bound controls E(v); the following L values give exact sufficient gates by cross-multiplication against ((d−1)/(d+1))^d:
d=2: L=7;
d=3: L=11;
d=4: L=16;
d=5: L=22;
d=6: L=27;
d=8: L=40;
d=10: L=54;
d=13: L=75.
For d=13 the rational bound is 6951272370679762769685582970 / 60231819984545450928283582464 ≈0.115409, below main (6/7)^13≈0.134801. These cutoffs are sufficient, not claimed sharp. They do exhibit a fully explicit high-resonance reduction for n=14: any unproved bank must possess a nonzero relation with all |m_i|<2^75, or its energy test can certify it. This is not a finite total speed census, because even one short relation leaves unbounded speeds.

## One logarithm saved without a speed-ratio loss

The pivot argument admits a sharper bound. In shell L_s≤max|m|<2L_s choose i with largest raw |m_i|, and j among the others maximizing weighted |v_j m_j|. Fix the remaining d−2 coordinates; put A=|v_i|L_s, B=max_{l≠i,j}|v_l m_l| (0 for d=2), W=max(A/(d−1),B). Resonance implies W≤|v_j m_j|≤2A+(d−2)B≤(3d−4)W. This follows because the largest remaining weighted term must balance at least A/(d−1), and the other terms have total at most (d−2)B. Thus the harmonic sum over the nonzero possibilities for m_j, in the multiplicative band [W/|v_j|,(3d−4)W/|v_j|], is at most 2(1+ln(3d−4))/π even if the lower endpoint is below1. Its bound is independent of the speed ratio. Solve for m_i uniquely as before, and sum the other coordinates unrestricted in the raw box. This gives
E_≥R ≤ 2d(d−1)(1+ln(3d−4))/(π²R) Σ_{j≥0}2^(−j)(1+2H_(2^(j+1)R)/π)^(d−2).
Hence O_d((1+log R)^(d−2)/R) uniformly. Replace ln(3d−4) by ceil(log₂(3d−4)) and use the same S_p formula to obtain a rational version: prefactor 2d(d−1)(1+ceil(log₂(3d−4)))/(3^d R), polynomial sum with exponent d−2 instead of d−1. This sharper asymptotic bound yields L=5,10,15,21,27,40,53,75 in the same eight dimensions above by exact integer comparison. The earlier bound can still be used when smaller at a given finite R. Independent audit verifies both bounds, fixed-coordinate band and all convergence guards.

For a bank containing some short relations, the same formula gives a rigorous finite certificate by adding upper bounds for the finitely many coefficients with all |m_i|<R, e.g. rational enclosures to the sines (or the cruder 1/(3|m|) bound). A single very large speed need not reduce the low-resonance core.

The absolute energy is not the same as the pair marginal energy, and signed cancellations can be significant; the earlier archive four-way Haar counterexample illustrates why restricting to pairwise modes is invalid. This combines the Rule-90 parity/full-support distinction, the named phase Fourier register and the critical free-energy positive/closed distinction. All statements concern integer speeds; for nonintegral frequencies the resonance identity is for a suitable Haar or long-time average, not necessarily a unit-period integral.
