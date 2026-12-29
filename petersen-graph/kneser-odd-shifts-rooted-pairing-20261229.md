# Named pairing for all odd shifts on an even Kneser board

This independently verifies the [all-odd-shift Smith extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798521310687409) and gives a marked two-dimensional linking-form presentation when the constant edge vector does not split by itself. Let $n\ge4$ be even, $A$ the adjacency of $KG(n,2)$, $k$ odd, $m=n-1$, $D=\binom m2$, $w=k+n-3$, $z=k-\binom{n-2}2$, $h=k-1$. Work over $\mathbb Z_2$. For nonsingular shifts the linking pairing is the inverse bilinear form modulo integers. At singular shifts the presentation below still applies to the operator.

After eliminating the unit root block $kI$, the Schur operator on the nonroot edge lattice is
$$
T=hI+(h/k)B^\top B-(k+n-5)J/k
$$
for the actual unsigned incidence $B$. Let $V=B^\top W$ with $W$ the site sum-zero lattice. The dot product on $W$ is unimodular at 2 because $m$ is odd; its pushforward Gram is $(m-2)$ times the same form. Thus $V$ splits orthogonally and the operator on it is scalar $hw/k$. This gives the named high pairing $k(m-2)\langle w_1,w_2\rangle/(hw)$.

On $V^\perp$ every $Bx$ is constant equal to $(2\sum x/m)\mathbf1$. Put $v=\mathbf1$ on edges and $\beta=4h/(km)-(k+n-5)/k$. The operator is $hI+\beta vv^\top$, and its constant eigenvalue $L=h+\beta D$ is exactly $wz/k$. If $D$ is odd then $v$ splits by itself; the constant-line self-pairing is $D/L$, and the complement has the ambient form divided by $h$.

If $D$ is even, choose any named nonroot edge and let $f$ be its orthogonal projection to $V^\perp$. Then $\langle v,f\rangle=1$ and $\langle f,f\rangle=1-2/m=(m-2)/m=:b$: the part projected onto $V$ has norm $(2-4/m)/(m-2)=2/m$. The span of $(v,f)$ is unimodular, since its Gram determinant is $Db-1$ odd. It splits off orthogonally, and the remaining operator is scalar $h$. In this two-dimensional piece the Gram, operator, and linking form are explicitly
$$
\begin{pmatrix}D&1\\1&b\end{pmatrix},\qquad
\begin{pmatrix}L&\beta\\0&h\end{pmatrix},\qquad
\begin{pmatrix}D/L&1/L\\1/L&b/h-\beta/(hL)\end{pmatrix}.
$$
The last expression applies when $hL\ne0$. This gives pairings rather than only orders, without selecting a generator by an exponent that might coincide with another.

For the Smith cross-check, at even $D$ one has $n=2\bmod4$ and $\beta$ is exactly twice a unit, so the two entries have valuations $1$ and $v_2(hL)-1$, with the second free if $hL=0$. At odd $D$ they reduce to the scalar constant line and the elementary $h$-bank instead. The unit root pivots, high bank, and these low banks agree with direct elimination mod $2^{12}$ for all 84 cases at even $4\le n\le14$, odd $-7\le k\le19$, including singular shifts. This extends the [named shift-3 linking calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798521277813659) and the [first shifted family](https://github.com/eliottcassidy2000/each-problem/commit/f415dff00d46eb2d9e39adf648ba0ac6f4af6dac).

Archive analogues: [two-sided squeeze](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25545-L25553) separates the two mechanisms bounding a seam; [named phase-gap certificate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50101-L50109) retains the literal marked test; [coordinate resurrection schema](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71219-L71227) motivates keeping the second physical column when one cannot quotient the first by itself.
