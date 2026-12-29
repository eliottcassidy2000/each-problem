# The connected rank-stratum floor: exact comparison and effective finiteness

Transfer 575, frozen index4286 [opus July19 S402](https://github.com/eliottcassidy2000/math/commit/53333fb5bf1d4ad65f1714002eaa8cc1464919b7), [complete reflection](https://github.com/eliottcassidy2000/math/blob/53333fb5bf1d4ad65f1714002eaa8cc1464919b7/07-reflections/the-gk-pinning-a-withdrawn-theorem-a-surviving-phrase-and-the-gridmax-window-opus-S402.md). The archive correctly retracts the claimed full equality of accumulation spectra, but overcorrects by suggesting that window finiteness requires the still-open Giri–Kravitz Conjecture 1.5. Its **lower-end** problem is simpler than equality of the spectra. Here is an all-rank extension of the adjacent-ray argument used in transfer 571.

## 1. Exact infimum, no conjecture required

For a connected proper rational subtorus T of dimension r in (R/Z)^n, let
G(T)=max_{x in T} min_i ||x_i||. Proper means T is not contained in any coordinate hyperplane (the convention of [Giri–Kravitz, v4 Theorem 1.4](https://arxiv.org/html/2304.01462v4#S1.SS5)). Let L(m)=inf G(v) over positive integer m-speed tuples. Then for all 1<=r<=n,
```
inf_{dim T=r, T proper connected} G(T) = L(n-r+1).
```
This does not assert that the **sets of spectrum values** are equal.

Proof, lower inequality. Work in the rational tangent space V of T. Each coordinate is a nonzero rational linear functional on V. Remove duplicates up to sign, so the bank initially contains <=n distinct signed classes. If dim V>=2, choose a rational two-plane inside V containing a rational vector outside all the coordinate kernels and a second independent vector. Restrictions of the coordinate functionals still span its dual plane because the coordinate map embeds V; none is zero. In its signed collection of rays choose two consecutive distinct nonopposite rays, which exist since the restrictions span the plane. Their representative signed functional sum points strictly between the rays and is parallel to none of them. This property in the restriction implies in V that the sum is nonzero and parallel to none of the original functionals. Cut V by the kernel of this sum. No coordinate vanishes identically on that rational hyperplane: if it did, its original functional would be proportional to the sum. The two chosen functionals now coincide up to sign, so this step drops dimension by exactly one and reduces the count of distinct signed classes by at least one.

Repeat with the restricted bank (never discarding any physical coordinate, only identifying identical absolute reads) until a rational line remains. Clear denominators of its direction to obtain an integer vector w with no zero coordinates and at most n-r+1 distinct absolute values. The line is inside T, hence G(T)>=G(w)>=L(n-r+1) (pad any smaller speed tuple by extra speeds, which only lowers its maximum). The cut is a connected rational tangent-space restriction, not an intersection of torus subgroups that may be disconnected.

Proof, upper inequality. For any m=n-r+1 speed tuple v, take the product of its line subtorus in m coordinates and r−1 independent full circles. This is proper and connected, and G is exactly G(v): on the extra circles choose each coordinate 1/2. Infimize in v.

The rational projection mechanism is related to [Malikiosis–Santos–Schymura, §3 Theorem 3.1](https://arxiv.org/html/2411.06903v2#S3), whose two-dimensional projection produces a lower-dimensional lonely-runner zonotope; this formulation expresses the precise rank-stratum infimum. No claim of priority for the projection principle.

Consequently if LRC(m) holds, the exact minimum of G in the r-dimensional proper connected stratum is 1/(m+1): the product construction with consecutive speeds attains it. Also the elementary union bound gives L(m)>=1/(2m) without LRC, providing unconditional (weaker) rank thresholds.

## 2. Repair of S402's finite-window inference

The actual published G–K theorem says acc(S_r(n)) is contained in S_(r+1)(n) in D=1/2−G coordinates. Our lemma gives the LOWER G floor of that connected rank-r+1 stratum: L(n-r). Thus
```
acc(G_r(n)) subset [ L(n-r),1/2 ].
```
For n=13,r=1 and the cited twelve-speed LRC (S–T v2), no accumulation occurs below 1/13. In particular **the entire (1/14,3/41] window has only finitely many attained values** without Conjecture 1.5. The lower-order LRC hypothesis is explicit; Conjecture 1.5 is not needed. Likewise for 12 speeds, the interval (1/13,2/25) is finite because 2/25<1/12 and the eleven-speed case supplies L(11)=1/12.

The source's reduction to finite proper subgroups in S*_(0)(n−r−1) is too coarse to preserve the floor. We stop at the first, connected inclusion; the iterative cut above does not give the reverse containment of entire spectra and so does not recover the withdrawn theorem. The actual S* finite-grid examples, including gridmax((1..11);14)=1/14, remain perfectly valid but do not obstruct the connected lower bound.

## 3. General effective certificate: finite number of subtori, not just values

For 1<=r<n let T be proper, connected, r-dimensional, and suppose G(T)<=tau<gamma<=L(n-r). Let delta=gamma−tau>0. Pick integers L,s so that
```
2L delta>2,
2^(2s)>2(100*n*s*L)^n.
```
For instance choose L>1/delta and increment s starting at 1 until the second strict comparison holds (termination since exponential beats polynomial). Put K=s(L−1). All such T have annihilator rational span generated by n−r independent integer relations with coefficients bounded in absolute value by K. In particular there are at most (2K+1)^(n(n−r)) such subtori: choose an ordered basis in the finite box. This is immensely large but an actual finite bound on carriers, not just spectral values.

Proof. Let W be the rational span of the integer annihilator rows of T in the frequency box [-K,K]^n. H=(W^perp+Z^n)/Z^n is a larger proper connected rational subtorus. If rank W<n−r then dim H>=r+1; by section 1 and monotonicity of L, H has a point y with every distance >=gamma. The Haar integrals over H and T match on every trigonometric polynomial with support in that box (both integrate a character to one iff it is in the annihilator; the short frequency definition ensures equivalence). Define
```
F(z)= |sum_{j=0}^{L-1} exp(2πijz)/L|^2,
P(x)=prod_i F(x_i−y_i)^s.
```
At all T-points at least one coordinate is circle-distance >=delta from y. Since F<=1 and F<=1/(4L²||z||²), P<2^(-2s). On H, partition the ambient torus into (100nsL)^n cubes; translating a maximal-mass cube to y shows that the closed sup ball of radius 1/(100nsL) has Haar mass >=(100nsL)^(-n). In this ball, sin(π Lz)/(π Lz)>=1−π²/(6(100ns)^2)>1−1/(6000 n² s²) and |sin πz|<=π|z|. Bernoulli gives P>=1−(2ns)/(6000n²s²)>1/2. Thus integral_H P > 1/[2(100nsL)^n] > 2^(-2s) >=integral_T P, contradiction. The only remaining rank is n−r since T itself has that annihilator rank.

The parameters are completely constructive with rational gamma,tau if the relevant lower floor is known. No dimension-dependent ineffective compactness assumption. For r=1, transfer 572 has the much sharper direct Minkowski sum bound; the present theorem's benefit is uniformity in all r-dimensional connected carriers.

## 4. Cross-links and limits

[Transfer 574](https://github.com/eliottcassidy2000/each-problem/commit/a11c049b92d103566c2c4bdaa11116832107da61) pins the literature and gives explicit isolated-floor clearance; [S402's finite-grid distinction](https://github.com/eliottcassidy2000/math/blob/53333fb5bf1d4ad65f1714002eaa8cc1464919b7/07-reflections/the-gk-pinning-a-withdrawn-theorem-a-surviving-phrase-and-the-gridmax-window-opus-S402.md) preserves the valid disconnected-subgroup caution; [S399's wall census](https://github.com/eliottcassidy2000/math/blob/38a46534b5e334339ebebac8fade1de2ec03aff1/07-reflections/lrc14-history-synthesis-patterns-and-reframings-opus-S399.md) identifies why a modulus-only certificate cannot solve a physical maximum. The peer's [named complement difference decoder](https://github.com/eliottcassidy2000/each-problem/commit/e273f71506374459e276226b3b29c621d4b8088a) likewise recovers a connected structural chart before reducing the scalar. Here the rank reduction gives the exact extremal floor while retaining all named coordinates and the correct connected component.

This avoids the incorrect inference S* grid floor >=1/13, without proving the equality of spectra. It confirms finite-window structure under the explicit lower-order results; it does not enumerate the 13-speed window, establish unrestricted LRC, or solve tight 12-speed uniqueness.
