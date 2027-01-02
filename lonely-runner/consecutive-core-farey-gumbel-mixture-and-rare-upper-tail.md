# Fast phases over a consecutive core: an explicit Farey mixture and a rare tail

Extend the [sparse-core Gumbel clock](https://github.com/eliottcassidy2000/each-problem/commit/7eb4354b04afd02399a126a371208ae245ffeb73) using the actual empty-start length, not the number of sites. The slow geometry is the [Farey cell method](https://github.com/eliottcassidy2000/each-problem/commit/f0ad0f591bf5e629f04f8c77facdc986107447f5). This concerns the **largest circular gap**, not the clearance from a fixed observer.

Take uniform $t$ on the circle and the points
$$
 0,t,\ldots,(q-1)t,\quad Nt,N^2t,\ldots,N^kt\pmod1,
$$
where $q\ge2$ and $N$ are integers, $k\to\infty$ and $kq/N\to0$. Let $M$ be the largest gap. Set $c_k=q\log k/k$, $z=e^{-y}$ for fixed real $y$.

* If $c_k\to0$, the CDF of $kM-\log k$ tends to $\exp(-z)$.
* If $c_k\to c\in(0,\infty)$ it tends pointwise to $\mathbb E\exp(-z A_c)$ with the explicit three-variable law below. For $c>1$ this is a distribution on the **extended** line, with positive mass escaping to minus infinity.
* If $c_k\to\infty$, the upper tail has a nonzero first-order asymptotic:
$$
 \boxed{\displaystyle
 c_k\,\Pr(kM-\log k>y)\longrightarrow
 \frac{12}{\pi^2}\left(\frac12-\frac{z-1+e^{-z}}{z^2}\right).}
$$
There is no $q=o(k)$ condition in the last statement. The physical coupling assumption on $N$ is retained.

## 1. A uniform estimate conditional on any core

First replace the $k$ fast phases by independent uniform points, independent of a fixed finite nonempty core. For its circular gaps $g_i$, put
$$
 x=(\log k+y)/k,\qquad a=\sum_i(g_i-x)_+ .
$$
This is the length of the set of starts with an empty clockwise open $x$-arc relative to the core alone. If $M_*$ denotes the new maximum, then uniformly in the core, for $y$ in any fixed compact interval,
$$
 \Pr(M_*>x\mid\mathrm{core})=
 1-\exp(-za)+O\!\left(\frac1{\log k}\right)
 {\bf1}_{\{\max g_i>x\}}. \tag{1}
$$
The support multiplier on the error matters. Adding points cannot increase a maximum, so no error exists outside that event.

For the proof, count fast starts with a free clockwise arc of length $x$. The $j$th falling factorial moment is
$$
 (k)_j (1-jx)^{k-j} V_j
$$
when $jx<1$, with $V_j$ the volume of $j$ ordered admissible starts mutually separated by at least $x$. End ties at a random fast point have probability zero. Excluding close pairs gives $0\le a^j-V_j\le j(j-1)x$. For $1\le j\le\lceil\log k\rceil+1$, Taylor expansion of the logarithm gives
$$
 (k)_j(1-jx)^{k-j}
 =z^j(1+O(j^2\log^2 k/k)).
$$
Bonferroni at two successive orders around $\log k$ now gives fast-start void probability $\exp(-za)+O(\log^2 k/k)$: after division by $j!$ the errors sum absolutely and the exponential series tail is smaller. A long gap can also start at the core, but only at the left endpoint of a core gap **strictly longer** than $x$. There are at most $1/x$ such starts, each surviving with probability $(1-x)^k$. This gives (1), independent of the core size.

## 2. The critical law

Let $(X,Y)$ have density $6/(\pi^2 XY)$ on $0<X,Y<1$, $X+Y>1$, and take $U$ independent uniform on $[0,1]$. Write $D=U/Y$, $E=(1-U)/X$. Then
$$
 A_c=(1-X)(D-c)_++(1-Y)(E-c)_++(X+Y-1)(D+E-c)_+ .
$$

Indeed, partition the time line by the Farey sequence of order $q-1$. An adjacent pair $a_0/u<b_0/v$ has determinant one, denominators at most $q-1$, and $u+v\ge q$. Each ordered coprime pair satisfying those bounds occurs exactly once: solve $ub_0-va_0=1$ with $0\le a_0<u$, and any intermediate reduced fraction has denominator at least $u+v$. The cell has probability $1/(uv)$, and its fractional coordinate $U$ is uniform. At an interior time put $d=ut-a_0=U/v$, $e=b_0-vt=(1-U)/u$. The gap list is

|length|multiplicity|
|---|---:|
|$d$|$q-u$|
|$e$|$q-v$|
|$d+e$|$u+v-q$|

For index $i=0,\ldots,q-1$, map to $i+u$ if $i<q-u$, to $i-v$ if $i\ge v$, and to $i+u-v$ otherwise. These images partition the indices and their clockwise steps have the listed lengths, summing to $vd+ue=1$. Each permutation cycle winds at least once, so this is the successor order. Thus the exact finite $a$ is the displayed formula with $(X,Y)=(u/q,v/q)$ and $c=qx$.

The weighted coprime Riemann sums converge to the claimed density. Away from the two axes this follows by Möbius inversion (the divisibility-$j$ subgrid has limiting density $j^{-2}$ and the tails are bounded by a constant times $\sum_{j>J}j^{-2}$). The mass with $u<\eta q$ is at most $\eta/(1-\eta)$ since there are at most $u$ choices of $v$, and similarly at the other axis. This also proves normalization. Equation (1) gives the critical limit. For $c>1$, near $X=Y=1$ all three scaled lengths are below $c$ on a set of positive probability, so $\Pr(A_c=0)>0$. There is also positive probability of nonzero slack near an axis. For $c\le1$ the third length exceeds 1 almost surely, so no atom is lost. For the sparse limit just use $1-qx\le a\le1$.

## 3. A rare-event law without exchanging the two limits

Now $C=qx\to\infty$, $R=1/x\to\infty$. An exceedance requires $\min(u,v)<R$ since the longest possible gap is bounded by $d+e\le1/\min(u,v)$. These two corner strips are disjoint eventually. By reflection consider $u<R$ and $q-u\le v<q$. There are exactly $\phi(u)$ possible $v$ there. Uniformly in this strip $d\le1/v<x$ and
$$
 a=(q-v)(e-x)_++(u+v-q)(e+d-x)_+
   =(1-U-ux)_++O(u/q).
$$
Also $1/(uv)=(1+O(1/C))/(uq)$. Thus integrating (1) over both strips gives
$$
 C\Pr(M_*>x)=
 2x\sum_{u<R}\frac{\phi(u)}u F_z(ux)
 +O(1/C+1/\log k),
 \qquad
 F_z(s)=\int_0^{1-s}(1-e^{-zw})\,dw .
$$
The error stays small **after multiplication by $C$** because the strips have total mass $O(1/C)$. By $\phi(u)/u=\sum_{j\mid u}\mu(j)/j$, summation to $R$ gives $6R/\pi^2+O(\log(2R))$. Partial summation now yields
$$
 \frac{12}{\pi^2}\int_0^1(1-w)(1-e^{-zw})\,dw
$$
with additional error $O(x\log(2/x))$. This is the stated answer since $C/c_k\to1$. In particular, the rare configurations are controlled by the shorter Farey denominator, not by a generic independent slow clock.

## 4. Literal fast powers

Use the [digit coupling](https://github.com/eliottcassidy2000/each-problem/commit/7eb4354b04afd02399a126a371208ae245ffeb73): keep the first base-$N$ digit of each of $t,Nt,\dots,N^kt$ and give each an independent uniform tail. The new variables are independent uniform. The slow bank is formed from the **one** new slow variable. Matched points move at most $q/N$, so trimming both ends of any empty arc gives $|M-M_*|\le2q/N$. Sandwich at $y\pm2kq/N$. The limits above are continuous in finite $y$, and monotonicity permits the same sandwich after multiplying the tail by $c_k$. No independence claim is made for the original physical phases.

**Finite check.** For $2\le q\le52$, in each order-$(q-1)$ Farey cell, the three fractional positions $1/5,2/5,4/5$ gave 42,777 exact rational comparisons of the gap multiset against sorted phases, all agreeing. This checks the finite dictionary, not the asymptotic argument.
