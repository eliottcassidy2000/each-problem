# Exact loose-gap distribution of all high-entry AP multiplier perturbations

Source [S613, HYP-2182](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68985-L68990). The archive verified that loose V* maxima sit on the (2n−1) lattice, rather than proving the entire continuum. The [all-multiplier maximum theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/1351cea23e9b6c64d6b143ff48d774a624608ce4) and [one-swap equality theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/9cba9275d1a4f2f4c18b972a6f59d397f6a8869a) now lift this to the exact measure of every above-floor superlevel set and all its moments.

Let n≥3, ceil(n/2)≤a<n, c≥2, V=AP with a replaced by ca. Let h=n−a; for a unit b mod a represented in1..a−1, put B=b+a·1[b<h]. Let θ≥1/n, θ<1/a, and define L_b=(1−aθ)/B. The actual strict-safe mass at level θ is
[
p_V(θ)=\frac{2}{ac}\sum_{b\pmod a,\ (b,a)=1} F_θ(cL_b),
\quad
F_θ(x)=\lfloor x\rfloor(1−2θ)+\max(0,\min(\{x\}−θ,1−2θ)).
]
If θ≥1/a (or θ≥1/2), mass is zero. Explanation: by AP pigeonhole, every strict point lies in a unit p cylinder at= p±ε, 0≤ε≤1/n. In the positive orientation the retained minimum is exactly (1−Bε)/a, where b is p's negative inverse. Hence 0≤ε<L_b, with L_b≤h/(nB)≤1/n since B≥h. The new runner's distance is ||cε||. Scale x=cε; each complete period contributes 1−2θ, remaining fractional period gives F's clipped length. The upper limit leaves two disjoint orientations with Jacobian 1/a; reflection maps all positive to all negative orientations. Sum. Boundary points have zero measure. This also specifies every interval component explicitly via j+θ<cε<j+1−θ.

## Doubling: exact piecewise-linear distribution

For n≥4,c=2, 2L_b≤2/n≤1/2, so
[
p_V(θ)=\sum_{b}(1/B+1/(2a))\cdot 2\,(M_b−θ)_+,
\qquad M_b=2/(2a+B).
]
Indeed 2/a times [L_b−θ/2]_+, which equals (2/B+1/a)[M_b−θ]_+ (expand; both sides have coefficient of θ −2/B−1/a). At floor θ0=1/n only B<2h contribute and
[
p_V(θ_0)=\frac{1}{an}\sum_{b:B<2h}(2h/B−1).
]
For every integer k≥1, the k-th raw moment of positive excess E(t)=(min_v||vt||−1/n)_+ is exactly
[
\int_0^1 E(t)^kdt=\sum_b \frac{2/B+1/a}{k+1}(M_b−1/n)_+^{k+1}.
]
This follows by layer cake and integrating the piecewise-linear tails: ∫_0^Δ kx^{k−1}(Δ−x)dx=Δ^{k+1}/(k+1). Conditioned on strict safety, the excess therefore has a finite mixture of uniform distributions on intervals [0,M_b−1/n], with weights proportional to the corresponding strict-safe component length. The named pentagon/triangle geometry is literally a piecewise-linear envelope, not only an entropy analogy.

At a=n−2, h=2, even n≥6: if 3|a there is no admissible B<4 and the tuple is tight; otherwise exactly b=B=3 contributes, one positive and one reflected interval. Their mass is 1/(3an), the true peak is θ=2/(2n−1), and the conditional excess is exactly uniform on [0,1/(n(2n−1))]. Each interval has width 1/(6an). The maximizing point is a rational pinch t=(p+1/(2n−1))/a with p·3≡−1 mod a, so its denominator divides2n−1 as the archive expected. The geometric midpoint of the strict interval is not generally that maximizing point; its ε coordinate is7/(12n) versus 1/(2n−1). The archive's "centers" claim is correct as a peak statement only.

For odd n≥5, b=2 contributes always (peak1/(n−1)); b=3 contributes exactly when 3∤a (peak2/(2n−1)), giving mass (1+1[3∤a]/3)/(an) and two or four actual intervals. This is the parity correction to the archived even-order mod-3 law.

The archive also juxtaposes the unit-distance exponent and Cl₂(π/3). This calculation proves an elementary rational piecewise-linear phase distribution; it does not make the unrelated unit-distance asymptotic exponent equal to a Clausen value, nor prove Chan–Pak. It supplies a concrete example of keeping actual phase heights rather than assigning a universal constant to numerical echoes. For prime-cover tight cases and their global density see [certified density constant](https://github.com/eliottcassidy2000/proven-conjectures/commit/7a6f9fc4388f1fb8326b6ee6af979d02aa6483bd), and for the different H=7 ladder see the existing repository's exact tournament fiber results.