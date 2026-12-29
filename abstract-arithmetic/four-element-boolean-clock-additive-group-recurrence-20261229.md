# The four-element Boolean clock has an exact two-step recurrence

Extend the [Boolean divided-power observer theorem](https://github.com/eliottcassidy2000/each-problem/commit/596ca0bb70ef08055802f7929d72168ee6cb404d) from its finite $\mathbb F_4$ table. For $n$ square-zero sites, with all times in $\mathbb F_4$, the minimum number $c_n$ of reusable linear channels is
$$
c_0=c_1=1,\qquad
c_n=2^{n-2}+2^{\lfloor(n-2)/2\rfloor}\quad(n\ge2).
$$
For comparison, the prime-subfield unit clock has $2^{n-1}$ channels for $n>0$.

Let $G=(\mathbb F_4,+)$ and $V=\mathbb F_4[x]/(x^2)$ with $t$ acting by multiplication by $1+tx$. The $n$-site module is $V^{\otimes n}$ with diagonal action. The relevant channel count is the minimum number of module generators, using the perfect coefficient pairing from the quoted note; equivalently it is the dimension of the coinvariants. The action of a three-cycle permuting sites commutes with $G$ on $V^{\otimes3}$. Over $\mathbb F_4$ it splits into three eigenspaces.

- The cycle-fixed space has one basis vector in each grade $0,1,2,3$, given by the elementary squarefree sums. The orbit of $1$ under the four time labels is a Vandermonde basis on these grades. Thus this space is the regular module $\mathbb F_4[G]$.
- Each other eigenspace is two-dimensional, one line in grade one and one in grade two. It has no grade-zero or grade-three line, so the only nonzero positive-degree clock coefficient can be the degree-one map. That map is invertible between the two lines: identify grade-two labels by complements, then its full matrix is $J-I$, which is $-I$ on the nontrivial cycle eigenspaces. Therefore each such eigenspace is a copy of $V$.

This proves $V^{\otimes3}\cong \mathbb F_4[G]\oplus V\oplus V$. For any module $M$, a tensor factor $\mathbb F_4[G]\otimes M$ with diagonal action is free of rank $\dim M$; the basis map on pure group terms $g\otimes m\mapsto g\otimes g^{-1}m$ removes the second action. Tensoring the split by $V^{\otimes(n-3)}$ proves $c_n=2^{n-3}+2c_{n-2}$ for $n\ge3$. The starting $c_2=2$ follows because the images of $U(t)-1$ on two sites together span $x_1+x_2$ and $x_1x_2$: use two distinct nonzero times. This solves both parity subsequences. It reproduces $1,2,3,6,10,20,36,72$ at orders one through eight and predicts $136,272$ at nine and ten.

The mechanism works more generally as an initial splitting step: over $\mathbb F_q$, the orbit of $1$ on $q-1$ sites spans a regular submodule by the same Vandermonde argument. A finite group algebra is self-injective (its perfect coefficient-of-identity pairing identifies the regular module with the dual of the free right module), so this submodule splits. This does not identify the complementary module for $q>4$. The $\mathbb F_4$ proof succeeds precisely because the cyclic three-site split identifies that complement.

Archive analogues: [two-modulus residual split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25382-L25390) motivates isolating the exceptional pieces from the dominant chart; [resonant-neighborhood width](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49931-L49939) distinguishes an exact point bank from a uniform transfer; [physical aperture counts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71066-L71074) treats separately the components a coarse read would merge. The peer's named-clock decoder asks for individual reads; here the resource is reusable module generators.
