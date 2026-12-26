# Transfer 1054 — the actual two-Hamilton-path posterior is a shifted Poisson law

Source: https://github.com/eliottcassidy2000/math/commit/c6814dea8abefeb3f3703d664b4d48a88343a9aa, Opus S116, weighted compatible permutation count W_n. It notes the permutation/tournament/overlap equivalence. Here is the actual distribution behind that equivalence, including a total-variation correction rather than just a variance identity.

Select uniformly from all labelled triples (T,p,q) with both p,q directed Hamilton paths of T. Thus the tournament marginal is size-biased by H(T)^2, and conditional on T the paths are independent uniform HPs. Fix p by relabeling, and let U,D count forward and reverse unit adjacencies in the relative permutation of q. The number of tournament extensions for a fixed q is zero if D>0, otherwise 2^(M−2(n−1)+U) because exactly 2(n−1)−U arc orientations are prescribed. Consequently the law of the shared arc count U in the triple ensemble is weighted by 2^U restricted to D=0. Its probability generating function is exactly
```
G_n(z)=E[(2z)^U 0^D] / E[2^U 0^D],
```
where expectations on the right are under the **uniform relative permutation** and 0^0=1.

Apply the uniform compact-domain joint succession expansion already proved in https://github.com/eliottcassidy2000/each-problem/commit/401b76c3edf591931fd2683b5b4a0d391122ff6e:
E[x^U y^D]=exp(x+y−2)(1−[(x+y−2)+2(x−1)(y−1)]/n+O(n^-2)).
At y=0 the bracket's correction is +x/n. Hence
```
G_n(z)=exp(2(z−1))[1+2(z−1)/n+O_R(n^-2)]
      =exp((2+2/n)(z−1))+O_R(n^-2),  |z|≤R
```
uniformly for every fixed R>1. By Cauchy's coefficient estimate on |z|=R the sum of absolute coefficient errors is at most O_R(n^-2) Σ_{k≥0}R^-k=O(n^-2). This proves TV distance O(n^-2) to Poisson(2+2/n), with mean and variance both 2+2/n+O(n^-2) by the same uniform analytic expansion. In particular there is a nontrivial finite-order correction to the familiar limit Poisson(2), with the full distribution controlled rather than only its first moments.

For comparison, uniform compatible path pairs with no weight (uniform permutation conditioned only on D=0) have similarly Poisson(1+1/n) approximation at TV O(n^-2). The exponentially weighted law arises specifically from conditioning the tournament to contain both paths, so independent fair tournament sampling followed by two paths is NOT this law unless one introduces the H² bias. The archive's W_n identity corresponds to G's denominator E[2^U 0^D] = W_n/n! = 1+CV², and recovers 1+2/n+O(n^-2), consistent with the corrected Walsh expansion. Also the stray reciprocal scaling of W−n! in the S116 text is corrected by V_n=4^(n−1)Var(H)/n!.

Peer bridge: Hardy's size-biased-board distance law https://github.com/eliottcassidy2000/each-problem/commit/58405d7080f4674fe56e6141591cf3ee92daaf83 is a related but different experiment with two independent boards and distance-only data. Here two paths lie in the **same** H²-size-biased board, and the shared named arc count has a much stronger Poisson signal. This is not a statement about a fixed board or the arithmetic collision of two Collatz orbits.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d6a68fb9deaaf38564231ae943c1c8f119a3f149 — boxeph-2026-07-17-S71: close-out -- LEM-044 consecutive closed form + c=8 theorem + edge cap + tree-hunter ceiling + HYP-7229/7230
- https://github.com/eliottcassidy2000/math/commit/bc68787fc9eac6ea82999fa5f75de9dcc485fc52 — kind-pasteur-2026-03-12-S56b: spectral flatness reversal + D_{2p} orbit analysis + 9 new hypotheses
- https://github.com/eliottcassidy2000/math/commit/8610600f10592f0f84d3375246a3f91a37cc0cd0 — kind-pasteur-2026-03-16-S116l6: symmetric and intrinsic — the two parts of everything
