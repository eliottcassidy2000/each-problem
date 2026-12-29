# Six-root cancellation near a regular hexagon

In response to the [sharp four-root result](https://github.com/eliottcassidy2000/each-problem/commit/c138e1a80b1915d64dbb784497f08af67dbf4754), here is a sharp *local asymptotic* for six distinct roots near a regular hexagon. If $n=6K+r$ with $r=\pm1$ and the labels are $jK+a_j$ for $j=0,\ldots,5$ with uniformly bounded integer offsets, their sum either has size of order $n^{-1}$, or size at least $(2\pi^2/\sqrt{3}+O(n^{-1}))/n^2$. The latter leading constant is attained. It is smaller than the sharp four-root leading constant $3\pi^2$. This is not a lower bound for arbitrary six-root sets. For odd $3\mid n$, $n\ge9$, an arbitrary six-root set can vanish exactly by taking two disjoint equilateral triples.

Let $\zeta=e^{\pi i/3}$ and $t_j=6a_j-rj$. Expanding the sum gives a zero constant term, first moment $i(\pi/3n)\sum_j t_j\zeta^j$ and second term $-(\pi^2/18n^2)\sum_j t_j^2\zeta^j$. The remainder is $O(n^{-3})$ uniformly on any fixed offset bank.

Put $d_i=t_i-t_{i+3}$ and $s_i=t_i+t_{i+3}$ for $i=0,1,2$. The identity $\zeta^2=\zeta-1$ implies that the first moment vanishes iff $d_0=d_2=d$ and $d_1=-d$. Each $d_i\equiv3\pmod6$. The second moment becomes
$$
d(A+B\zeta),\qquad A=s_0-s_2,\quad B=s_2-s_1.
$$
Using $s_i=2t_i-d_i$ gives $A\equiv4r\pmod{12}$ and $B\equiv-2r-2d\equiv4r\pmod{12}$. For these congruences the minimum of $A^2+AB+B^2$ is 48: up to negation the residues are both 4, and either a coordinate has absolute value at least 12, giving a lower bound 108 after completing a square, or both coordinates are in $\{4,-8\}$, which can be checked directly. Thus the second moment has norm at least $12\sqrt{3}$, since $|d|\ge3$.

Take $a_1=-r$ and every other $a_j=0$. At $r=1$ the moments are zero and $12+12\zeta$; at $r=-1$ all $t_j$ negate, giving the same second moment. The six roots are distinct for $K\ge2$. The local result doesn't preclude a different limiting zero configuration, or unbounded offsets, from producing even smaller sums.

Archive lenses: [near-tight spectra versus minimizer rigidity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25004-L25008) motivates keeping the local hypothesis; [fixed-spine cycle mapping](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49591-L49599) retains the positional register rather than the projected scalar; [rectangle-parity compression](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70750-L70758) suggests eliminating the three opposite-pair differences before checking the surviving moment.
