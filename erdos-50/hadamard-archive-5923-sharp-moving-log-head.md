# Moving prime-log heads: near-linear mixing time and exact saturation law

Source: [S5923 moving-head log moments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/schanuel_two_clocks_and_log_moments_20261208/MOVING-HEAD.md) required a stretched logarithmic time exponent, and explicitly did not reach arbitrary fixed polynomial T=y^A. We resolve the natural averaged moment problem by combining the source's arithmetic lower bound on **short addresses** with a named-prime small-ball read on long addresses. It is not a pointwise Erdős #50 estimate or a Schanuel proof.

For fixed integer k≥1, put a_p=log(p/(p−1)), Φ_y(t)=Π_{p≤y}(1−1/p+e^(it a_p)/p) and
```
D_{k,y}=Π_{p≤y} Σ_{j=0}^k binom(k,j)^2 p^(−2j)(1−1/p)^(2(k−j)).
```
**Theorem A:** uniformly over translated intervals [t₀,t₀+T], the average of |Φ_y|^(2k) is asymptotic to D_{k,y} as y→∞ whenever T≥ y(log y)^(2k+2).
**Theorem B (sharp saturation):** for T,y→∞, starting at zero, with no relation required between them,
```
(1/T)∫_0^T |Φ_y(t)|^(2k) dt ∼ D_{k,min(y,T)}.
```
In particular at T=y^A for fixed A>0, the ratio to D_{k,y} tends to max(1,A^(−2k)). Thus the exponent threshold really is one, with equality included. This improves the previous sufficient time by an unbounded factor in the exponent and gives a limiting answer below the threshold.

## 1. Arithmetic expansion and short-address sector

Let S_p,T_p be independent Bin(k,1/p), c_p=S_p−T_p, A=Σ c_p a_p. The moment average is E[(1/T)∫exp(itA)dt]. At largest active prime the rational product exp(A) has nonzero valuation; hence A=0 iff every c_p=0, giving D exactly. For A≠0 the absolute interval average is at most min(1,2/(T|A|)) even after time translation.

Choose z a dyadic boundary of y, lying between (log y)^(2k+2) and twice that quantity. Partition p>z into full dyadic intervals (Y,2Y] starting at y and working downward. If no large prime active, use D₀=Π_{p≤z} p^|c_p|. As in the source, |A|≥1/D₀ and
Pr(D₀>Q)≤(C_k/u)^u, u=log Q/log z, for large u, by the binomial exponential moment and Chebyshev's Σ(log p)/p≪log z. Set Q=T/(log y)^(2k+1). Contribution from A≠0 with no large active prime is then ≤2Q/T+(C_k/u)^u=o((log y)^−2k) in the stated near-linear time range. Conditioning all large primes inactive is unnecessary; just upper-bound by the unconditioned low-address estimate.

## 2. Named pivot in a large prime block

Write q_p(j)=Pr(c_p=j), −k≤j≤k. For fixed nonzero j,
```
q_p(j)/q_p(0) ≍_k p^(-|j|).
```
This follows directly by keeping the binomial term S=|j|,T=0 (or reversed) for a lower bound, summing all finite terms for the upper bound, and q_p(0)≥(1−1/p)^(2k). Thus over a complete dyadic block these ratios at any given j are comparable by a constant depending only on k.

Let the block contain M primes and m active sites. Since each active probability ≤2k/p≤2k/Y, Markov gives Pr(m>M/2)≤4k/Y; summing the geometric blocks costs O_k(1/z). On the remaining configurations with at least one large active prime, choose the largest occupied block (its identity is determined by the block counts). Condition on all outside values and on the multiset of nonzero coefficients in the selected block, with 1≤m≤M/2. Choose one nonzero token of any fixed value j represented in the multiset, using uniform auxiliary labels on equal tokens, and reveal the positions of every other token. Among the M−m+1 unfilled positions the last token's distribution is proportional to q_p(j)/q_p(0), by independence and cancellation of the common all-zero baseline. Therefore **each possible prime has probability O_k(1/M)**, not the much weaker bound associated with an arbitrary preselected prime. This is the named ownership step.

All other contributions to A are now fixed. As a function of the unfilled prime p, A=A₀+j log(p/(p−1)), strictly monotone, with derivative magnitude ≥1/(4Y²) over (Y,2Y]. Hence |A|≤δ restricts p to an interval of length ≤8δY² and at most 8δY²+1 integer positions. PNT on full dyadic intervals gives M≫Y/log Y for Y≥z. Conditional small-ball probability is ≤C_k(δY+Y^−1)log Y. Since the selected block itself is determined by the conditioned counts, not a free unweighted union, averaging preserves the maximum bound:
```
Pr(|A|≤δ, good large-active sector)
≤ C_k[δ y log y + log z/z].
```
(For z large, log Y/Y decreases.)

