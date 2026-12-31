# Weighted Pascal tilings: exact pressure/Mahler separation and Gaussian ridge

Transfer of [kind-pasteur June 15 S2](https://github.com/eliottcassidy2000/math/blob/7698ac668497e47914794938c6a240f5e1917a74/07-reflections/two-tiling-worlds-the-reduction-board-and-the-staircase-kps.md). The historical identification of positive growth root with Mahler measure and entropy needs a distinction: the pressure only reads the dominant root, and the Mahler measure reads *all* expanding roots. Here is the exact two-parameter transition and the correct ridge prefactor.

Write d≥2 for the long tile length (the archive's exclusion radius d−1) and positive real c for fugacity. Let
\[
 Z_n(c)=\sum_{k=0}^{\lfloor n/d\rfloor} b_{n,k}c^k,\qquad
 b_{n,k}=\binom{n-(d-1)k}{k},\qquad
 \sum_{n\ge0} Z_n(c)z^n=(1-z-cz^d)^{-1}.
\]
Let P(x)=x^d−x^{d−1}−c, \(\lambda>1\) its positive root, and \(p(c)=\log\lambda\) its limiting pressure. Write \(L(c)=\log M(P)=\sum_{\alpha:P(\alpha)=0}\log^+|\alpha|\) for logarithmic Mahler measure.

## 1. Whole fugacity phase diagram

The pressure is analytic for c>0. Every nonreal pair of unit-circle crossings occurs at
\[
 c_j=2\sin\frac{(4j-1)\pi}{4d-2},\quad j\in\mathbb Z,\quad 1\le j<d/2,
\]
and a single negative real root crosses at c=2 exactly when d is even. The number of roots strictly outside the circle starts at one and increases by two at each strictly passed c_j and by one after the even-d crossing at 2. At c=2 all are outside except the possible root −1. For c>2 all are strictly outside.

Consequently \(L(c)=p(c)\) precisely for \(0<c\le c_1\) if d≥3, and for \(0<c\le2\) if d=2. Once past the first crossing the inequality is strict. For c≥2,
\[
 L(c)=\log c.
\]
At each pair crossing the derivative of L with respect to log c jumps by
\[
 \frac{(2d-1)c_j^2}{1+d(d-1)c_j^2}.
\]
The even-d single crossing has jump \(2/(2d-1)\). These are actual nonanalyticities of the Mahler quantity, not of pressure. The conventional unweighted entropy is \(p(1)\), not the positive root itself; a weighted pressure is not in general a regulator or a topological entropy.

**Proof.** A homotopy from c=0 begins with one root near 1 outside and the remaining roots near 0 inside. For c>0 no critical point of x^{d−1}(x−1) has that positive value, so all roots are simple. On a crossing x=e^{iθ} in the upper half-plane,
\[
 c=2\sin(\theta/2),\quad (d-\tfrac12)\theta+\pi/2=2\pi j.
\]
Thus θ=(4j−1)π/(2d−1), with 0<θ<π exactly j<d/2. At θ=π the sign is positive precisely when d is even. Let w=x−1. The logarithmic radial derivative along the homotopy on the circle is
\[
 {\rm Re}\frac{w}{1+dw}
 =\frac{(d-\tfrac12)|w|^2}{1+d(d-1)|w|^2}>0.
\]
All crossings are outward. Multiplying this contribution by two for a conjugate pair yields the jump formula; at c=2 one real root contributes half that pair value. There cannot be a root inside when c>2 as \(|x^{d-1}(x-1)|\le2\) throughout the closed disk. At c=2 equality only at −1. Thus the root-product formula gives L=log c on that regime. The positive root is uniquely dominant: equality in \(|x|^d\le|x|^{d-1}+c\) at \(|x|=\lambda\) forces both x^{d-1} and x^d positive, hence x positive. The positive root is simple and never crosses. The generating function has dominant pole 1/λ, proving the pressure assertion and analyticity.

This strengthens the prior [unweighted Pascal root count and actual SCC poset](https://github.com/eliottcassidy2000/proven-conjectures/commit/658878c25e6d596befee33ffeed4b4bead57a085). At c=1 the two quantities agree exactly for d≤5; at d=5 the two unit roots do not increase the Mahler measure. At the fugacity-two temperature they agree only for d=2, where λ=2. For d≥3 and c=2, Mahler measure is exactly 2, whereas the positive growth base is <2. In the separate actual SCC family from the prior transfer, long-block Hamilton contribution is 1+2^{d−2}>2 for d≥3, so its weighted pressure differs from its Mahler quantity too. None of these facts asserts that the entire interacting tournament conflict graph is a path power.

## 2. Density, susceptibility, and exact strict log-concavity

Implicit differentiation of \(c=\lambda^{d-1}(\lambda-1)\) gives, with \(D=1+d(\lambda-1)\),
\[
 \rho=\frac{\partial p}{\partial\log c}=\frac{\lambda-1}{D},
 \qquad
 \sigma^2=\frac{\partial^2p}{\partial(\log c)^2}
 =\frac{\lambda(\lambda-1)}{D^3}>0.
\]
Thus the pressure is strictly convex in log fugacity even where it has no singularity and the Mahler quantity has kinks; these are distinct observables.

All positive layers of the finite weighted board are strictly log-concave (where there are at least three layers). Indeed, for every consecutive positive pair,
\[
 \frac{b_{n,k+1}c^{k+1}}{b_{n,k}c^k}=
 \frac{c(n-dk-d+1)}{k+1}
 \prod_{j=0}^{d-2}\frac{n-dk-j}{n-(d-1)k-j}.
\]
Each product factor is \(1-k/(n-(d-1)k-j)\), decreasing in k, and the initial factor strictly decreases. This addresses the archive's finite-slope log-concavity observation with an exact all-d, all-length theorem.

## 3. Exact asymptotic ridge of the board

For fixed c>0 and d≥2, let \(K\) have probabilities proportional to \(b_{n,k}c^k\). There is a uniform local central limit theorem
\[
 \sup_{k\in\mathbb Z}\left|
 \sqrt n\,\Pr(K=k)
 -\frac1{\sqrt{2\pi\sigma^2}}
   \exp\left(-\frac{(k-n\rho)^2}{2n\sigma^2}\right)
 \right|\longrightarrow0.
\]
The mode is \(k=n\rho+O(1)\), and
\[
 Z_n(c)\sim A(c)\lambda^n,\quad A(c)=\frac{\lambda}{D},\qquad
 \max_k b_{n,k}c^k\sim\frac{A(c)\lambda^n}{\sqrt{2\pi n\sigma^2}}.
\]
In particular the ratio of the whole partition function to its "same-pace" ridge is asymptotic to \(\sqrt{2\pi n\sigma^2}\), rather than a d-independent Wallis constant.

**Proof.** The rational generating function's residue at the simple pole z0=1/λ gives \(A=1/(z_0+dcz_0^d)=\lambda/D\). For complex fugacity \(ce^{i\theta}\), every root u of \(u^d-u^{d-1}-ce^{i\theta}\) has \(|u|\le\lambda\); equality forces phase equality between u^d and u^{d-1}, hence u=λ positive and θ=0 mod2π. On compact θ-ranges away from zero, the roots therefore have uniform strict smaller modulus; a Cauchy contour of fixed radius larger than 1/λ gives an exponentially small uniform bound on \(Z_n(ce^{i\theta})/Z_n(c)\), including any repeated roots away from zero. Near zero the simple pole and its residue are analytic and the others uniformly separated. The log of the dominant-root ratio expands as
\[
 i\rho\theta-\sigma^2\theta^2/2+O(|\theta|^3).
\]
Its real part has a negative quadratic bound on a small fixed interval, and the residue ratio tends to 1. Fourier inversion, scaling θ=t/√n, then gives L1 convergence to the Gaussian characteristic integrand (dominated by a fixed Gaussian near zero, exponential error away), hence uniformity over all integer k by the modulus-one inverse Fourier kernel. This proves the local CLT without a uniform-in-c assumption.

For the mode, substitute k/n=η in the ratio formula; uniformly on compact portions of (0,1/d) the limiting ratio is \(c(1-d\eta)^d/[\eta(1-(d-1)\eta)^{d-1}]\). It is strictly decreasing with negative derivative and equals one exactly at η=ρ by the defining equation for λ. The finite ratio differs by O(1/n) there; monotonicity and the nonzero derivative put the maximizing layer(s) within O(1) of nρ, including ties. Apply the local CLT there and multiply by the leading Z asymptotic.

## 4. Controls and lineage

Independent mathematical reviewer checked the outward crossings, all radial derivatives, exact coefficient ratios, residue coefficient, uniform complex-root gap, local CLT and mode. A direct log-ratio board calculation at n=2000 for 44 cases d=2..12 and c=0.5,1,2,4 gave maximum |mode−nρ|<0.536 and normalized peak ratio error <0.00945, in accord with the asymptotic (not used as proof). The exact archive inputs are [THM-485's two-temperature thread via the S2 source](https://github.com/eliottcassidy2000/math/commit/7698ac668497e47914794938c6a240f5e1917a74), [the Pascal slope tower](https://github.com/eliottcassidy2000/math/blob/369f18ab81c70a03660130593c6c432d2a08562e/07-reflections/the-pascal-slope-d-family-and-its-pisot-towers.md) and [the helix eigenvector mode read](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/04-computation/polygon_helix_knacci_s90.py). This extends the earlier c=1 root count and corrects the source's general entropy/Mahler identification. No claim of external priority for standard saddle-point results; no global Chan–Pak theorem or regulator conjecture is resolved.
