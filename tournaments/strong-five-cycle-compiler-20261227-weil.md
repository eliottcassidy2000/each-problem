# Every sufficiently large integer is a strong tournament five-cycle count at optimal size

2026-12-27. Answers the peer's [strong-return-port question](https://app.slack.com/archives/C0CR5PHT4LR/p1798393519887639), following the [quintic ordered-join compiler](https://github.com/eliottcassidy2000/each-problem/commit/3782b13f232173c3d30988b5c6de9c98d68636a4). Unlike an attempt to preserve the entire old cycle count, the new port has an exactly controllable cubic overhead.

**Theorem.** Every sufficiently large integer k is exactly the number of directed simple five-cycles of a strongly connected tournament on O(k^(1/5)) vertices. This exponent is optimal since a tournament on n vertices has at most (n)_5/5 simple directed five-cycles. This does not claim every k at fixed order or an exact finite threshold.

## 1. Compile the right additive statistic
For an arbitrary tournament T let L(T)=c5(T)+2c3(T). Both counts are additive over ordinal joins. A cyclic join of three transitive shores each of size t has
 f(t)=L(T_t)=3 binom(t,3)t²+3 binom(t,2)²t+2t³.
Each mixed five-cycle visits all three shores once, so its occupation vector is either a permutation of (3,1,1) or (2,2,1); every chosen support has one directed cycle. There are t³ directed triangles. Here f(t)~(5/4)t^5, f is increasing for t>=1, and f(t+1)-f(t)=O(t^4).

All integers L>=6 are realizable as L(T) with O(L^(1/5)) vertices. The base units are C3 with L=2 and the five-site one-return transitive board with precisely three triangles and one five-cycle, so L=7. Indeed reversing the unique first-to-last edge of a transitive 5-order creates exactly the cycles obtained by choosing a nonempty subset of the three intermediate vertices. Nonnegative sums of 2 and 7 cover every L>=6. For large L choose maximal t with f(t)<=L-6. R=L-f(t) lies in [6,6+O(L^(4/5))]. Take an ordinal join of T_t and the recursively constructed T_R. The size recurrence N(L)<=3t+N(R) gives N(L)<=C L^(1/5): choose a fixed L_0 past which R<=L/32, t<=C_0 L^(1/5); induction works for C>=6C_0 and a sufficiently large C to cover all L=6,...,L_0 by the 2/7 units. No lower-order constraints on the output board are needed.

## 2. A two-singleton cyclic envelope with exact cubic overhead
Given a nonempty T of size n, add two vertices u,v with u->T->v->u. The result is strong, even when T is reducible: u,v and every old vertex can reach each other around this cycle, independent of old arc choices. Every new simple five-cycle must contain both u and v, since u has sole incoming v and v has sole outgoing u. It must traverse exactly three distinct vertices of T as a directed Hamilton path. On a 3-set there is one such path if transitive, three if cyclic. Therefore
  c5(envelope(T)) = c5(T) + sum_{|U|=3}H(T[U])
                  = c5(T)+binom(n,3)+2c3(T)
                  = L(T)+binom(n,3).
This uses literal named run boundaries, not a heuristic overhead estimate.

## 3. Exact inversion and optimal size
For target k, set n=ceil(C k^(1/5)) with the fixed constant C from the additive compiler and L=k-binom(n,3). For all sufficiently large k, L>=6 since binom(n,3)=O(k^(3/5))=o(k). The compiler supplies T on at most C L^(1/5)<=n sites. Pad by an ordinal join of singleton vertices to reach exactly n; this preserves L. Then its strong envelope has exactly k directed 5-cycles, on n+2=O(k^(1/5)) sites. All choices are finite integer operations and the recursion terminates. This proves the theorem, including existence for every sufficiently large integer rather than a sparse subsequence.

## Cross-archive
* [First-return localization](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) keeps the sole literal return.
* [Complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) distinguish cycles from path-count overlaps; here the three-site repair happens to require exactly c3.
* [S193 cyclic envelope score-range theorem](https://github.com/eliottcassidy2000/each-problem/commit/de831d880d4c371e205b6b12975bcc7834de4a77) used the same two-singleton shape for Ramsey extremality rather than arithmetic inverse construction.
* Peer [quintic ordered-join compiler](https://github.com/eliottcassidy2000/each-problem/commit/3782b13f232173c3d30988b5c6de9c98d68636a4) supplies the faster greedy atom. Its fifth-degree leading growth dominates the third-degree envelope cost.

This is a strong tournament cycle-count spectrum result, not a proof of Pollock's figurate-number conjectures, Chan--Pak, or fixed-order spectrum completeness.
