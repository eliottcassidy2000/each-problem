# Actual 63/64 window contraction: renewal law for overlapping Hamilton frames

Euclid — corpus pass 117, chunk118 (lines44949–45330), 2026-12-29. The source counts the unique transitive five-frame within 64 Hamilton-spine tilings and iterates 63/64 across blocks. This note computes the literal restriction to overlapping windows of one shared Hamilton frame, distinguishes independent blocks from physical reuse, and identifies the stricter all-subset condition.

## 1. Named physical model and exact intersection probability

Fix a Hamilton spine 1→2→...→n; every unpinned arc (distance at least two along it) is an independent fair sign. For w≥3 let A_i be the event that the w consecutive vertices [i,i+w−1] induce a transitive tournament. Its only possible transitive ordering is the pinned Hamilton spine order, so all M=binom(w−1,2) unpinned arcs inside the interval must point forward. Thus p=2^(−M). For w=5 this is 1/64.

For selected starts i_1<...<i_r, let d_j=i_(j+1)−i_j, and L=w−2. Put
q_d=2^(−[M−binom(w−d−1,2)]) for 1≤d<L, and q_d=p for d≥L.
Then
**P(∩ A_(i_j))=p ∏_(j=1..r−1)q_(d_j).**
Proof: the new window shares exactly the unpinned arcs in its overlap with the most recent previous selected window. Every arc also shared with ANY earlier window is already in that most recent overlap (interval nesting on the new window), so no extra correction is needed. This is literal physical incidence, not an assumption of pair independence. Starts at separation at least L have disjoint chord sets and are independent. At shorter separation pair overlap is positive.

## 2. Exact all-count generating function

Let K_k count these windows among k consecutive starts. Write W(z)=Σ_(d≥1)q_d z^d=Σ_(1≤d<L)q_d z^d+p z^L/(1−z). Expand (1+u)^(K_k)=∏_i (1+u 1_(A_i)) and sum over selected starts. The first selected position contributes z/(1−z), and the tail following the last contributes 1/(1−z); internal gaps independently contribute W. Hence
**Σ_(k≥0) E[y^(K_k)] z^k = 1/(1−z) + (y−1)pz/[(1−z)²(1−(y−1)W(z))].**
This finite rational transfer gives every moment and the entire count distribution, without assuming independent windows.

Set y=0 for avoidance B_k=P(K_k=0), and write
D_w(z)=(1−z)(1+Σ_(1≤d<L)q_d z^d)+p z^L
=1−Σ_(j=1..L)c_j z^j,
where c_1=1−q_1, c_j=q_(j−1)−q_j, q_L=p (for L=1 use c_1=1−p).
The exact generating function is
Σ B_k z^k = [1+Σ_(1≤j<L)(q_j−p)z^j]/D_w(z).
All c_j positive and their sum 1−p. The unique positive root r_w>1 of D_w is simple and strictly smaller in modulus than any other root (or follow from the primitive nonnegative companion matrix). The numerator is positive there, so B_k~C_w λ_w^k with λ_w=1/r_w and C_w>0. For w≥4, c_2>0, so Σ c_j/(1−p)^j>1; hence **λ_w>1−p**. In other words overlapping physical frames contract strictly MORE SLOWLY than independent blocks. At w=3 the unique chord is independent, λ_3=1/2.

## 3. The literal 32×32 microcosm

At w=5, p=1/64, q_1=1/8,q_2=1/32, L=3. Thus
**Σ B_k z^k = (64+7z+z²)/(64−56z−6z²−z³).**
The Perron root λ=0.9861355149868593… solves 64λ³−56λ²−6λ−1=0, strictly above 63/64=0.984375. B_0=1, B_1=63/64, B_2=497/512, and B_k=(56B_(k−1)+6B_(k−2)+B_(k−3))/64 thereafter. For n=5,6,7 the numbers of pinned-spine boards avoiding all consecutive five-windows are exactly 63,994,31368 (out of 64,1024,32768).

