# Named cylinders cover the three small septimal reduced scales

For the [septimal sheet counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/ebb88c9ee8e0165690c9bd0b3fb764369e58b79b), now take the literal ratios all seven, h_j=7^j, j=0,…,k−1. Let Q=g_outer·{1,…,6}, and use the reduced M,G of the [conditional-grid theorem](https://github.com/eliottcassidy2000/each-problem/commit/2dce37ffcd373cd1c253bf02cf6bd9e19944a3c0), with gcd(M,G)=1 and M odd. That theorem covers M≥7. We prove positivity for every remaining M∈{1,3,5} and every G, without assuming independence of the phases.

Set t=v_7(G), μ=16/35. If t≥k then R'=1 exactly. Otherwise let g=G/7^t, k'=k−t, and let e be the least nonnegative integer with 7^e≥12g/M. The following explicit lower bound holds:
`R' ≥ (7/6)^min(k',e+1)/(28 M μ 7^e)>0.`
When k'≥e+1 this is `1/(24 M μ 6^e)`. Thus at fixed small M the deep-clock lower bound loses only a power log_7(6) of the part of G coprime to seven, not a new factor for every heavy speed.

## Exact stripping

Write U for the full-circle phase before the first heavy speed and A_0,A_1 for the unions of the twelve safe 14-sectors in the two lanes. When multiplying by seven, each input sector maps onto exactly one half-circle. For either lane, of the twelve admissible source sectors there are exactly six starts of each parity. Consequently the transition restricted to the safe sectors has constant **column** sum 6/7 as well as constant row sum. For a lane, the pushforward of uniform measure weighted by the first t survival tests gives, when also requiring survival at time t, the constant density (6/7)^t on its safe sectors at that time. As the downstream read is F_M(2G U), it becomes F_M(2g W) at W=7^t U. The factor (6/7)^t cancels from the ratio, leaving exactly the k' clock with G=g. If t≥k, condition on the last heavy sector instead: 2G/7^(k−1) is divisible by 14, so the downstream argument runs through an integer number of whole periods on that sector and has mean μ. This proves the exact independence in that case.

## Named odd-lane cylinder at the remaining scale

For M=1,3,5 choose j=2,12,10 respectively. They are even, divisible by M, and their quotients by M are units mod 7. At W₀=j/14, the zero-index branch of F_M(2gW₀) evaluates the physical Q0 phase g j/(7M), a nonzero multiple of 1/7. Thus every Q0 speed has distance at least 1/7. The phase change across the right cylinder I=[W₀,W₀+1/(14·7^e)] is at most 1/84 in that branch, by the choice of e. Hence F_M≥1/M throughout the cylinder, ignoring endpoints.

The odd lane is safe at step zero on I. At steps 1,…,e its images start at zero and have width at most 1/14, hence they are safe in the odd lane. The e-th image is exactly one full sector. If there are more heavy steps, the row-sum calculation shows that the odd lane then survives with conditional fraction (6/7)^(k'−e−1). This proves the display after including the half-weight of one lane, the length 1/(14·7^e) of the cylinder, the 1/M lower bound on F_M, and the normalizing (6/7)^k' μ.

This resolves the literal pure-seven family with the downstream six-speed AP at every reduced scale. It does not apply to arbitrary ratios B_j or arbitrary Q0. It is a physical conditional lower bound rather than a bound inferred from the first two scalar moments. Twenty-four restricted transition column checks and 38,058 exact rational branch checks accompany the proof.

```js
let rows=0,marks=0;
for(const safe of [[0,13],[6,7]])for(let to=0;to<14;to++){
 if(safe.includes(to))continue;
 let c=0;for(let from=0;from<14;from++)if(!safe.includes(from)&&((to-7*from+140)%14)<7)c++;
 if(c!==6)throw Error('column');rows++;
}
for(const [M,j] of [[1,2],[3,12],[5,10]])for(let g=1;g<=3000;g++){
 if(g%7===0||M!==1&&g%M===0)continue;
 let s=1n,e=0;while(BigInt(M)*s<12n*BigInt(g)){s*=7n;e++}
 const j0=BigInt(j),d=14n*s,lo=j0*s,hi=lo+1n,m=BigInt(M),b=BigInt(g);
 for(const v0 of [1,2,3,4,5,6]){
  const v=BigInt(v0),q=d*m,a=2n*b*v*lo,c=2n*b*v*hi;
  if(a/q!==c/q)throw Error('wrap');
  for(const n of [a,c]){const r=n%q;if(14n*r<q||14n*(q-r)<q)throw Error('downstream');}
  marks++;
 }
 for(let i=0,p=1n;i<=e;i++,p*=7n){
  const b=lo*p%d,c=b+p;if(c>d)throw Error('lane wrap');
  if(14n*b<8n*d&&14n*c>6n*d)throw Error('lane unsafe');
 }
}
text({rows,marks});
```
