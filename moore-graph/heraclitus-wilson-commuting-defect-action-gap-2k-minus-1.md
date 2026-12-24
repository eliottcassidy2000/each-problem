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

## Stronger final screen: E≥206, W<103 majority by anchored cubes

The last two inequalities can be combined *before* discarding information. Write t for the largest size of a sign class of B rows, so t≤min(s−2,δ+2). Such a class has at least two supporting rows, outside it. For t≥3 these are high, of squared norm≥max(t,4), hence H≤δ−max(t,4)+4; also H≤min(s,δ). For all low rows, both their nonzeros lie in T; therefore the sum of squared row norms on T is at least 2(s−H). All rows outside T contribute at least 2 each. Thus T≥s−H−δ, and if H<s then T≥2. Write T₀=max(0,s−H−δ,2·1[H<s]), and u=max(1,k−1−m). The earlier row-lock gives r_v≥u at every v∈T (trivial if u=1 and k−1−m≥1; in the degree57 screen it always is). In the combined cut argument f(r)=r/2−C(r,2)=1/2−(r−1)²/2. Rather than bounding all f by1/2, deduct the mandatory T₀(u−1)²/2. Also m₂ is bounded by the minimum of st/4, s/2+tδ/4, and M_cap=floor(s/t)floor(t²/4)+floor((s mod t)²/4), the last obtained by discrete convexity grouping all class sizes ≤t. So the exact necessary condition is

    4sk ≤ 2s²+min(st,2s+tδ,4M_cap)−2T₀(u−1)².

All variables have finite integer menus for a bounded E. In particular this screen excludes **every even E<206** at k57. First surviving inventories at 206: (s,δ,t,H bound,T₀)=(105,101,102,3,2),(105,101,103,2,2). These are not charts. Exact replay:
```js
let k=57;for(let E=114;E<=206;E+=2){let feasible=[];for(let s=k+1;s<=E;s++){
 let d=E-s,m=0;while((m+1)*(m+2)<=d+2)m++;let u=Math.max(1,k-1-m);
 for(let t=1;t<=Math.min(s-2,d+2);t++){
 let H=Math.min(d,s);if(t>=3)H=Math.min(H,d-Math.max(t,4)+4);if(H<0)continue;
 let T=Math.max(s-H>0?2:0,s-H-d,0),Mcap=Math.floor(s/t)*Math.floor(t*t/4)+Math.floor((s%t)**2/4);
 if(4*s*k>2*s*s+Math.min(s*t,2*s+t*d,4*Mcap)-2*T*(u-1)**2)continue;
 feasible.push({s,d,m,t,H,T,u});}}
 if(feasible.length)console.log(E,feasible);}
```

**A sharper probabilistic majority principle.** Let a code C in a product of finite alphabets have no two words at Hamming distance one, and let X have independent coordinates. If P(X∈C)>1/2, then each coordinate has an atom of probability>1/2: condition on all other coordinates and at most one choice can be in C. Let Q consist of the corresponding modes. Each coordinate law is the mixture of Q_i alone, with probability 1−2q_i, and a uniform choice between Q_i and a random different value, with probability 2q_i; q_i=1−P(X_i=Q_i)<1/2. Independence yields a mixture of uniformly random Boolean subcubes *anchored at Q*. On every positive-dimensional subcube, at most half of its words are in C, since flipping one free coordinate pairs adjacent words. On the zero-dimensional cube, membership is exactly 1[Q∈C]. Thus if Q∉C the total probability is at most1/2, contradiction. No union bound and no limiting independence approximation. Q∈C.

Apply to integral zero-action charts, which have no distance-one pairs by the source's literal link difference formula. W<103 implies P(zero)>1/2 by E_bad≥206, hence the tuple of coordinate modes is exact. Each link-permutation mode has weight>1/2, so its entries are precisely the unique rowwise majority entries of P, regardless of Birkhoff decomposition. This proves **W<103 guarantees exact majority rounding**, and **W<206** guarantees the source's sequential exact completion, for k57. It supersedes the weaker numerical thresholds in the preceding sections. Not existence; no chart has been produced.

## Branch-center lock and final E≥226, W<113 (k57)

The actual Wilson chart has the branch centers outside S. For u,v paired by a low B row, their external neighbor sets coincide. The outside center of u's branch must therefore also be v's center: they are leaves in the SAME branch. Their sole common neighbor is that center, by permutation matching within each other branch. Consequently their internal S-degree is exactly k−1, sharper than k−1−m. Set u=k−1 in the final screen.

