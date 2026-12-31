# Unequal-threshold Sylvester tariff: exact two-stream merge

Source: [M54146.elim, pinned actual code](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/Q/M54146.lean). The previous equal-threshold two-row Ferrers tariff generalizes to independent thresholds without testing matchings.

Let F,G have degrees a,b in y. Their Sylvester board has b F-rows with shifts i=0,...,b-1 and a G-rows with shifts j=0,...,a-1. Assume the coefficient lower orders are f(q),g(q) respectively, for nonincreasing discrete convex f on [0,a] and g on [0,b]. Put A_j=f(j)-f(j+1), B_i=g(i)-g(i+1). Both marginal lists are nonnegative and nonincreasing. Then the minimum over all legal determinant matchings is exactly

    S = b f(0)+a g(0) - sum_{i=0}^{b-1} sum_{j=0}^{a-1} max(A_j,B_i).

In particular for f(j)=(s_F-wj)_+, g(i)=(s_G-wi)_+ the formula is exact for arbitrary independent thresholds. It is also valid if a,b differ or one degree is zero. The actual resultant has lower order at least S, since cancellation only increases order. This is an exact optimization of permitted determinant matchings, not a claim of algebraic noncancellation.

Proof: uncross rows within each family. If shifts p<q were assigned c>d, then swapping preserves both row windows: d≥q>p and d<c≤p+degree, while c>d≥q and c≤p+degree≤q+degree. The old two coefficient exponents are extremes, the new ones lie between them with identical sum, so convexity does not increase total cost. An optimum therefore has increasing column assignments within each family. Every such assignment is an interleaving of the two row lists and corresponds to a path from (0,0) to (b,a). An F-row after i F-rows and j G-rows uses column i+j, shift i, and pays f(j); a G-row pays g(i).

Charge b f(0)+a g(0) before any crossing. For each pair (i,j), if G_j precedes F_i, the saving is A_j; otherwise the saving is B_i. Hence every path saves at most sum max(A_j,B_i). This bound is attained simultaneously: sort the F-row marks B_i and G-row marks A_j jointly in descending order, preserving internal order on ties. It is a legal interleaving because each family's marks are already nonincreasing. This is a two-stream merge, not arbitrary assignment search.

The exact upper weighted degree with separate coefficient caps N_F,N_G is b N_F+a N_G-abw, because the sum of chosen coefficient exponents in every matching is ab (column sum minus shift sum). These statements apply after the source's triangular-translation transport of the lower orders, when the given degree bounds hold for the displayed matrix and the resultant is nonzero.

Special cases:
* equal thresholds recover the sorted-shift Ferrers histogram, including m=min(a,b) and M=max(a,b): f(0)+2sum_{j=1}^{m-1}f(j)+(M-m+1)f(m);
* both thresholds beyond their respective full coefficient ranges give S=b s_F+a s_G-abw;
* if s_F>=aw, then each A_j=w, so the optimization is independent of the G threshold: S=b(s_F-aw)+a s_G (for nonnegative s_G). The other case is symmetric.
* for general convex orders the double max sum can be computed in O(a+b) by merging the decreasing sequences with prefix sums, as well as reconstructing an optimal determinant term.

Archive: [Ferrers determinant multiplicity-order optimization](https://github.com/eliottcassidy2000/math/commit/2bf8b67e09399d83a85c95f57e7f5d6e54242f64) likewise exchanges permutation search for named cuts; [arbitrary-profile flagged ballot determinant](https://github.com/eliottcassidy2000/math/commit/953ecfb791cc2b7400cfa5f1173d438b5da0faec) keeps nonintersecting path constraints; [earlier sharper Sylvester replay](https://github.com/eliottcassidy2000/math/commit/9113ce25e65861f2b9ac1329fdbe5ac6dcc85b72) only has a common scalar threshold.

## Exact replay, 3,888 combinations
```js
let tests=0;for(let a=1;a<=4;a++)for(let b=1;b<=4;b++){
 let masks=new Map();function rec(r,used,p,q){if(r===a+b){let key=p.join()+":"+q.join();masks.set(key,[p.slice(),q.slice()]);return}let A=r<b,i=A?r:r-b,deg=A?a:b;for(let j=i;j<=i+deg;j++)if(!(used>>j&1)){let arr=A?p:q;arr[j-i]++;rec(r+1,used|(1<<j),p,q);arr[j-i]--}}
 rec(0,0,Array(a+1).fill(0),Array(b+1).fill(0));
 for(let u=0;u<=8;u++)for(let v=0;v<=8;v++)for(let w=1;w<=3;w++){
 let f=Array.from({length:a+1},(_,j)=>Math.max(0,u-w*j)),g=Array.from({length:b+1},(_,i)=>Math.max(0,v-w*i));
 let best=Infinity;for(let [p,q] of masks.values()){best=Math.min(best,p.reduce((s,x,j)=>s+x*f[j],0)+q.reduce((s,x,i)=>s+x*g[i],0))}
 let z=b*f[0]+a*g[0];for(let i=0;i<b;i++)for(let j=0;j<a;j++)z-=Math.max(f[j]-f[j+1],g[i]-g[i+1]);
 if(z!==best)throw Error([a,b,u,v,w,z,best]);tests++
 }
}console.log(tests)
```
