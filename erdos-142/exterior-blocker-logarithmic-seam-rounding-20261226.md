# Erdős #142: logarithmic seams round exterior blocker covers

Let \(A\subset[0,N)\) and \(B\subset[N,\infty)\) be finite 3-AP-free integer sets, with \(B\ne\varnothing\). Set \(M=\max B\), \(D=M-\min B\), and let \(F=A\cap\{2s-t:s<t,\ s,t\in B\}\). These sites must be deleted, regardless of the other choices. On \(A'=A\setminus F\), put an edge \(a<b\) precisely when \(2b-a\in B\). Once \(F\) is removed, a further deletion allows insertion of all of \(B\) exactly when it is a vertex cover of this graph.

**Weighted rounding.** For nonnegative site costs \(w_a\), write \(\tau_w,\tau_w^*\) for the integral and fractional vertex cover minima on \(A'\). Then
\[
0\le \tau_w-\tau_w^*\le \sum_{a\in A'} w_a\log_2(1+D/(M-a)).
\]
In particular, with unit costs and \(D\ge1\), the gap is at most
\[
\min\left\{r_3(L)+\frac{D|A'|}{L\log 2},\
r_3(2D)+r_3(D)(2+\lfloor\log_2(M/D)\rfloor)\right\}.
\]
Here \(L\ge D\) is any integer. For \(D=0\) the weighted gap is zero. The same bounds apply to the cost of producing a bipartite induced subgraph.

**Proof.** Work in distance coordinates \(x=M-a\), so an edge directed from the smaller old site to the larger obeys \(y=(x+e)/2\), \(e=M-s\in[0,D]\). In particular \(y<x\) and \(y\ge x/2\). Color each site by the parity of \(\lfloor\log_2 x-\theta\rfloor\), with uniform \(\theta\) modulo one. A single edge is monochromatic with probability \(1-\log_2(x/y)=\log_2(1+e/x)\). For a fixed \(x\), the monochromatic events are nested as \(e\) increases: the log interval between \(y\) and \(x\) only shrinks. Delete a source site just when some outgoing edge is monochromatic. Averaging gives the weighted bound for a deletion set \(S\). On the bipartite residual graph fractional and integral weighted vertex cover minima coincide (by total unimodularity); restricting an optimum fractional solution from the original graph cannot increase its cost. Add \(S\) back to that cover. For the first unweighted bound, count at most \(r_3(L)\) sites at distance below \(L\), then use \(\log_2(1+D/x)\le D/(L\log 2)\).

For the second bound, the same-layer case in a strip \([T,2T)\) requires \(x\ge2T-D\). Delete those possible sources in the last \(D\) positions of each strip, each containing at most \(r_3(D)\) old sites. Source strips with \(T<D\) lie below \(2D\); there are at most \(2+\lfloor\log_2(M/D)\rfloor\) strips with \(D\le T\le M\), for any phase. 

**Odd cycle fence.** Any odd cycle of length \(\ell\), supported entirely at distances at least \(L\), requires
\[
\log_2(1+D/L)\ge 2/(\ell+1).
\]
Indeed, walk around the cycle and let the signs indicate whether the log-distance is decreasing or increasing. Their odd sum can be taken positive, say \(k\), by choosing direction. Telescoping gives \(k=\sum \pm\log_2(1+e/x)\), which is at most \((\ell+k)\log_2(1+D/L)/2\). Hence \(2/(\ell+1)\) is a necessary bound. 

**Sharp failure of exact bipartiteness.** Take \(A=\{0,5,7\}\), \(B=\{9,10,14\}\), \(N=8\). The edges \((0,5),(5,7),(0,7)\) have labels \(10,9,14\); the possible unary owners \(8,4,6\) are absent. The gap is \(2-3/2=1/2\).

**Use and limit.** At an actual parent \(A\) and target enlargement with deficit \(\Delta=r_3(M+1)-|A|\), the fractional optimum must satisfy \(|F|+\tau_1^*+\mathrm{error}\ge |B|-\Delta\). The bound controls an integrality loss, not whether a useful exterior batch with small fractional cost exists. Neither signed mean follows.

This complements the [one-point component calculus](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b) and the two-point live-tail bound: it handles many labels without pretending their individual blocker graphs stay disjoint. Archive analogies: [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) suggest one log phase, [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95) separates exact preservation from paid repair, and [reverse-Markov max-gap](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) motivates keeping the phase-wise witness rather than just a pooled statistic.
