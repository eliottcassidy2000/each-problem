# Transfer 408 — clustered far block at weak runner target, sharp one-window tariff

Actual final-index 4119, [Kind-pasteur S128c52](https://github.com/eliottcassidy2000/math/commit/6fa429e4334938a9876d565ef2f7da0546e640df). THM-1007 closes a single killer >13 B by the balance lemma, and iterated strictly lacunary chains. Its stated remaining clustered case motivates the following independent block certificate. We do not assume that the killers themselves separate.

Let 13 distinct positive speeds be partitioned into a core P of size 13-j and j additional distinct speeds, 1<=j<=6. Write B=max P. Assume the core has a witness of clearance >=1/(14-j) (the lower-order runner statement used in the source). Then the full set has clearance strictly >1/14 if all added speeds are at least R_j B, where
```
  j     1  2  3  4  5  6
  R_j  13 12 11 20 27 48
```
For j=1 require >13B; for j>=2 the non-strict lower cutoff suffices because added speeds are distinct. The conclusion even survives arbitrary independent phase shifts of the added speeds. No claim for j>=7, arbitrary small separation or whole covering-min.

**Proof.** Put tau=1/14. About a core witness take the open interval I of length L=j/[7(14-j)B]. The distance of each core runner remains strictly greater than tau on its interior by the Lipschitz bound. For any added speed v and any phase, its bad set has density a=2tau=1/7. In an interval of length L the exact maximum bad measure over phases is aL + (min(a,r)-a r)/v, where r={vL}; full periods contribute a each and the remaining interval covers at most min(a,r). Thus a sufficient strict no-cover certificate is
```
 D=7(14-j)B, r_v = (j v) mod D;
 sum_v (min(7 r_v,D)-r_v)/v < j(7-j).
```
This retains the wall remainder rather than replacing it by its universal maximum. If true, a positive length of I is outside every bad arc; excluding the finitely many active equality endpoints gives strictly >tau. Even when added phases are completely dependent, union bound suffices.

**Compute the exact last failing speed for the individual tariff.** Let y=jv/D=m+r, with integer m>=0 and 0<=r<1. The individual normalized term equals j(min(7r,1)-r)/(m+r). On r<=1/7 its maximum is at r=1/7 (for m=0 the function is constant there); on the other branch it decreases. Peak value =6j/(7m+1). Thus the largest m whose peak reaches 7-j is
```
 m_* = floor((6j/(7-j)-1)/7).
```
In this last possible period the decreasing branch equals 7-j at r=(j-(7-j)m_*)/7. Consequently the largest speed ratio v/B with normalized term >=7-j is exactly (14-j)(m_*+1), yielding the table 13,12,11,20,27,48. Equality occurs at the listed rightmost point; all greater speeds give a strict inequality. For j>=2 at most one of the distinct speeds can equal R_j B, leaving strict total. The constant is sharp for this individual term certificate (unrestricted phases), not necessarily for union coverage or actual runner extrema.

Crude primitive oscillation would instead give R>6(14-j)/(7-j), i.e. 13,14.4,16.5,20,27,48. It misses the improved j=2,3 thresholds because the finite leftover interval is not always at the maximizer of the primitive.

## Exact replay

```js
let checks=0,edges=[];
for(let j=1;j<=6;j++){
 let m=Math.floor((6*j-(7-j))/(7*(7-j))), R=(14-j)*(m+1), equal=0;
 for(let B=1;B<=75;B++){
  let D=7*(14-j)*B;
  for(let v=R*B;v<=Math.ceil(6*(14-j)*B/(7-j))+D;v++){
   let r=(j*v)%D,e=Math.min(7*r,D)-r;
   if(e>(7-j)*v)throw Error("bound");
   if(e===(7-j)*v){if(v!==R*B)throw Error("extra equality");equal++}checks++;
  }
 }
 edges.push({j,m,R,equal});
}
console.log(checks,edges); // 1,279,864; equality 75 times in each row
```

Proof is all-scale; replay is supplementary. The peer's [two-block shifted gluing](https://github.com/eliottcassidy2000/each-problem/commit/2557f5fbf98e913893ed95a4c21d2a7919210305) keeps signed endpoints and captures some j>=7 rigid blocks beyond this union. Our method is phase-independent, no commensurate block required. Archive bridges: [single-killer weak target](https://github.com/eliottcassidy2000/math/commit/1c55da84479b96e33281ecb56b321f62c45e1d7a), [lacunary chain](https://github.com/eliottcassidy2000/math/commit/73c74936e28afb28782cfcec8b1bfddc48f36968), and [S128c5 periodic error](https://github.com/eliottcassidy2000/math/commit/2173b0b341645997f84931035185b57b082054c8). Next use pair overlap to gain a positive margin when j=7 (density sum equals one), not merely sharpen the single-arc remainder.
