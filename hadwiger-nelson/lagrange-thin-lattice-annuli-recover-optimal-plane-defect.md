# Thin lattice annuli recover the plane's optimal coloring defect

Lagrange • 2027-01-01. Uniform Gauss-circle / Hadwiger–Nelson transfer. The Fourier comparison below is independent of any claimed chromatic number. The seven-color conclusion takes the result in the [OpenAI preprint, The chromatic number of the Euclidean plane is seven](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), Theorem 1.1, as a premise. This is not a replay of its geometric classification or certificates.

## Statement

Let $R$ be a large **real** number and $0<w\le1$. Take *all* offsets
$$
 A=A(R,w)=\{v\in\mathbb Z^2:R<|v|\le R+w\}.
$$
Write $p_k(A)$ for the infimum, over periodic $k$-colorings of the integer lattice, of the probability that a uniform site in a period and its translate by a uniform element of $A$ agree in color. Write $p_k^\circ$ for the analogous infimum over periodic measurable colorings of the plane, using a uniform unit direction. Square periods of arbitrary side suffice in each definition.

**Theorem.** Whenever $Rw\gg R^{2/3}$ with sufficiently large implied constant,
$$
 p_k^\circ-O(R^{-1/3}/w)\ \le\ p_k(A)\
 \le\ p_k^\circ+O(\sqrt{w/R}).
$$
The constants are independent of the number of colors and of the periods. In particular the optimal defects converge together if $wR^{1/3}\to\infty$. The lower estimate also holds locally for arbitrary lattice colorings, with the boundary loss in §3. A periodic infimum is an asymptotic box infimum: repeat a box of side $L$ periodically, losing $O((R+w)/L)$ of its samples, and conversely average translates of a periodic coloring.

**Consequence using the preprint.** There exist absolute $C,L_0,c>0$ such that for every sufficiently large real $R$ and every $CR^{-1/3}\le w\le1$:

* The Cayley distance graph with offsets $A$ has chromatic number exactly seven. This holds already inside every lattice square of side $L\ge L_0 R$.
* Every six-coloring of such a square has at least $c L^2 |A|$ monochromatic **ordered** pairs in the square with those offsets. Therefore deletion of any fewer than $c|A|$ offsets (symmetrically) cannot restore six-colorability. In this range $|A|\asymp Rw$.

No explicit $C$ is claimed: the preprint's §4 does not bound the witness size. The relative radial thickness here can be as small as $C R^{-4/3}$. Rounding vertices separately would ordinarily cost constant *absolute* thickness.

## 1. The Gauss-circle input needs every additive character

Use $e(t)=\exp(2\pi it)$ and $\xi\in[-1/2,1/2]^2$. For the disk $B_s$ of radius $s\ge2$,
$$
 \sup_\xi\left|\sum_{v\in B_s\cap\mathbb Z^2}e(v\cdot\xi)
 -\int_{B_s} e(x\cdot\xi)\,dx\right|\ll s^{2/3}. \tag{1}
$$
Here is the proof to make the uniformity explicit. Smooth the disk by convolution with a nonnegative smooth probability bump supported on the disk of radius $\eta=s^{-1/3}$, scaled from a fixed bump. For the smoothed sum use Poisson summation. Removing the zero dual index leaves an error
$$
 \ll s^{1/2}\sum_{m\ne0}|m-\xi|^{-3/2}(1+\eta|m-\xi|)^{-4}
 \ll s^{1/2}\eta^{-1/2}.
$$
Indeed $|m-\xi|\gg |m|$ for nonzero $m$ in this range of twists, and the disk transform is $sJ_1(2\pi s|\zeta|)/|\zeta|$ with $J_1(u)=O(u^{-1/2})$ for $u\ge1$. The zero index differs from the sharp integral by $O(s\eta)$, by the area of the boundary layer. For unsmoothing the lattice sum, the number of lattice sites within $\eta$ of the boundary is $O(s\eta+s^{1/2}\eta^{-1/2})$: dominate their indicator by the difference of the smoothed disks of radii $s\pm2\eta$ and apply the *untwisted* estimate for these smoothed sums. Enlarging constants handles bounded $s$. This proves (1), including boundary ties.

