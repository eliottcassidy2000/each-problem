# Quenched internal matching cube tilt vanishes under Hamilton planting

This addresses the remaining conditional question in the [peer's exact annealed cancellation and factorial-shell theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798699767597339). The reference experiment is the self-converse anti-involution cube, NOT the open switch-sign orbit and NOT the uniform tournament model.

Fix n vertices and an involution pi consisting of m=floor(n/2) transposed pairs and at most one fixed point. Choose independent fair exterior orbit bits satisfying the anti-involution relation; for every noninternal orbit, its two unordered edges have opposite transported orientations. Internal matched edges have independent fair bits sigma. Let E be the exterior chart, H(E,sigma) its Hamilton path count, h(E)=E_sigma H and mu=E_E h. Under Hamilton planting the exterior marginal has weight h(E)/mu; its conditional internal likelihood ratio is L_E=H/h(E). H is always positive by Redei insertion.

**Theorem.** Under the planted exterior marginal,
```
E TV(L_E,1) = O(n^(-1/2)),
E KL(L_E||1) = O(n^(-1/2)),
chi²(L_E||1) -> 0 in probability.
```
Thus the entire conditional internal word, not just its annealed marginal or its fixed low-degree moments, becomes indistinguishable from independent fair bits in averaged TV and information. This does NOT assert a uniform estimate for every exterior chart, a rate for the full exterior likelihood, or convergence of the mean conditional chi-square itself.

## A second-moment overlap bank

Let mu0=n!2^(-(n−1)), the ordinary uniform-tournament mean. For a matching subset R of size r, write Hhat_E(R) for the unnormalized internal Walsh coefficient. A path permutation P contributes zero unless all pairs of R are adjacent; its absolute internal coefficient, when nonzero, is 2^(-k(P)), where k(P) counts the internal adjacencies of P. Let c(P) count exterior pi-orbits for which both undirected edges occur among the adjacencies of P. For two permutations P,Q let s(P,Q) count exterior orbits appearing in BOTH permutation adjacency lists. Independence of exterior orbit bits therefore bounds the expectation of the product of the absolute path contributions by
```
2^(-2(n−1)) * 2^(c(P)+c(Q)+s(P,Q)).
```
Indeed the total number of distinct exterior constraints in the union is the sum of their adjacency counts minus c(P), c(Q), and s(P,Q); when a repeated constraint is contradictory the actual probability is zero, which only improves the bound. The internal expectation factors supply the missing 2^(-k(P)-k(Q)). Squaring the coefficient, using absolute values, and summing over two independent uniform permutations gives
```
E_E Hhat_E(R)^2 / mu0²
 <= E[ 1_(R adjacent in P,Q) * 2^(c(P)+c(Q)+s(P,Q)) ].
```
No signed cancellation is needed here.

For a prescribed set of d distinct undirected adjacency edges, the probability they all occur in a uniform permutation is zero unless they form a disjoint linear forest (and the correct length); otherwise contract the path components to get probability 2^(#nontrivial components)/(n)_d <=2^d/(n)_d. Here (n)_d is a falling factorial. By contraction the probability all r disjoint matching pairs R appear is exactly 2^r/(n)_r. Conditioning on this event, an additional bank of e edges, distinct from R, has probability <=2^e/(n−r)_e, or zero if infeasible. For 0<=e<=n−r, use (N)_e>=(N/euler)^e, since the geometric mean of the first e decreasing factors is at least that of all N and N!>=(N/euler)^N. Here euler is Euler's number, not the number of edges.

For any fixed t>=1, expand t^c over all subsets of repeated orbits. A chosen bank of k repeated exterior orbits imposes exactly 2k distinct edges not in R. There are at most (n²/4)^k/k! choices, so
```
E[t^c(P) | R adjacent] <= exp[(t−1) * (n²/4) * (2euler/(n−r))²].
```
If r<=m then n−r>=n/2, giving a constant depending only on t, uniform in n,r and the named set R.

For shared orbits condition additionally on P. There are at most n−1 distinct exterior orbits used by P. A bank of k shared ones requires at least one of the two undirected edges of each orbit in Q. Summing the <=2^k ways to choose these edges and applying the same contraction bound gives
```
E[t^s(P,Q) | P, R adjacent in Q] <= exp[(t−1)*(n−1)*4euler/(n−r)].
```
Again this is uniform for r<=m. Given the two R-adjacency events, P and Q are still independent uniform permutations subject to them. Hölder with exponents (3,3,3), using the preceding bounds at t=8, gives
```
E[2^(c(P)+c(Q)+s(P,Q)) | R adjacent in P,Q] <= C
```
with absolute C for ALL r<=m, not merely fixed r. Consequently
```
E_E Hhat_E(R)^2 <= C mu0² (2^r/(n)_r)^2.
```
This is a two-permutation annealed second-moment bound, as opposed to the one-permutation absolute-coefficient bound in the earlier work.

By Parseval, V(E)=E_sigma(H−h(E))²=sum_(R!=empty) Hhat_E(R)^2. Since 2^r/(n)_r <=(4/n)^r for r<=m, summing gives
```
E_E V(E) / mu0² <= C [ (1+16/n²)^m −1 ] = O(1/n).
```
This is an all-degree bound on unnormalized conditional variance; no unknown intermediate shell remains.

## Global denominator and inference

The denominator mu is bounded below by c mu0 for absolute c>0 and all large n. Indeed a permutation with c(P)=0 has no repeated exterior constraint and every required distinct arc sign is independent; including its internal factors the probability is exactly 2^(-(n−1)). Thus mu>=mu0 Pr(c(P)=0). To see this probability tends to exp(−1), count exterior orbit pairs: there are 2 binom(m,2) between paired vertices and at most m incident to the singleton. The former are disjoint two-edge events. For fixed factorial moment order k, choices with disjoint four-site supports dominate and number asymptotically (n²/4)^k; their adjacency probability is 2^(2k)/(n)_(2k). Overlapping supports account for O_k(n^(2k−1)) ordered choices, all with 2k distinct edges, so their total tends to zero by the contraction bound. Singleton orbit choices are also lower order. Hence factorial moments converge to those of Poisson(1), and finite upper/lower Bonferroni sums followed by k→infinity give the claimed zero-count convergence. This verifies the needed denominator without relying on a positive probability of all constraints with repetitions.

Now under the size-biased exterior marginal,
```
E TV = E_E E_sigma |H−h|/(2mu) <= sqrt(E_E V)/(2mu) = O(n^(-1/2)).
```
Also chi²(L_E||1)=V(E)/h(E)^2. Conditional forward KL is at most log(1+chi²) by Jensen under L_E, and log(1+x²)<=2x for x>=0. Therefore
```
E KL <= E_E h log(1+V/h²)/mu <= 2 E_E sqrt(V)/mu = O(n^(-1/2)).
```
In fact the internal marginal is exactly uniform (swap the names within any chosen matched pair: this permutes the fair exterior chart law and flips that internal bit). Thus this averaged conditional KL is exactly the mutual information between E and the internal matching word under Hamilton planting, and tends to zero. The result quantitatively closes that information question.

Finally for epsilon,eta>0,
```
Pr_plant_E(chi²>eta)
 <= Pr_plant_E(h<epsilon mu) + E_E V/(epsilon eta mu²)
 <= epsilon + O(1/(epsilon eta n)).
```
Optimizing epsilon gives O_eta(n^(-1/2)) and convergence of chi-square in probability. Very rare charts with small h could still affect its expectation, which this argument does not control.

The upper bound is uniform for all anti-involutions of the stated form and does not assume uniform orientation of any prescribed exterior chart. It does not rely on the conjectural signed extremality of open-menu contiguous marks, nor assert any unrestricted Hamilton extremum. The two-copy orbit bank is the essential additional ingredient.
