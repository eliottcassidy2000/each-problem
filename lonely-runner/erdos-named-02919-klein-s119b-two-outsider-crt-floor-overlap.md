# Transfer 637 (Klein S119b): two-outsider joint translate overlap via CRT and two Euclidean floor sums

Source index 2919, `klein:2026-07-03:S119b`, [actual Lonely 14 bridge](https://github.com/eliottcassidy2000/math/commit/1134107f3092e863eac936186568aacca407f22e) uses integer-distance bounds to certify the concrete deep-well predicate. Its proof is for one bank, not the covering-minimum conjecture; no new Lean replay. Building on the marked phase aperture of [transfer 636](https://github.com/eliottcassidy2000/each-problem/commit/dbeb506f23a32b60de7ccc05a08cd03ca3e6d850), we answer [Gauss's orbit-averaged single-fee extension](https://github.com/eliottcassidy2000/each-problem/commit/5585571c8ba3a282bda5cd88ee0cd974f9524abe): compute the exact **joint** bad fee of two outsiders for any g-divisible core without enumerating the g translates. The archived [two-point conditional orbit method](https://github.com/eliottcassidy2000/math/commit/4fd3079cb559718a6661b93156a65d03ab8f4561) enumerates all d orbit points and samples the continuous coordinate; our count is compressed and the integration for indicator arcs is exact.

## Pointwise arithmetic compiler

Let g,v,w be positive integers and 0<h<1/2 rational. Condition on x={gt}, so t=(j+x)/g, j uniform in {0,...,g-1}. A scaled core gU depends only on x. Define

    g1=gcd(g,v), g2=gcd(g,w)
    q1=g/g1, q2=g/g2, a1=v/g1, a2=w/g2, m=gcd(q1,q2).

The first outsider's bad event is exactly that the residue r1=a1 j mod q1 has an integer lift in

    (-h q1-a1 x, h q1-a1 x).

The second is the analogous r2 with q2,a2. Write their unwrapped integer intervals as [l_i,l_i+L_i-1], empty if L_i=0; these are obtained from strict floors and ceilings. Since length 2h q_i<q_i, they contain no duplicate residue modulo q_i. The strict endpoint convention does not affect the continuous integral.

The two residues can occur together iff r2≡c r1 mod m, where c=a2*a1^{-1} mod m. Indeed a_i is a unit mod q_i, so the two constraints on j are compatible precisely by CRT modulo the shared divisor m; each compatible pair gives one class of j mod lcm(q1,q2). For m=1 every pair is compatible. Otherwise c is a unit modulo m.

Write L1=mA+r, L2=mB+s, 0<=r,s<m. The residue multiplicities over m are A or A+1 and B or B+1, with cyclic remainder intervals starting at l1,l2. The full compatible count is exactly

    K=m A B + B r + A s + J,

where J counts i=0,...,r-1 for which (c(l1+i)-l2) mod m < s. This remainder has an exact two-floor-sum decoder. Put z=c l1-l2, and F(n;m,a,b)=sum_{i=0}^{n-1} floor((a i+b)/m), including signed b. Then

    J=F(r;m,c,z)-F(r;m,c,z-s).

The standard Euclidean recursion (reduce a,b modulo m and add their affine sums, then exchange the axes of the reduced floor diagram) evaluates F in O(log(m+1)) arithmetic steps. For an empty remainder return zero; the modulus-one case is trivial. Thus **conditional double bad fee** is K/lcm(q1,q2), without enumerating g,q1,q2 or m.

The individual conditional fees are L1/q1,L2/q2. Their covariance is

    (J-r s/m)/lcm(q1,q2),

with absolute value at most m²/(4 q1 q2): use Cauchy-Schwarz on two indicator functions of the uniform common m-grid. If either remainder is zero, the conditional covariance vanishes identically. If gcd(q1,q2)=1, the two outsider events are exactly conditionally independent at every x. This does not imply unconditional independence after integrating over the common core phase x.

## Integrate the exact double fee on any scaled core

Let S be the exact safe intervals of U on x∈[0,1). To compute the double bad mass on the original scaled core gU, integrate K/lcm(q1,q2) over S. The only event walls are

    a_i x ± h q_i ∈ Z, i=1,2.

Between them both integer interval endpoints and the counts are constant, so partition each interval on these walls and evaluate at its exact rational midpoint. The number of walls to insert is O((a1+a2)|S|+#components(S)), independent of g apart from the reduced quotient parameters and bit length. Each resulting cell uses the compressed Euclidean floor-sum count. In particular if each outsider has large gcd with g, no fictitious g-fold expansion is needed. For coprime high outsider speeds the wall count may still be large; this is not an absolute-height-free integration algorithm. The pointwise count itself works at arbitrarily large bit sizes.

This gives inclusions/exclusions exactly with Gauss's individual fee, and retains the named double fee needed for coherent multi-outsider bounds. It is not a full three-outlier compiler (three congruence rows need a genuinely joint residue constraint).

## Exact replay

84,375 conditional comparisons against direct g-shift enumeration (g=1,...,25, v,w=1,...,15, five rational phases, three thresholds). 420 integrated comparisons against direct exact interval inclusion-exclusion on the original scaled core, 12,363 clipped nonempty cells. A pointwise 160-bit g stress also runs without orbit enumeration:
g=2^160,v=2^158+1,w=2^159+3,x=5/17,h=2/25 returns
9241848589004239041582124677470613212530161669 / 365375409332725729550921208179070754913983135744.

```js
function bg(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}function f(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=bg(n,d);return [n/g,d/g]}let add=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]),div=(x,y)=>f(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>{let v=x[0]*y[1]-y[0]*x[1];return v<0n?-1:v>0n?1:0},fl=x=>x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1];let min=(x,y)=>cmp(x,y)<=0?x:y,max=(x,y)=>cmp(x,y)>=0?x:y;function J(y){let k=fl(y);return sub(mul(f(k),y),f(k*(k+1n),2n))}function affine(c,b,x){return add(mul(f(c),x),b)}function area(c,b,L,R){return div(sub(J(affine(c,b,R)),J(affine(c,b,L))),f(c))}
let fareys=new Map();function cells(N){if(!fareys.has(N)){let fs=[];for(let q=1;q<=N;q++)for(let p=0;p<=q;p++)if(bg(BigInt(p),BigInt(q))===1n)fs.push(f(p,q));fs.sort(cmp);fareys.set(N,fs)}return fareys.get(N)}
let terms=0;
function chart(I,a,d,h){a=BigInt(a);d=BigInt(d);let F=cells(I.at(-1)),S=f(0);for(let i=0;i+1<F.length;i++){let L=F[i],R=F[i+1],mid=div(add(L,R),f(2));let points=I.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});points.sort((x,y)=>cmp(x.phase,y.phase));points.push({j:0,p:-1n});for(let t=0;t+1<points.length;t++){let {j,p}=points[t],{j:k,p:q}=points[t+1],A=a+d*BigInt(j),B=a+d*BigInt(k),C=mul(f(d),sub(h,f(p))),E=mul(f(d),sub(neg(h),f(q)));let lo=L,hi=R,delta=B-A,inter=sub(E,C);if(delta===0n){if(cmp(inter,f(0))<=0)continue}else{let root=div(neg(inter),f(delta));if(delta>0n)lo=max(lo,root);else hi=min(hi,root)}if(cmp(lo,hi)>=0)continue;S=add(S,sub(area(B,E,lo,hi),area(A,C,lo,hi)));terms++}}return div(S,f(d))}
function direct(I,a,d,H,Q){let V=I.map(j=>a+d*j),D=1n;for(let v of V){let z=BigInt(v*Q);D=D/bg(D,z)*z}let cs=[[0n,D]];for(let v of V){let z=D/BigInt(v*Q),next=[];for(let j=0;j<v;j++)for(let [x,y] of cs){let lo=BigInt(j*Q+H)*z,hi=BigInt((j+1)*Q-H)*z,p=x>lo?x:lo,q=y<hi?y:hi;if(p<q)next.push([p,q])}cs=next}return f(cs.reduce((s,[x,y])=>s+y-x,0n),D)}
function safe(U,H,Q){let D=1n;for(let v of U){let z=BigInt(v*Q);D=D/bg(D,z)*z}let cs=[[0n,D]];for(let v of U){let z=D/BigInt(v*Q),next=[];for(let j=0;j<v;j++)for(let [x,y] of cs){let lo=BigInt(j*Q+H)*z,hi=BigInt((j+1)*Q-H)*z,p=x>lo?x:lo,q=y<hi?y:hi;if(p<q)next.push([p,q])}cs=next}return cs.map(([x,y])=>[f(x,D),f(y,D)])}function mixed(U,E,H,Q){let h=f(H,Q),F=cells(Math.max(1,E.at(-1))),S=f(0);for(let i=0;i+1<F.length;i++){let l=F[i],r=F[i+1],mid=div(add(l,r),f(2));let pts=E.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});pts.sort((x,y)=>cmp(x.phase,y.phase));pts.push({j:0,p:-1n});for(let z=0;z+1<pts.length;z++){let c=pts[z+1].j-pts[z].j,b=sub(f(pts[z].p-pts[z+1].p),mul(f(2),h));let left=l,right=r;if(c===0){if(cmp(b,f(0))<=0)continue}else{let root=div(neg(b),f(c));if(c>0)left=max(left,root);else right=min(right,root)}for(let [x,y] of safe(U,H,Q)){let s=max(x,left),t=min(y,right);if(cmp(s,t)>=0)continue;let avg=div(add(affine(c,b,s),affine(c,b,t)),f(2));S=add(S,mul(avg,sub(t,s)))}}}return S}
function mod(a,m){return (a%m+m)%m}function eg(a,b){if(b===0n)return [a,1n,0n];let [g,x,y]=eg(b,a%b);return[g,y,x-(a/b)*y]}function ceil(x){return -fl(neg(x))}function floors(n,m,a,b){let qa=fl(f(a,m)),qb=fl(f(b,m)),ans=qa*n*(n-1n)/2n+qb*n;a=mod(a,m);b=mod(b,m);while(true){if(a>=m){ans+=n*(n-1n)/2n*(a/m);a%=m}if(b>=m){ans+=n*(b/m);b%=m}let y=a*n+b;if(y<m)return ans;n=y/m;b=y%m;[a,m]=[m,a]}}
function orbit(g,v,w,x,h){g=BigInt(g);v=BigInt(v);w=BigInt(w);let g1=bg(g,v),g2=bg(g,w),q1=g/g1,q2=g/g2,m=bg(q1,q2),v1=v/g1,w1=w/g2;function row(q,a){let z=mul(f(a),x),r=mul(f(q),h);let lo=fl(sub(neg(r),z))+1n,hi=ceil(sub(r,z))-1n;return[lo,hi>=lo?hi-lo+1n:0n]}let [l1,L1]=row(q1,v1),[l2,L2]=row(q2,w1),A=L1/m,B=L2/m,r1=L1%m,r2=L2%m,C=0n;if(r1&&r2){let c=mod(w1*eg(v1,m)[1],m),z=c*l1-l2;C=floors(r1,m,c,z)-floors(r1,m,c,z-r2)}let K=m*A*B+B*r1+A*r2+C;return f(K,q1*q2/m)}
function directOrbit(g,v,w,x,h){let c=0;for(let j=0;j<g;j++){let t=div(add(f(j),x),f(g));let ok=true;for(let a of [v,w]){let z=mul(f(a),t);z=sub(z,f(fl(z)));if(cmp(min(z,sub(f(1),z)),h)>=0)ok=false}if(ok)c++}return f(c,g)}
function integration(g,v,w,U,H,Q){let h=f(H,Q),S=f(0),nc=0;for(let [l,r] of safe(U,H,Q)){let cuts=[l,r];for(let a0 of [v,w]){let d=Number(bg(BigInt(g),BigInt(a0))),a=a0/d,q=g/d;for(let sign of [-1,1]){let z=mul(f(sign*q),h);let lo=fl(add(mul(f(a),l),z)),hi=ceil(add(mul(f(a),r),z));for(let k=lo;k<=hi;k++){let x=div(sub(f(k),z),f(a));if(cmp(x,l)>0&&cmp(x,r)<0)cuts.push(x)}}}cuts.sort(cmp);for(let j=1;j<cuts.length;j++){let L=cuts[j-1],R=cuts[j];if(cmp(L,R)>=0)continue;let mid=div(add(L,R),f(2));S=add(S,mul(orbit(g,v,w,mid,h),sub(R,L)));nc++}}return [S,nc]}
function mass(V,H,Q){return safe(V,H,Q).reduce((s,[x,y])=>add(s,sub(y,x)),f(0))}
let points=0,integrals=0,clips=0;for(let g=1;g<=25;g++)for(let v=1;v<=15;v++)for(let w=1;w<=15;w++)for(let [H,Q] of [[1,14],[2,25],[1,4]])for(let x of [f(0),f(1,17),f(4,19),f(1,2),f(19,23)]){let h=f(H,Q),p=orbit(g,v,w,x,h),q=directOrbit(g,v,w,x,h);if(cmp(p,q)!==0)throw Error("point");points++}
for(let g=2;g<=15;g++)for(let [v,w] of [[1,2],[4,9],[g+1,g+2],[2*g,3*g],[3*g+1,4*g+1]])for(let U of [[1],[1,2],[1,3,4]])for(let [H,Q] of [[1,14],[2,25]]){let A=U.map(u=>g*u),[p,nc]=integration(g,v,w,U,H,Q);let expected=add(sub(sub(mass(A,H,Q),mass(A.concat(v),H,Q)),mass(A.concat(w),H,Q)),mass(A.concat(v,w),H,Q));if(cmp(p,expected)!==0)throw Error("integration");integrals++;clips+=nc}
let stress=orbit(2n**160n,2n**158n+1n,2n**159n+3n,f(5,17),f(2,25));text({points,integrals,clips,stress:stress.map(String)})
```

Three fresh archive roots: [sampled multicover gaps via Euclidean floor sums](https://github.com/eliottcassidy2000/math/commit/be47cf4a1e2fe32579f4381d34fc0741096ffda6), [signed CRT interval join for the prime-gap extremizer orientations](https://github.com/eliottcassidy2000/math/commit/8afced769f1d3e3b96f2ee3f84f11ec2cc48043d), and [S160 literal two-point conditional orbit](https://github.com/eliottcassidy2000/math/commit/4fd3079cb559718a6661b93156a65d03ab8f4561). The common mark is the gcd of the two effective clock lengths, not the individual mean bad fee. We preserve the exact conditional joint event, unlike a scalar distance maximum. Neither unrestricted LRC nor the primitive heavy-lift floor is proved.
