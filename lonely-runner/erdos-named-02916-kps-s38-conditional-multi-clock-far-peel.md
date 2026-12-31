# Transfer 634 (KPS S38): conditional multi-clock far-peel, exact phase-gap mixture

Source index 2916, `kind-pasteur:2026-07-03:S38`, [actual removal-measure and compressed-frontier source](https://github.com/eliottcassidy2000/math/commit/ce83dd9f9e416a453465f97aec23a09f4f3a8a56). Read its correction MISTAKE-100: {1,...,11,13,24} is an actual non-AP tight family, so S37's underpowered AP/random search did not classify the tight locus. S38's claimed empty hard frontier is not proved by its finite search. Its comparable bands with max/min<=R<13 already have strict clearance >=1/(1+R)>1/14 by time 1/(min+max), with no computation. Its single-far-runner independent-measure idea does not automatically extend to several far speeds. We give the precise replacement for translated clusters, preserving the common low phase.

## Single cluster

Let U be any finite bank of positive integer speeds and E a finite bank of integer offsets. Set V_N=U union {N+e:e in E}, with N positive and N+e>0. For fixed threshold 0<h<1/2 write S_U for the strict-safe times on T=R/Z and

    G_E(t)=meas_y{ y in T: all ||y+e t||>h }.

Sort the marked phases of the offsets around T, with repeated points permitted; if the circular gaps are g_1(t),...,g_m(t), then G_E(t)=sum_i (g_i(t)-2h)_+. This reads the actual union of equal-radius bad arcs (a singleton offset has one gap of length 1).

Then with F_N the actual strict safe mass,

    |F_N - integral_(S_U) G_E(t) dt|
          <= (sum_(u in U) u + sum_(e in E)|e|)/N.

Proof: write t=(k+y)/N, k=0,...,N-1, y={Nt}. With y fixed, the physical integrand is sampled on the y-shifted N-grid. Define f_y(t)=1_{S_U}(t) product_(e in E) 1_{||y+e t||>h}. On the time circle this is a union of at most C=sum u+sum |e| intervals (unless constant). Each low speed u contributes at most u forbidden arcs; each nonzero offset e contributes |e| shifted forbidden arcs; e=0 is a constant factor. Counting on an N-grid versus Haar differs by at most one per circular interval, hence the discrepancy in its average is <=C/N for EVERY y, including endpoints. Integrating in y proves the assertion. No pairwise or independent runner assumption. The limiting conditional mixture is exact.

When |E|<1/(2h), G_E(t)>=1-2h|E|; consequently F_N>0 as soon as (1-2h|E|)mu(S_U)>C/N. For larger clusters the actual gap function, not its number of offsets, governs survival.

## Several clocks

Let U and E_1,...,E_s be finite fixed offset banks with positive translated speeds N_j+e, and consider V=U union_j(N_j+E_j). The same argument from highest to lowest clock gives

    |mu(S_V)- integral_(S_U) product_j G_(E_j)(t) dt|
      <= sum_j C_j/N_j,

    C_j = sum_(u in U) u
       + sum_(i<j) sum_(e in E_i)|N_i+e|
       + sum_(i>=j) sum_(e in E_i)|e| .

At stage j, larger clocks have already been replaced by independent auxiliary phases y_i, while lower clocks remain actual speeds. Fix the higher phases and apply the one-grid proof with the indicated forbidden-arc count. Integration, then telescoping, establishes the stated error. For hierarchically increasing clocks with fixed offsets, this gives exact convergence to the product of **conditional** Haar gap masses, integrated over the one common physical t. For h=1/14 and every cluster of at most six offsets, the main term is at least mu(S_U) product_j(1-|E_j|/7); a finite explicit inequality on the clocks pays the whole far-peel error. This is distinct from merely comparing largest to smallest speed, and does not imply all speed banks admit such a decomposition with positive base.

For a counterexample to independently averaging runners, take U={1}, E={0,1}, 0<h<=1/3. Then over t in (h,1-h),

    G_E(t)=(t-2h)_+ +(1-t-2h)_+,
    limit mu(S_{1,N,N+1})=(1-3h)^2.

At 1/14 the limit is 121/196, not (6/7)^3=216/343; gap -17/1372 persists at arbitrary height. The low clock and the far pair satisfy the exact three-term relation 1+N-(N+1)=0. Even conditioning on low-clock safety cannot replace this cluster by two independent runners.

## Exact verification and relation to the previous transfer

The mixture is computable by intersecting the low safe intervals with the relative-phase Farey cells of order max E-min E (translate E to min E=0, which does not change G). Within a cell each named gap is affine. For one cluster, integrate its positive excess above 2h exactly, by clipping and the trapezoid area. For several clusters split at every zero excess, and integrate the product of affine sums on each subinterval. This can be combined with [transfer 633's exact moving observer floor-integral](https://github.com/eliottcassidy2000/each-problem/commit/7bc34c5acc8763d4f8038642d0dc34bde5a8465f).

Exact rational check: four low banks U=(1), (1,2), (2,5), (1,3,7), four offset banks E=(0), (0,1), (0,2,5), (0,1,2,3), thresholds 1/14,1/7,1/4, N=10,20,50,100,200,400. All **288** actual interval masses satisfy the new bound against independent piecewise-affine mixture integration, largest ratio of actual error to bound 10/49. The triangle example gives 121/196 exactly. No multi-clock numerical replay asserted; that extension is the telescoped analytic proof.

```js
function bg(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}function f(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=bg(n,d);return [n/g,d/g]}let add=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]),div=(x,y)=>f(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>{let v=x[0]*y[1]-y[0]*x[1];return v<0n?-1:v>0n?1:0},fl=x=>x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1];let min=(x,y)=>cmp(x,y)<=0?x:y,max=(x,y)=>cmp(x,y)>=0?x:y;function J(y){let k=fl(y);return sub(mul(f(k),y),f(k*(k+1n),2n))}function affine(c,b,x){return add(mul(f(c),x),b)}function area(c,b,L,R){return div(sub(J(affine(c,b,R)),J(affine(c,b,L))),f(c))}
let fareys=new Map();function cells(N){if(!fareys.has(N)){let fs=[];for(let q=1;q<=N;q++)for(let p=0;p<=q;p++)if(bg(BigInt(p),BigInt(q))===1n)fs.push(f(p,q));fs.sort(cmp);fareys.set(N,fs)}return fareys.get(N)}
let terms=0;
function chart(I,a,d,h){a=BigInt(a);d=BigInt(d);let F=cells(I.at(-1)),S=f(0);for(let i=0;i+1<F.length;i++){let L=F[i],R=F[i+1],mid=div(add(L,R),f(2));let points=I.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});points.sort((x,y)=>cmp(x.phase,y.phase));points.push({j:0,p:-1n});for(let t=0;t+1<points.length;t++){let {j,p}=points[t],{j:k,p:q}=points[t+1],A=a+d*BigInt(j),B=a+d*BigInt(k),C=mul(f(d),sub(h,f(p))),E=mul(f(d),sub(neg(h),f(q)));let lo=L,hi=R,delta=B-A,inter=sub(E,C);if(delta===0n){if(cmp(inter,f(0))<=0)continue}else{let root=div(neg(inter),f(delta));if(delta>0n)lo=max(lo,root);else hi=min(hi,root)}if(cmp(lo,hi)>=0)continue;S=add(S,sub(area(B,E,lo,hi),area(A,C,lo,hi)));terms++}}return div(S,f(d))}
function direct(I,a,d,H,Q){let V=I.map(j=>a+d*j),D=1n;for(let v of V){let z=BigInt(v*Q);D=D/bg(D,z)*z}let cs=[[0n,D]];for(let v of V){let z=D/BigInt(v*Q),next=[];for(let j=0;j<v;j++)for(let [x,y] of cs){let lo=BigInt(j*Q+H)*z,hi=BigInt((j+1)*Q-H)*z,p=x>lo?x:lo,q=y<hi?y:hi;if(p<q)next.push([p,q])}cs=next}return f(cs.reduce((s,[x,y])=>s+y-x,0n),D)}
function safe(U,H,Q){let D=1n;for(let v of U){let z=BigInt(v*Q);D=D/bg(D,z)*z}let cs=[[0n,D]];for(let v of U){let z=D/BigInt(v*Q),next=[];for(let j=0;j<v;j++)for(let [x,y] of cs){let lo=BigInt(j*Q+H)*z,hi=BigInt((j+1)*Q-H)*z,p=x>lo?x:lo,q=y<hi?y:hi;if(p<q)next.push([p,q])}cs=next}return cs.map(([x,y])=>[f(x,D),f(y,D)])}function mixed(U,E,H,Q){let h=f(H,Q),F=cells(Math.max(1,E.at(-1))),S=f(0);for(let i=0;i+1<F.length;i++){let l=F[i],r=F[i+1],mid=div(add(l,r),f(2));let pts=E.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});pts.sort((x,y)=>cmp(x.phase,y.phase));pts.push({j:0,p:-1n});for(let z=0;z+1<pts.length;z++){let c=pts[z+1].j-pts[z].j,b=sub(f(pts[z].p-pts[z+1].p),mul(f(2),h));let left=l,right=r;if(c===0){if(cmp(b,f(0))<=0)continue}else{let root=div(neg(b),f(c));if(c>0)left=max(left,root);else right=min(right,root)}for(let [x,y] of safe(U,H,Q)){let s=max(x,left),t=min(y,right);if(cmp(s,t)>=0)continue;let avg=div(add(affine(c,b,s),affine(c,b,t)),f(2));S=add(S,mul(avg,sub(t,s)))}}}return S}let count=0,closest=f(0);for(let U of [[1],[1,2],[2,5],[1,3,7]])for(let E of [[0],[0,1],[0,2,5],[0,1,2,3]])for(let [H,Q] of [[1,14],[1,7],[1,4]]){let m=mixed(U,E,H,Q),C=[...U,...E].reduce((s,x)=>s+x,0);if(U.length===1&&U[0]===1&&E.length===2&&E[1]===1&&cmp(m,f((Q-3*H)**2,Q**2))!==0)throw Error("triangle");for(let N of [10,20,50,100,200,400]){let actual=safe([...U,...E.map(j=>N+j)],H,Q).reduce((s,[x,y])=>add(s,sub(y,x)),f(0)),err=sub(actual,m);if(err[0]<0n)err=neg(err);if(cmp(err,f(C,N))>0)throw Error("bound");closest=max(closest,mul(err,f(N,C)));count++}}text({count,closest:closest.map(String),triangle:mixed([1],[0,1],1,14).map(String)})
```

[Peer exact interval peak tariff](https://github.com/eliottcassidy2000/each-problem/commit/64ab9b72057480edc1f19657befbf648e8d27652) makes single-interval pruning sharp; this instead keeps the joint translated comb over the entire live set. [Reviewed eight-in-[1,12] structured proof](https://github.com/eliottcassidy2000/each-problem/commit/befaa1a61f0e0c341a79aed3c1e5bd5db1ab13e5) gives a specific base lane, not arbitrary cluster decomposition. Three archive roots: [weighted reset-jump three-power wheels](https://github.com/eliottcassidy2000/math/commit/ab18d631f032bef18c4f657eae7d529677a51ea1) retain the physical phase mark when averaging; [22-end phase cancellation](https://github.com/eliottcassidy2000/math/commit/5703c33a4dd561dc7b266d8f075d5f6576ef08e4) retains the named common vertex; [two Collatz orbits on one 2-adic tape](https://github.com/eliottcassidy2000/math/commit/9dc16269ce6c9b19c300e09102554db540e840ba) gives a separate conditional-Haar coupling mechanism. Here there is no claim of Collatz convergence, unrestricted LRC14 or complete tight-locus classification.