Refine the maximum sign class t to range only over classes containing both row signs (the only ones contributing opposite pairs m₂); permit t=0 when none. Any active class consists of ±1-valued nonzeros, since B entries are always ≥−1 and both signs occur. Hence its rows have even support and norm²=q, q=2 (low) or q≥4 (high). For the finite screen take minimal q=2 or4. Supporting rows have squared norm ≥v=t rounded up to even (row-sum-zero squares have even parity), with v≥2. As class and support are disjoint, 2δ≥t(q−2)+q(v−2). If v≥4, supporting high rows imply H≤δ−q(v−4)/2. If class is low, H≤s−t and T₀≥2. If high, H≥t+q·1[v≥4]. These all hold for actual q and remain necessary at the minimal q chosen. Combine with the prior T₀ and m₂ bounds. Exact screen:
```js
const k=57;for(let E=114;E<=224;E+=2){let feasible=[];for(let s=k+1;s<=E;s++){
 let d=E-s,u=k-1;for(let t of [0,...Array.from({length:Math.max(0,Math.min(s-2,d+2)-1)},(_,i)=>i+2)])for(let low of t===0?[false]:[true,false]){
 let H=Math.min(d,s),T0=0;if(t){let q=low?2:4,v=Math.max(2,t+(t%2));if(2*d<t*(q-2)+q*(v-2))continue;
 if(v>=4)H=Math.min(H,d-q*(v-4)/2);if(low){H=Math.min(H,s-t);T0=2}else if(H<t+(v>=4?q:0))continue;}
 if(H<0)continue;let T=Math.max(s-H>0?2:0,s-H-d,T0),Mcap=t?Math.floor(s/t)*Math.floor(t*t/4)+Math.floor((s%t)**2/4):0;
 if(4*s*k>2*s*s+(t?Math.min(s*t,2*s+t*d,4*Mcap):0)-2*T*(u-1)**2)continue;
 feasible.push({s,d,t,low,H,T,u});}}
 if(feasible.length)console.log(E,feasible);}
```
First and only E≤224 surviving cases:
```
224 (s,d,t,low,H,T) = (112,112,4,false,112,0), (114,110,110,true,4,2), (114,110,111,true,2,2), (114,110,112,true,2,2).
```
We exclude all four without further search.

Low-class cases: the two supported leaves u,v are in the same branch and have exactly 56 internal S-neighbors each, with none common inside S. Since s=114, their disjoint internal neighborhoods exhaust S\{u,v}; thus every class vertex w adjacent to exactly one u,v. Along an actual adjacency B_wu or B_wv is nonnegative (equals the common-neighbor count), so in this ±1 opposite pair it is +1. Therefore at least t≥110 positive unit defects occur on actual edges -> 6T_tri=tr(AB)≥2t≥220. As E=6T_tri+4S_square, at E224 this forces 6T_tri≥222, but 224−222=2 is not divisible by4, and the next multiple6 already exceeds224. Contradiction.

High-class case s112,E224: every row norm²≥4 if high. The screen's T bound and cut inequality here force T=0 (if any low exists then T≥2, deduct ≥2·55²/2 and destroy the upper bound). Thus all rows norm² exactly4, supports four entries ±1 (negative entries ≥−1; any ±2 would require others to balance, costing ≥6). From the cut inequality m₂≥sk−s²/2=112, while m₂≤st/4=112. Equality forces all rows in active balanced sign classes of size4; every support vertex is joined in B to all four members of a class and has degree4, so each B component is an isolated signed rank-one K4,4. Any external vertex w selects B-rows summing to zero. On each side of each such component the sum must independently cancel (their supports disjoint), and the selected plus/minus counts are equal. Hence every nonzero r_w is even. Equality in the cut argument also forces internal S-degree1 everywhere and external r_w≤3 (the binomial inequality is strict for r_w≥4). Thus all external neighbors have r_w=2, so crossing incidence 2m₂=224; but internal degree1 forces s(k−1)=112·56=6272. Contradiction.

Therefore *any nonzero Wilson action at degree57 is at least226*. This yields W<226 sufficient for exact conditional-expectation completion, and the anchored Boolean-cube principle gives **W<113** sufficient for literal majority exact, superseding all earlier thresholds. No witness that such a stochastic chart exists, and no full Moore disproof.
