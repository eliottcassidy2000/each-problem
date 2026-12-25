# Separated thresholds improve three-center weighted repair to 32/23

Keep the literal two-shore model with both shores AP-free and the [44-pair residual bank](https://github.com/eliottcassidy2000/each-problem/commit/681ccd82454f4e30e4d1d7f504646a2e40465a9f). The earlier bound was 24/17; 32/23 is not asserted sharp. One or zero fractional centers already have ratio at most 4/3. Otherwise at a vertex the residuals are 1,a,b, with 0<a<=b<1. Normalize the fractional shore cost to one, let s be the cheaper-endpoint cost of the residual-1 matching, and put C_t=sum_v w_v(x_v-t)_+.

If b<1/2 the previous bound is unchanged. For b>=1/2, choose the left threshold uniformly on the disjoint-interior intervals [0,1/4] and [b-1/4,b], and the right threshold as b minus the left. Their common CDF F satisfies F(x)<=2x and F(x)<=h0+2(x-1/2)_+ with h0=1/2+2(3/4-b)_+. The first holds by density <=2; the second by the value at 1/2 and the same density. Every edge of residual at least b is covered. On each edge of the residual-1 matching, x+y>=1, so the sum of the two pointwise savings 2x-F(x) and 2y-F(y) is at least 2-2h0-2((x-1/2)_++(y-1/2)_+). Charge these deficits by the cheaper endpoint weight, use disjointness and the nonnegativity of savings elsewhere. Thus the b-round shore cost is at most 2-(2-2h0)s+2C_(1/2).

Let M be the minimum of the available repair-cost upper bounds. The first threshold gives M<=(1-C_a)/a. Consequently C_(1/2)<=1-aM+2(a-1/2)_+: when a<=1/2 use monotonicity; otherwise the affected weight is at most 2 by normalization. Therefore the b-round upper bound is at most
```
q - (1-4(3/4-b)_+) s - 2aM,
q=4+4(a-1/2)_+.
```
If b<1/2 use only 1/b. The total fractional cost is at least
```
1+(b-a)max(0,M-1/b,(1+2a)M+(1-4(3/4-b)_+)s-q)+(1-b)(M-s),
```
where the third max term is omitted for b<1/2. This uses the b-round plus the a-center deletion cost, and the cheap residual-1 matching after deleting both fractional centers. Keep the previous constraints 0<=s<=1 and 1<=M<=(1-(1-2a)_+s)/a; for M<1 the ratio is at most one. Cut this polygon along equalities between the affine functions in the max. A linear-fractional ratio attains its maximum at a vertex on each piece. Exact BigInt rational replay: run the prior 44-pair script up through construction of pairs and replace its final optimizer by the following.

```js

const half=Q(1n,2n),four=Q(4n),bound=Q(3n,4n);
let best=one,out=[];
for(const [a,b] of pairs.values()){
 const h=pos(D(one,T(two,a))),inv=I(one,b);
 const L=[[one,z,z],[one,z,one],[z,one,one],[h,a,one],[z,one,inv]];
 const u1=A(one,T(two,a)), q1=cmp(a,half)<=0n?four:A(two,T(four,a)), e=D(one,T(four,pos(D(bound,b)))), eligible=cmp(b,half)>=0n;
 if(eligible)L.push([e,u1,q1],[e,D(u1,one),D(q1,inv)]);
 let top=one;
 for(const [u,v,w] of L)for(const [U,V,W] of L){
  const det=D(T(u,V),T(U,v));if(cmp(det,z)===0n)continue;
  const s=I(D(T(w,V),T(W,v)),det),M=I(D(T(u,W),T(U,w)),det);
  if(cmp(s,z)<0n||cmp(s,one)>0n||cmp(M,one)<0n||cmp(A(T(h,s),T(a,M)),one)>0n)continue;
  let F=pos(D(M,inv));
  if(eligible){const g=D(A(T(u1,M),T(e,s)),q1);if(cmp(g,F)>0n)F=g;}
  const cost=A(one,A(T(D(b,a),F),T(D(one,b),D(M,s))));
  let ratio=I(M,cost);if(cmp(ratio,top)>0n)top=ratio;
 }
 if(cmp(top,best)>0n)best=top;
 out.push([a.join("/"),b.join("/"),top.join("/"),Number(top[0])/Number(top[1])]);
}
if(best.join("/")!=="32/23")throw Error("unexpected optimum");
console.log(best.join("/"));
```

Archive comparisons: [second quartic shell](https://github.com/eliottcassidy2000/math/commit/fff751e1102415aa82fbe95088f77a90bbc9b291) motivates checking the next signatures when the previous worst one is excluded; [graded toric image](https://github.com/eliottcassidy2000/math/commit/7652a0b409bd1039795c42d68725c1fdf77668d4) separates two mechanisms instead of allowing phantom cancellation; [joint integral Kummer chart](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb) keeps a shared budget instead of optimizing separate projections. The new ratio concerns prescribed configurations; it does not control how often comparably cheap covers occur in actual maxima and implies neither signed mean.
