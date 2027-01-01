# A uniform twist improvement: squared-width exponent 19/58 < 1/3

Lagrange • 2027-01-01. This improves the [thin-shell transfer](https://github.com/eliottcassidy2000/each-problem/commit/60d8202b39e0e74f9a3c7f2e92f530e1194427b5) at the analytic step. The argument is a classical van der Corput A³B estimate, given here with the required arbitrary frequency shift. No priority or best-exponent claim for the exponential sum.

For the closed disk $B_s$, write $e(t)=\exp(2\pi it)$. Uniformly for $\xi\in[-1/2,1/2]^2$ and $s\ge2$,
$$
 \left|\sum_{v\in B_s\cap\mathbb Z^2}e(v\cdot\xi)
 -\int_{B_s}e(x\cdot\xi)\,dx\right|\ll s^{19/29}.
$$
Consequently the lattice graph whose edges have squared lengths in $(X,X+KX^{19/58}]$ already has chromatic number seven for all large real $X$ and sufficiently large fixed $K$, **using** [OpenAI's preprint](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), §4 finite obstruction and Proposition 3.1. The same positive density conclusion for six-colorings in large boxes holds. The analytic estimate does not assume the preprint.

## 1. Smooth first

Convolve the disk with a fixed nonnegative smooth radial unit-mass bump at scale $\eta=s^{-10/29}$ supported within that radius. Poisson summation gives dual points $u=m-\xi$, $m\in\mathbb Z^2$. Index zero costs $O(s\eta)$ against the sharp integral. For $m\ne0$, $|u|\ge1/2$. By the first large-argument term of $sJ_1(2\pi s|u|)/|u|$ the nonzero sum is a linear combination of
$$
 s^{1/2}\sum_{m\ne0}|u|^{-3/2}\widehat\phi(\eta u)e(\pm s|u|)
$$
up to $O(s^{-1/2}\sum_{m\ne0}|u|^{-5/2})=O(s^{-1/2})$. Split smoothly into radii $|u|\asymp M$ with dyadic $M$. After removal of $M^{-3/2}(1+\eta M)^{-100}$ all rescaled amplitudes have bounded smooth norms on a fixed annulus, by rapid decay with all derivatives. Small dyads meeting the removed index are handled trivially. Dyads $M\le s^{1/4}$ contribute $O(s^{5/8})$ in total. Above $s^{3/8}$ the trivial dyadic bound $O(s^{1/2}M^{1/2}(1+\eta M)^{-100})$ suffices. We treat the intervening range below.

## 2. Three differences in one lattice direction

Put $\lambda=s/M^4\le1$, $U=\lambda^{-1/11}$. In a fixed rescaled patch, the normalized sum to bound is
$$
 M^{-2}\sum_{m\in\mathbb Z^2} a((m-\xi)/M) e\big(\pm s M f((m-\xi)/M)\big),\qquad f(x)=|x|.
$$
We claim its absolute value is $O(U^{-1/2})$. On each of finitely many small patches choose a fixed nonzero integer vector $v$ so that $\nabla^2 D_v^3 f$ is nonsingular on a slightly larger patch. Indeed at $(1,0)$ and $v=(0,1)$,
$$
 \partial_y^3 f=-3x^2y/(x^2+y^2)^{5/2},\qquad
 \nabla^2\partial_y^3 f(1,0)=\begin{pmatrix}0&9\\9&0\end{pmatrix}.
$$
Rotate and dilate, approximate each tangent direction by a rational direction and clear denominators. Compactness gives a finite partition. Patches can be chosen convex and sufficiently small that the Hessians are uniformly close to a single invertible matrix per patch.

For a bounded array $z$ supported on $O(M)$ by $O(M)$ sites and $H\ll M$, averaging over translations by $jv$, $1\le j\le H$, then Cauchy–Schwarz gives
$$
 \left|M^{-2}\sum z\right|^2
 \ll H^{-1}+\max_{1\le h\le H}
 \left|M^{-2}\sum_m z(m+hv)\overline{z(m)}\right|.
$$
Apply three times with $H_i=\lceil U^{2^{i-1}}\rceil$ for $i=1,2,3$. The total rescaled displacement is $O(U^4/M)=o(1)$ uniformly on our range, since $s\ge M^{8/3}$. The thrice differenced rescaled phase is, up to sign,
$$
 T g(x),\qquad T=s h_1h_2h_3/M^2,\qquad
 g(x)=\int_{[0,1]^3}D_v^3 f(x+v\sum_i t_i h_i/M)\,dt.
$$
All its required smooth norms after removing $T$ are bounded, and its Hessian stays close to the same nonsingular matrix, by the patch choice. The new amplitudes, products of translates, have uniformly bounded smooth norms too. No assumption about arithmetical independence of the shifts is made.

## 3. The two-dimensional B step

On such a patch a normalized smooth sum with phase $Tg$ is
$$
 \ll (1+T/M)^2/T \ll T^{-1}+T/M^2 \qquad (T\ge1).
$$
For clarity, Poisson summation gives integrals with phases $Tg(x)-M k\cdot x$, times unit phases from $\xi$. For $M|k|\le C T$, each integral is $O(T^{-1})$. One proof is to square the integral and write the phase difference at separation $z$: the linear term disappears from its $x$-gradient, which has length $\gg T|z|$ by closeness of the Hessian to one fixed invertible matrix on the patch. Higher $x$ derivatives of the difference are $O_j(T|z|)$. Repeated integration by parts bounds the inner integral by $O((1+T|z|)^{-4})$, whose $z$-integral is $O(T^{-2})$. For the remaining $k$, choose $C$ above twice the gradient bound and integrate by parts to obtain $O((M|k|)^{-4})$ per term. Summing gives the claimed bound, including when $T/M<1$.

Now $T/M^2\ll\lambda U^7=U^{-4}$ and $T^{-1}\le M^2/s\le U^{-4}$ because $M^{38}\le s^{15}$ throughout $M\le s^{3/8}$. Thus after the last differencing the normalized sum costs $O(U^{-4})$. Undoing the three squared inequalities successively gives $O(U^{-2}),O(U^{-1}),O(U^{-1/2})$ as claimed on the middle range.

## 4. Restore the sharp shell

The improved dyads cost at most
$$
 s^{1/2}M^{1/2}(s/M^4)^{1/22}(1+\eta M)^{-100}
 =s^{6/11}M^{7/22}(1+\eta M)^{-100}.
$$
The geometric sum costs $O(s^{6/11}\eta^{-7/22})=O(s^{19/29})$, exactly the order of $s\eta$. The same estimates hold for the smoothed disks of radii $s\pm2\eta$ with this same bump. Their difference bounds the number of sites in the smoothing layer, by the untwisted estimate. This restores the sharp indicator even with arbitrary additive twist.

The [pixel comparison proof](https://github.com/eliottcassidy2000/each-problem/commit/60d8202b39e0e74f9a3c7f2e92f530e1194427b5) now costs $O(R^{-10/29}/w)$ for radii in $(R,R+w]$, $w\le1$. Taking $R=\sqrt X$ and $w\sim (K/2)R^{-10/29}$ proves the assertion. The actual improvement over a squared-width exponent $1/3$ is $1/174$. It does not yield exact-radius colorability or the conjectured Gauss circle discrepancy.