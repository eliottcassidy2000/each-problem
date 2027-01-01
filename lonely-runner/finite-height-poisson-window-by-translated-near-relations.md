# The runner Poisson law at finite height: one power bound for every moment

Keep the notation of [the signed mutual grid law](https://github.com/eliottcassidy2000/each-problem/commit/18437a8adce2dbfd51eb8243b81160590680076c). Take $m=n-1$ independent integers from $[1,B]$. The goal is mutual circular clearance $1/n$ at reduced rational times with denominators at most $Q$, with independent sign choices per runner, counting successes up to global time reflection.

**Theorem.** Both laws in that note hold in the simultaneous limit $n\to\infty$ whenever
$$ B\ge100 Q^2/n^2.$$
In particular, at $Q=\lfloor c(n/2)^{(n-2)/2}\rfloor$ the count converges to $\operatorname{Poisson}(3c^2/(2\pi^2))$. At $Q=\lfloor c\sqrt{P_n}(n/2)^{(n-2)/2}\rfloor$ the success probability is $(1+3c^2/(2\pi^2)+o(1))P_n$, where $P_n$ is the $n$-grid probability of the linked theorem. One may impose distinctness and primitivity. No assertion of sharpness of 100 or the power of $n$.

The elementary tuple-by-tuple residue comparison uses $\operatorname{lcm}(q_1,\ldots,q_k)\le Q^k$. Here instead we smooth **the speed distribution itself** before smoothing the phase columns. Near-relations create a mixture of translated subgroups, and a distinct argument is needed when two clocks almost coincide.

## 1. A multiplicative speed sandwich

Use $T=n^{10}$, $\delta=n^{-5}$ and $\tau=n^{10}/B$. Let $J$ be the sum of $n^2$ independent discrete uniforms on $\{0,\ldots,L-1\}$ with $L=\lfloor B/n^5\rfloor$, and $R=n^2(L-1)$. Let $\nu_-$ be the law of $J$ plus an independent uniform integer in $[1,B-R]$; for $\nu_+$ use $[1-R,B]$. They satisfy the measure inequalities
$$ (1-R/B)\nu_-\le \mathrm{Unif}[1,B]\le(1+R/B)\nu_+.$$
The first law is supported in range and its atoms are at most $1/(B-R)$. The second has mass exactly $1/(B+R)$ at each original site. Products over the $m$ rows cost only $1+o(1)$ **multiplicatively**, even for very rare events. Both smoothed laws have characteristic function at most
$$ (2L\|\theta\|)^{-n^2}\le e^{-3n^2} \quad\text{if }\|\theta\|>\tau$$
in absolute value, by the finite geometric sum, for large $n$.

Thus the Fourier comparison of §2 of the linked proof works with near-relations $\|a\cdot t\|\le\tau$ in the box $\|a\|_\infty\le T$: it suffices to match coefficients at these frequencies and have error $\le e^{-3n^2}$ at the remaining low frequencies. The polynomially many low modes do not change the final additive error $O_k(e^{-n^2})$. Independent phase smoothing as in that proof costs at most $4\delta$ in clearance. This is an additive error **after** the speed sandwich, not a claim that total variation of the unsmoothed speeds is small enough.

## 2. Rank and the correct comparison law

Fix a factorial moment order $k$. Remove denominators $\le Q_0=\lceil\exp((\log n)^2)\rceil$ for now. On a tuple of distinct reduced times in $(0,1/2)$, let $W$ be the rational span of those low near-relations. Put $r=k-\dim W$ and choose $r$ independent coordinate classes modulo $W$. With $M$ available times, at most $M^r n^{O_k(1)}$ tuples have this rank.

Indeed elimination by minors as in the original proof gives for each dependent coordinate a nontrivial integer equation of polynomial height, with nonzero coefficient on that coordinate and error $n^{O_k(1)}/B$ modulo 1. Once the independent times are specified, the extra time lies in polynomially many intervals of this width. Distinct fractions of denominator at most $Q$ are $1/Q^2$ separated and $Q^2/B\le n^2/100$. This proves the count. An equation involving just one coordinate is impossible: its bounded nonzero multiplier is smaller than the denominator, and a nonzero distance is at least $1/Q$, larger than any fixed polynomial times $1/B$. In particular $r\ge1$.

Full rank $r=k$ gives the independent Haar comparison in §1. Otherwise project onto the chosen coordinates plus one dependent time. All low near-relations on the projection lie on one rational line since the chosen coordinates are independent modulo $W$. If none occur, use independent Haar on these $r+1$ coordinates, already sufficient. If some occur, take their integer gcd along the line, obtaining a generator $g$ for the **integer span of the near-relations in the box**. Every low frequency outside $\mathbb Z g$ is nonresonant. Moreover $\|g\cdot t\|\le n^{O_k(1)}/B$: for example write each near-relation as $h$ times the primitive integer direction, $|h|\le T$. The nearest integer to $h$ times the direction's phase, divided by $h$, is the same rational for all such $h$, by separation $1/T^2$ and $2\tau<1/T^2$. Its denominator divides the gcd of the multipliers.

For one row sample $v$ from the same smoothed speed law, then use Haar on
$$g\cdot X=v(g\cdot t)\pmod1.$$
For a frequency in $\mathbb Z g$ its Fourier coefficient agrees exactly with that of the row $v t$. Every other Fourier coefficient is zero for the comparison law, as one must sample the full coset, including all components. This proves the hypotheses in §1. The random shift on the right is independent of the $r$ free Haar coordinates, and rows are independent.

Place a coefficient of largest magnitude in the final position. If its absolute value is $\ge2$, the independent-lift empty-interval proof in §3 of the original note is uniform under all shifts of the lifts. If all nonzero coefficients have absolute value one and there are at least three of them, the two-permutation proof there also works unchanged: condition on all row shifts first; translating each row's forbidden set does not change either of the two incidence bounds. In both cases simultaneous success costs at most $O_k(p_n^r e^{-c_k n}+e^{-n^2})$.

## 3. Two almost identical clocks

It remains to handle a comparison equation $Y=\pm X+v\theta$, where now
$$ Q^{-2}\le|\theta|=\|t_i\pm t_j\|\le n^{O_k(1)}/B.$$
Here $\theta$ denotes a signed representative; distinctness up to reflection gives the lower bound. This case **was absent** in the exact Haar relation argument.

Condition on the free columns and on $J$ separately in every row. The remaining random drift is an independent uniform integer progression of number of terms $B'=B\pm R$, with step of absolute value $|\theta|$. Its unwrapped length parameter $W'=B'|\theta|$ is at least $(100-o(1))/n^2$. Couple it to a continuous interval of this length with pointwise error at most $|\theta|=o(n^{-5})$. It suffices to exclude success for the translated continuous intervals with clearance $d=1/n+O(n^{-5})$.

Partition each interval into $\lceil 4n W'\rceil$ equal pieces and condition on the piece in each row. The selected pieces have length
$$ (99/n^2)\le w=W'/\lceil4n W'\rceil\le1/(4n) $$
for sufficiently large $n$: if $4nW'\ge1$ use $w\ge1/(8n)$, otherwise $w=W'$. For any fixed signing, each point stays in its signed arc of length $w$. Every feasible arrangement must have the cyclic order of the arc midpoints. Indeed, moving each point to its midpoint by at most $w/2$ cannot change that order when all gaps are at least $d>w$.

The ambient Lebesgue volume of configurations of this **one** cyclic order with gaps at least $d$ is $(1-md)^{m-1}/(m-1)!$, by anchoring a labeled point. Hence, uniformly in all translations and choices of pieces, the conditional success probability is bounded by
$$ \frac{2^m(1-md)^{m-1}}{(m-1)!\,w^m}\le e^{-c n}.$$
Indeed $1-md=(1+o(1))/n$ and $2e/99<1$. The conditional estimate also applies in the presence of the other $r-1$ free columns. This restores the exponential penalty without ever assuming independence of two neighboring rational times.

## 4. Transfer back to the speed box

For every fixed $k$, the preceding estimates are exactly the full-rank main term and lower-rank suppression needed in §§4–5 of the linked Poisson proof. They hold for both speed sandwiches, hence for the original distribution. Small denominators cost the same as there up to $1+o(1)$ by the elementary relative comparison $(1\pm Q_0/B)^m$. To subtract the $n$-grid intersection at the smaller horizon use the same comparison for modulus at most $nQ$, costing $1+o(1)$ because $mnQ/B\to0$. Repeated speeds have probability $O(n^2/B)=o(P_n)$ and nonprimitive inputs probability $\le\sum_{j\ge2}j^{-m}=o(P_n)$. This proves both simultaneous limits. No pointwise signed witness theorem follows.
