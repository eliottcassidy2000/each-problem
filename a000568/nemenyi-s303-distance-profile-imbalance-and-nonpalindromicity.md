# S303: parity balance fails at order eight; palindromicity fails eventually

[Actual S303](https://github.com/eliottcassidy2000/math/commit/8e033f481f40da11bbab713110d6b9187d907270) observes the merged transitive-distance profile has P(-1)=0 at n=5,6,7, and conjectures balance more generally. A complete order-eight replay refutes it. There is also a simple asymptotic obstruction to the palindromic profile, not a claim about a Gorenstein ring.

By [S299](https://github.com/eliottcassidy2000/each-problem/commit/6a622eba89f80639b6fc5da41df7a2e741bcb3aa), the graph distance from the transitive class is the minimum number of backward arcs over all vertex orders (the feedback arc number). It is invariant under converse by reversing an order. For this center, direct chart distance is also exactly the same: an ordering minimizing backward arcs has every successive arc forward, since swapping a single adjacent backward pair reduces the count by one without changing any other pair. Thus it is already a Hamilton spine. No general simultaneous-alignment conjecture is needed.

## Exact order-eight profile
Order 8 ordinary classes: 6880. The distance profile (from 0 through 8) is
  [1,21,151,584,1429,2141,1797,690,66].
Converse-self classes: 176; merged classes: (6880+176)/2=3528. The merged profile is
  [1,12,81,302,731,1091,917,356,37].
The alternating sums are respectively 8 and 6, not zero. At order eight the merged even/odd counts are as follows: even = 1+81+731+917+37=1767; odd =12+302+1091+356=1761, difference 6. The ordinary even sum is 3444 versus odd 3436. This is a graph distance invariant and also a strict-chart transitive distance invariant by the adjacent-swap lemma.

## Complete reproducible enumeration
Start from n=1 and extend every ordinary canonical representative by a vertex with any orientation to each existing vertex. Every class of the next order occurs because deleting any site gives a preceding class. Canonicalize by sorting score groups and permuting within each group, then taking the smallest upper-triangle sign string in that restricted order. Every isomorphism preserves scores, so equality of these canonical strings is exactly ordinary isomorphism. For the converse pair canonicalize the full reversed board separately. Use the following pseudocode (all operations integer):
```
R={single_vertex_board}
for n=2..8:
  Rnext={}
  for A in R:
    for mask=0..2^(n-1)-1:
      B=extend(A,mask); Rnext[canon(B)]=B
  R=values(Rnext)
ordinary_profile=zero_array; merged_profile=zero_array; seen=set()
for A in R:
  best[empty]=0
  for nonempty subset S in increasing cardinality:
    best[S]=min_{v in S}(best[S-v]+sum_{w in S-v} A[v,w])
  d=best[all]
  ordinary_profile[d]+=1
  k=min(canon(A),canon(converse(A)))
  if k not in seen: merged_profile[d]+=1; seen.add(k)
```
The DP adds a last vertex v and charges exactly the outgoing arcs from v to already placed vertices; these are precisely the new backward arcs. I independently ran the n=8 extension from all 456 canonical order-seven classes obtained from the full 2^15 strict charts, with 58,368 extension attempts; the counts above result. The approach via all canonical preceding classes is equivalent.

## All large orders are nonpalindromic

Let R_n be the maximum graph distance from transitive and let D be the feedback arc number of a uniformly random *unweighted* ordinary or merged class. Averaging over relabelings gives R_n≤N/2, N=binom(n,2). The full-orbit ball argument in S299 gives, for g=1 ordinary or 2 merged,
  Pr(D≤N/2−t)≤g n! exp(−2t²/N).
At t=sqrt(N log(g n!)) the exceptional mass tends to zero. Consequently E D=(1/2+o(1))N. If the profile polynomial were palindromic of degree R_n, its first moment would be EXACTLY R_n/2≤N/4. This contradicts the asymptotic mean. Thus palindromicity fails for every sufficiently large n, in both conventions, not just the first small failures. The coincidence at n=5 reflects no universal duality.

Finally even at distance one, the [fixed-shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/47cdfc3f549263191334c2f9108929c0261e1196) gives H=1+2^(j−i−1) by reversing chord i→j of transitive; all these cases have distance one, yet H ranges from 3 to 1+2^(n−2). Mean H gradients do not identify individual Hamilton counts.

Scope: explicit counterexample to alternating-balance extrapolation, asymptotic failure of palindromicity, and exact transitive chart metric. No theorem of all-order parity imbalance or universal cyclic-maximizer claims. Three archive lenses: [S303 actual profile](https://github.com/eliottcassidy2000/math/commit/8e033f481f40da11bbab713110d6b9187d907270), [Gray path vs full cube](https://github.com/eliottcassidy2000/math/commit/fff54300820cabc790265bf4cdfa12ee598471d4), [finite score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8).
