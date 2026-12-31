# Equal-count fusion after a prescribed dyadic prefix: a residue barrier for deadline prediction

This is a transfer of [Plasma L13744, proof of (b1)](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13744_one_edge_component_mass_and_pair_fusion_equivalence/_proof.md) using its **arbitrary state** tail, not just the equal-count shift estimate. It extends the odd-stride progression coupling to include the dyadic part, and separates worst from typical residues. The result about an ordinary deadline additionally uses the nonrepeating-path estimate specified [here](https://github.com/eliottcassidy2000/each-problem/commit/75f546e12b3d5d929854ac29574f54f6d8286e83). These analytic inputs are not independently audited here. The result does not estimate the unconditioned late fraction.

## The counted-prefix coupling

Let $Q=2^a q$ with q odd, $1\le r,s\le Q$. Couple $x=r+Qu$ and $y=s+Qu$ over any common $2^k$ consecutive nonnegative indices u. Let T be the shortcut and $J_j$ the odd count through j steps. Put $D_r=J_a(r)$. Except for a fraction at most
$$
 C\frac{|D_r-D_s|+\sqrt{1+\log Q}}{\sqrt{k}}\qquad(k\ge1),
$$
the two orbits agree simultaneously in state and cumulative odd count by date $a+k$, hence at **every** later date. This also holds for the negative-sign shortcut on positive magnitudes. Multiplying both starts by a fixed odd h only replaces $D_r$ by $J_a(hr)$ and Q inside the logarithm by hQ.

After the first a bits the states are
$$X=T^a(hr)+3^{D_r} h q u,\qquad Y=T^a(hs)+3^{D_s} h q u,$$
using the h-adjusted notation. Thus in the fair-pair register
$$
 d=D_r-D_s,\quad A=3^{d_+},\quad B=3^{(-d)_+},\quad I=BX-AY
$$
the entire u-term cancels. The next k left bits are exactly fair by the odd stride. Right parity is left parity XOR the low bit of I, so this is the process from the fixed state $(d,I)$, not a random state correlated with remaining bits.

For clarity the inputs from the linked proof are $G=\sqrt{|I|/(A+B)}$, $\mathbb E(G_{\rm next}\mid d,I)\le\kappa G+1/\sqrt2$ for an absolute $\kappa<1$, d a martingale with increments at most one in absolute value, and the probability of nonabsorption by l at most $C(1+|d|+G)/\sqrt{1+l}$. Here initially $G\le\sqrt{(3/2)^a(hQ+1)}$ by the affine growth bound at u=0. Burn $b=\lceil C_0(1+\log(hQ))\rceil$ steps, so $\mathbb E G_b=O(1)$ and $\mathbb E|d_b|\le|d|+\sqrt b$. If $b\le k/2$, apply the tail at that state; otherwise the claimed bound is trivial after enlarging C.

## How much can a modular observer predict?

For any common Boolean read of the state/count trajectory from $a+k$ onward, let $p_r$ be its frequency on one progression, and $\bar p$ the uniform average of $p_r$ over residues. The worst discrepancy is $O((a+\sqrt{1+\log(hQ)})/\sqrt k)$. But
$$
 \frac1Q\sum_r |p_r-\bar p|
 \ll \sqrt{\frac{1+\log(hQ)}{k}}.
$$
Indeed over the uniform residues, $D_r$ is binomial $(a,1/2)$, so the pairwise mean absolute difference is at most $\sqrt{a/2}$. The maximum classification accuracy of **any** function of the residue is $\mathbb E_r\max(p_r,1-p_r)$. Its advantage over the best constant is bounded by the displayed mean absolute discrepancy, by the Lipschitz inequality. The bound is simultaneous, even for a predictor chosen after seeing the frequencies.

For the worst case, the dyadic prefix term cannot generally be replaced by $\sqrt a$. Take $h=q=1$ and residues $2^a,2^a-1$ on the plus rail. Their first a bits are all zero versus all one. Their counts at $a+k$ have distributions $\operatorname{Bin}(k,1/2)$ and $a+\operatorname{Bin}(k,1/2)$. A single threshold at $(k+a)/2$ separates their probabilities by $2\Phi(c)-1+o(1)$ when $a/\sqrt k\to c>0$, by the binomial central limit theorem. This sharpness is for arbitrary future count tests, **not** for the specific late indicator.

## Actual eight-clock consequence

Take a full octave $X<i\le2X$ with X dyadic, and $n=i$ or $2000i$. Let $Q=X^{o(1)}$, $k=\lfloor(\log_2 X)/2\rfloor$. For the indicator of missing $8\lceil\log_2n\rceil$ ordinary steps, use the [two-count reduction](https://github.com/eliottcassidy2000/each-problem/commit/75f546e12b3d5d929854ac29574f54f6d8286e83). The range of n crosses at most two ordinary octaves, each splitting into at most three intervals where both dates and thresholds are fixed (using the common sufficient second date). The first date is $5.2920\ldots\log_2 X+O(1)$, safely beyond $a+k$ even after four forced halvings when $h=125$. Thus equal-count fusion preserves the actual indicator within each interval.

Tile each interval in i by aligned blocks of length $Q2^k$, dropping at most two partial blocks per interval. The total discarded fraction is $O(Q/\sqrt X)$, also within each residue up to the same order when normalized by its octave count. On a whole block use the preceding coupling, with one common read across residues. Since whole blocks give equal mass to all residues, averaging the discrepancies first over blocks and then residues gives, for the *whole octave*, prediction advantage at most
$$ O\left(\sqrt{\frac{1+\log Q}{\log X}}+\frac Q{\sqrt X}\right)=o(1). $$
Here the benchmark is the best single constant on the octave: use the triangle inequality on $p_r-\bar p$ after mixing the blocks, not an average of separately optimized block classifiers. Uniformity for every single residue also holds if $a=o(\sqrt{\log X})$.

In particular an arbitrary collection of Newton polynomials **in i** modulo 2000 of degrees $\le d=X^{o(1)}$, with arbitrary common postprocessing, gains $o(1)$ over that constant. Indeed for $d\ge1$ all these words share period
$$ Q=2^{4+\lfloor\log_2 d\rfloor}5^{3+\lfloor\log_5 d\rfloor}\le2000d^2.$$
For $1\le j\le d$, $\binom Qj=(Q/j)\binom{Q-1}{j-1}$ is divisible by both prime powers; use binomial translation. Degree zero is immediate. In contrast to [fitting the entire signed credit as a function of time](https://github.com/eliottcassidy2000/each-problem/commit/d1e7563d3a709d1be1d236675d8e0814138bbd93), here **only one outcome bit** is predicted, at the physical deadline. No fair-bit assumption is imposed past the short coupling window. This does not preclude a very accurate constant if the unconditioned late fraction is small.
