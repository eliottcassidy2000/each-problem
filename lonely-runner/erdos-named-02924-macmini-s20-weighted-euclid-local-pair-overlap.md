# Mac-mini S20 transfer: weighted Euclidean local pair-overlap compiler

**Status:** exact rational two-speed window integral, with independently replayable arithmetic. Not an unrestricted lonely runner proof, nor an independent Lean build.

Source session [S20](https://github.com/eliottcassidy2000/math/commit/932fe8cbe5c4abac8e3ea9c260444085e301c490), frozen archive 7aa86d85a019c1b5744e217af7c38e608234b470. The S20 correction MISTAKE-094 retracts S19's repository-wide break alarm: the offending orphan file was not imported from root. The session reports 8627 build jobs green against pinned mathlib v4.30.0 after fixing eight renamed lemma issues; the pair-floor area is wired to the actual trap. The near-equal small case and single-versus-spread-pair bottleneck remain. This is a source report, not a present-day fresh kernel replay.

## Theorem

For positive rational speeds v,w, rational phases alpha,beta, rational 0<h,H<1/2, and any rational window [L,R], the exact integral of the product of danger indicators 1[||vt+alpha||<h]1[||wt+beta||<H] is computable with O(log D) integer arithmetic steps after clearing denominators (D is the denominator of the induced progression, including H). It does not enumerate teeth in the window. Integer sizes are polynomial in input bit length. Endpoints of zero measure do not matter.

Define the continuous primitive P_H(y)=2H floor(y)+min({y},H)+({y}−(1−H))_+. Its derivative almost everywhere is the second danger indicator in its own coordinate. Full first-comb teeth have integer indices k from ceil(vL+alpha+h) through floor(vR+alpha−h); if empty use zero. For each full tooth integrate the second comb by the difference P_H((w/v)(k−alpha+h)+beta)−P_H((w/v)(k−alpha−h)+beta), divided by w. At most two clipped teeth remain, at first=ceil(vL+alpha−h) and last=floor(vR+alpha+h); deduplicate, exclude already full teeth, intersect each with the window and use the same primitive. Hence two rational arithmetic progression sums plus two endpoint corrections suffice.

For y_i=(Ai+C)/D, i=0..n−1, take D also divisible by the denominator of H. Set z_i=floor(y_i), r_i=Ai+C−Dz_i. Obtain F=sum z_i, G=sum i z_i, J=sum z_i². For threshold integer K∈[0,D], compute F',G',J' with C shifted by D−K. The floor difference is 1[r_i≥K], so
 T_K=sum(r_i−K)_+=A(G'−G)+(C−K)(F'−F)−D[(J'−J)−(F'−F)]/2.
The residue sum R0=A n(n−1)/2+Cn−DF. Thus
 sum P_H(y_i)=2HF+(R0−T_(DH)+T_(D−DH))/D.
This reads the shared phase exactly, including negative endpoints and phases. The square moment is needed to recover the residue-weighted hinge, not just the floor count.

## Euclidean recurrence

For signed A,C write A=a_q D+a, C=c_q D+b with 0≤a,b<D. Write z_i=floor((ai+b)/D), and S1=n(n−1)/2,S2=n(n−1)(2n−1)/6. If n=0, return zero. For the reduced moments, a=0 or Y=floor((a(n−1)+b)/D)=0 returns zero. Otherwise for j=1..Y let i_j=ceil((Dj−b)/a), and recursively compute X=sum i_j, Z=sum(j−1)i_j, T=sum i_j² via the moment routine (Y,a,D,D−b+a−1), where the arguments are n,denominator,numerator slope,numerator intercept. Counting horizontal rows gives
 Fz=nY−X,
 Gz=YS1−(T−X)/2,
 Jz=nY²−2Z−X.
Indeed z_i²=sum_{j≤z_i}(2j−1). Restore the affine shift:
 F=Fz+a_q S1+c_q n;
 G=Gz+a_q S2+c_q S1;
 J=Jz+a_q² S2+2a_q c_q S1+c_q² n+2a_q Gz+2c_q Fz.
The denominators follow the Euclidean algorithm. Since n, shifts, and slopes remain represented in binary and the moments are degree at most two in floor values, all integer lengths are polynomial. This proves the claim.

## Scope and archive connections

- [Cubic floor/divisor board](https://github.com/eliottcassidy2000/math/commit/bed016da9dab709e02aa0f1d4858beb520e764ca): the same unrounded area has different remainder billing; here the residue hinge prevents that loss.
- [Balanced divisor complements](https://github.com/eliottcassidy2000/math/commit/8878f34a6665f6a1382cfe98465f515b493e4a2c): transposed inverse-root count needs literal equality contacts. Here the threshold index is the transposed lattice contact.
- [Cadence arithmetic strips](https://github.com/eliottcassidy2000/math/commit/bca5c77a9a668bd111501ea57024ffa96b1939c1): a count and endpoint can be read with separate stride or Euclid methods; here weighted row and square moments allow the exact area instead of only count.
- Peer [Gauss S84](https://github.com/eliottcassidy2000/each-problem/commit/746908909a7a737b696118fd6263078e5517f97f) retains paired occupancy dependence and named widths; the local overlap compiler charges two-comb loss on the actual chosen interval before any Hunter/Bonferroni pruning. Pair information alone does not close the joint live-mask problem. For a safe core already represented as finitely many intervals one can sum this procedure, but the number of connected components is a separate resource.

## Exact replay

52,440 signed floor moment comparisons; 8,100 direct local pair interval comparisons; large-speed stress with v=2^160+1,w=3^101+7, alpha=1/11,beta=−3/17,h=2/25,H=1/8,L=5/17,R=7/19.

```js
function bg(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}function f(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=bg(n,d);return [n/g,d/g]}let add=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]),div=(x,y)=>f(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>{let v=x[0]*y[1]-y[0]*x[1];return v<0n?-1:v>0n?1:0},fl=x=>x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1];let min=(x,y)=>cmp(x,y)<=0?x:y,max=(x,y)=>cmp(x,y)>=0?x:y;function J(y){let k=fl(y);return sub(mul(f(k),y),f(k*(k+1n),2n))}function affine(c,b,x){return add(mul(f(c),x),b)}function area(c,b,L,R){return div(sub(J(affine(c,b,R)),J(affine(c,b,L))),f(c))}
let fareys=new Map();function cells(N){if(!fareys.has(N)){let fs=[];for(let q=1;q<=N;q++)for(let p=0;p<=q;p++)if(bg(BigInt(p),BigInt(q))===1n)fs.push(f(p,q));fs.sort(cmp);fareys.set(N,fs)}return fareys.get(N)}
let terms=0;
function chart(I,a,d,h){a=BigInt(a);d=BigInt(d);let F=cells(I.at(-1)),S=f(0);for(let i=0;i+1<F.length;i++){let L=F[i],R=F[i+1],mid=div(add(L,R),f(2));let points=I.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});points.sort((x,y)=>cmp(x.phase,y.phase));points.push({j:0,p:-1n});for(let t=0;t+1<points.length;t++){let {j,p}=points[t],{j:k,p:q}=points[t+1],A=a+d*BigInt(j),B=a+d*BigInt(k),C=mul(f(d),sub(h,f(p))),E=mul(f(d),sub(neg(h),f(q)));let lo=L,hi=R,delta=B-A,inter=sub(E,C);if(delta===0n){if(cmp(inter,f(0))<=0)continue}else{let root=div(neg(inter),f(delta));if(delta>0n)lo=max(lo,root);else hi=min(hi,root)}if(cmp(lo,hi)>=0)continue;S=add(S,sub(area(B,E,lo,hi),area(A,C,lo,hi)));terms++}}return div(S,f(d))}
function direct(I,a,d,H,Q){let V=I.map(j=>a+d*j),D=1n;for(let v of V){let z=BigInt(v*Q);D=D/bg(D,z)*z}let cs=[[0n,D]];for(let v of V){let z=D/BigInt(v*Q),next=[];for(let j=0;j<v;j++)for(let [x,y] of cs){let lo=BigInt(j*Q+H)*z,hi=BigInt((j+1)*Q-H)*z,p=x>lo?x:lo,q=y<hi?y:hi;if(p<q)next.push([p,q])}cs=next}return f(cs.reduce((s,[x,y])=>s+y-x,0n),D)}
function safe(U,H,Q){let D=1n;for(let v of U){let z=BigInt(v*Q);D=D/bg(D,z)*z}let cs=[[0n,D]];for(let v of U){let z=D/BigInt(v*Q),next=[];for(let j=0;j<v;j++)for(let [x,y] of cs){let lo=BigInt(j*Q+H)*z,hi=BigInt((j+1)*Q-H)*z,p=x>lo?x:lo,q=y<hi?y:hi;if(p<q)next.push([p,q])}cs=next}return cs.map(([x,y])=>[f(x,D),f(y,D)])}function mixed(U,E,H,Q){let h=f(H,Q),F=cells(Math.max(1,E.at(-1))),S=f(0);for(let i=0;i+1<F.length;i++){let l=F[i],r=F[i+1],mid=div(add(l,r),f(2));let pts=E.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});pts.sort((x,y)=>cmp(x.phase,y.phase));pts.push({j:0,p:-1n});for(let z=0;z+1<pts.length;z++){let c=pts[z+1].j-pts[z].j,b=sub(f(pts[z].p-pts[z+1].p),mul(f(2),h));let left=l,right=r;if(c===0){if(cmp(b,f(0))<=0)continue}else{let root=div(neg(b),f(c));if(c>0)left=max(left,root);else right=min(right,root)}for(let [x,y] of safe(U,H,Q)){let s=max(x,left),t=min(y,right);if(cmp(s,t)>=0)continue;let avg=div(add(affine(c,b,s),affine(c,b,t)),f(2));S=add(S,mul(avg,sub(t,s)))}}}return S}
const ceil=x=>-fl(neg(x)),s1=n=>n*(n-1n)/2n,s2=n=>n*(n-1n)*(2n*n-1n)/6n;
function moments(n,m,a,b){if(n<=0n)return [0n,0n,0n];let qa=fl(f(a,m)),qb=fl(f(b,m));a-=qa*m;b-=qb*m;let F=0n,G=0n,H=0n;if(a!==0n){let Y=(a*(n-1n)+b)/m;if(Y>0n){let [X,Z,T]=moments(Y,a,m,m-b+a-1n);F=n*Y-X;G=Y*s1(n)-(T-X)/2n;H=n*Y*Y-2n*Z-X}}return[F+qa*s1(n)+qb*n,G+qa*s2(n)+qb*s1(n),H+qa*qa*s2(n)+2n*qa*qb*s1(n)+qb*qb*n+2n*qa*G+2n*qb*F]}
function lcm(a,b){return a/bg(a,b)*b}
function hinge(n,D,A,C,K,base){let plus=moments(n,D,A,C+D-K),[F,G,H]=plus.map((x,i)=>x-base[i]);return A*G+(C-K)*F-D*(H-F)/2n}
function primitive(y,h){let k=fl(y),r=sub(y,f(k));return add(mul(mul(f(2),h),f(k)),add(min(r,h),max(f(0),sub(r,sub(f(1),h)))))}
function sumPrimitive(n,step,start,h){let D=lcm(lcm(step[1],start[1]),h[1]),A=step[0]*(D/step[1]),C=start[0]*(D/start[1]),K=h[0]*(D/h[1]),base=moments(n,D,A,C),F=base[0],rs=A*s1(n)+C*n-D*F;return add(mul(mul(f(2),h),f(F)),f(rs-hinge(n,D,A,C,K,base)+hinge(n,D,A,C,D-K,base),D))}
function pair(v,w,alpha,beta,h,H,L,R){v=BigInt(v);w=BigInt(w);let vl=add(mul(f(v),L),alpha),vr=add(mul(f(v),R),alpha),K=ceil(add(vl,h)),end=fl(sub(vr,h)),n=end>=K?end-K+1n:0n;let step=f(w,v);function start(k,s){return add(mul(step,sub(add(f(k),s),alpha)),beta)}let S=f(0);if(n)S=div(sub(sumPrimitive(n,step,start(K,h),H),sumPrimitive(n,step,start(K,neg(h)),H)),f(w));let first=ceil(sub(vl,h)),last=fl(add(vr,h));for(let k of new Set([first,last]))if(first<=k&&k<=last&&(k<K||k>end)){let l=max(L,div(sub(sub(f(k),alpha),h),f(v))),r=min(R,div(add(sub(f(k),alpha),h),f(v)));if(cmp(l,r)<0)S=add(S,div(sub(primitive(add(mul(f(w),r),beta),H),primitive(add(mul(f(w),l),beta),H)),f(w)))}return S}
function direct(v,w,alpha,beta,h,H,L,R){let cs=[[L,R]];for(let [p,c,b] of [[v,alpha,h],[w,beta,H]]){let out=[],lo=ceil(sub(add(mul(f(p),L),c),b)),hi=fl(add(add(mul(f(p),R),c),b));for(let k=lo;k<=hi;k++){let x=div(sub(sub(f(k),c),b),f(p)),y=div(add(sub(f(k),c),b),f(p));for(let [l,r] of cs){let a=max(l,x),z=min(r,y);if(cmp(a,z)<0)out.push([a,z])}}cs=out}return cs.reduce((s,[l,r])=>add(s,sub(r,l)),f(0))}
let mom=0,pairs=0;for(let n=0;n<=9;n++)for(let m=1;m<=12;m++)for(let a=-7;a<=15;a++)for(let b=-4;b<=14;b++){let y=moments(BigInt(n),BigInt(m),BigInt(a),BigInt(b)),z=[0n,0n,0n];for(let i=0;i<n;i++){let t=fl(f(a*i+b,m));z[0]+=t;z[1]+=BigInt(i)*t;z[2]+=t*t}if(y.some((x,i)=>x!==z[i]))throw Error("mom");mom++}
for(let v=1;v<=15;v++)for(let w=1;w<=15;w++)for(let [alpha,beta] of [[f(0),f(0)],[f(1,11),f(-3,17)],[f(4,5),f(2,7)]])for(let [h,H] of [[f(1,14),f(1,14)],[f(2,25),f(1,8)],[f(2,5),f(1,4)]])for(let [L,R] of [[f(0),f(1)],[f(-1,9),f(1,7)],[f(5,17),f(7,19)],[f(1,77),f(2,77)]]){let x=pair(v,w,alpha,beta,h,H,L,R),y=direct(v,w,alpha,beta,h,H,L,R);if(cmp(x,y)!==0)throw Error("pair "+[v,w,alpha,beta,h,H,L,R,x,y]);pairs++}
let z=pair(2n**160n+1n,3n**101n+7n,f(1,11),f(-3,17),f(2,25),f(1,8),f(5,17),f(7,19));text({mom,pairs,stress:z.map(String)})
```
