# The two Hamilton-count gaps disappear after one missing comparison

Source: [March 14 S83](https://github.com/eliottcassidy2000/math/commit/1cef150d26a1b19f515e3a28a203478a90a5638a). Its illustrative directed 7-cycle gives exactly seven Hamilton paths but leaves many unordered pairs blank. A sharper result: **one missing comparison suffices** for either H=7 or H=21, and both one-hole witnesses are smallest in vertex order. The adjacency rows below are binary masks, with bit j giving an arc toward j, indexed from zero.

|H|order|rows|missing pair|
|--:|--:|--|--|
|7|5|[14,28,8,16,1]|{2,4}|
|21|6|[30,44,56,32,2,17]|{3,4}|

For each witness, directly count Hamilton paths by choosing their first vertex and successively appending unused outneighbors. Every other pair has exactly one orientation. The minimum number of missing comparisons is one since 7 and 21 are the established all-order tournament gaps; minimum vertex sizes follow separately from completion monotonicity. Any orientation of a missing pair can only add paths, and the maximum tournament counts at orders four and five are 5 and 15 (8 and 64 rooted orientation charts respectively). The same bound holds at smaller orders by adding a source.

The one-hole structure gives a useful exact intersection picture. Let T_+,T_− be its two completions and P_+,P_− their sets of Hamilton paths. Their intersection consists exactly of paths that never use the disputed adjacency, so H(D)=|P_+∩P_−|. The two exclusive contributions are the two endpoint convolutions from S69, individually nonnegative. A count excluded by the positive odd-cycle packing theorem can thus be attained by an actual intersection of two nearby physically realizable counts, not by a formal adjustment to a packing coefficient.

Roots S64 literal gap witnesses, S69 marked endpoint differences, S81 actual versus formal composition. Shannon S283 distinguishes true endpoint effects from cross arcs; this is a deterministic completion model in which the one named pair is the only removed comparison.

<details><summary>Exact finite replay</summary>

```js
function missing(n,limit,targets){
const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);const A=new Uint16Array(n),D=new Uint16Array((1<<n)*n),N=(1<<n)-1,ans={};
function rec(i,g,m){if(i===E.length){D.fill(0);for(let j=0;j<n;j++)D[(1<<j)*n+j]=1;for(let s=1;s<N;s++)for(let j=0;j<n;j++)if(D[s*n+j])for(let b=A[j]&~s;b;b&=b-1)D[(s|(b&-b))*n+31-Math.clz32(b&-b)]+=D[s*n+j];let h=0;for(let j=0;j<n;j++)h+=D[N*n+j];if(targets.includes(h)&&(!(h in ans)||g<ans[h][0]))ans[h]=[g,m,[...A]];return;}
const [a,b]=E[i];A[a]|=1<<b;rec(i+1,g,m);A[a]^=1<<b;A[b]|=1<<a;rec(i+1,g,m+(1<<i));A[b]^=1<<a;if(g<limit)rec(i+1,g+1,m);
}
rec(0,0,0);return ans;}
for(const n of [3,4,5,6]) console.log(n,missing(n,1,[7,21]));
```

</details>
