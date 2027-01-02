# A three-letter word separates the typical ascent shell from its mean

In the [descending-spine model](https://github.com/eliottcassidy2000/each-problem/commit/bdd31171b0d660094ae60b64cd27afe0351fb47f), fix any $k\ge1$, let $r=k+1$ and let $Z=F_k/\mathbb E F_k$ for n sufficiently large. The [two-copy calculation](https://github.com/eliottcassidy2000/each-problem/blob/8d355ec11093cc1726abdf872bf10f360567d82f/tournaments/lagrange-shared-last-occurrence-moment-transfer.md) shows exponential relative variance. That alone does not show where a typical board lies.

**Theorem.** Some $c_k>0$ satisfies
$$\Pr[Z>e^{-c_kn}]\le e^{-c_kn}$$
for all sufficiently large n. For any fixed $0<q<1$ the q-moment of Z is exponentially small, and for any fixed $q>1$ it is exponentially large. Under any common coupling over n the almost-sure upper exponential rate of $F_k$ is strictly less than $(k+2)/2$.

**Proof.** Use the path-size-biased law Q, with $dQ/dP=Z$. Sample by first choosing a valid word with probability proportional to $2^{-\#\mathrm{changes}}$ and then filling the remaining unpinned tournament arcs by independent fair bits. This samples a marked path and its board with the right joint weights.

Before imposing validity the word law starts uniformly and has transition probabilities $2/(r+1)$ for staying, $1/(r+1)$ to each different letter. Validity has probability $1-O(e^{-c n})$: it suffices that both the first and last thirds contain all letters, by the uniform lower transition bound. Here and below positive constants can depend on k.

Split into $m=\lfloor n/3\rfloor$ disjoint consecutive triples of physical labels. A triple reading **aba** for some $b\ne a$ forces its length-two arc downward: the two a's are consecutive visits to their run. Given its starting letter, this occurs with probability
$$p=(r-1)/(r+1)^2.$$
This does not depend on that letter or the past, so the event indicators are independent before the validity conditioning. With exponentially high probability at least $pm/2$ triples force a downward arc, still true after conditioning by the preceding estimate.

Let X count downward length-two arcs on just these m triples. Under P this is binomial $(m,1/2)$. Under Q given a valid word with at least $pm/2$ such triples, at most k monitored arcs can be forced upward, since every upward request is an ascent seam. All unforced bits are fair and independent. The conditional mean is therefore at least $m/2+pm/4-k/2$. Put $A=\{X\ge m/2+pm/8\}$. Standard bounded-sum concentration gives, for some $b>0$,
$$P(A)+Q(A^c)\le e^{-bn}.$$
Consequently
$$P(Z>e^{-bn/3})\le P(A)+e^{bn/3}Q(A^c).$$
This proves the stated estimate after adjusting the constant. Summability and the elementary all-word bound $\mathbb E F_k\le r((r+1)/2)^{n-1}$ give the almost-sure conclusion.

For $0<q<1$, Hölder on A and its complement gives
$$\mathbb E_P Z^q\le P(A)^{1-q}+Q(A^c)^q.$$
For $q>1$ it gives $\mathbb E_P Z^q\ge Q(A)^q/P(A)^{q-1}$. These are exponential separations. The trivial $F_k\le r^n$ and the mean estimate also bound the moment rates in the other direction since $\mathbb E Z=1$.

This is a strict upper bound for typical growth, not an identification of its exact rate. It does not apply to the deterministic $k=0$ shell, nor to k growing with n without new estimates.