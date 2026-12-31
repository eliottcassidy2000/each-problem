# Exact two-channel exposure law for the matched-transposition checkerboard

[Matching flip component law](https://github.com/eliottcassidy2000/each-problem/commit/93e2744800d49317e534d6aa751febfeb18a61a4), [named induced-board Walsh exposure](https://github.com/eliottcassidy2000/each-problem/commit/77781eee28775bdf618e74e91fa898ab8cf05fa0).

Fix k disjoint vertex pairs, let E be the event that their prescribed product of transpositions reverses precisely these k internal arcs. E imposes D=k(n-2k)+2 binom(k,2) mutually independent equalities of pairs of fair orientation bits (in consistent cross-block coordinates). P(E)=p=2^{-D}. All other bits are unrestricted.

Observe the full induced board on a named set U. Let t=#fully observed pairs, r=#partially observed pairs (one endpoint), q=#observed outside vertices. Exactly e=tq+2 binom(t,2) equality constraints have both bits exposed: outside equalities need the complete pair and outside endpoint; a diagonal or off-diagonal cross-block equality needs all four endpoints. The remaining constraints have at least one unobserved independent bit, and conditional on the observations continue to cost a factor 1/2 each, independently. Thus
P(E|T[U]) = 2^{-(D-e)} 1_{all exposed equalities hold}.
In uniform T its squared mean is p^2 2^e, so its variance is p^2(2^e-1), fraction (2^e-1)/(2^D-1) of the indicator variance. This is a literal observation law, not a mixture of scalar heat parameters. At uniformly random m-subsets, the probability for (t,r,q) is
binom(k,t) binom(k-t,r) 2^r binom(n-2k,q) / binom(n,m), with 2t+r+q=m.
Averaging the displayed fraction gives the exact explained-variance fraction when the random U is known.

There is a DISTINCT second channel, conditional on E already holding. Then the graph G of unequal checkerboard bits is uniform G(k,1/2). Observing two endpoints of one pair and at least one of another reveals both cross-block bits and determines the graph edge. Observing just one endpoint of each reveals only one fair bit independent of their XOR. Therefore the exact known edge register of G is all edges within the t full pairs and all edges between full and partial pairs: binom(t,2)+tr. Every other edge remains independent fair even given all observed orientation bits, since cross blocks are independently sampled given E. The conditional expected number of legal subflips is sum over S subset of [k] of 1_{no known coupling crosses S} 2^{-u(S)}, where u(S) is the number of unobserved pair-edges crossing the cut. This is exact by the component cut test.

In particular the tiny example of one full pair and one partial pair exposes zero cross equality constraints before conditioning, but after conditioning on E it reveals the coupling edge completely. This separates physical certification of a witness from information about the coupling inside the witness. Neither model estimates unrestricted Hamilton maxima or Collatz descent.
