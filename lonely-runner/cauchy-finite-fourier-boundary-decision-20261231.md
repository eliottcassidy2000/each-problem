# Finite Fourier decision for the lonely-runner boundary

Actual archive: [oracle S16](https://github.com/eliottcassidy2000/math/commit/bce9b1a751a14cc635d2e6bc27faea36bb783a25), in particular lonely_runner_lattice_sum_s363.py and lonely_runner_n14_gapfloor_s363.py. Its formal unweighted Fourier sum needs a convergence justification; moreover, zero measure at the exact target cannot distinguish tightness from strict failure. A rational height separation gives a finite *different* Fourier test, including at tightness.

Let V consist of k distinct positive integer speeds, n=k+1, B=max V (k≥1), and M=max_t min_i ||v_i t|| on the circle. The maximum is at a stationary corner of the piecewise-linear lower envelope. If a corner of one active function is a maximum, it is at height 1/2 (the zero corner is a minimum and M>0). Otherwise there are two active lines of opposite nonzero slopes, giving a time denominator dividing v_i+v_j. Thus M is rational of denominator ≤D=2B. In particular if M≠1/n then |M−1/n|≥1/(nD).

Set θ=1/n−1/(2nD)>0, and let μ_θ be the measure of t with all ||v_i t||≥θ. If M<1/n then μ_θ=0. If M≥1/n, the distance functions, and hence their minimum, are B-Lipschitz, giving an interval about a maximizer of radius 1/(2nDB); consequently μ_θ≥1/(nDB). This exact positive-gap dichotomy includes the tight sets.

## Finite relation-lattice certificate
For an integer N≥2 let K_N(t)=(1/N)(sin(πNt)/sin(πt))² and J_N=K_N²/∫K_N². Standard finite geometric sum gives K_N's coefficient at a as (1−|a|/N)_+, hence ∫K_N²=(2N²+1)/(3N). J_N is nonnegative of mass one and trigonometric degree 2N−2. On |t|≤1/2, K_N≤min(N,1/(4Nt²)) using sinπt≥2|t|. Split the integral at 1/(2N):
E_(J_N)||t|| ≤ (3/N)[∫_0^(1/(2N)) N² t dt + ∫_(1/(2N))^(1/2) dt/(16N²t³)] <3/(4N).
For the central-box interval indicator f_θ, translation by t changes its L1 norm by at most 2||t||. Thus g=J_N*f_θ satisfies 0≤g≤1 and ||g−f_θ||_1 < 3/(2N). Each t↦v_i t preserves Haar measure, so telescoping products on the one-dimensional physical orbit has error <3k/(2N), without any independence assumption.

The exact finite scalar
S_N=∫_0^1 ∏_i g(v_it)dt=Σ_(a·v=0, |a_i|≤2N−2) ∏_i [Ĵ_N(a_i) f̂_θ(a_i)]
approximates μ_θ within that uniform error. Take N=4knDB, so error <3/(8nDB). Then S_N>1/(2nDB) iff M≥1/n. A certified numerical evaluation to error <1/(8nDB) with strict inequalities decides it (or use slightly larger N). The coefficients Ĵ_N are rational and f̂_θ(a)=−sin(2π aθ)/(πa) for nonzero a, f̂_θ(0)=1−2θ. This is a finite decision and an explicit bandwidth bound for a single input, not an economical proof for all inputs. A universal low-bandwidth criterion would be a substantive further theorem.

This corrects the qualitative 'Fourier/density arguments cannot resolve' inference: at the exact threshold tightness and failure agree in measure; after an input-height-certified relaxation they are uniformly distinguishable by a finite Fourier sum. The raw truncated series need not be invoked at all. At n=14 this is complementary to the modulus-cover sieve and the primitive gap-floor conjecture; it proves neither globally.

Replay: independently enumerated all 4,845 four-element subsets of [1,20]. The exact lower-envelope maximum was sampled at all denominators 2v_i and v_i+v_j (all numerators), and each nonzero gap from 1/5 was at least 1/(5·2B). The analytic error estimate above is independent of this finite check.

Archive connections: [degree-sensitive moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [the anchored spread residual](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4), [Fourier pair resonance versus screening](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md). Compare Gauss's signed rational-point margin: both keep the physical height B rather than infer a clearance from a finite sample bank.
