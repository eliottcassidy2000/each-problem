# Heavy negative charges exclude nine of the last 30 equality profiles

The [648-edge cap-one equality window](https://github.com/eliottcassidy2000/math/blob/0fb8ed1ef834bcea10110f01edef8c53cb65fa64/research/erdos600_order62_648_exclude_31_high_vertices_negative_edge_budget.md) has 32–35 high vertices, all degree 22. Use the [necessary charge-stock census](order62-cap-one-648-unit-high-charge.md), whose 110 unit-high profiles leave 30 in this window. Exactly nine of those fail the separate-negative-site Perron criterion under the following rational choices. No claim is made about the 21 survivors.

The criterion here is the one in [the separate-site weighted Gram proof](https://github.com/eliottcassidy2000/math/blob/8f03be27050c40855ecb38be5d3d755cdf995c03/research/erdos600_order62_651_single_degree_profile_centered_gram_20261214.md): for negative magnitudes a_i, take a Perron bound λ≥7+Σ a_i(10−a_i)/(λ+9−a_i). Its weight vector at a high vertex is one plus Σ a_i/(λ+9−a_i) over its marked negative neighbors. To absorb the missed-row term this proof needs the maximum weight ≤5; in all rows below it is even <2 (sum of charges ≤7 and every denominator exceeds 13). The cubic contradiction is

    (1.1−2r)·2(11h−216)+1.1r²h+(λ−1.1)(λ+r)² < 0.

| h | Negative magnitudes | λ | shift r |
|---:|---|---:|---:|
|32|3,1|8.94|4.69|
|32|4|8.75|4.79|
|33|3,2|9.35|4.87|
|33|4,1|9.22|4.93|
|34|3,3|9.68|5.07|
|34|4,1,1|9.66|5.08|
|34|4,2|9.61|5.10|
|35|4,1,1,1|10.09|5.21|
|35|4,2,1|10.04|5.23|

With the previous degree-window exclusions this eliminates **every charge −4 profile** in the last window, so every vertex in a hypothetical equality graph has degree between 14 and 22. It also excludes the listed three further partitions with a charge −3. In particular no graph verification or numerical eigenvalue evaluation is needed for this step.

```js
for(const [h,A,x,r] of [
 [32,[3,1],894,469],[32,[4],875,479],
 [33,[3,2],935,487],[33,[4,1],922,493],
 [34,[3,3],968,507],[34,[4,1,1],966,508],[34,[4,2],961,510],
 [35,[4,1,1,1],1009,521],[35,[4,2,1],1004,523]]){
 const d=A.map(a=>BigInt(x+900-100*a)), D=d.reduce((u,v)=>u*v,1n);
 if(BigInt(x-700)*D<A.reduce((s,a,i)=>s+BigInt(10000*a*(10-a))*(D/d[i]),0n))
  throw Error("Perron");
 const v=(110-2*r)*2*(11*h-216)*10000+110*r*r*h+(x-110)*(x+r)**2;
 if(v>=0)throw Error("Gram");
}
```

This is a profile exclusion, not a strict order-62 comparison. The hardest survivors have their negative budget spread across many light sites; their edge-overlap restrictions are stronger than their scalar Perron cap.
