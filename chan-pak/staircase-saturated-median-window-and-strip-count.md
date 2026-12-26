# Exact masked median windows for saturated staircase packs

Use the [staircase triangle-to-index-triple bijection](https://github.com/eliottcassidy2000/each-problem/commit/e0b308bd332e01e9e713b61deffc020f96132902) at k=3m. Specify the split pairs M={j_1<…<j_m}, and let W=[3m] minus M. Assign to each median one distinct smaller whole pair on the left and one distinct larger whole pair on the right. All whole pairs are used. This is a bipartite perfect matching of two copies of M against W.

More generally, only whole indices in L⊆W can be used on the left, and those in R⊆W on the right. Then feasibility is equivalent to the following (m+1)^2 Hall inequalities: for each r,s in [0,m], the union of the eligible W-indices smaller than j_r on the left and larger than j_(m−s+1) on the right has size at least r+s. A zero count omits its corresponding set. Indeed take the first r left demands and last s right demands. Their unions are those windows. Conversely any collection of left and right demands can be enlarged to all demands up to its largest left label and down to its smallest right label without altering its neighborhood. These maximal nested collections are exactly those tested. For masks that disallow particular (median,whole-index) pairs, neighborhoods need not remain nested, so this test does not claim to handle arbitrary edge masks.

For L=R=W the mixed constraints add nothing. If the endpoint windows are disjoint, the separate Hall charges add. If they overlap (including equal medians, which are outside W), their union is W. The separate inequalities reduce to
`2r ≤ j_r ≤ m+2r−1` for 1≤r≤m.
In particular, if some indices are forbidden as medians, greedily choose the smallest allowed increasing index in each of these displayed bands. An induction compares each greedy choice to the corresponding index of any valid solution. This decides existence even for a completely arbitrary forbidden-median set.

## Number of distinct median sets

Read whole indices as +1 and medians as −1. The inequalities say the walk from 0 to m in 3m steps stays inside [0,m]: the lower wall can first fail only at a median, and the upper wall is the lower wall in the reversed index word. The reflection/image formula is
`sum_l [C(3m,m+l(m+2))−C(3m,m−1+l(m+2))]`,
with binomial coefficients outside their range zero. It follows by summing free walk kernels from the shifted images of 0 and −2, at spacing 2(m+2). Opposite signs cancel at −1 and m+1, and only the original source contributes inside the strip at time zero. The remaining binomial terms give
`C(3m,m)−2C(3m,m−1)+C(3m,m−2)`.
Thus exactly (m²+m+2)/((2m+1)(2m+2)) of all m-subsets are feasible; this tends to 1/4. This counts marked median sets, not the Hamilton count or the multiplicity of saturated packs. The first eight numbers are 1, 4, 21, 121, 728, 4488, 28101, 177859.

## Exact replay

All median sets through m=8 for the count, and 10,800 role-mask instances against augmenting-path matching:

```javascript
function bin(n,k){if(k<0||k>n)return 0n;let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b;}
function hall(M,W,L,R){const m=M.length;for(let r=0;r<=m;r++)for(let s=0;s<=m;s++){let z=0;for(const w of W)if((r&&w<M[r-1]&&L.has(w))||(s&&w>M[m-s]&&R.has(w)))z++;if(z<r+s)return false;}return true;}
function match(M,W,L,R){const jobs=[...M.map(a=>W.filter(w=>w<a&&L.has(w))),...M.map(b=>W.filter(w=>w>b&&R.has(w)))],mate=new Map();function dfs(j,used){for(let w of jobs[j])if(!used.has(w)){used.add(w);if(!mate.has(w)||dfs(mate.get(w),used)){mate.set(w,j);return true;}}return false;}return jobs.every((_,i)=>dfs(i,new Set()));}
let passed=0, rows=[],seed=75;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>25);
for(let m=1;m<=8;m++){let n=3*m,k=0;function gen(i,M){if(M.length===m){let W=Array.from({length:n},(_,j)=>j+1).filter(j=>!M.includes(j));let f=M.every((j,r)=>2*r+2<=j&&j<=m+2*r+1);if(m<=5){if(f!==match(M,W,new Set(W),new Set(W)))throw Error('plain');for(let r=0;r<3;r++){let L=new Set(W.filter(()=>rng()%5!==0)),R=new Set(W.filter(()=>rng()%5!==0));if(hall(M,W,L,R)!==match(M,W,L,R))throw Error('masked');passed++;}}k+=+f;return;}for(let j=i;j<=n-(m-M.length)+1;j++)gen(j+1,[...M,j]);}gen(1,[]);if(BigInt(k)!==bin(n,m)-2n*bin(n,m-1)+bin(n,m-2))throw Error('count');rows.push([m,k]);}console.log({rows,passed});
```