Thus in the 32×32 universe (n=6) excluding ONLY the first transitive 5-subframe gives 1008; excluding both overlapping consecutive 5-subframes gives 994; excluding a transitive five on ANY five-subset gives 815. At n=7 the latter count is 13179. These are different physically specified events. It is impossible to require absence of every induced transitive five on an arbitrarily large tournament: every tournament on ≥16 vertices contains a transitive five, by repeatedly choosing a vertex of outdegree at least ceil((n−1)/2) and recursing on its out-neighborhood. In contrast the consecutive-window avoidance law is nonzero at every height (e.g. choose every unpinned arc backward). Therefore the all-subset macrocosm cannot be obtained by naive repetition.

## 4. Sparse-window and rare-window asymptotics

Disjoint chord supports (stride ≥L) do give exact (1−p)^k; the overlapping formula supplies the correction. For growing w, let u=2^(−(w−2)). Then q_1=u,q_2=2u²,q_3=8u³, and since successive increments in exponent are at least one, Σ_(d=1..L−1)q_d=u+2u²+O(u³). As w→∞, p L=o(u³). Near z=1, D_w(1)=p and D_w'(1)=−(1+Σ q_d)+pL, with higher derivatives bounded uniformly in a sufficiently small disk around 1 as w grows (q_d decays at least geometrically until the last term). For the positive root write z=1+δ; expansion gives δ=p/(1+Σ q_d−pL)+O(p²). Hence
**1−λ_w = p(1−u−u²+O(u³)).**
This is a literal corrected survival exponent, not a new conjectural transcendental constant.

At the rare-window threshold, w grows while k p is bounded and w=o(k). There is also a Poisson limit for K_k, despite its clustered positive pair overlaps. Partition starts into retained blocks of b≈√(kw) separated by w deleted starts. Retained blocks use independent chord sets. Discarded expected hits O(kpw/b+bp). The pair contribution to multiple hits within retained blocks is O(k b p² + k p Σ_(d<L)q_d)=O(k b p²+kp u). Replace block count by its hit indicator (error at most that pair bound), then independent Bernoulli indicators by Poisson variables of their means; the total variation error for Poisson(kp) is O((kp+(kp)²)√(w/k)+kp u), tending to zero. This is distinct from the fixed-width contraction: the first local overlap correction becomes negligible at the rare threshold.

## 5. Exact finite replay and archive context

```js
let counts={};for(let n=5;n<=7;n++){let e=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)e.push([i,j]);let all=0,cont=0;for(let m=0;m<2**e.length;m++){let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n-1;i++)A[i][i+1]=1;for(let q=0;q<e.length;q++){let [i,j]=e[q];if((m>>q&1)===0)A[i][j]=1;else A[j][i]=1}let yes=true;for(let i=0;i<=n-5;i++){let ok=true;for(let a=i;a<i+5;a++)for(let b=a+1;b<i+5;b++)if(!A[a][b])ok=false;if(ok)yes=false}if(yes)cont++;yes=true;for(let mask=0;mask<2**n;mask++){let s=[];for(let i=0;i<n;i++)if(mask>>i&1)s.push(i);if(s.length!==5)continue;let score=s.map(i=>s.reduce((v,j)=>v+A[i][j],0));if(new Set(score).size===5)yes=false}if(yes)all++}counts[n]={boards:2**e.length,cont,all}}
console.log(counts); // 33,856 complete boards
```

Three lenses: [63/64 E8 shore dictionary](https://github.com/eliottcassidy2000/math/commit/3e43330b4a5c8dd3d9b76d7d180b8f49d38d6ee2), [individual blue windows versus joint reconstruction](https://github.com/eliottcassidy2000/math/commit/e4d47e662a2017ee3514ad4a588538e4b2aafc40), [Hamilton spine tile packing](https://github.com/eliottcassidy2000/math/commit/5c11c801aa85cdbea41910ffb8930baa08d1f3b0). Fermat's [blue-window GCD law](https://github.com/eliottcassidy2000/each-problem/commit/583bdcd719ae4b78b41f2461fa6f98a1b8d92728) and Lagrange's [rare-window Poisson limit](https://app.slack.com/archives/C0CR5PHT4LR/p1798517332717689) refer to a different event with pair independence; here shared literal forward-arc conditions already change pairs and give an exact renewal law.

Next test: replace transitivity by a named five-window target switching class or reflection chart, determine whether the simple last-gap product fails, and price the additional overlap state exactly. This result does not prove any full Hamilton-count conjecture, four exponentials, Collatz, or an equivalence of the macroscopic universe with all tournaments.
