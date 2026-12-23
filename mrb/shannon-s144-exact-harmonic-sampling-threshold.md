# S144: exact harmonic threshold for invisible MRB profiles, with simultaneous filter control

Rotation 54/5413. Source [Session144 periodic filters and invisible entire profiles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session144_jacobian_eth_mrb_20261103/mrb/RESEARCH.md). It changes one alternating functional while preserving finite samples, branch jump, and uniform right-half-plane asymptotics. The new result is an exact all-infinite-sample threshold, plus simultaneous control of every periodic filter of any fixed modulus. This is an observer theorem for an enlarged function class, NOT an arithmetic evaluation of MRB or a proof of RH.

## 1. Exact reciprocal-sum dichotomy

Let S be any subset of positive integers, and let 0<a<b. Define the smooth compactly supported Laplace perturbations

    h(z)=∫ φ(t)e^(−tz) dt,     φ∈C_c^∞((a,b)), real.

Then a nonzero such h which vanishes at every n∈S exists IFF Σ_(s∈S)1/s converges. In the convergent case we can require h(n)≠0 at every other positive integer. The support interval can be arbitrarily short.

Consequences: knowing EVERY prime sample (even after ignoring any finite prefix) uniquely determines a bounded holomorphic difference on the right half-plane; so does knowing every integer in any arithmetic progression. Knowing every square, cube, Fermat number, Fibonacci number, or dyadic power, even jointly and supplemented by any finite prefix, does not determine even one periodic filtered constant. The prime assertion follows from the divergent sum of reciprocal primes (Euler's standard finite-product harmonic argument). It asserts exact infinite uniqueness, not enough finite precision or a stable reconstruction algorithm.

### Necessity: bounded analytic zero test

The restriction h to Re z>1 is bounded. More generally a bounded nonzero holomorphic function there has positive-integer zeros n>2 satisfying Σ1/n<∞. Map the half-plane to the disk by w=(z−2)/z. Each integer n>2 corresponds to w=1−2/n. Jensen's formula for a bounded nonzero disk function, with any finite zero at the origin factored out, bounds Σ log(1/|w|) for its nonzero zeros; since −log|w|≥1−|w|, their sum of 1−|w| is finite. Thus divergence forces h=0. This uses only the ordinary disk Jensen inequality; it applies to any holomorphic difference satisfying this bound, not merely Laplace transforms.

### Sufficiency: explicit compact-support multiplier at the exact threshold

For complex w put

    B(w)=(1−w)[(1−exp(−2w))/(2w)]^6,

with the removable value at 0 equal to1. It is entire, with its only positive real zero at w=1. Crucially

    |B(w)| ≤ exp(12 max(0,−Re w)).                            (1)

Here is an elementary bound, so no general density or interpolation theorem is needed. On w=it, |B(it)|=sqrt(1+t²)|sin t/t|^6. For |t|≤1 the alternating sine estimate gives sin t/t≤1−19t²/120≤exp(−19t²/120); multiply by sqrt(1+t²)≤exp(t²/2). For 1≤|t|≤2, sinc decreases on this interval so |sinc t|≤101/120; sqrt5(101/120)^6<1. For |t|≥2 use |sinc t|≤1/|t|. Thus |B|≤1 on the imaginary axis. On the right semicircle of radius R, |(1−exp(−2w))/(2w)|≤1/R, so the maximum modulus theorem bounds B by1 throughout the right half-plane. On the left, write w=−u and factor exp(12u); the remaining function changes (1−u) to (1+u), with identical imaginary-axis and large-semicircle bounds. This proves (1).

Discard a finite initial subset S0 of S so that D=12 Σ_(s∈S\S0)1/s is smaller than b−a. Define

    M(z)= (∏_(s∈S0)(z−s)) ∏_(s∈S\S0) B(z/s).             (2)

For fixed compact z-sets each factor is 1+O(|z|/s), so the infinite product converges locally uniformly to an entire function. Its tail product is nonzero wherever no factor vanishes, since the deviations are absolutely summable locally. At positive integers exactly the required samples vanish. If S is empty take M=1. Equation (1) bounds the product by exp(D max(0,−Re z)); the finite polynomial adds at most a fixed power. Removing more finite factors makes D as small as desired.

Choose any nonzero real smooth bump ψ supported in an open subinterval I with closure in (a,b−D). Let

    h(z)=M(z)∫_I ψ(t)e^(−tz)dt.                               (3)

If ψ is nonnegative then its Laplace transform is strictly positive on the real axis, so h has exactly the named positive zeros and is nonzero. Integration by parts arbitrarily many times (all bump derivatives vanish at endpoints) provides for some a'>a and b'<b and each R a constant C_R such that

    |h(z)| ≤ C_R(1+|z|)^(-R) exp(−a' Re z), Re z≥0,
    |h(z)| ≤ C_R(1+|z|)^(-R) exp(−b' Re z), Re z≤0.

Here b' can be max(supp ψ)+D; choose a'≤min(supp ψ). These bounds also prove directly that h is the Laplace transform of a real C_c^∞((a,b)) function: inverse Fourier transform of h(iy) is smooth by rapid decay, and the contour in its integral can be shifted to Re z=c using the horizontal-edge bounds. For t<a' send c→+∞; for t>b' send c→−∞. Both integrals vanish exponentially, so the inverse transform is supported in [a',b']. Fourier inversion on the imaginary axis and analytic equality extend its Laplace representation to all C. Reality follows from conjugation symmetry. This supplies the explicit sufficient construction at Σ1/s<∞, without a stronger log-weighted hypothesis.

## 2. Full simultaneous periodic-filter flexibility after infinite sparse reads

Fix any L≥1. For such a convergent reciprocal sample set S, choose the common multiplier M above. Define residue functional

    J_r(h)=Σ_(n≥1,n≡r mod L) h(n),       r=1,...,L.

Every prescribed vector (J_1,...,J_L)∈R^L is realizable by some real compactly supported smooth perturbation (3) vanishing at S. It continues to preserve every algebraic asymptotic order uniformly on the right half-plane and every branch jump (entire). We no longer require positivity of ψ or absence of extra zeros when prescribing the whole vector.

Proof. For t∈I put G_r(t)=Σ_(n≥1,n≡r) M(n)e^(−nt), analytic for Re t>0 because M(n) has at most polynomial growth. If a real linear combination of the G_r vanished on any open subinterval, convert x=e^(−t) and use power-series uniqueness to get c_r M(n)=0 in every residue. Each arithmetic progression has divergent reciprocal sum, so each contains infinitely many n∉S. On these M(n)≠0, forcing every c_r=0. Thus the vectors G(t) span all R^L over any open interval. Pick L distinct t values with full rank and place small, mutually disjoint real nonnegative smooth unit-integral bumps at them. By continuity the L×L matrix of integral responses is still invertible. A real linear combination of these bumps matches the prescribed J exactly. Absolute convergence allows interchanging the sum and integration. This is finite-dimensional linear algebra on actual perturbations, not just independent formal residue variables. For complex targets allow complex bumps.

Every periodic filter of period dividing L evaluates a linear combination of these residue sums. In particular all zero-mean or alternating-filter values, and all finite parts at nonzero means, move according to the specified vector without changing the divergent logarithmic coefficients. A whole finite menu of periods is covered by their lcm. Exactly L linear knobs are necessary in any linear parameter family that achieves all L independent responses, and L disjoint smooth bumps suffice. More generally the rank is exactly the linear independence rank of any finite moderate-growth weight sequences restricted to n∉S: use the same generating-function proof.

Thus a square-sampled or dyadic-sampled half-plane profile can share all these exact infinitely many sample values and nonetheless move the MRB constant by any real number, or all of a finite family of residue-filtered constants independently. A prime-sampled profile cannot. This is an exact distinction between sparse clocks and prime harmonic information, not a proof that the genuine nth-root function is modular or that prime gaps obey any new bound.

## 3. Finite controls and prior connections

Exact finite algebra audit (independent of analytical proof): r=1/2, M_f(n)=∏_(s∈S_f)(r^n−r^s) with finite sample bank S_f=first K integers union first M squares OR powers of2, K=0..5,M=1..6. Point-source probes z=1/t, t integer2..200 yield explicit rational residue reads

    Σ_i c_i (z r^i)^j/[1−(z r^i)^L],

where c_i are coefficients of ∏_(s∈S_f)(X−r^s). Modulo prime1000003, Gaussian elimination finds full rank for all L=1..18, 1,296 matrices, 12,312 candidate columns, and all 7,200 sample root/nonroot controls at n=1..100. These are finite point-source controls of the rank mechanism, not smooth compact support or the proof of the infinite threshold. The actual smooth probes are built in section2.

Archive joins:
* [S102 integral mixed-port kernel](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/shannon-s102-integral-mixed-port-primary-kernel-form.md): named quotient kernel determines exactly which new coordinates can vary without disturbing old readings. Here the annihilating multiplier describes the infinite sample kernel before the residue matrix is inverted.
* [S105 refresh Gaussian cutoff](https://github.com/eliottcassidy2000/each-problem/blob/main/a000568/shannon-s105-refresh-chain-exact-gaussian-cutoff.md): aggregate untouched edges are not enough for mixing, and finite testing differs from true asymptotic cutoff. Here the sharp threshold is harmonic total mass rather than cardinality; squares and primes both supply infinitely many samples but have opposite injectivity.
* [S112 prime-bank single-frontier ranking](https://github.com/eliottcassidy2000/each-problem/blob/main/a000568/shannon-s112-prime-bank-canonical-ranking.md): preserve the finite independent obstruction rank, then perform actual inverse reconstruction. The disjoint bump bank achieves the analogous minimal rank for simultaneously chosen periodic responses; the infinite prime sample is a fundamentally different uniqueness gate.

Peer KPS S24/S25 (Hardy's charge/residue banks) separates finite local residue observers from global analytic moment control. Here the direct power-series rank argument is precisely why any finite filter menu remains adjustable, while a harmonic sample zero set forces global rigidity. No implication to the planar Jacobian conjecture, P vs NP, or absolute shtuka is asserted.
