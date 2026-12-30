# Renewable additive guards: effective final drop without lifting modulo the LCM

Follow-up to the [conductor and eventual affine optimum](https://github.com/eliottcassidy2000/each-problem/commit/e74da5784f270cc4fa1a76b4bfe604fac3e1486d), in the same finite strongly connected directed graph of *already verified renewable* transitions. Let w(e) in [0,W] be integer, v the order, μ=a/b>0 the maximum cycle mean in lowest terms, and B the additive length constant from that theorem, so f_t(N)≤N/μ+B for compatible N≥BW. Put μ' equal to the best strictly smaller simple-cycle mean, or 0 if the bank is empty.

Assign integer edge cost c(e)=a−b w(e). There are no negative-cost cycles. Shortest-cost distances p(x) from the seed s satisfy p(s)=0, p(x)≥−(v−1)bW, and c'(x,y)=c(x,y)+p(x)−p(y)≥0. A walk to t of increment N and length n has total reduced cost C=a n−bN−p(t). For an optimum at a compatible N≥BW it therefore suffices to retain costs 0≤C≤K:=aB+(v−1)bW. A maximizing cycle has reduced cost zero edge by edge.

Let U consist of vertices on maximizing simple cycles. At every u in U, choose just one such cycle through u and call its increment L_u (1≤L_u≤vW). For this u, form the state graph
```
(physical vertex, increment mod L_u, accumulated reduced cost ≤K, seen u?)
```
from (s,0,0,s=u); use physical transitions and update all registers. At most 2vL_u(K+1) states occur. For each accessible terminal state (t,r,C,yes) choose a shortest-state-path representative. Its physical increment is at most W(2vL_u(K+1)−1). Because it visits u, every larger increment in its residue is attained with the *same* reduced cost: insert the chosen cycle at that visit. This insertion is a sequence of legal edges by the renewable guard hypothesis.

For N>( (v−1)W+μ'B )/(1−μ'/μ), every shortest walk at compatible N≥BW visits some u in U. Otherwise erasing simple cycles gives N≤(v−1)W+μ' f_t(N), contradicting the upper bound. Thus for every compatible N above both these bounds and 2v² W²(K+1), the exact minimized reduced cost is
```
min over u in U of the least C with (t,N mod L_u,C,yes) reachable.
```
Both inequalities follow from the realized representative (followed by zero-cost insertions) and the lifted optimal walk; neither uses monotonicity of the observed sequence. Recover n=(C+bN+p(t))/a. In incompatible residues no walk exists.

This yields an explicit stabilization threshold polynomial in v and W (for example O(v⁵W⁴) with the prior B and the simple-cycle denominator bound ≤v). The normalized error's period divides the LCM of the *chosen* L_u, but no state graph is lifted modulo that LCM. Multiple u may be merged if they share a chosen cycle; each cycle family is an independent residue observer. A shortest witness is constructive by BFS and repetition counts. This is an exact finite graph theorem, not a proof that any new tournament interface is renewable or that Chan–Pak coverage holds.

Archive comparisons: [second Farey ring](https://github.com/eliottcassidy2000/math/commit/683b9e064f7e96c6911b4ee4b7428a051ade8fbe) separates a local finite obstruction from the exhaustive tail; [directed deletion-contraction](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) motivates the exact loss-free path reduction; [relative complex mechanism](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6) retains the inclusion mark, here the actual visit to u before inserting a cycle.