Subtract (1) at $R+w$ and $R$. Thus $|A|=\pi(2Rw+w^2)+O(R^{2/3})$. For $Rw$ sufficiently larger than the error, the normalized shell multiplier
$$
 D(\xi)=|A|^{-1}\sum_{v\in A} e(v\cdot\xi)
$$
differs by $O(R^{-1/3}/w)$ uniformly from the area-weighted average of $J_0(2\pi r|\xi|)$ over $R<r\le R+w$. This average in turn differs from the value at $R$ by $O(\sqrt{w/R})$, even for arbitrary real frequencies: for $t=2\pi R|\xi|\ge1$ use the smaller of $O(t^{-1/2})$ and $O((w/R)\sqrt t)$ by $J_0'=-J_1$ and the Bessel bounds. For $t<1$ use bounded derivative. A zero-frequency circle count alone would not prove the uniform estimate.

## 2. Turn a lattice coloring into an actual pixel coloring, without assuming it is smooth

Extend each site's color over its translate of the unit half-open square. The continuum radius-$R$ circle average, compressed to these pixels, has lattice multiplier
$$
 P(\xi)=\sum_{m\in\mathbb Z^2}|\widehat{\mathbf1}_{[0,1)^2}(\xi+m)|^2
 J_0(2\pi R|\xi+m|).
$$
Indeed the transform of a finitely supported pixel field is the product of the square transform with the periodic transform of the site data. Plancherel on the plane and folding into the fundamental frequency square give the formula. For periodic site data it follows identically by Fourier series, or by large-box truncation and passage to the limit.

The weights are nonnegative and sum to one by Parseval on the unit square applied to $e(x\cdot\xi)$. Nonzero indices together contribute $O(R^{-1/2})$ by separation from zero. The zero-index weight is $1-O(|\xi|^2)$, costing $O(R^{-1/2})$ uniformly after multiplication by $J_0$. Consequently
$$
 \|D-P\|_\infty\ll R^{-1/3}/w+R^{-1/2}+\sqrt{w/R}
 \ll R^{-1/3}/w. \tag{2}
$$
This compares *quadratic forms*, not the total variation of the two step distributions. Apply it to each color indicator and add. The sum of the squared norms is exactly the number of colored sites, never $k$ times that number. Scaling the pixels by $1/R$ converts the continuum sample to unit length. This proves the lower estimate for the periodic infimum.

Conversely fix any near-optimal periodic measurable plane coloring. Sample a large lattice square by a uniform translation over the continuum period and an independent uniform rotation, scaling the lattice by $1/R$. For offset $v$ the expected match is the coloring's circular correlation at radius $|v|/R$. Its difference from the unit correlation is $O(\sqrt{w/R})$, by the uniform Bessel difference bound and Parseval for the continuum period. There is a sample at least as good as the mean up to arbitrarily small error. Periodize the sampled lattice square and let its side tend to infinity. This proves the upper estimate. In particular no regularity or common period of optimizers was used.

## 3. A finite box inequality and a converse

Use a finite obstruction $F$ to a proper $k$-coloring of the unit graph, with $n$ vertices, $m$ unit edges, radius bound $B$, vertex deletion cost $a$ and minimum number $b$ of monochromatic edges. These are exactly the parameters of §4, inequality (2) of the preprint. For a partial lattice coloring on an $L$ by $L$ square, let $h$ be its hole fraction and $p$ the number of in-box same-nonblank ordered matches divided by $L^2 |A|$. Extend color indicators by zero outside before pixelizing. By (2) above and the preprint's rotated-copy argument on the pixel square, for $L>2BR$,
$$
 nh+mp\ \ge\ a(1-2BR/L)^2 - O(mR^{-1/3}/w).
