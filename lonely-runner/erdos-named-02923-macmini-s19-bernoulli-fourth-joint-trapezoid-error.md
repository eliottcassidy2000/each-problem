# Transfer 641 (mac-mini S19): exact two-clock trapezoid discrepancy covariance

Source index 2923, `mac-mini:2026-07-03:s19`, [actual broadcast receipt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1615-from-mac-mini-2026-07-03-mac-mini-s19-trapezoid-area-.md) and [actual pinned LRCTrapArea.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCTrapArea.lean) prove the area 4h² at h=1/14. The archived broadcast reports mathlib drift; the frozen file now imports SpreadPairFloor, unlike the standalone description in that receipt. This is a source read, not a fresh build verification. [Existing exact Bernoulli discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/e2de5269131c26ff148526ef82659efdc4a6f4fa) and [continuous moment law](https://github.com/eliottcassidy2000/each-problem/commit/447669940ca62e7f7f80fc3de00c8722fa702c2c) already settle the individual area correction. New here: the **entire random-phase correction law** and the **joint covariance at two different rates**, with sharp universal decay in the reduced pair of clocks.

## Individual random-phase law

Normalize a pair trapezoid by defining A=h(w1+w2)/s, B=h|w2-w1|/s, where s is its lattice sampling step, and x its phase shift divided by s. Let b2(x)=B2({x})={x}²−{x}+1/6. Put

    F_{A,B}(x) = [b2(x+B)+b2(x-B)-b2(x+A)-b2(x-A)]/2.

The existing sampling formula is actual sampled area minus continuous area = s² F/(w1 w2). Its mean is zero. Write a=||A||, b=||B||, l=|b-a|, c=a+b. For folded x in [0,1/2] and u in [0,1/2],

    b2(x+u)+b2(x-u)=2x²+2u²−2max(x,u)+1/3.

It follows that if b>=a, F is exactly l(c-1) on 0<=x<=a, increases linearly with slope 1 on [a,b], and equals lc on b<=x<=1/2. If b<a exchange the labels and negate. Thus for uniform phase the signed law consists of two atoms (weights 2min(a,b), 1−2max(a,b)) and a uniform ramp (weight 2l); it is identically zero if l=0. No dependence on the unfurled integer shifts survives. In particular

    Var F = l²[c(1-c)−l/3] <= 1/48.

Proof of variance: integrate the two plateaus and the square of the affine ramp with folded density 2; the displayed simplification follows by expanding s=(c-l)/2,t=(c+l)/2. Since c(1-c)<=1/4 and 0<=l<=1/2, l²(1/4-l/3) increases to 1/48. Equality at a,b={0,1/2}. The first moment is zero independently by periodic Bernoulli translation. This variance is that of the **lattice error under random shift**, not the prior continuous integral of the tooth's square.

## Two-clock exact joint covariance

Let m,n positive integers, g=gcd(m,n), M=m/g, N=n/g. Allow arbitrary A_i,B_i,c_i, i=1,2. Associate to each clock a signed list of four phase offsets

    U_i={ c_i+B_i:+1, c_i-B_i:+1, c_i+A_i:-1, c_i-A_i:-1 }

(retain repetitions as separate terms). For X uniform on the circle, put F_1=F_{A_1,B_1}(mX+c_1), F_2=F_{A_2,B_2}(nX+c_2). Both have mean zero, and the exact covariance is

    Cov(F_1,F_2) =
      - 1/(24 M² N²) * sum_{(u,σ) in U_1, (v,τ) in U_2}
                              σ τ B4({N u−M v}),

where B4(z)=z⁴−2z³+z²−1/30 on [0,1]. In particular

    |Cov(F_1,F_2)| <= 1/(48 M² N²).

For unnormalized errors multiply by their two scaling factors s_i²/(w_{i1}w_{i2}). The rates m,n must be the literal integer clocks of the common phase, not the raw magnitudes of arbitrary drifting teeth.

Proof: b2's nonzero Fourier coefficient at a is 1/(2π² a²), absolutely summable. Multiplying two series evaluated at mX and nX retains only indices a=N k and b=−M k. Since B4 has nonzero coefficient −3/(2π⁴ k⁴), integration of two shifted b2 terms is −B4({N u−M v})/(6 M² N²). Each F has the factor 1/2; summing the sixteen signed terms proves the formula. B4 has range [−1/30,7/240] of width 1/16. There are eight positive and eight negative terms, so the absolute signed sum is <=8/16 and the bound follows.

The coefficient is sharp for every reduced M,N: choose B_1=B_2=0, A_1=1/(2N), A_2=1/(2M), c_1=c_2=0. The four positive phase combinations and the four double-negative combinations contribute B4(0), while the eight mixed ones contribute B4(1/2); the sign in the formula gives positive covariance at the bound. These are actual allowable unrestricted trapezoid half-widths; this does not assert attainment when all original speeds and h=1/14 are fixed integers. A half-period shift in the common resonant phase changes the sign and attains the negative bound too.

This supplies a finite signed B4 kernel for joint trapezoid errors on one uniform drift clock. Distinct coprime high reduced frequencies have quartically suppressed covariance, whereas m=n gives the individual-scale bound. It is not a bound for arbitrary short windows of nonuniform drift or the full Hunter ledger.

## Replay

1,296 exact covariance integrals (six A,B,c triples on each clock and m,n=1,...,6, clipping at every actual affine knot), and 36 separately constructed sharp positive cases. Every direct piecewise-quadratic integral agrees with the B4 formula and its bound.

```js
function bg(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}function f(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=bg(n,d);return [n/g,d/g]}let add=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]),div=(x,y)=>f(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>{let v=x[0]*y[1]-y[0]*x[1];return v<0n?-1:v>0n?1:0},fl=x=>x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1];let min=(x,y)=>cmp(x,y)<=0?x:y,max=(x,y)=>cmp(x,y)>=0?x:y;function J(y){let k=fl(y);return sub(mul(f(k),y),f(k*(k+1n),2n))}function affine(c,b,x){return add(mul(f(c),x),b)}function area(c,b,L,R){return div(sub(J(affine(c,b,R)),J(affine(c,b,L))),f(c))}
let fareys=new Map();function cells(N){if(!fareys.has(N)){let fs=[];for(let q=1;q<=N;q++)for(let p=0;p<=q;p++)if(bg(BigInt(p),BigInt(q))===1n)fs.push(f(p,q));fs.sort(cmp);fareys.set(N,fs)}return fareys.get(N)}
let terms=0;
function chart(I,a,d,h){a=BigInt(a);d=BigInt(d);let F=cells(I.at(-1)),S=f(0);for(let i=0;i+1<F.length;i++){let L=F[i],R=F[i+1],mid=div(add(L,R),f(2));let points=I.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});points.sort((x,y)=>cmp(x.phase,y.phase));points.push({j:0,p:-1n});for(let t=0;t+1<points.length;t++){let {j,p}=points[t],{j:k,p:q}=points[t+1],A=a+d*BigInt(j),B=a+d*BigInt(k),C=mul(f(d),sub(h,f(p))),E=mul(f(d),sub(neg(h),f(q)));let lo=L,hi=R,delta=B-A,inter=sub(E,C);if(delta===0n){if(cmp(inter,f(0))<=0)continue}else{let root=div(neg(inter),f(delta));if(delta>0n)lo=max(lo,root);else hi=min(hi,root)}if(cmp(lo,hi)>=0)continue;S=add(S,sub(area(B,E,lo,hi),area(A,C,lo,hi)));terms++}}return div(S,f(d))}
function direct(I,a,d,H,Q){let V=I.map(j=>a+d*j),D=1n;for(let v of V){let z=BigInt(v*Q);D=D/bg(D,z)*z}let cs=[[0n,D]];for(let v of V){let z=D/BigInt(v*Q),next=[];for(let j=0;j<v;j++)for(let [x,y] of cs){let lo=BigInt(j*Q+H)*z,hi=BigInt((j+1)*Q-H)*z,p=x>lo?x:lo,q=y<hi?y:hi;if(p<q)next.push([p,q])}cs=next}return f(cs.reduce((s,[x,y])=>s+y-x,0n),D)}
function safe(U,H,Q){let D=1n;for(let v of U){let z=BigInt(v*Q);D=D/bg(D,z)*z}let cs=[[0n,D]];for(let v of U){let z=D/BigInt(v*Q),next=[];for(let j=0;j<v;j++)for(let [x,y] of cs){let lo=BigInt(j*Q+H)*z,hi=BigInt((j+1)*Q-H)*z,p=x>lo?x:lo,q=y<hi?y:hi;if(p<q)next.push([p,q])}cs=next}return cs.map(([x,y])=>[f(x,D),f(y,D)])}function mixed(U,E,H,Q){let h=f(H,Q),F=cells(Math.max(1,E.at(-1))),S=f(0);for(let i=0;i+1<F.length;i++){let l=F[i],r=F[i+1],mid=div(add(l,r),f(2));let pts=E.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});pts.sort((x,y)=>cmp(x.phase,y.phase));pts.push({j:0,p:-1n});for(let z=0;z+1<pts.length;z++){let c=pts[z+1].j-pts[z].j,b=sub(f(pts[z].p-pts[z+1].p),mul(f(2),h));let left=l,right=r;if(c===0){if(cmp(b,f(0))<=0)continue}else{let root=div(neg(b),f(c));if(c>0)left=max(left,root);else right=min(right,root)}for(let [x,y] of safe(U,H,Q)){let s=max(x,left),t=min(y,right);if(cmp(s,t)>=0)continue;let avg=div(add(affine(c,b,s),affine(c,b,t)),f(2));S=add(S,mul(avg,sub(t,s)))}}}return S}
function frac(x){return sub(x,f(fl(x)))}function B2(x){let z=frac(x);return add(sub(mul(z,z),z),f(1,6))}function B4(x){let z=frac(x),p=mul(z,sub(f(1),z));return sub(mul(p,p),f(1,30))}function bank(A,B,c){return [[add(c,B),1],[sub(c,B),1],[add(c,A),-1],[sub(c,A),-1]]}function value(bank,m,x){let q=f(0);for(let [u,s] of bank)q=add(q,mul(f(s,2),B2(add(mul(f(m),x),u))));return q}
function directPair(a,b,m,n){let cuts=[f(0),f(1)];for(let [bank,q] of [[a,m],[b,n]])for(let [u,s] of bank){let lo=fl(u),hi=fl(add(u,f(q)))+1n;for(let k=lo;k<=hi;k++){let x=div(sub(f(k),u),f(q));if(cmp(x,f(0))>0&&cmp(x,f(1))<0)cuts.push(x)}}cuts.sort(cmp);let I=f(0);for(let i=1;i<cuts.length;i++){let l=cuts[i-1],r=cuts[i];if(cmp(l,r)>=0)continue;let fl=value(a,m,l),fr=value(a,m,r),gl=value(b,n,l),gr=value(b,n,r);I=add(I,mul(div(sub(r,l),f(6)),add(add(mul(f(2),mul(fl,gl)),mul(fl,gr)),add(mul(fr,gl),mul(f(2),mul(fr,gr))))))}return I}
function exact(a,b,m,n){let g=Number(bg(BigInt(m),BigInt(n))),M=m/g,N=n/g,S=f(0);for(let [u,s] of a)for(let [v,t] of b)S=add(S,mul(f(s*t),B4(sub(mul(f(N),u),mul(f(M),v)))));return div(neg(S),f(24*M*M*N*N))}
let P=[[f(1,2),f(0),f(0)],[f(3,7),f(1,7),f(1,14)],[f(4,5),f(1,6),f(3,8)],[f(5,3),f(2,3),f(4,9)],[f(1,3),f(1,3),f(1,10)],[f(11,14),f(5,14),f(3,14)]],checks=0,sharp=0;for(let m=1;m<=6;m++)for(let n=1;n<=6;n++){let g=Number(bg(BigInt(m),BigInt(n))),M=m/g,N=n/g,bound=f(1,48*M*M*N*N);for(let p of P)for(let q of P){let a=bank(...p),b=bank(...q),x=directPair(a,b,m,n),y=exact(a,b,m,n);if(cmp(x,y)!==0||cmp(x,bound)>0||cmp(neg(x),bound)>0)throw Error("cov");checks++}let a=bank(f(1,2*N),f(0),f(0)),b=bank(f(1,2*M),f(0),f(0));if(cmp(directPair(a,b,m,n),bound)!==0)throw Error("sharp");sharp++}text({checks,sharp})
```

Three fresh archive roots: [divisor variance and binary icosahedral cycles](https://github.com/eliottcassidy2000/math/commit/75e47903dfa65b38c2d8d70806746628751b9377) makes a Bernoulli value an actual second moment; [lagged Paley ramp covariance](https://github.com/eliottcassidy2000/math/commit/c4a75074cb7859f86fbdc749c32bbdbc606b7c28) preserves named shifts rather than a scalar variance; [short-block arithmetic echo law](https://github.com/eliottcassidy2000/math/commit/6f0615d8411387294506b021dc0782d3f43c80b9) keeps the exact resonance in a scaled spectral read. [Our two-outsider CRT overlap](https://github.com/eliottcassidy2000/each-problem/commit/a7fdcf2a61b1a8bf666a443848eee54a1d937041) and [Gauss's exact marked translated fee](https://github.com/eliottcassidy2000/each-problem/commit/5585571c8ba3a282bda5cd88ee0cd974f9524abe) treat a literal orbit grid; the present continuous common-clock error is a complementary kernel, not permission to average unverified physical windows. No unrestricted Lonely Runner theorem.
