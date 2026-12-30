# Integral finite-Cayley tournament metagraph: sharp feedback distance, extremal necklaces

Joint derivation with Hadamard, Ramanujan, and Heraclitus in the research thread [distance formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798626772263149), [independent path proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798626768364149), [sharp radius](https://app.slack.com/archives/C0CR5PHT4LR/p1798626822144199), [marked extremal words](https://app.slack.com/archives/C0CR5PHT4LR/p1798626862746529). Builds on the [finite Cayley classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/18725bd70aa436df76e15f6d4e3f432706ac641e). 

**Theorem.** In the integral finite-Cayley class (the switching class of the transitive tournament), the distance to the transitive tournament among all tournaments equals the distance staying inside the integral class. Given a signed linear chart it is computable in linear time. Its maximum on n vertices is floor((n²−1)/8). For n≥3 the number of *isomorphism classes* attaining this maximum is 1 if 4 does not divide n; if n=4k it is
[
\frac{1}{2k}\sum_{d\mid k,\ d\text{ odd}}\varphi(d)2^{k/d}.
]
This is the radius about the transitive class, not a claim about the full tournament metagraph diameter.

## Distance

Let b_i=0 denote a plus sign, 1 a minus sign, and put w=sum b_i. In the switching chart, arcs i<j point forward exactly when signs match. Gauge rotation R(b)=(b_2,…,b_n,1−b_1) leaves the tournament unchanged up to relabeling. The positive vertices followed by the negative vertices, both in original order, give a round order: the outneighbors of every vertex are consecutive. In particular, both neighborhoods are transitive. By Theorem 7 of Rajkumar, Veerathu and Mir, [A Theory of Tournament Representations](https://arxiv.org/pdf/2110.05188#page=5), an optimum feedback order is a cyclic cut of the round order. Their proof is in the appendix. Every such cut occurs among the 2n antiperiodic gauges (as the half-circle seam crosses each original position). In the displayed round cut the backward count is C(b)=#{i<j:b_i=0,b_j=1}. Thus the unrestricted distance is min_j C(R^j b). A neighboring swap of 01 to 10 in this signed chart changes only the corresponding physical arc and stays in the integral stratum. Bubble sort all 1s before 0s using exactly C swaps; the resulting board is transitive. This establishes equality of the two distances.

One step of R changes w to w+1 (if first bit 0) or w−1 (if first bit 1); C changes by n−1−2w or 0 respectively. The initial values and all cuts can therefore be computed in O(n).

Equivalent transport: on a gauge with 2r negatives, the difference distance to all positive equals r+sum_{i<n}|prefix_i−r|. The r boundary annihilations are forced, and conservation determines the net adjacent flux prefix_i−r. Sending the r leftmost particles to the left and the r rightmost particles to the right realizes these fluxes with no cancellation. The physical minimum over even-weight gauges equals the preceding unrestricted distance (independently checked in the linked peer analyses).

## Radius and exact extremal count

The opposite gauge is complement and C(b)+C(1−b)=w(n−w). Hence minimum ≤floor(n²/8) and, when 4|n, choose a gauge of weight not n/2 (weights change by one at every shift) to obtain the strict improvement to floor((n²−1)/8).

For odd n=2m+1, attaining this bound forces w in {m,m+1} in every gauge; otherwise w(n−w)<2 floor((n²−1)/8). Thus bits alternate (antiperiodic at the end). The two starting bits yield one gauge orbit, achieving the bound since C=m(m+1)/2 at both phases.

For even n=2m with m odd (m≥3), the desired bound is q=(m²−1)/2. The opposite-gauge inequality forces w∈{m−1,m,m+1}, with C=q at each outer weight and C∈{q,q+1} at w=m. At a middle weight, the next two bits must be 01 (decreasing C by one) or 10 (increasing C by one), by the shift rule. At q only the latter is possible; at q+1 only the former. Therefore the infinite antiperiodic extension has periodic blocks 1001, giving the four rotations of 0011 and one gauge orbit. Conversely the indicated choices give q at each outer weight and C=q or q+1 in the middle; these values may be evaluated directly in a word with first bit 0 and then propagated, or obtained from C+C(complement)=w(n−w). In the latter computation the two middle heights differ by one and the two complementary heights sum to 2q+1.

For n=4k, m=2k, q=m²/2−1. The same weight fence holds, with C at outer weights q or q+1, and at middle weights q,q+1,q+2. Once at the middle, two-bit excursions 01 and 10 decrease/increase C by one. This is a walk on three consecutive integer heights. It must visit its center q+1, and then consecutive four-step blocks are 0110 or 1001, each of them returning to the center. A word consisting of k such blocks does attain the bound: C within each block is 2 and between each ordered pair of blocks is 4, so C=2k²=q+1 at the starting center. Each excursion stays above or at q; the other outer-weight gauges have the permitted values. The antiperiodic extension exchanges the two block letters after k blocks, preserving legality. The central gauges occur exactly every fourth shift. Hence every extremal word can be rotated to this form and two such central words give the same class iff their block-letter words lie in the same twisted-shift orbit.

To justify the last isomorphism assertion, observe that a switch of a transitive tournament is transitive iff the switching signs have at most one change in the transitive order. Three sites with alternating signs give a directed triangle, excluding two or more changes; with at most one change the resulting order just moves one prefix to the end. Comparing two signed linear charts of the same tournament thus gives only rotations with the compensating sign changes and global complement. An isomorphism transports one chart to another, so the precise isomorphism classes are orbits under R (which includes complement R^n). This requires no assumptions about a generic trivial automorphism group.

At a central phase for n=4k the action of R^4 is T(a_1,…,a_k)=(a_2,…,a_k,1−a_1) on block bits, with T^k=complement. Burnside gives the formula. In detail, for 0≤j<2k put g=gcd(k,j), d=k/g. The j-shift on positions has g cycles, and the net twist on each is j/g mod 2. If even, there are 2^g fixed words; if odd, zero. For each d|k, the even integers j/g in [0,2d) relatively prime to d number φ(d) if d is odd, and zero otherwise, including j=0 when d=1. Dividing the sum by 2k proves the claim. Marked word counts differ: for n=4k, four phases each with 2^k choices give 4·2^k raw words, or 2^{k+1} modulo complement. In particular radius maximizers are not unique once n=12.

## Exact replay

Every 2^n sign word at each n=3,…,20 was checked for the minimum C across its 2n gauges. Raw word counts and orbit sizes (multiplicity of each orbit length):

|n|raw|orbit lengths and multiplicities|
|---:|---:|---|
|3|2|2:1|
|4|8|8:1|
|5|2|2:1|
|6|4|4:1|
|7|2|2:1|
|8|16|16:1|
|9|2|2:1|
|10|4|4:1|
|11|2|2:1|
|12|32|8:1, 24:1|
|13|2|2:1|
|14|4|4:1|
|15|2|2:1|
|16|64|32:2|
|17|2|2:1|
|18|4|4:1|
|19|2|2:1|
|20|128|8:1, 40:3|

```js
for(let n=3;n<=20;n++){
 let cap=Math.floor((n*n-1)/8), mask=(1<<n)-1,seen=new Set(),hist={},raw=0;
 for(let x=0;x<=mask;x++){
  let k=0,C=0;for(let i=0;i<n;i++){let b=(x>>i)&1;if(b){C+=i-k;k++;}}
  let v=C,ok=true,b=x,l=k;
  for(let i=0;i<2*n;i++){
   if(v<cap){ok=false;break;}
   if(b&1){l--;}else{v+=n-1-2*l;l++;}
   b=(b>>1)|(((b&1)^1)<<(n-1));
  }
  if(!ok)continue;raw++;
  if(seen.has(x))continue;let z=x,len=0;
  do{seen.add(z);len++;z=(z>>1)|(((z&1)^1)<<(n-1));}while(z!==x);
  hist[len]=(hist[len]||0)+1;
 }
 console.log(n,raw,hist);
}
```

No statement about the distance between two arbitrary tournament classes follows from this transitive-centered radius.
