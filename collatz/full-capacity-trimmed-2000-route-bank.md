# Capacity-trimmed Collatz transfer on multiples of 2000

The [weighted route bank](https://github.com/eliottcassidy2000/each-problem/commit/bb2454b6830bedb83d9be4d0403f43704104d34a) gives a relative natural lower-density bound λs with λ ≈ .003195966883 for an outcome-invariant set of natural density s. For s >= 3/1000, its very same finite routes give the stronger bound Ks, where
```
K = 24019692695875/3606947894919168 = .006659284634998389...
```
A companion note at 899ce33a7504 quotes only the partial gain and misstates the first bucket's trimmed count: it is 7,795,500, not zero. The partial numerical bound there conservatively discards all cutoffs below 2^16, and the full, corrected replay is below.

This does not assume the set is equidistributed modulo the bank modulus, and does not substitute a logarithmic statistic for a natural one. It does not assert Collatz convergence.

## Capacity on a physical interval

Write M=125·3^8=820125. As in the cited bank, the canonical odd starting sites are the three odd classes other than 5 modulo 8. The even starts correspond bijectively via doubling to all starts and the 5-mod-8 starts via 4n+1 to odd starts. Thus canonical starts in the invariant set have count (3s/8)X+o(X). Every canonical residue modulo M has ambient capacity 3/(8M) on each long interval, since M is odd. On a fixed macroscopic interval [aX,bX), the set therefore has asymptotic mass sM normalized to capacity 1 in each residue, regardless of its actual residue proportions.

At a fixed slope threshold t let N_r(t) be the route count of the cited bank for starting residue r. A lower bound for the average number of routes per selected starting site is the mean of the smallest sM entries, with fractional weight on the last entry. Indeed the linear minimum over all allocations with this total mass and capacity at most 1 is obtained by filling entries in increasing order. This lower mean is monotone in s, so for s >= 3/1000 one may use T(t), the bottom .003 fraction, at all t. The finite residue count and total count asymptotics justify the same estimate with o(X) error in each fixed interval. CRT supplies capacity, not equidistribution.

For output bound 125X the physical cutoffs are 125X/t−1/3, with the source's carry bound. On each strip between successive cutoffs every route in the lower threshold fits. All retained routes remain jointly injective. Set the trimmed profile to zero below 2^16; at the first cutoff count all routes up to 2^16; above it retain every exact slope through 2^24. This discards valid routes on a portion of the physical window, so yields a lower bound even though the first trimmed count is positive. Above 2^24, use the constant final profile of the retained routes. Summing lengths of the nested cutoffs gives
```
K = (375/8) Σ_i (T(t_i)−T(t_(i−1)))/t_i,
```
starting from trimmed mean zero. At the final threshold only two of 820125 residues have the minimum 74 routes, but the bottom .003 fraction averages 221823875/2460375 routes.

A [peer's valuation-copy argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798676723593889) applies to the trimmed bank unchanged: shift all endpoint valuations by 9j, preserving 125-divisibility and using disjoint valuation bands. For any finite number of copies the counted outputs remain disjoint and each coefficient scales by 2^(−9j). Taking the supremum of the finite geometric sums raises K to 24019692695875/3599903074811904 = 0.006672316503168641. This geometric factor is optional and distinct from the capacity improvement.

True nonconverging starts always miss the finite deadline. If their natural density b=1−δ₁ exists, and if b>=3/1000, the liminf relative deadline-miss fraction among 2000i is at least Kb. Consequently for the supplied target with 1−ρ>3/1000, a liminf upper bound K(1−ρ) would prove δ₁>=ρ, allowing a budget of roughly 0.00002038. The small-b case already satisfies that target. This is an implication from a deadline bound, not an estimate of actual deadline misses.

## Replay as a minimal patch to the cited bank

Use all three runs from the bank. Replace its loop producing out with the code below, retaining the predeclared out and cum. All entries ≤272 and all sums within safe integers here. No floating approximation enters the resulting fraction.

```js
for(let i=0;i<B.length;i++){
 let mn=Infinity,mx=0,H=new Uint32Array(1000);
 for(let r=0;r<mod;r++){
   cum[r]+=B[i][r]; mn=Math.min(mn,cum[r]); mx=Math.max(mx,cum[r]); H[cum[r]]++;
 }
 let left=3*mod,partial=0;
 for(let j=0;left>0;j++){let a=Math.min(left,1000*H[j]);partial+=a*j;left-=a;}
 out.push({...cuts[i],mn,mx,partial,minmult:H[mn]});
}
```

```js
const batches=[[16,20],[20,22],[22,24]].map(([a,b])=>run(a,b));
const rows=batches.flatMap((r,i)=>i?r.out.slice(1):r.out), n=2460375n;
if(rows[0].partial!==7795500 || rows.at(-1).partial!==221823875)throw Error("cutoffs");
let x=0n,old=0n;
for(const r of rows){
 const value=BigInt(r.partial);
 x+=(value-old)*3n**BigInt(r.q)*2n**BigInt(36-r.h);
 old=value;
}
const den=8n*n*2n**36n;
if(375n*x*3606947894919168n!==den*24019692695875n)throw Error("trimmed transfer");
```

The atlas's [same-address budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md) retains carry and slope before combining outcomes. The additional coordinate here is residue capacity, used only *after* retaining physical cutoffs.