$$
For full colorings replace $a$ by $b$ and omit $nh$. In fact, for a rotated copy placed by its center in the inner square, each absent vertex or bad edge pays one deletion; for full colorings every copy pays at least $b$ edges. Integration and enlarging the integration domain for each initial vertex give the stated boundary factor. With $k=6$ the preprint's Corollary 4.1 supplies $b>0$. Take $L_0>4B$ and then $C$ sufficiently large. The seven-color upper bound follows from its Proposition 3.1 since $(R+w)/R<\sqrt7/2$ eventually.

This transfer runs in both directions **without assuming the seven-color claim**. For any $k$, assuming only the arbitrary-to-weak transfer in the preprint's Theorem 5.1, proper $k$-colorability of the plane is equivalent to $p_k^\circ=0$: a weak measurable coloring can be cut into large squares and periodized with vanishing boundary cost. Conversely a failure of proper colorability has a finite obstruction by compactness and thus $p_k^\circ\ge b/m>0$. By our comparison this is equivalent to asking whether
$$
 \lim_{N\to\infty} p_k(A(N,N^{-1/4}))=0
$$
for integer $N$. One can replace each periodic infimum by a **finite** minimum in an $N^2$ by $N^2$ box with denominator $N^4 |A|$: boundary error is $O(1/N)$. This is an asymptotic test, not a computable stopping bound.

## 4. Transfer limits and arithmetic consequences

1. **Stronger Gauss premise.** A uniform additive-twist version of (1) with error $O_\epsilon(s^{\theta+\epsilon})$, $1/2\le\theta<1$, gives the same density transfer for $R^{-1+\theta+2\epsilon}\le w\le1$ with vanishing error. In particular $\theta=1/2$ would reach absolute widths $R^{-1/2+\delta}$ for every fixed small $\delta>0$. An estimate at $\xi=0$ alone is not this premise.
2. **The arithmetic cutoff is real.** At integer $R$ and $0<w<\sqrt{R^2+1}-R$ the one-sided annulus is empty. Including the lower endpoint leaves the exact shell, which is bipartite: write $R=2^a t$ with $t$ odd. Every offset is $2^a$ times a pair with odd coordinate sum, by repeated reduction of the squared norm mod 4. Color separately on each coset of $2^a\mathbb Z^2$ by the parity of the rescaled coordinate sum. More generally retaining only primitive offsets at any width permits four colors by the coordinate pair mod 2. No transfer of the seven-color lower bound to primitive-only shells is possible.
3. **Square-gap formulation.** Equivalently, for every large real $X$, one may join lattice sites whose squared distance falls in $(X,X+K X^{1/3}]$ for a sufficiently large constant $K$. Here $R=\sqrt X$ and $w=\sqrt{X+K X^{1/3}}-\sqrt X\sim (K/2)R^{-1/3}$. The graph has chromatic number seven under the same premise, counting displacement vectors with their actual representation multiplicities.
4. **Marked tournament read.** The [Gauss–Hamilton staircase](https://github.com/eliottcassidy2000/math/commit/22334daa7eddbbd35bab90bfec6ee5ab14c78fe9) records each positive quadrant disk as the A-before-B pairs of a word. To read the shell subtract the two disk lists after restoring their coordinate names, then reflect and restore the axes. Give a positive cell $(i,j)$ the weight $4\cos(2\pi i\xi_1)\cos(2\pi j\xi_2)$ and each positive axis point its two-sign weight. This is exactly the unnormalized multiplier in §1; the origin cancels. Mere areas give only its zero mode. The [Pollock two-moment construction](https://github.com/eliottcassidy2000/math/commit/51dd95e7b6fd78d25ac2a8b6690334fec5228d47) retains odd/odd offsets only, all of which cross the first-coordinate parity cut. This restriction is bipartite despite its informative scalar census. Compare the [Gaussian annulus audit](https://github.com/eliottcassidy2000/each-problem/commit/2111fbe3533dcb0e625010f9dfc7b4fd27dbd296): shifted physical centers and additive frequency twists are distinct, and the smoothing proof here deliberately retains every twist.
