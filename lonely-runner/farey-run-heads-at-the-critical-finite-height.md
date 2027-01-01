# The finite-height transition: Poisson clumps and a Farey integral

For the [signed mutual runner Poisson law](https://github.com/eliottcassidy2000/each-problem/commit/18437a8adce2dbfd51eb8243b81160590680076c), the right speed height scale is $Q^2/n^3$, not $Q^2/n^2$. The missing factor comes from counting **starts of consecutive runs of successful fractions**, not trying to separate every two clocks by a pointwise bound.

Use $m=n-1$ positive integer speeds independently uniform through $B$; distinctness and primitivity may both be imposed. At each reduced fraction in $(0,1/2)$ of denominator $\le Q$, success means that signs can be chosen separately to give mutual circular clearance $1/n$ (no extra fixed observer). Write $D$ for the least successful denominator allowing all rational times. The omitted endpoints cannot work for large $n$. Let
$$Q_*=(n/2)^{(n-2)/2},\quad p=Q_*^{-2},\quad \lambda=3c^2/(2\pi^2),\quad G=Bn^3/Q^2.$$
Let $P_n$ be the [whole $n$-grid mass](https://github.com/eliottcassidy2000/each-problem/commit/97df32fbebb4897feda2adbb36450119d9c00e19). For $\gamma\in[0,\infty]$ define
$$
 \Psi(\gamma)=2\int_0^1\int_{1-u}^1
 \left(1-\exp\left(-\frac{\gamma}{3uv}\right)\right)\,dv\,du,
 \qquad \Psi(0)=0,\quad\Psi(\infty)=1 .
$$

**Theorem.** Let $c>0$ be fixed, $B/(nQ)\to\infty$ and $G\to\gamma$.

* At $Q=\lfloor c Q_*\rfloor$, $\Pr(D>Q)\to e^{-\lambda\Psi(\gamma)}$. For finite $\gamma$, the number of runs in increasing time order converges in law to $\mathrm{Poisson}(\lambda\Psi(\gamma))$. For $\gamma=\infty$ the **entire success count** converges to $\mathrm{Poisson}(\lambda)$.
* At $Q=\lfloor c\sqrt{P_n}\,Q_*\rfloor$, $\Pr(D\le Q)=(1+\lambda\Psi(\gamma)+o(1))P_n$.

At finite positive $\gamma$ the claim is about run counts and the void probability, not a Poisson law for all individual hits. The strictly smaller factor $\Psi(\gamma)$ precludes the original Poisson law with parameter $\lambda$. At zero, the success probability vanishes at the absolute horizon even though the expected number of large-denominator successes tends to $\lambda$. This is a simultaneous sampling result, not a pointwise clearance theorem.

In particular the limiting absolute success probability as $\gamma\downarrow0$ is asymptotic to $c^2\gamma/6$. Differentiate the integral at zero by domination, using $\int_0^1-\log(1-u)\,du/u=\pi^2/6$. This derivative is a statement about the limiting curve, not a relative estimate uniform down to arbitrarily small moving $\gamma$.

## 1. Trimming clocks, not moments

Use $Q_0=\lceil e^{(\log n)^2}\rceil$ as in the first proof. Let $A=Q^2 p$, which is asymptotic to $c^2$ or $c^2P_n$ respectively. Denominators through $Q_0$ cost $o(1)$ at the first horizon and $o(P_n)$ except for the $n$-grid at the second by §5 there: the relative likelihood error per denominator is $1+o(1)$ since $B\gg nQ$ with ratio diverging. At the second horizon the $n$-grid itself costs $(1+o(1))P_n$.

A head is a success whose immediately preceding fraction in the **full** Farey list through $Q$ was unsuccessful. A good success additionally has largest circular gap in the combined phase list $\{x_i,-x_i\}_{i\le m}$ below $1/n-n^{-4/3}$. By §1 of the original proof, good successes have the full single-clock asymptotic $p$ and other successes cost $o(p)$, uniformly at denominators $q>Q_0$. Indeed, conditioned on a fixed signing, the combined gap is at most $(1-\|2m\theta\|+o_P(1))/m$ with independent uniform rotation $\theta$. The extra margin and any $O(n^{-5})$ perturbations do not matter. The combined gap is stable to twice the individual displacement. Use rounding to the $q$ grid and the relative residue estimate $(1\pm q/B)^m$ to transfer. Thus excluding bad large hits costs $o(A)$ in probability.

Goodness locks the signs robustly. In folded order every consecutive pair is closer than $1/n-n^{-4/3}$ and must have opposite signs. Alternatively take the original successful signed representatives: flipping a proper nonempty subset would cause a conflict between the chosen and reflected sites belonging to two different labels. The consecutive folded constraints continue to force the same relative sign pattern under displacements $O(1/n^2)$: keep the **original labeling of the two candidates** per runner and the original conflicting pairs, which remain forbidden. The cyclic order of a given feasible signing also cannot change over such displacements. Consequently two successes at times separated by $\le100/(Bn^2)$, the first good, force every intermediate time to succeed: the same labeled signing is feasible at both ends, and its ordered gaps interpolate linearly. In particular two good heads cannot be this close.

Fix $0<\varepsilon<1/2$ and count only good heads with both current denominator $q$ and preceding denominator $s$ at least $\varepsilon Q$. The excluded large clocks have total success expectation $O(\varepsilon A)+o(A)$ since a small denominator is the predecessor of at most one fraction and there are $O(\varepsilon Q^2)$ such fractions. At the absolute horizon, the number of heads of the full list therefore differs from this trimmed count with probability $O(\varepsilon)+o(1)$. At the rare horizon the event of any success is the union of the small-grid event and existence of a trimmed head, up to $O(\varepsilon A)+o(A)$: if there is any success there is a first success, hence a head. No bound on factorial moments of the omitted hits is needed.

## 2. Which tuples require a new estimate?

It suffices initially to take $0<\liminf G$ and $G\le100n$. Larger heights for the unmodified laws are covered by the [finite-height theorem](https://github.com/eliottcassidy2000/each-problem/commit/391b51c9fbaf4f2c1ab69458ee3945e3fd10f192). For a fixed $k$ use its speed sandwich, smoothing and rank classification with Fourier cutoff $n^{10}$, but increase the near-relation tolerance to $\tau=n^{24}/B$. This allows subsequent localization of each speed. The same elimination proof gives $O_k(Q^{2r}n^{O_k(1)})$ tuples of rank $r$: now $Q^2/B=O(n^3)$, and the tolerance grows only polynomially. Rank zero remains impossible.

On rank $r<k$, use only successes, dropping the head and goodness requirements **after** excluding pairs closer than $100/(Bn^2)$. As in §§2–3 of the finite-height theorem, a basis plus one dependent coordinate is compared to independent Haar columns or a mixture of translated single-relation kernels. The multiple-lift and two-permutation bounds are unchanged. For a comparison generator with just two nonzero coefficients $\pm1$, the only new danger, the phase distance $\|\pm t_i\pm t_j\|$ is at least $100/(Bn^2)$: differences by the head exclusion, sums by distance of the representatives from 0 and $1/2$. Thus the midpoint-order estimate in §3 there still gives exponential suppression. Its only use of the old height lower bound was precisely to give the drift interval this width. The additive error remains $O_k(e^{-n^2})$. Total contribution from these tuples is negligible, $o(A)$ at either scale. This leaves no polynomial loss to absorb on nearly coincident pairs: those pairs simply cannot both be good heads.

## 3. The local joint law on a full-rank tuple

Write $t_i$ for a retained time, $\ell_i$ for the distance back to its Farey predecessor, so $\ell_i=1/(q_i s_i)$. We prove that on full-rank tuples the probability of good heads is, uniformly for fixed $\varepsilon,k$,
$$
 p^k\left[\prod_{i=1}^k\left(1-\exp(-B n^3\ell_i/3)\right)+o(1)\right].
 \tag{1}
$$

First replace the current phase columns by independent Haar columns, **keeping the shared speeds for the drift**. Partition each speed range into $\lceil n^8\rceil$ consecutive bins of lengths differing by at most one. Conditional on bin choices the speeds are still independent uniforms in their respective bins. Use the multiplicative sandwich on each bin (translated and with the bin length replacing $B$). Its smoothing length per convolution factor is $\asymp B/n^{13}$, so at frequencies above $\tau$ the resulting Fourier bound is still $<e^{-3n^2}$. The rank-$k$ assumption therefore gives independent Haar phases up to phase perturbations $O(n^{-5})$ and additive $O_k(e^{-n^2})$, with $1+o(1)$ multiplicative factors as before. Replace the speeds in the predecessor displacements by bin midpoints; the errors are $O_\varepsilon(n^{-8} G/n^3)=O_\varepsilon(n^{-10})$. Equivalently, after averaging bin choices we can sample independent continuous speeds uniform on $[0,B]$, independent of the Haar columns and shared across them: couple within the same bins by rounding a continuous uniform to its ceiling. These comparisons apply to the intersection of all current successes with **any subset** of predecessor successes, by raising and lowering all clearance thresholds by $O(n^{-5})$. Subtract by inclusion-exclusion only after comparison. Bad current gaps in the comparison cost $o(p^k)$ by the same robust one-time estimate and independence.

For fixed current signings and prescribed cyclic orders, conditional on current clearance $d=1/n+O(n^{-5})$, the gap excesses are uniform on the simplex of total $S=1-md$. With probability $1-o(1)$ the signed sheet is unique modulo reversal and remains the only possible one at the predecessor by the robust conflicts of §1; the displacement is $O_\varepsilon(n^{-2})$. Dropping the exceptional fraction incurs $o(p^k)$ after summing over signings. Thus in the simplex calculation just test the **same signing and order** at the predecessor. Write $u_j$ for the signed displacement of label $j$ in cyclic order. A predecessor also satisfying clearance $d$ requires each excess to pay at least $(u_j-u_{j+1})_+$, cyclically. Its exact conditional probability on this signing and order, before the negligible exceptional-set adjustment, is
$$\left(1-\frac{\sum_j(u_j-u_{j+1})_+}{S}\right)_+^{m-1}.$$

Average the signings and orders. One can include both global reversals and divide by two in each column, since reversal does not change the sum of positive drops (half the cyclic variation). Thus in any *one* column the $u_j/(B\ell_i)$ are independent uniforms on $[-1,1]$. The mean positive difference is $1/3$, and the cyclic average tends to that constant in probability, by variance $O(1/m)$ from bounded one-dependence. This holds jointly for fixed $k$ by a union bound, not an independence assertion about the shared speeds. Given the signs, orders and speeds the gap simplices are independent. Since $S\sim1/n$, the displayed conditional probability is $\exp(-Bn^3\ell_i/3)+o_P(1)$, including when the exponent diverges (then use the exponential upper bound). The argument is uniform over the indicated $\ell_i$, by taking subsequences of the scaled exponent if needed. Boundedness gives the same error on averaging. The one-time sign-summed factor is $(1+o(1))p$ per column. This proves (1). For $G\to0$ the one-clock version follows directly by rounding and the tiny drift; see §5.

## 4. Summation over the Farey triangle

Adjacent Farey fractions have coprime denominators $q,s\le Q$ with $q+s>Q$, and gap $1/(qs)$. Conversely each ordered such pair occurs once on $[0,1]$, by solving the determinant-one equation for the numerators (the mediant is the first possible intervening denominator). Equivalently, the predecessor of $a/q$ is obtained by taking the largest $s\le Q$ with $as\equiv1\bmod q$. Reflection swaps the two denominators, and the summand is symmetric. Thus for the half-list the sum of the one-clock factors in (1), times $p$, is asymptotic for $\gamma>0$ to
$$\frac{3Q^2p}{\pi^2}
 \int_{\substack{\varepsilon\le u,v\le1\\u+v>1}}
       (1-e^{-\gamma/(3uv)})\,du\,dv .$$
Use coprime Riemann sums by Möbius inversion, with $1/2$ for reflection; endpoint pairs cost negligibly. At $\gamma=\infty$ interpret the integrand as 1. The count of full-rank tuples permits multiplying these sums: the deleted tuples number $O_k(Q^{2k-2} n^{O_k(1)})$ and their missing product weights are bounded by $p^k$ each.

Consequently at $Q=\lfloor cQ_*\rfloor$ all factorial moments of the trimmed good head count tend to powers of the displayed mean with $Q^2 p$ replaced by $c^2$. This proves Poisson convergence; now let $\varepsilon\downarrow0$ using §1. For $\gamma=\infty$ with $G\le100n$, the expected count of retained successes that are not heads tends to zero by (1) for $k=1$ and the one-time law. Removing the trimmings in probability proves the full count assertion. If $G$ straddles $100n$, combine with the earlier theorem by subsequences.

At $Q=\lfloor c\sqrt{P_n}Q_*\rfloor$ the first moment has the extra factor $P_n$ and the second factorial moment is $o(P_n)$ by §2 and (1). Bonferroni suffices. The $n$-grid intersection costs $O(P_n^2)$ by the residue comparison for modulus $\le nQ$, since $mnQ/B\to0$ for $\liminf G>0$. Add the $n$-grid and let $\varepsilon\downarrow0$.

## 5. Below the transition

If $G\to0$ but $B/(nQ)\to\infty$, conditioning on one retained time's residues has the elementary $1+o(1)$ relative accuracy. Every such time successful at $1/n+2G/(\varepsilon^2n^3)$ forces success at its predecessor by the speed bound. This strengthened probability remains $(1+o(1))p$: simplex slack changes by a relative $O_\varepsilon(G/n)$ before raising to the power $m-1$, and the interlacing argument is unchanged. Thus retained heads have expected number $o(A)$, enough by §1. The small grids use the same one-denominator comparison. Finally conditioning on distinct primitive inputs throughout costs $O(n^2/B+2^{-m})=o(P_n)$.

No claim about ordinary single-observer Lonely Runner follows. The transition is for the specified signed, mutual, randomly sampled problem.
