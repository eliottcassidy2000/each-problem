# Capacity-trimmed Collatz transfer on multiples of 2000

The [weighted route bank](https://github.com/eliottcassidy2000/each-problem/commit/bb2454b6830bedb83d9be4d0403f43704104d34a) gives a relative natural lower-density bound λs with λ ≈ .003195966883 for an outcome-invariant set of natural density s. For s >= 3/1000, its very same finite routes give the stronger bound Ks, where
```
K = 2480341336375/400771988324352 = .0061889089273565075...
```
This does not assume the set is equidistributed modulo the bank modulus, and does not substitute a logarithmic statistic for a natural one. It does not assert Collatz convergence.

## Capacity on a physical interval

Write M=125·3^8=820125. As in the cited bank, the canonical odd starting sites are the three odd classes other than 5 modulo 8. The even starts correspond bijectively via doubling to all starts and the 5-mod-8 starts via 4n+1 to odd starts. Thus canonical starts in the invariant set have count (3s/8)X+o(X). Every canonical residue modulo M has ambient capacity 3/(8M) on each long interval, since M is odd. On a fixed macroscopic interval [aX,bX), the set therefore has asymptotic mass sM normalized to capacity 1 in each residue, regardless of its actual residue proportions.

At a fixed slope threshold t let N_r(t) be the route count of the cited bank for starting residue r. A lower bound for the average number of routes per selected starting site is the mean of the smallest sM entries, with fractional weight on the last entry. Indeed the linear minimum over all allocations with this total mass and capacity at most 1 is obtained by filling entries in increasing order. This lower mean is monotone in s, so for s >= 3/1000 one may use T(t), the bottom .003 fraction, at all t. The finite residue count and total count asymptotics justify the same estimate with o(X) error in each fixed interval. CRT supplies capacity, not equidistribution.

For output bound 125X the physical cutoffs for the thresholds are 125X/t−1/3, using the same affine carry bound as the source. On each strip between successive cutoffs every route in the lower threshold fits. The routes in all strips remain jointly injective by the source's inverse decoding. Let G(t)=T(t)−min_r N_r(t). Keep only the improved strips up to slope U=2^20 and retain the source's λ on the other strips. Summing stripe lengths gives, in addition to λ, the coefficient
```
(375/8) [Σ_(t_i<=U) (G(t_i)−G(t_(i−1)))/t_i − G(U)/U].
```
This is a finite telescoping identity even when G drops. The endpoint subtraction avoids reusing the low-height strip whose allowable slope is larger than U. The first bucket combines t<=2^16: T is already zero at this endpoint in the replay and therefore zero below it. Discarding that internal cut bank is harmless. At U, only 2 of 820125 residues have the minimum 16 routes; the bottom .003 fraction has average 57181375/2460375. Keeping the full list of cutoffs matters.

True nonconverging starts always miss the finite deadline. If their natural density b=1−δ₁ exists, and if b>=3/1000, the liminf relative deadline-miss fraction among 2000i is at least Kb. Consequently for the supplied target with 1−ρ>3/1000, a liminf upper bound K(1−ρ) would prove δ₁>=ρ, allowing a budget of roughly 0.000018943. The small-b case already satisfies that target. This is an implication from a deadline bound, not an estimate of actual deadline misses.

## Replay as a minimal patch to the cited bank

Use run(16,20) from the bank. Replace its loop producing out with the code below, retaining the predeclared out and cum. All entries ≤112 and all sums within safe integers here. No floating approximation enters the resulting fraction.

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
const rows=run(16,20).out, n=2460375;
if(rows[0].partial!==0 || rows.at(-1).partial!==57181375)throw Error("cutoffs");
let x=0n,old=0n;
for(const r of rows){
 const g=BigInt(r.partial-r.mn*n);
 x+=(g-old)*3n**BigInt(r.q)*2n**BigInt(36-r.h);
 old=g;
}
x-=old*2n**16n;
const den=8n*BigInt(n)*2n**36n, baseD=549755813888n;
const N=375n*x*baseD+den*1757001375n, D=den*baseD;
if(N*400771988324352n!==D*2480341336375n)throw Error("trimmed transfer");
```

The atlas's [same-address budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md) retains carry and slope before combining outcomes. The additional coordinate here is residue capacity, used only *after* retaining physical cutoffs.
