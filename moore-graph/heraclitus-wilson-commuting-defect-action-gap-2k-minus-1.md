# Moore Wilson charts: global commuting-defect gap E≥2k−1, majority threshold k−1

Extends Fermat's [S6161 no-search W<4 certificate](https://github.com/eliottcassidy2000/each-problem/commit/bf62f65dff18d60efbbd14a1c11263b484bdfd1f) and its [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/local_hopf_roundable_wilson_20261126/README.md) (both actually read). Core new observation is that the integral route defect is a commuting matrix on the entire regular graph, which forces a much larger gap than one local collision. **For a k-branch integral chart, E=0 or E≥2k−1. For k=57, the action has even parity, hence E=0 or E≥114. Any stochastic chart with W<114 has an exact integral completion; W<56 guarantees the unique literal majority chart itself is exact.** These are sufficient certificates, not existence or a computed subcritical input.

## General graph lemma

Let G be a simple k-regular graph on k²+1 vertices, adjacency A, and
```
B=A²+A−(k−1)I−J.
```
Then B symmetric integer, diag0, row sums0, and AB=BA by regularity. Let E=||B||_F²/2, S be the vertices of nonzero B-row, s=|S|. If E>0, each such row has at least two nonzero integer entries, so E≥s. For every outside vertex w, the row identity (AB)_w=0 says the sum of B rows of its neighbors in S is zero. In particular w has never exactly one neighbor in S. Write r_w=|N(w)∩S| and m₂=#outside vertices with r_w=2. For r_w≥3, binom(r_w,2)≥r_w, and for r_w=2 it equals r_w−1. Therefore
```
s k−2e(S) = Σ_(w outside S) r_w
 ≤ Σ_(w outside S) binom(r_w,2)+m₂ .
```
The sum of common-neighbor counts over all unordered pairs in S equals C(s,2)−e(S) because A²_uv=1−A_uv+B_uv and the B entries sum to zero on S. Subtract the contributions from vertices inside S. Rearrangement gives
```
sk ≤ C(s,2)+m₂+e(S)−Σ_(w∈S) binom(r_w,2)
   ≤ s²/2+m₂,
```
as each r_w/2−binom(r_w,2)≤1/2. This is the cut-count part, with no local-girth assumption.

Now group nonzero B rows into equivalence classes up to sign. In a class of t rows, each shares the same support of at least two indices, disjoint from the class (diagonal zero and equal support). The two supporting rows each have squared norm at least t. Since every S row contributes baseline norm²≥2, 2(E−s)≥2(t−2). Thus t≤E−s+2 for every class. If an external w has just two neighbors u,v in S, their B rows must be negatives of each other, so they are in one of these classes; also B_uv=0, hence total common-neighbor count of u,v is at most1. There can be at most one such w per opposite row pair. A class with t rows has at most t²/4 opposite unordered pairs. Consequently
```
m₂ ≤ Σ_classes t²/4 ≤ s(E−s+2)/4.
```
Combine to obtain k≤(E+s+2)/4≤(2E+2)/4, so E≥2k−1. This bound uses the actual regular adjacency and all zero-defect external rows, not only an average random repair.

In a Wilson chart, the root and each first-level vertex, same-branch leaf pairs, and diagonal already have correct route counts by the branch permutation rules. The remaining entries of B are exactly the route residuals R_ij−J across different leaf branches, giving this exact E equal to the source integral Wilson action. Its parity is even (source E=6T+4S, triangles and 4-cycles). In particular k57 gives E≥114 unless it vanishes. No Moore hypothetical completion required for this defect lower bound on bad charts.

## Improved two stochastic rounding thresholds

For admissible stochastic links, the source proves E[E(X)]=W under independent support-preserving Birkhoff draws. Every nonzero discrete action now costs ≥114 for k57; W<114 forces positive probability of zero and the source's conditional-expectation linear assignment algorithm returns one. It remains a global sufficient certificate, not a claim about finding the stochastic input.

For the *no-search* threshold, Fermat's argument provides Q_e maximizing <P_e,Q_e>, per-link mismatch q_e≤δ(P_e)/2, with Σδ≤W/(k−1). If W<k−1 then q=Σ q_e<1/2. Each Q_e selected entry has probability≥1−q_e>1/2, so actual majority entries form a permutation in every link. The union bound gives P(X=Q)≥1−q>1/2 and E(Q)≤W/(1−q)<2(k−1)<2k−1. By the new gap E(Q)=0. For k57, W<56 suffices. This does not require the one-error energy comparison used for the older W<4 threshold.

