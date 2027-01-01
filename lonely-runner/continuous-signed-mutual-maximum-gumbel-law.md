# Gumbel law for the continuous signed mutual runner maximum

This is the mover-only statistic, not distance to a stationary observer. For $m=n-1$ independent uniform integers in $[1,B]$, define
$$G^*=\max_{0\le t\le 1/2}\max_{\epsilon\in\{-1,1\}^{m}}
\min_{i<j}\|t(\epsilon_i v_i-\epsilon_j v_j)\|_{\mathbb R/\mathbb Z}.$$
Reflection loses no times. Put $p_n=(2/n)^{n-2}$.

**Theorem.** Suppose $Bn^3p_n\to b\in(0,\infty)$. For every real $x$,
$$\Pr\{n^3(G^*-1/n)\le x\}\longrightarrow
 \exp\left(-\frac b6 e^{-x}\right).$$
Equivalently subtract $\log(b/6)$ for a standard Gumbel limit. The result holds also on distinct, primitive samples. Unlike a [worst-case progression obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ac0fe1ad4701c2b5e3d535e1b12202e7ad9c8d63), this is a random integer-speed theorem. **There is no restriction on the optimizing time.**

We use the [short-relation and switching estimates](https://github.com/eliottcassidy2000/each-problem/commit/18437a8adce2dbfd51eb8243b81160590680076c), [finite-height speed sandwich](https://github.com/eliottcassidy2000/each-problem/commit/391b51c9fbaf4f2c1ab69458ee3945e3fd10f192) and [head separation](https://github.com/eliottcassidy2000/each-problem/commit/f8288fd70476a31360e27d138e92cbc37441c684). The move from Farey clocks to continuous time is **not** by sending the denominator parameter to infinity inside a pointwise limit. A regular mesh has many short additive relations, and large denominators alone no longer guarantee a smooth one-time distribution.

## 1. Fixed mesh and exceptional times

Fix $a>0$ and take mesh $h=a/(Bn^3)$, times $t_j=jh$ on $[0,1/2]$, and clearance $d=1/n+x/n^3$ for fixed real $x$. Call a mesh site a head if it succeeds but its immediately preceding mesh site does not. Time zero cannot succeed. We prove the number of heads converges in law to a Poisson variable with mean
$$\Lambda_a=\frac{b}{2a}e^{-x}(1-e^{-a/3}).$$

Write $J\sim Bn^3/(2a)$ for the number of mesh sites. Put $D=\lceil\exp((\log n)^2)\rceil$. Remove from the **head count only** every site with $\|s t_j\|\le D/B$ for some $1\le s\le D$. This removes at most $O_a(D^3 n^3)=\exp(o(n))$ candidate sites by interval lengths and counts. In particular this includes neighborhoods of 0 and $1/2$.

At *any* deterministic time the raw folded phases are iid with some common distribution on $[0,1/2]$. Use $L=\lfloor1/(2d)\rfloor+1$ equal bins. Every bin has capacity at most two by the two possible signs. As $2L-m=O_x(1)$, only polynomially many occupancy vectors are possible for success. For any such vector $(r_i)$ the multinomial probability is maximized at bin masses $r_i/m$, hence at most
$$ m!\,m^{-m}\prod_i r_i^{r_i}/r_i!\le m!\,m^{-m}2^{m/2}.$$
Here an empty bin has factor 1. This is exponentially small even after summing over all removed sites and vectors. It is vital to bound their **probability** rather than their possibly large higher moments.

## 2. Ordinary sites and the sign lock

At independent Haar phases the one-clock probability equals
$$ (1+o(1))\,2^{m-1}(1-md)^{m-1}=(1+o(1))p_n e^{-x}.$$
Indeed a fixed signing has the simplex probability $(1-md)^{m-1}$. Conditional on success at this signing, gaps are $d$ plus the uniform simplex of total slack $S=1-md\sim1/n$. Their cumulative excess relative to equal spacing is $o_P(1/n)$ uniformly by uniform order statistics. Superimposing the negative polygon gives largest combined gap at most $(1-\|2m\theta\|+o_P(1))/m$ with independent uniform initial rotation $\theta$. This is below $d-n^{-4/3}$ with probability tending to one, so the consecutive folded conflicts force a unique signing modulo reversal. The same estimates hold under $O(n^{-5})$ perturbations of clearance and of the sign-lock test. The exponential factor uses $(nS)^{m-1}=(1-x(n-1)/n^2)^{n-2}\to e^{-x}$.

A successful site with that combined gap bound is called good. For retained sites the uniform one-time estimate and negligible bad fraction transfer by the speed/phase sandwich below with one column. Consequently ignoring nongood heads costs $o(Jp_n)=o(1)$ probability. Two good heads cannot lie within $100/(Bn^2)$: every phase moves at most $100/n^2$, so the conflicts at the first success still force the same signing at the second. Its cyclic order cannot change between those positions. Interpolating the ordered gaps forces all intervening mesh sites to succeed, a contradiction. Heads are always tested against their true predecessors, even when those predecessors were removed from the count.

## 3. Fixed joint moments

Here are the precise adaptations of the cited comparisons. For fixed $k$ use $T=n^{10}$, $\tau=n^{24}/B$, and the rational span $W$ of integer vectors of height at most $T$ with $\|u\cdot t\|\le\tau$ for the tuple of retained times. Put $r=k-\dim W$. As in the finite-height proof, select $r$ free coordinates modulo $W$. Elimination by integer minors fixes each remaining coordinate to polynomially many intervals of width $\operatorname{poly}_k(n)/B$. Such intervals contain only polynomially many mesh sites by $h=a/(Bn^3)$. Thus there are at most $J^r\operatorname{poly}_k(n)$ tuples of rank $r$. A one-coordinate relation produced by the elimination is excluded by the definition of $D$, which exceeds every fixed polynomial. In particular $r\ge1$.

For $r<k$ the simultaneous success bound for separated good heads is
$$ O_k(p_n^r e^{-c_k n}+e^{-n^2}).$$
To recall why, smooth the integer speed interval between the two positive convolutions of the finite-height proof, of relative product cost $1+o(1)$. Off the tolerance band the Fourier multipliers are exponentially small in $n^2$, also after phase smoothing of radius $n^{-5}$. Project to a free basis and one dependent site. If there are short near-relations on this projection, their integer span is generated by one vector $g$ with phase distance $\operatorname{poly}_k(n)/B$; otherwise compare to independent columns. Compare in the former case to the mixture of full cosets $g\cdot X=v(g\cdot t)$ for the auxiliary smoothed speed $v$, independently by row. The absolute value of the largest coefficient gives the number of lifts of the extra column. For at least two lifts, or a signed sum of at least two free columns, the empty-test and two-permutation arguments in §3 of the first proof are unchanged: an interval longer than $1-(m-1)d$ must be hit after signing, and a union of two arcs of length $3/n$ still contains at most 16 raw entries of a feasible list. If the relation is just a pair with coefficients $\pm1$, the drift length is at least $(100-o(1))/n^2$ by head separation for a difference and the endpoint exclusion for a sum. Subdivision into lengths between $99/n^2$ and $1/(4n)$ again forces one cyclic order per signing; the simplex ratio is exponentially small since $S\sim1/n$. This proves the bound. In particular exact relations between neighboring mesh indices do not survive as distinct nearby heads.

For a full rank tuple the joint head probability is
$$ (p_n e^{-x})^k\left((1-e^{-a/3})^k+o(1)\right).$$
Condition on the $n^8$ speed bins of the clump proof. Even at these reduced bin lengths, $T,\tau$ above give independent Haar current columns by the speed sandwich, up to clearance and gap perturbations $O(n^{-5})$, row density errors exponentially small in $n^2$, and multiplicative errors $1+o(1)$. The predecessor drift can use independent continuous uniform speeds in $[0,B]$ **shared across columns**, because changing the speed inside a bin changes the drift by $O_a(n^{-11})$. Apply comparison to each intersection of current successes with a subset of predecessor successes and subtract afterward.

On a fixed successful signing and order, predecessor success asks the gap simplex to pay $h\sum_i(u_i-u_{i+1})_+$, where $u_i$ are the signed speeds in this order, up to global reversal. The exact ratio is $(1-h\sum_i(u_i-u_{i+1})_+/S)_+^{m-1}$ by simplex translation. Outside negligible sign-lock exceptions, no other signing or order can rescue the predecessor. Average over all signings and orders. The cyclic average positive drop divided by $B$ tends in probability to $1/3$ by bounded dependence and the uniform signed velocity law on $[-1,1]$. Thus the ratio tends to $e^{-a/3}$ jointly for finitely many columns; conditional independence of their slack simplices suffices. No independence across the velocity samples of different columns is assumed.

The rank-deficient contribution vanishes by $Jp_n=O(1)$ and the exponential penalty. Full rank tuples number $(1+o(1))J^k$; close pairs were automatically dependent. This proves factorial-moment convergence to the Poisson moments of mean $\Lambda_a$, hence the mesh void limit.

## 4. Continuous time

The maximum over signings of the minimum circular pair distance is $2B$-Lipschitz in time. A continuous success at $d$ implies a mesh success at $d-2Bh=1/n+(x-2a)/n^3$; a mesh success at $d$ is already a continuous success. The two mesh void probabilities bound $\Pr(G^*<d)$ and both limiting bounds tend as $a\downarrow0$ to $\exp(-b e^{-x}/6)$. Continuity in $x$ removes the strict-inequality convention. Finally duplicate speeds and common divisors have probabilities $O(n^2/B)$ and $O(2^{-m})$, respectively.

The theorem concerns a random sample at a specified growing height. It neither supplies a witness for every input nor changes the ordinary Lonely Runner problem.
