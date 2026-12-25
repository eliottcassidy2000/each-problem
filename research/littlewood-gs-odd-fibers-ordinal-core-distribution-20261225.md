# GS chart count: odd fibers and exact ordinal-core law

Transfer 510/5413, index 246. Source [Kind-Pasteur March 14 S78](https://github.com/eliottcassidy2000/math/commit/6452ad8b92171158d8a769947d59168aabb8f42a) confuses the number of pinned tilings of an isomorphism class with the number of labeled tournaments: dividing n! by the former does not give |Aut|. Its tau-only relabeling test is also tautological. [Hardy's GS representation and Burnside calculation](https://github.com/eliottcassidy2000/each-problem/commit/31abcaf5ba47923d31de4c599bfa8b96e7755c35) supplies the correct self-converse class count. The following is a separate multiplicity theorem and its all-order SCC refinement.

## Odd multiplicity
Let A=Aut(T), h(T)=H(T)/|A| (ordinary pinned chart count). If T is self-converse, extend A by the group of all anti-automorphisms, of index two over A. No nonidentity involution can be an automorphism of a tournament because it swaps some pair and reverses its edge; hence |A| is odd by Cauchy. Its extended group has Sylow 2-subgroups of order two; all anti-involutions (nonidentity elements of those subgroups) are conjugate by A (any anti-automorphism conjugator may be multiplied on the right by the original involution to make it an automorphism).

Fix one anti-involution θ. The GS chart count is
```
g(T)=F_θ(T)/|C_A(θ)|,
F_θ = #{directed Hamilton paths P with θ(P)=reverse(P)}.
```
Count pairs (anti-involution, symmetric path), whose total is |A| F_θ/|C_A(θ)|, and divide by |A| (free action on the full path ordering). A symmetric path determines its anti-involution uniquely: pair each path site with its reversed partner. It produces exactly a GS chart, not a labeled tournament count. Under the involution P↦ reverse(θ(P)) on all directed Hamilton paths, F_θ≡H(T) mod 2. Rédei's parity says H(T) is odd; hence F_θ and g(T) are odd for *every* self-converse tournament. Non-self-converse T has no GS chart. This establishes a global parity of class fibers, independent of blue-line doubling.

## Multiplication over reversed strong-component pairs
Write the strong components in their unique ordered sequence (all intercomponent arcs point forward). Any Hamilton path visits each component contiguously; any anti-involution reverses the component order. Thus the left half has any nonempty strong components A_1,...,A_r, the right half has A_r^op,...,A_1^op, and the central component C is absent or self-converse strong. A GS chart is precisely a sequence of ordinary pinned charts on these left components, reflected to prescribe the right, with a central GS chart. The outer-component factor for a class is h(A_i), not H(A_i), and no extra centralizer factor is needed after the literal chart cut:
```
g(T)=g(C) product_i h(A_i),  H(T)=H(C) product_i H(A_i)^2.
```
Use g(empty)=H(empty)=1. In particular the joint H/GS-fiber formal series over self-converse classes factors for arbitrary real u,v:
```
sum_(T SC) g(T)^u H(T)^v z^|T|
 = [1+sum_(C strong SC) g(C)^u H(C)^v z^|C|]
   / [1−sum_(A strong) h(A)^u H(A)^(2v) z^(2|A|)].
```
This is a formal series, not a positive-radius assertion. Choosing u=v=0 counts classes; choosing u=1,v=0 counts physical GS charts.

## Closed central-core distribution and sharp high-order asymptotic
Let T_m=2^binom(m−1,2) for m≥1 (all ordinary pinned charts), T_0=1; G_n=2^floor((n−1)^2/4), including G_0=1. Let S_j count ordinary strong pinned charts, S(z)=1−1/T(z), and C_n count strong GS charts with C_0=1 meaning absent core. Then
```
C(z)=G(z)/T(z²)
C_n=G_n−sum_(1≤j≤floor(n/2)) S_j G_(n−2j).
# GS charts with central core size m = C_m T_((n−m)/2).
```
The latter holds for m≡n mod2, 0≤m≤n. In fact a choice of arbitrary ordinary pinned chart on the first (n−m)/2 sites, plus central strong GS, determines the whole chart; the SCC boundary ensures no double count. Tables C_1..C_9=1,0,1,3,14,59,495,4026,65017.

Probability of not being strong in uniform GS has first two exact asymptotic terms:
```
Pr(non-strong) = 2^(−(n−2)) + 2^(−3(n−4)) + O(n 2^(−4n+23)).
```
For n≥3, classify by the outermost strong component size j. S_1=1,S_2=0,S_3=1. The ratio G_(n−2j)/G_n is exactly 2^(−j(n−1−j)). The remaining terms with j≥4 have upper bound 2^(−jn+(3j²−j)/2+1), using S_j≤T_j. This exponent is convex in j, so the maximum on [4,n/2] is attained at one endpoint; for sufficiently large n it is at j=4, equal to −4n+23. Thus a single outer singleton pair accounts for essentially all non-strong GS words. This is for uniform *charts*, not uniform SC isomorphism classes. The central-empty (m=0) or singleton (m=1) sector has exactly T_floor(n/2) charts, giving an exact large-deviation count.

Three archive parallels: [self-converse uniform-class Hamilton moment transfer](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/research/lagrange-self-converse-uniform-class-hamilton-moment-transfer.md) keeps centralizer weighting separate from fixed-cube weight; [reversal Lucas clock centralizer](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/session93_reversal_lucas_clocks_20261029/holonomy/FULL_CENTRALIZER_GENERATION.md) separates the paired factors from the middle register; [good-cut SCC defect S95](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/07-reflections/good-cut-is-scc-defect-s95.md) gives the physical cut interpretation. The [peer's substitution boundary](https://github.com/eliottcassidy2000/each-problem/commit/8ae71e259126d6a805b2ed190c300321c05fc152) clarifies the reason the product is valid here: the SCC quotient is transitive, not an arbitrary strong exterior. Searches across each-problem and supporting abstract-structures, numerology and translations found no identical central-core distribution with GS multiplicity. No conjecture about unrestricted A000568 term reading or Chan–Pak follows.

## Replay
Enumerated every GS chart at n=1..9 (70,232) and reconstructed SCCs by literal ancestral cuts. Checked the palindromic component sizes and complete central-size distribution C_m T_((n−m)/2). JS function body:
```js
function comps(n,mask){let I=new Map(),V=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){let a=i,b=n-1-j;if(a>b)[a,b]=[b,a];let k=a+','+b;if(!I.has(k)){I.set(k,V.length);V.push(k)}}function asc(i,j){if(j===i+1)return 0;let a=i,b=n-1-j;if(a>b)[a,b]=[b,a];return mask>>I.get(a+','+b)&1}let cuts=[0];for(let j=1;j<n;j++){let good=true;for(let a=0;a<j&&good;a++)for(let b=j;b<n;b++)if(asc(a,b)){good=false;break}if(good)cuts.push(j)}cuts.push(n);return cuts.slice(1).map((k,i)=>k-cuts[i])}
let G=[1],C=[1],T=[1],S=[0],checks=0,out=[];for(let n=1;n<=9;n++){G[n]=2**Math.floor((n-1)**2/4);T[n]=2**((n-1)*(n-2)/2);S[n]=T[n];for(let j=1;j<n;j++)S[n]-=S[j]*T[n-j];C[n]=G[n];for(let j=1;j<=n/2;j++)C[n]-=S[j]*G[n-2*j];let counts=new Map();for(let mask=0;mask<G[n];mask++){let a=comps(n,mask);if(a.some((x,i)=>x!==a[a.length-1-i]))throw Error("asymmetry");let m=a.length%2?a[a.length>>1]:0;counts.set(m,(counts.get(m)||0)+1);checks++}for(let m=0;m<=n;m++)if((n-m)%2===0){let pred=C[m]*T[(n-m)/2];if(pred!==(counts.get(m)||0))throw Error(JSON.stringify({n,m,pred,got:counts.get(m)}))}out.push({n,GS:G[n],strong:C[n],dist:[...counts].sort((a,b)=>a[0]-b[0])})}return{checks,out}
```
