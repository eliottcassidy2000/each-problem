# Exact random odd-cycle packing law: two-colored odd permutations, geometric sticks, and Poisson counts

Littlewood archive pass 465/5413, index201. [Opus S60b](https://github.com/eliottcassidy2000/math/commit/73ff56a57a447c7c09442a6439cf286a5d319d4e) asks for a formal bridge between the random triangle weighting of Adler–Alon–Ross and the odd-cycle packing polynomial. Instead of identifying their random variables, derive the exact random object induced by the packing weight. Historical maximum-count bounds in the archive are not current claims (see the later [Divoux–Wang deduction](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6)).

## 1. An exact marked ensemble

Let T be a uniform labeled random tournament on n>=1 vertices. Write H(T)=Σ_P 2^|P| over packs P of vertex-disjoint directed odd cycles of length at least three, by the [Grinberg–Stanley identity and the peer's squarefree proof](https://github.com/eliottcassidy2000/each-problem/commit/031fcad99ece285b2c25c90ac8693af791b2de55). Given T, choose a pack with probability 2^|P|/H(T).

First tilt the tournament probability by H/EH. This makes every compatible pair (T,P) have joint probability proportional to 2^|P|. Encode P as a permutation pi whose cycles are the directed cycles, filling unused sites by singletons. Write f=number of singletons and c=number of cycles including singletons. Because the forced cycle arcs are all distinct, feasibility probability for pi is 2^(-(n-f)). The pack weight is 2^(c-f). Their product is 2^(c-n). Since EH=n!/2^(n-1),
```
Pr_tilt(pi) = 2^c / (2 n!)   for every permutation with only odd cycles.
```
Equivalently, take a uniformly random permutation with only odd cycles, each independently distinguished by one of two colors, where uniformity is over the **colored objects**, not over uncolored permutations. Exactly 2n! colored objects exist. This follows also from the exponential generating function
```
A(x) = exp(Σ_(odd l>=1) 2 x^l/l) = (1+x)/(1-x),
a_0=1, a_j=[x^j]A=2 for j>=1.
```
Given the sampled odd permutation, fill all remaining tournament edges as independent fair bits. This is an exact sampler of the tilted joint ensemble; no Hamilton DP is needed. This is a different random object from a fixed set of triangle appearances in the older paper.

By [the already proved uniform tournament Walsh variance bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38),
```
TV(tilted T, uniform T) <= (1/2) sqrt(Var(H)/(EH)^2)
                        <= (1/2) sqrt(exp(4/n)-1).
```
The latter follows by summing the bound (4/n)^k/k! over all nonconstant even Walsh degrees. The conditional pack law given T is unchanged by tilting, so the **same** TV bound holds for the whole marked joint law and every projection. In particular this gives an approximate sampler for the original joint ensemble (uniform T followed by weighted P).

## 2. Exact size-biased deletion, and the macroscopic law

In the colored permutation law, let L be the length of the cycle containing a specified vertex. Counting the label choices, cycle order, two colors, and remainder gives
```
Pr(L=l) = (2/n) a_(n-l)/a_n,   l odd, 1<=l<=n; otherwise zero.
```
Conditional on that cycle, the remaining permutation has the identical law on its remaining sites. This is a particularly simple regenerative kernel: if s sites remain, sample J uniformly from 1,...,s, and round J down to the nearest odd integer. The resulting L has exactly the required distribution. Thus a cycle containing a given label has the size of a uniform cut, rounded down to odd, including a single half-weight terminal option when s is odd.

Use independent continuous uniforms U_i and J_i=ceil(s U_i). Each remaining-segment decrement differs from s U_i by at most one site. Coupling the normalized sizes to the continuous sticks U_i prod_(j<i)(1-U_j) gives residual error at most i/n after i steps, and individual length error at most i/n. Truncate after k=ceil(log2 n) sticks: sum the errors O(k²/n), and charge the remaining two masses, whose expectation is <=2*2^(-k)+k/n. This proves an explicit O(log² n/n) expected l1 distance to the GEM(1) stick-breaking law (defined here by independent uniform cuts), hence the sorted sizes converge to PD(1), the decreasing rearrangement. Sorting is nonexpansive for l1. Unused singleton size vanishes in the normalized vector. For the original un-tilted T ensemble, add O(n^(-1/2)) to bounded metrics using the TV transfer.

## 3. Small odd cycles: exact factorial moments and a growing bank

Let N_l count cycles of length odd l (N_1 is unused vertices). For any finite nonnegative moment orders r_l and d=Σ l r_l<=n, marking ordered cycles in the colored permutation EGF gives
```
E prod_l (N_l)_(r_l) = prod_l (2/l)^(r_l) * a_(n-d)/a_n.
```
It is *exactly* the independent Poisson factorial moment when d<n; at d=n it is half, and at d>n zero.

There is quantitative total variation convergence for the whole bank B of odd l<=K. Put lambda_l=2/l, G(x)=Σ_(l in B) lambda_l x^l, lambda=G(1), and let Z_l,Z'_l be independent Poisson(lambda_l). For a count vector c set d=Σl c_l. Its probability is
```
(prod_l lambda_l^c_l/c_l!) [x^(n-d)] A(x) exp(-G(x)) / a_n.
```
For d>n interpret the coefficient as zero. Compare with the independent Poisson probability, whose remaining factor is exp(-lambda). The coefficient [x^j]exp(-G) has absolute value at most [x^j]exp(G). Since a_r/a_n=1 for r>0, 1/2 for r=0, zero for r<0, the error in that remaining factor is bounded by the sum of positive coefficients of exp(G) at j>=n-d. Summing over c (including d>n) therefore gives
```
TV((N_l)_(l in B),(Z_l)_(l in B))
 <= (1/2) exp(2 lambda) Pr(Σ_(l in B) l(Z_l+Z'_l) >= n)
 <= C K² exp(-n/K).
```
For the final bound lambda<=log K+O(1), and Markov at parameter 1/K costs only exp(2 Σ lambda_l (exp(l/K)-1))=O(1), since exp(l/K)-1<=(e-1)l/K. In particular the joint bank converges to independent Poisson variables for K=o(n/log n). Under uniform tournaments followed by weighted packs the error gains only O(n^(-1/2)). In particular there are asymptotically Poi(2) unused vertices, Poi(2/3) packed triangles, Poi(2/5) packed pentagons, jointly independent at any fixed finite bank. The mass is carried by long cycles, not by a growing count of selected triangles. No deterministic extremal board conclusion or conditional-for-each-T limit is implied.

## Exact replay

Enumerate every odd permutation through n=8, verify the 2n! normalization and all first-cycle length weights. Independently enumerate every labeled tournament through n=5 and every possible directed odd pack; compare the weighted shape distribution to the colored permutation law. 53 exact checks.
```js
function fact(n){let x=1n;for(let i=1;i<=n;i++)x*=BigInt(i);return x}
let checks=0,rows=[];for(let n=1;n<=8;n++){let perms=[],first=Array(n+1).fill(0n),total=0n,counts=new Map(),E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let idx=Array.from({length:n},()=>Array(n));E.forEach(([a,b],i)=>idx[a][b]=idx[b][a]=i);
function go(a,M){if(a.length<n){for(let k=0;k<n;k++)if(!(M>>k&1))go(a.concat(k),M|1<<k);return}let used=0,L=[],arcs=[],firstsize=0;for(let i=0;i<n;i++)if(!(used>>i&1)){let x=i,l=0;do{used|=1<<x;l++;x=a[x]}while(x!==i);if(l%2===0)return;if(i===0)firstsize=l;L.push(l);if(l>1){x=i;do{arcs.push([x,a[x]]);x=a[x]}while(x!==i)}}let w=2n**BigInt(L.length);total+=w;first[firstsize]+=w;let key=L.slice().sort((a,b)=>a-b).join(",");counts.set(key,(counts.get(key)??0n)+w);if(n<=5){let on=0,off=0;for(let [x,y] of arcs){let b=1<<idx[x][y];if(x<y)on|=b;else off|=b;}perms.push({on,off,w:2n**BigInt(L.filter(l=>l>1).length),key})}}
go([],0);if(total!==2n*fact(n))throw Error("norm");checks++;for(let l=1;l<=n;l++){let e=l%2?(l===n?1n:2n)*total/BigInt(n):0n;if(first[l]!==e)throw Error([n,l]);checks++}
if(n<=5){let obs=new Map(),tot=0n;for(let a=0;a<2**E.length;a++)for(let p of perms)if((a&p.on)===p.on&&!(a&p.off)){tot+=p.w;obs.set(p.key,(obs.get(p.key)??0n)+p.w)}for(let [key,w] of counts){if(obs.get(key)*total!==w*tot)throw Error([n,key]);checks++}}
rows.push([n,String(total),counts.size]);}
return {checks,rows};
```

## Cross-index

* [A000568 pinned-reader orbit tilt](https://github.com/eliottcassidy2000/math/blob/041fc0f786755b7cde51860c5def8a2aa13884da/05-knowledge/results/a000568_pinned_reader_rigidity_poisson_and_orbit_tilt_20261211.md): changing the measure changes a Poisson rank law, so the actual H tilt must be specified.
* [Pollock grazing prime-factor shape law](https://github.com/eliottcassidy2000/math/blob/041fc0f786755b7cde51860c5def8a2aa13884da/05-knowledge/results/pollock_grazing_critical_gcd_tilt_prime_factor_shape_law_20261211.md): the same PD(1) macroscopic distribution arises under a critical gcd weight, although the arithmetic proof uses a different sampling mechanism.
* [Erdos600 random permutation matching](https://github.com/eliottcassidy2000/math/blob/041fc0f786755b7cde51860c5def8a2aa13884da/research/hadamard-erdos600-unrestricted-shore-permutation-poisson-matching.md): a factorial-moment small-component law is different from independence of all physical placements.
* [Peer fixed-support packing proof](https://github.com/eliottcassidy2000/each-problem/commit/031fcad99ece285b2c25c90ac8693af791b2de55): the singleton filling in the squarefree identity yields exactly the extra two colors per unused vertex after averaging.
