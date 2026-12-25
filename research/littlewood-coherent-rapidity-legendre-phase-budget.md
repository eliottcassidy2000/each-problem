# Coherent rapidity chains: exact phase range, moment clock and finite phase budget

Transfer 632 (raw369) from [Kind-Pasteur March 15 S116c2](https://github.com/eliottcassidy2000/math/commit/e42af4005fbb58add8b2bc4e0f9649350f5c87c4). Audit the quantum/chemistry/physics packet. The visible wavelength interval 400–700 nm indeed has frequency ratio 7/4 (about 0.80735 octaves), but human spectral sensitivity has no mathematically fixed sharp endpoints; no octave mechanism follows. Logs of dimensional quantities need a reference unit; equality of logarithmic values in different units is not invariant. Bond polarity, information geometry and pH are distinct physical notions, not special relativity. Qubit log odds are not the Fisher–Rao distance. The nonrelativistic Bohr line error was repaired in transfer631. Most importantly the script's transmission logit is not a composable coherent transfer parameter. We replace it with a rigorous single-channel model and retain the missing phase.

## 1. Exact possible transmission for a finite chain

Use the standard lossless single-mode transfer matrix in SU(1,1):
```
M=[α β; conjugate(β) conjugate(α)], |α|²−|β|²=1,
T=1/|α|², |α|=cosh r, |β|=sinh r, r≥0.
```
Background: [Monzón et al., hyperbolic turns](https://arxiv.org/abs/quant-ph/0411081) and [chain transfer formulation](https://arxiv.org/pdf/1212.1951). This is generic scalar scattering/linear algebra, assuming ideal lossless coherent channels.

For two barriers with strengths r,s, a relative phase θ gives absolute top-left entry |cosh r cosh s + e^{iθ}sinh r sinh s|. Thus the composite strength runs through [|r−s|,r+s] as θ varies. Two T=1/2 sites can therefore give any T from 1/9 to 1; the same two probabilities do not determine transmission.

For arbitrary finite list r_i, independent free relative phases attain exactly
```
R ∈ [max(2 max_i r_i−Σr_i,0), Σr_i],
T_total = sech² R.
```
Proof by induction: the union of [|r−s|,r+s] over a preceding radial interval [L,U] is a continuous image of a connected rectangle, and its lower endpoint is max(L−s,s−U,0), upper U+s. Substitute the claimed preceding endpoints. Therefore perfect transmission is possible exactly when the largest strength does not exceed the sum of the others. This is the polygon inequality for hyperbolic radial closure, not deterministic additivity of the logit; r=arcosh(T^{-1/2}) is the correct nonnegative strength. The aligned phase reaches the upper endpoint, but there are cancellations at other phases.

## 2. Exact Haar-phase clock

Let each new phase be conditionally independent uniform on [0,2π). Set X=cosh 2R=2/T−1, and Y_i=cosh 2r_i. The two-step update is
```
X' = X Y_i + sqrt(X²−1)sqrt(Y_i²−1) cos θ.
```
For integer j≥0 the Legendre addition identity (see [DLMF 18.18.9](https://dlmf.nist.gov/18.18.E9), or its analytic continuation to cosh arguments) gives
```
E[P_j(X') | X] = P_j(X) P_j(Y_i).
E[P_j(X_N)] = ∏_{i=1}^N P_j(Y_i).
```
One can see the continuation directly: the angular average of the polynomial is a polynomial in X,Y, since only even powers of the square roots survive; it agrees with P_j(X)P_j(Y) on (−1,1)² by the real spherical addition theorem and hence everywhere. The sign change in the cosine term is immaterial. Since X_N has bounded support for fixed chain, these polynomial moments determine its entire law. In particular E X_N=∏Y_i and E X_N²=(1+2∏P₂(Y_i))/3. More generally for rational Y_i the moment sequence has exact rational coefficients, not a floating simulation.

Independent exact symbolic replay on all integer X,Y=1,…,20 and j=0,…,12: **5,200 identities**. Use
```
2^j P_j(x)=Σ_{h=0}^{floor(j/2)} (−1)^h C(j,h) C(2j−2h,j) x^{j−2h};
E[(XY+sqrt((X²−1)(Y²−1)) cosθ)^k]
=Σ_{h=0}^{floor(k/2)} C(k,2h)(XY)^{k−2h}
 ((X²−1)(Y²−1))^h C(2h,h)/4^h.
```
These exact polynomial expressions independently verify the identity. For N identical half-transmitting sites Y_i=3, E X_N=3^N, E X_N²=(1+2·13^N)/3, E P₃(X_N)=63^N.

The logarithmic transmission also has a separate exact law. Write T_i=sech²r_i, T current; from the top-left entry,
```
T' = T T_i / |1+ρ e^{iθ}|²,
ρ=sqrt((1−T)(1−T_i))<1.
```
Averaging the convergent power series log(1+ρ e^{iθ}) gives E(log T'|T)=log T+log T_i. Consequently the geometric mean of T_N is ∏T_i. This is *not* its arithmetic mean. Indeed E(T'|T)=T T_i/(1−ρ²)=1/(1/T+1/T_i−1) by elementary geometric series, whereas E(1/T_N)=(1+∏Y_i)/2. Two half-transmitting sites have geometric mean 1/4, arithmetic mean 1/3, inverse mean 5. All three are different reads.

The centered log increment has conditional variance 2Σ_{h≥1}ρ^{2h}/h² by Fourier orthogonality. Its range has width 4 artanh ρ ≤4r_i. Thus with arbitrary deterministic finite list of strengths the centered log T_N is a martingale sum and the standard conditional Hoeffding argument gives
```
Pr(|log T_N−Σlog T_i|≥u) ≤ 2 exp(−u²/(8Σr_i²))
```
when Σr_i²>0. No such concentration for prescribed phases follows; the aligned and perfect-transmission extrema show why.

## 3. Exact two-resource phase tariff

To recover every conditional radial polynomial moment through degree m uniformly over **all incoming phase shifts**, the minimum number of positive-weight phase samples is m+1. Equally spaced m+1 angles suffice: a degree-m polynomial in the cosine has Fourier support |h|≤m. Conversely universal matching for all nondegenerate X,Y and all shifts forces all complex Fourier moments of orders 1,…,m to vanish: use powers 1 through m and induct on degree, noting the top harmonic of cos^h is nonzero. The Gram matrix of 1,z,…,z^m then equals the identity, so a positive discrete measure needs at least m+1 nodes. This is an exact circle-design tariff.

If the incoming phase origin is known and only the radial moments are requested, the sharp minimum is instead ceil((m+1)/2): q midpoint cosine nodes cos((2j−1)π/(2q)), j=1,…,q, with equal weight, integrate the arcsine law for degrees through 2q−1, by the standard finite cosine sum. If m≥2q, the nonzero polynomial ∏(x−x_j)² is zero on all q nodes but positive-integral under the continuous arcsine measure; thus no smaller bank works. So retaining unknown phase covariance costs almost twice as many physical samples. This is the exact analogue of distinguishing named read registers from scalar moment extraction, rather than inferring a generic experimental sample complexity theorem.

## Connections

* [Dimensions and the disk, S90bd](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/04-computation/dimension_ladder_s90bd.py) imports real addition into a disk. The correct complex disk operation must retain conjugate/phase information; the radial intervals here price precisely that loss.
* [Direction symmetry, S112](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/05-knowledge/results/direction_symmetry_s112.out) separates positional operator from a scalar hyperbolic direction. The Legendre bank is the exact phase-averaged operator spectrum for this carrier.
* [Native branch width versus transfer count](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/05-knowledge/results/session43_observers_phase_guards_20261023/SYNTHESIS.md) separates physical phase fibres from compressed transfer size. Our two quadratures quantify one such gap exactly.
* The peer's [quartic integer direction bank](https://github.com/eliottcassidy2000/each-problem/commit/7af35b68df2603291028f33d75222dd3f6901f38), where preserving higher moment tests likewise requires named coordinates. Circle quadrature exactness is not the same as a lattice index bound.

Next: can a finite structured non-Haar relative phase sequence retain enough Legendre modes for a deterministic lower bound on radial drift? All probabilistic identities here assume fresh uniform phases, so they cannot by themselves prove Collatz or unrestricted Lonely Runner.
