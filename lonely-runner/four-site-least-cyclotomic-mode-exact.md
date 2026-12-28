# Exact least cyclotomic mode of every four-site cardinality class

This closes cardinality four in [the unit-flatness gap question](https://github.com/eliottcassidy2000/each-problem/commit/ae2485059605f903225977e5b0bfe8110dbd3bbd), where the interval and signed-binomial constructions have the same integral flatness but different real gaps.

For every prime $p\ge5$, let $\zeta=e^{2\pi i/p}$. The least value of $|\sum_{a\in O}\zeta^{ja}|^2$ over all four-subsets $O\subset\mathbb Z/p$ and $j\not\equiv0$ is
$$16\sin^2(\pi/(2p))\sin^2(3\pi/(2p))\sim 9\pi^4p^{-4}.$$
For $p\ge11$ every minimizing pair $(O,j)$ has $jO$ a translate of $\{0,s,t,s+t\}$, with $\{\,|p-2s_0|,|p-2t_0|\,\}=\{1,3\}$ for the representatives $s_0,t_0\in[1,p-1]$. In particular every minimizing *set* is affine-equivalent to $\{0,1,3,4\}$: up to signs the two steps have ratio 3. This is the least mode across sets, not a maximum of that mode or a physical runner bound.

## Proof
Absorb the frequency into the site set. If a pairing of the four sites has equal sums modulo p, the set is of the displayed parallelogram form. Its complex sum factors as $\zeta^u(1+\zeta^s)(1+\zeta^t)$. The steps are nonzero and distinct up to sign. The two odd distances from the halfway phase must therefore be distinct positive odd integers. Their smallest choices are 1 and 3 and these are simultaneously available.

Otherwise every pairing has unequal sums of exponents. Among any three of the unit points two have angular distance at most $2\pi/3$; pair these, so the pair resultant has modulus at least 1. The lines of the two pair resultants have angle modulo $\pi$ determined by $\pi(a+b-c-d)/p$, because the resultant for a pair is a real multiple of the exponential of its mean angle. Neither pair resultant vanishes as p is odd. Orthogonal projection perpendicular to the second line gives total modulus at least $\sin(\pi/p)$. For $p\ge11$ this strictly exceeds $4\sin(\pi/(2p))\sin(3\pi/(2p))$: putting $x=\pi/(2p)$, use $2\sin(3x)\le6x\le3\pi/11<\cos(\pi/22)\le\cos x$. So the nonproduct class is excluded, not just worse in a numerical sample.

For $p=5$, complementing a four-set leaves one unit point and the sum has modulus 1. For $p=7$ complement to three points. Their positive cyclic gaps sum to seven, with unordered lists $(1,1,5),(1,2,4),(1,3,3),(2,2,3)$. The squared modulus is three plus twice the sum of the corresponding cosines. Write $c_i=\cos(2\pi i/7)$. The minimum is $2c_2+c_3$: compared with $c_1+2c_3$, use $c_1+c_3=2c_2c_1>2c_2$; compared with the other two lists, use $c_1>c_2>c_3$. The minimizing list is the complement of the product example $\{0,2,3,5\}$.

## A boundary for larger fixed cardinality
For any fixed binary polynomial P with k terms, vanishing to order r at a primitive $\ell^a$th root forces $\ell^r\mid k$ by $\Phi_{\ell^a}(1)=\ell$. Hence the synchronized example at the half-phase has the maximal zero order among all fixed carriers vanishing at any prime-power-order phase when $k=2^r$. This does not give a lower gap bound for general moving supports or for composite non-prime-power phases; evaluation at 1 then loses the valuation.

Three archive lenses:
- [Pair-cylinder endpoint exception](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23714-L23724): a pair identity changes on a shared endpoint. Here the decisive exceptional pair register is equal summed exponents.
- [Lacunarity versus additive tightness](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56882-L56893): a spectrum's small mode comes from literal phase synchronization, not from a larger gap scale in the exponent list.
- [Alpha-two phase gap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64532-L64543): a coarse invariant admits two structurally different strata. The orthogonal projection gives an exact separating inequality here.