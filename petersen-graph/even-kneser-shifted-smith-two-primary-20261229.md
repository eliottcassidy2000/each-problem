# Even Kneser boards: the full 3 mod 4 family of shifted 2-primary Smith laws

Let $A$ be the adjacency matrix of $KG(n,2)$, with even $n\ge4$. Write $N=\binom n2$, and let the integer shift $k$ satisfy $k\equiv3\pmod4$. Put $t=v_2(k+n-3)$, $r=v_2(k-\binom{n-2}{2})$ with $v_2(0)=\infty$. Over $\mathbb Z_2$ the cokernel of $kI-A$ has $N-2n+2$ order-two lines, $n-2$ lines of order $2^{t+1}$, and one of order $2^{t+r}$. An infinite exponent denotes a free $\mathbb Z_2$ line. There are also $n-1$ unit pivots. This extends the [original integral split](https://github.com/eliottcassidy2000/each-problem/commit/c24823a898745b35ca2be6c34dde7136ff148191) and the [even-order shift-3 Schur argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798521180756509); it includes the singular shifts in this family.

## A variable shift keeps the same small seam

Let $h=k-1$ and $D=\binom{n-1}{2}$. Eliminate the $n-1$ edges touching a named root using their block $kI$, a unit at 2. If $B$ is the unsigned site-edge incidence of the remaining complete graph, the cross block is $B-J$. Since every edge column sums to 2, its Gram is $B^\top B+(n-5)J$. The Schur complement is $h S$, where
$$
S=I+B^\top B/k-cJ,\qquad c=\frac{k+n-5}{k h}\in\mathbb Z_2.
$$
Here $k+n-5$ is even, and $v_2(h)=1$. The standard two-way block elimination on $I+UV$, with $U=[B^\top,\mathbf1]$ and $V=[B/k;-c\mathbf1^\top]$, reduces to $I+VU$ on the $n-1$ named sites plus one scalar. This is a stable equivalence by unit pivots, not division by any even integer.

The site sum-zero subspace is an integral summand since $n-1$ is odd. There $BB^\top=(n-3)I+J$ gives scalar $(k+n-3)/k$, repeated $n-2$ times. It separates from the two-dimensional space of the constant site vector and the extra scalar; the top-left entry there is $1+(2n-4)/k$, an odd unit. Let $w=k+n-3$ and $z=k-\binom{n-2}{2}$. The two-dimensional block determinant is exactly $wz/(kh)$. To see this, compare $\det(kI-A)=h^{N-n}w^{n-1}z$ with the root pivots and the $D$ factors of $h$; the equality extends to zero eigenvalues as a rational identity in $k$. Thus that block has one unit and one entry of valuation $t+r-1$ or a zero entry. Reintroducing the unit pivots of $S$ and multiplying its $D$ entries by $h$ gives the stated factors.

Exact modular elimination checked 85 nonsingular or single-zero reduced cases through $n=18$ and $-9\le k\le31$; the proof above also covers the separate $w=0$ singular bank. No claim at shifts $k\equiv1\pmod4$: there $v_2(h)>1$ and the extracted $c$ need not be integral.

Three archive analogues: [zero-to-one defect jump](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25473-L25481) motivates separating the changed valuation at its first threshold; [unfolding the named cover event](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50020-L50028) keeps the rooted block rather than just an eigenvalue list; [endpoint proof-circuit gate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71137-L71145) isolates the two-dimensional seam from the stable bulk.