The elementary layer-cake identity
E[min(1,2/(T|A|));good] = ∫_0^1 Pr(good and |A|≤2/(Tv)) dv
therefore bounds that sector by O_k(log z/z + η(1+log_+(1/η))) for η=y log y/T≤1, using the probability cap1. For η>1 use the trivial bound1. Add dense-sector probability O(1/z). At T≥y(log y)^(2k+2), η≤(log y)^(-2k−1), and η log(1/η) = o((log y)^−2k); the z term is also little-o at that scale. Adding Section1 proves Theorem A since D_{k,y}≍_k(log y)^(-2k), as in the source. The argument gives an explicit three-sector quantitative error as well as the asymptotic, uniformly in t₀. No absolute spacing of ALL rational addresses is assumed.

## 3. Saturation below and at the polynomial threshold

Given arbitrary T,y→∞, choose y₀=min(y,T/(log T)^(2k+3)), which also tends to infinity. Then T≥y₀(log y₀)^(2k+2) eventually, so Theorem A applies to Φ_{y₀} on [0,T]. If y₀=y there is nothing to add. Otherwise the prime factors from y₀ to min(y,T log T) change |Φ|^(2k) by a multiplicative 1+o(1) uniformly in t: each factor lies between (1−2/p)^(2k) and1, and Mertens gives Σ_{T/(log T)^(2k+3)<p≤T log T}1/p=o(1). For p>T log T, use a_p≤2/p and
|1−1/p+e^(it a_p)/p|²=1−2(1/p)(1−1/p)(1−cos(t a_p)).
For 0≤t≤T the sum of all lost squared-modulus terms is O(T²Σ_{p>T log T}p^-3)=O(1/log²T), even bounding by all integers. Their product is 1+o(1) uniformly. These estimates also apply to t₀=O(T); they are not uniform over arbitrary translated intervals after the head cutoff has moved beyond T.

Consequently |Φ_y(t)|^(2k)=(1+o(1))|Φ_{y₀}(t)|^(2k) uniformly on [0,T]. The diagonal ratio D_{k,y₀}/D_{k,min(y,T)}→1 by the same prime harmonic tail estimate. This proves Theorem B. For T=y^A, D_{k,y}∼C'_k(log y)^(-2k) by Mertens and the local diagonal expansion 1−2k/p+O_k(p^-2), so the explicit ratio follows for every A>0. The result concerns the full averaged Fourier moment, not its pointwise value conditioned on an exceptional center.

## 4. Three connections that really enter
The source S5923 short-address rational height budget, S5922 fixed-interface mixed-term cancellation, and S5921 exact named relative-edge decoder all distinguish unconditional aggregate inequalities from conditioning on the correct mark. Cauchy S216 named maximum matching amplitude and Littlewood S185 physical volume fence are parallel ways to retain the endpoint token rather than count anonymous choices. Here the conditional pivot is a genuinely selected prime with a proved distribution, not an assumption of independence among primes or among reciprocal logarithms.

## 5. Exploratory finite-time controls

For k=1, deterministic midpoint quadrature with spacing at most 1/4 gives the following illustrative ratios (floating-point approximations, not certified integration or the basis of the proof):
```
y       A=.5 ratio to D_y     A=1 ratio to D_y
101        5.55570               1.46995
1009       5.88312               1.26072
10007      5.56312               1.16696
lim        4                     1
```
At y=10007,A=.5 the ratio to D_min(y,T) is about1.42688; finite logs converge slowly. No numerical fit is used to assert the limit.
```js
function primes(y){let a=new Uint8Array(y+1),p=[];for(let i=2;i<=y;i++)if(!a[i]){p.push(i);for(let j=i*i;j<=y;j+=i)a[j]=1}return p}
for(let y of [101,1009,10007])for(let A of [.5,1]){let ps=primes(y),T=y**A,N=Math.ceil(T*4),D=1,Dmin=1;let terms=ps.map(p=>{let q=1/p,base=1-2*q*(1-q);D*=base;if(p<=Math.min(y,T))Dmin*=base;return [2*q*(1-q),Math.log(p/(p-1))]});let sum=0;for(let j=0;j<N;j++){let t=(j+.5)*T/N,v=1;for(let [a,b] of terms)v*=1-a*(1-Math.cos(t*b));sum+=v}console.log(y,A,sum/N/D,sum/N/Dmin)}
```