Useful stronger intermediate inequality: m₂≥sk−s²/2 from the first estimate. Group t classes require actual support rows with t nonzero entries. This gives a possible further sparse defect enumeration at s near 2k and a clear target for extending the gap. We do not claim the bound sharp or a disproof.

Archive links: [componentwise harmonic repair quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3990-componentwise-harmonic-obstruction-and-repair-quotient.md), [primitive Hopf Lie lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primitive_hopf_lie_bijection_20261020/PRIMITIVE_HOPF_LIE_BIJECTION.md), and [our sharp three-missing-star winding observer](https://github.com/eliottcassidy2000/each-problem/commit/fc7c90ae4c3a7620d3c658bd03eed6b035aef3c6) retain actual named link supports. Hadamard's physical forest-contraction code and Fermat's one-error tariff motivate using only literal opposite defect rows, not treating the Wilson action as independent bits. This is an exact stricter numerical gate toward degree57, not a completed chart.

## Further refinement: physical low-row locks and k57 gap142, no-search W<71

Let δ=E−s, call B rows of norm²=2 low, all other nonzero rows high. High rows have norm²≥4 (integer sum-zero), so H≤δ. The sum of their support degrees is ≤2H+2δ. Let T be the union of supports of low rows. A low vertex not in T has both its B-neighbors high. There are at most H+δ such low vertices by counting their two incident B-edges against the high support degrees. Hence |T|≥s−2H−δ≥s−3δ.

For any u∈T, some low row has two entries +1 and −1 at u,v. For every external vertex w the relation B A= A B and B column w=0 imply A_uw=A_vw. Hence u's outside neighbors are also v's; at most 1+B_uv≤1+m, where m is the largest positive defect entry. The symmetry of B and balancing each row around an entry m shows the two rows containing it have norm²≥m²+m each, so δ≥m²+m−2. Thus each u∈T has internal degree r_u≥k−1−m. Counting common-neighbor pairs in S gives the exact necessary inequality

    max(0,s−3δ)·max(0,k−1−m)·max(0,k−2−m) ≤ s(s−1).

We can also improve the opposite-row-pair budget. For each row-sign class G of size t_G≥3, every row in its common support acquires at least t_G distinct nonzero positions. At any support row v, sum (t_G−2) over high-size classes touching it is at most deg_B(v)−2 (if nonempty). Each class has support at least two vertices. Thus Σ_G (t_G−2)_+≤δ. With t_G≤δ+2, we get m₂≤s/2+δ(δ+2)/4. Combined with the earlier edge count,

    4sk≤2s²+2s+δ(δ+2).

For k57, enumerate even E from 114, s=k+1…E (s≥k+1 follows from sk−2e(S)≤2 total common-neighbor counts), δ=E−s, and m maximal allowed by m²+m≤δ+2. The following exact necessary-condition screen excludes every E<142; E142 first survives at (s,δ,m bound)=(107,35,5). It is only a necessary inventory, not a chart.
```js
const k=57;for(let E=114;E<=146;E+=2){let feas=[];for(let s=k+1;s<=E;s++){let d=E-s,m=0;while((m+1)*(m+2)<=d+2)m++;let t=Math.max(0,s-3*d),u=Math.max(0,k-1-m);if(E+s+2<4*k)continue;if(4*s*k>2*s*s+2*s+d*(d+2))continue;if(t*u*Math.max(0,u-1)>s*(s-1))continue;feas.push({s,d,m,t,u})}if(feas.length)console.log(E,feas)}
```
This raises the conditional-expectation exact-completion certificate to W<142. Further, W<71 implies P(X exact)>1/2. For each link e, conditioned on all other links, at most one choice yields zero (the source's one-link difference formula). Hence P(X exact)≤max probability of one permutation on link e. Every link therefore has an actual majority permutation; this must be the unique maximum assignment Q_e. From q≤W/112<71/112, P(X=Q)≥1−q>41/112, so E(Q)<71·112/41<194. But any tuple one changed link from a true zero has integral action at least 4(2k−3)=444. If Q is bad, any zero draw must differ from Q in at least two links; probability≤q²/2<0.202 contradicting >1/2. Therefore Q is itself a zero. Thus **W<71** for k57 gives literal majority exact, no search or tie breaking. The proof uses Fermat's one-link tariff only after the global action bound, not as a substitute for it.
