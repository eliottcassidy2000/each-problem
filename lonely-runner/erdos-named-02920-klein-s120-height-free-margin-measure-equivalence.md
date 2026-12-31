# Transfer 638 (Klein S120): height-free margin–measure equivalence by the Haar box recurrence lemma

Source index 2920, `klein:2026-07-03:S120`, [actual LRCMarginMeasure Lean proof](https://github.com/eliottcassidy2000/math/commit/0dc1ea01ed2780a1239b18b68f44964670d0b9a5) uses a Lipschitz neighborhood of radius (b-1/n)/V around a witness. Its volume is on R, where any positive-measure periodic safe set has infinite total measure; the interval inclusion is substantive but the displayed total-volume statement alone is not a normalized uniform measure floor. We work on the unit circle and remove dependence on V entirely. This proves the quantitative equivalence of **uniform** margin and **uniform** measure floors for fixed number of runners, not that either floor holds universally.

Let V=(v_1,...,v_r) be nonzero integer speeds, M=max_t min_i||v_i t||, and μ(h)=meas_{T}{t: all ||v_i t||>h}, 0<=h<=1/2. Then

    (M-h)_+^r <= μ(h) <= min(1,2r(M-h)_+).

More generally at ANY strict witness t0, put ε_i=||v_i t0||-h>0. Then μ(h)>=product_i ε_i. The bound is independent of absolute heights and remains valid for signed/repeated speeds. We prove this by a group-volume pigeonhole, with no equidistribution/independence premise.

## Elementary group box lemma

Let H be the compact image of T under t↦(v_i t)_i in T^r, with its normalized Haar measure ν (the pushforward of Lebesgue measure). For radii 0<ε_i<=1/2, take the central box B=product_i(-ε_i/2,ε_i/2) in the ambient torus with volume b=product ε_i. Put f(z)=∫_H 1_B(z+x)dν(x). Translation invariance gives ∫f=b. By Cauchy-Schwarz (the distribution-sensitive pigeonhole), ∫f²>=b². On expanding the square and using Haar invariance on H,

    ∫ f² = ∫_H volume(B∩(B-x)) dν(x)
           <= b·ν(B-B).

Thus ν(B-B)>=b. Here B-B is precisely the rectangular strict Bohr neighborhood ||x_i||<ε_i (endpoints may be ignored). Translate this neighborhood by v t0 in H. The reverse triangle inequality on the circle puts it inside the strict-safe set at h by the named margins ε_i. This proves the claimed lower bound, including the uniform common-margin version. It does not rely on any upper bound on a recurrence time or on primitive gcd.

There is a useful exact positive correction. The normalized moving intersection volume is the tensor tent of widths ε_i. Its Fourier coefficient at k∈Z^r is

    b * product_i sinc²(π ε_i k_i),  sinc(0)=1.

All coefficients are nonnegative and absolutely summable, so the same argument actually gives

    μ(h) >= b * Σ_{k∈Z^r, Σ_i k_i v_i=0} product_i sinc²(π ε_i k_i).

Any finite bank of named relations gives a certified stronger bound without an uncontrolled Fourier tail; the zero relation alone gives b. This is a special positive-definite test on the recurrence box, not a positive coefficient expansion of the translated safe set itself. Compare [the earlier six-dependent torus rank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e26c7e3e4acae1da94ce654ddbbc288f8722ddee): that result forces small relations from near-tightness, whereas this inequality pays for actual margins supplied by a witness.

## Converse and uniform equivalence

For h<b<=1/2, μ(h)-μ(b)<=2r(b-h), since a time removed from the strict-safe set has some runner phase in the two boundary strips h<||v_i t||<=b. Every nonzero integer runner is individually Haar uniform. Set b=M when h<M; μ(M)=0 by strict definition. Therefore μ(h)<=2r(M-h). The other cases μ=0 are immediate.

Consequently, for any family with fixed r and fixed h, a uniform strict margin floor η>0 implies a uniform normalized safe mass η^r, and a uniform safe mass floor c>0 implies uniform strict margin c/(2r). No absolute-speed cap is needed in either direction. This makes the exact mathematical bridge claimed in the source valid on the compact circle; it does NOT show that a covering family has a uniform strict gap in the first place. Margins that shrink toward zero are not excluded by the result.

## Universal sharp exponent, across thresholds

Take odd B>=3 and r speeds 1,B,...,B^(r-1). At t=1/2 every distance is 1/2, so M=1/2. At h=(B-1)/(2B) the good arc is exactly the central base-B digit cylinder; all r good conditions demand that the first r digits are the central digit. Hence μ=B^(-r)=(2(M-h))^r. As B grows, no uniform lower bound of the form C_r(M-h)^s with s<r can hold over all thresholds. This is not a sharpness claim at one fixed LRC threshold h=1/n. The construction is also a controlled model of full independence with all speeds sharing the same explicit witness.

## Replay

All nonempty subsets of {1,...,10} of size <=5 at five rational thresholds, with actual exact maximizing candidates and exact interval clipping: 3,185 comparisons, zero failures. In 1,301 of 1,934 strictly surviving cases the anisotropic product improves the common-margin power. Also 20 exact radix cases (B=3,5,7,9,11, r=1..4). Code checks inequalities and arithmetic witnesses; the proof of box recurrence is analytic.

```js
function bg(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}function f(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=bg(n,d);return [n/g,d/g]}let add=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]),div=(x,y)=>f(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>{let v=x[0]*y[1]-y[0]*x[1];return v<0n?-1:v>0n?1:0},fl=x=>x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1];let min=(x,y)=>cmp(x,y)<=0?x:y,max=(x,y)=>cmp(x,y)>=0?x:y;function J(y){let k=fl(y);return sub(mul(f(k),y),f(k*(k+1n),2n))}function affine(c,b,x){return add(mul(f(c),x),b)}function area(c,b,L,R){return div(sub(J(affine(c,b,R)),J(affine(c,b,L))),f(c))}
let fareys=new Map();function cells(N){if(!fareys.has(N)){let fs=[];for(let q=1;q<=N;q++)for(let p=0;p<=q;p++)if(bg(BigInt(p),BigInt(q))===1n)fs.push(f(p,q));fs.sort(cmp);fareys.set(N,fs)}return fareys.get(N)}
let terms=0;
function chart(I,a,d,h){a=BigInt(a);d=BigInt(d);let F=cells(I.at(-1)),S=f(0);for(let i=0;i+1<F.length;i++){let L=F[i],R=F[i+1],mid=div(add(L,R),f(2));let points=I.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});points.sort((x,y)=>cmp(x.phase,y.phase));points.push({j:0,p:-1n});for(let t=0;t+1<points.length;t++){let {j,p}=points[t],{j:k,p:q}=points[t+1],A=a+d*BigInt(j),B=a+d*BigInt(k),C=mul(f(d),sub(h,f(p))),E=mul(f(d),sub(neg(h),f(q)));let lo=L,hi=R,delta=B-A,inter=sub(E,C);if(delta===0n){if(cmp(inter,f(0))<=0)continue}else{let root=div(neg(inter),f(delta));if(delta>0n)lo=max(lo,root);else hi=min(hi,root)}if(cmp(lo,hi)>=0)continue;S=add(S,sub(area(B,E,lo,hi),area(A,C,lo,hi)));terms++}}return div(S,f(d))}
function direct(I,a,d,H,Q){let V=I.map(j=>a+d*j),D=1n;for(let v of V){let z=BigInt(v*Q);D=D/bg(D,z)*z}let cs=[[0n,D]];for(let v of V){let z=D/BigInt(v*Q),next=[];for(let j=0;j<v;j++)for(let [x,y] of cs){let lo=BigInt(j*Q+H)*z,hi=BigInt((j+1)*Q-H)*z,p=x>lo?x:lo,q=y<hi?y:hi;if(p<q)next.push([p,q])}cs=next}return f(cs.reduce((s,[x,y])=>s+y-x,0n),D)}
function safe(U,H,Q){let D=1n;for(let v of U){let z=BigInt(v*Q);D=D/bg(D,z)*z}let cs=[[0n,D]];for(let v of U){let z=D/BigInt(v*Q),next=[];for(let j=0;j<v;j++)for(let [x,y] of cs){let lo=BigInt(j*Q+H)*z,hi=BigInt((j+1)*Q-H)*z,p=x>lo?x:lo,q=y<hi?y:hi;if(p<q)next.push([p,q])}cs=next}return cs.map(([x,y])=>[f(x,D),f(y,D)])}function mixed(U,E,H,Q){let h=f(H,Q),F=cells(Math.max(1,E.at(-1))),S=f(0);for(let i=0;i+1<F.length;i++){let l=F[i],r=F[i+1],mid=div(add(l,r),f(2));let pts=E.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});pts.sort((x,y)=>cmp(x.phase,y.phase));pts.push({j:0,p:-1n});for(let z=0;z+1<pts.length;z++){let c=pts[z+1].j-pts[z].j,b=sub(f(pts[z].p-pts[z+1].p),mul(f(2),h));let left=l,right=r;if(c===0){if(cmp(b,f(0))<=0)continue}else{let root=div(neg(b),f(c));if(c>0)left=max(left,root);else right=min(right,root)}for(let [x,y] of safe(U,H,Q)){let s=max(x,left),t=min(y,right);if(cmp(s,t)>=0)continue;let avg=div(add(affine(c,b,s),affine(c,b,t)),f(2));S=add(S,mul(avg,sub(t,s)))}}}return S}
function clearance(V,p,q){let n=q;for(let v of V){let z=v*p%q;n=Math.min(n,z,q-z)}return f(n,q)}
function maxim(V){let M=f(0),t=f(0),den=new Set();for(let a of V)for(let b of V)den.add(a+b);for(let q of den)for(let p=1;2*p<=q;p++){let m=clearance(V,p,q);if(cmp(m,M)>0){M=m;t=f(p,q)}}return[M,t]}
let count=0,strict=0,anis=0;for(let bits=1;bits<1<<10;bits++){let V=Array.from({length:10},(_,i)=>i+1).filter((_,i)=>bits>>i&1);if(V.length>5)continue;let [M,t]=maxim(V);for(let [H,Q] of [[1,14],[1,7],[1,4],[1,3],[2,5]]){let h=f(H,Q);let mu=safe(V,H,Q).reduce((s,[x,y])=>add(s,sub(y,x)),f(0));let gap=max(f(0),sub(M,h)),prod=f(1),basic=f(1);for(let v of V){let r=mul(f(v),t);r=sub(r,f(fl(r)));prod=mul(prod,max(f(0),sub(min(r,sub(f(1),r)),h)));basic=mul(basic,gap)}if(cmp(mu,basic)<0||cmp(mu,prod)<0||cmp(mu,mul(f(2*V.length),gap))>0)throw Error("bound");count++;if(gap[0]>0n){strict++;if(cmp(prod,basic)>0)anis++}}}
let sharp=0;for(let b of [3,5,7,9,11])for(let k=1;k<=4;k++){let V=Array.from({length:k},(_,i)=>b**i),mu=safe(V,b-1,2*b).reduce((s,[x,y])=>add(s,sub(y,x)),f(0));if(cmp(mu,f(1,b**k))!==0)throw Error("radix");sharp++}text({count,strict,anis,sharp})
```

Three source lenses: [Klein S287 positive-definite good-set autocorrelation](https://github.com/eliottcassidy2000/math/commit/e9ca51ae9320a9ef01aae6c43f83dda7aff6065a) retains the full joint autocorrelation instead of pair marginals; [uniform exterior activation gap of the 219-row cusp trial](https://github.com/eliottcassidy2000/math/commit/8921c6c3a3b0e875a1de72c9c23520543145eefb) distinguishes a local strict barrier from global optimality; [marked coupled quintic escape margins](https://github.com/eliottcassidy2000/math/commit/482094440f0462bfb6a4e2db72b1229cbd689621) retain the named maximum rather than bounding every coordinate equally. [Cauchy/Hardy et al.'s reviewed eight-small-speed equality classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/eb176aaa87d992e0cc6c8c26bd8255b8a94a9367) supplies strict-versus-tight classification in a specific structured lane; the equivalence here quantifies any strict margin, not the exclusion of near-tight families. No general LRC theorem or Lean rebuild.
