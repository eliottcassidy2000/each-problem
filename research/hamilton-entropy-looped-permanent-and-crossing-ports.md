# Hamilton entropy to additive O(n) from a doubly stochastic matrix

For a tournament T put $B=I+A(T)$ with its ordinary zero-one adjacency matrix. Optimize over doubly stochastic matrices X supported on B:
$$
 \Phi(T)=\max_X \sum_{ij}-x_{ij}\log x_{ij},\quad 0\log0=0.
$$
**Uniform estimate.** For every tournament, even reducible ones,
$$
 \Phi(T)-n(1+\log4)\le\log H(T)
 \le\Phi(T)+\lfloor n/3\rfloor\log2 .
$$
Thus one concave maximization on the actual directed support captures the entire $n\log n$ scale. This is not an exact decoder of integer counts.

## 1. Encoding arbitrary cycle covers by paths

The permanent of B counts all packs of directed cycles (uncovered sites are loops). By the [odd-cycle collection formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-002-ocf.md),
$$
 H(T)\le 2^{\lfloor n/3\rfloor}\operatorname{per}(B).
$$
In the other direction,
$$
 \operatorname{per}(B)\le 4^n H(T).
$$
Here the directed cycle lengths can be **even**, and preserving all named cycle memberships is essential.

Insert one cycle at a time in a directed path, opening the cycle at an appropriate edge. Singletons use ordinary insertion. A cycle can be prepended if one of its vertices beats the first path vertex; rotate it so that vertex is last. Otherwise the first path vertex dominates the cycle. Scan to the first path vertex beaten by some cycle vertex. If none, append the cycle. Otherwise the preceding path vertex dominates the entire cycle and we may insert the rotated cycle just before the first beaten vertex. Choose all ties deterministically, and start the first cycle at its smallest label.

Mark each vertex of the final list by two bits: is it first in its own block, is it last? An insertion adds a consecutive block without disturbing earlier relative orders. Hence two block spans are disjoint or nested and no inner block spans an occurrence of its parent. A stack recovers each block: open before recording the current site when the first bit is set, append to the top block, close after recording when the second bit is set. Closing the list cyclically recovers its directed cycle, or its loop. This injects full covers into Hamilton paths with at most four tags per site.

## 2. From the permanent to the entropy optimum

Remove support entries lying on no perfect matching. This leaves the permanent and the feasible set unchanged by the doubly stochastic decomposition theorem. Equivalently, a positive support has a perfect matching by Hall; subtract the smallest weight on the matching and rescale, iterating to decompose. The optimizer is positive on every surviving entry, since mixing in the average of the matching matrices gains order $t\log(1/t)$ at a zero and loses only $O(t)$ elsewhere. The derivative annihilates all zero-row-and-column-sum perturbations on this support. Thus $\log x_{ij}=u_i+v_j$ on it by linear algebra. Every allowed permutation product in X equals $\exp(\sum u_i+\sum v_j)=\exp(-\Phi(T))$. Therefore
$$
 \operatorname{per}(B)=\exp(\Phi(T))\operatorname{per}(X).
$$
The last permanent lies in $[n!/n^n,1]$ by the van der Waerden permanent theorem (also the diagonal case of [Gurvits's mixed discriminant bound](https://arxiv.org/abs/math/0406420)) and the row-sum bound. Since $n!/n^n\ge e^{-n}$, both advertised estimates follow.

## 3. The residual for a marked giant

For any nonempty induced block C the quantity $\Phi(T)-\Phi(C)$ is nonnegative by extending the optimizer with loops. It differs from $\log H(T)-\log H(C)$ by at most $n(1+\log4+(\log2)/3)$. No boundary independence is assumed. If $|C|/n\to\alpha>0$ and $\log H(C)/\log(|C|!)\to1$, then
$$
 \frac{\log H(T)}{\log(n!)}-\alpha
 =\frac{\Phi(T)-\Phi(C)}{n\log n}+o(1).
$$
This answers the exterior-entropy question for the [joint feedback region](https://github.com/eliottcassidy2000/each-problem/blob/da23598544fb91891d0e36d51ae9da72507b08eb/research/sharp-hamilton-entropy-versus-feedback-region.md). The right side retains the cost of *both* directed crossing interfaces through the common row and column sums. It is not a statistic of the induced exterior alone. In particular it detects whether a full-entropy block contributes all the leading entropy even when an edit-distance estimate does not.

## 4. A sharp simpler budget when only the number of crossing mistakes is known

Fix an order making C contiguous. Count F backward arcs **not internal** to C, and write $m=|C|$, $f=\min(F,n-1)$. Then
$$
 H(T)\le m!\binom{m+f}{f}(f+1)^{n-m}.
$$
Split each path after every such descent it uses and pad empty runs on the right to obtain $f+1$ runs. Each run is increasing on the quotient order with C collapsed: it has an increasing left exterior, one possibly empty C segment and an increasing right exterior. Record the run of each exterior site, the permutation of C, and its weak composition into run lengths. This recovers the full path. If $\log(F+1)/\log n\to\gamma\le1$ and $m/n\to\alpha$, then $\limsup D_H\le\alpha+(1-\alpha)\gamma$.

Even when **every** backward arc counted is a crossing arc this envelope is sharp for fixed $0<\alpha<1$ and $1\le F=o(n)$. Order a transitive exterior consisting of $a_1,\ldots,a_F$ followed by a bulk of $n-m-F$ sites, then a rich core $C_0$ of size $m-F$, then a transitive list $b_1,\ldots,b_F$. Mark $C=C_0\cup\{b_i\}$. Orient all inter-block arcs forward except $b_i\to a_i$. The tournament is strong: every site can reach $a_1$ through the return arcs and the nonempty core, and $a_1$ reaches all sites. The minimum F over orders keeping C contiguous is exact: each $a_i$ on the left pays its return arc and on the right pays at least one arc into $C_0$.

Independently assign the exterior bulk to $F+1$ increasing runs, insert the pairs $b_i,a_i$ in any order between runs, then append a Hamilton path of $C_0$. Even consecutive pairs join since $a_i\to b_j$ for $i\ne j$. This gives
$$
 H(T)\ge F!\,(F+1)^{n-m-F} H(C_0).
$$
Choose $H(C_0)\ge(m-F)!/2^{m-F-1}$ by averaging over fair tournaments. The displayed upper and lower bounds agree on the $n\log n$ scale. The rich core may also be chosen with asymptotically maximal feedback density by the argument in the linked joint-region proof. Thus a sparse matching of crossing arcs alone realizes the full stated interval of exterior entropies while the induced exterior stays transitive.
