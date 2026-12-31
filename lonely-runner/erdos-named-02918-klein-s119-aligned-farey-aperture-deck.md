# Transfer 636 (Klein S119): complete Farey aperture deck for aligned multiple tails

Source index 2918, `klein:2026-07-03:S119`, [actual Lean deep-well witness and accompanying script](https://github.com/eliottcassidy2000/math/commit/840f1d5ea229933009bd441facf1a7df582f1185). The archived source checks the cyclotomic witness for {1,...,n-2,n(n-1)}, not a general minimum classification. The [exact maximum and reflection pair](https://github.com/eliottcassidy2000/each-problem/commit/9d7499fea79f9b2f3b63b29a278ca6f21efc636b) are already known. We now read the entire strict-safe aperture distribution at high clearance, allowing arbitrarily many aligned tails, and obtain a closed harmonic mass at the deep-well threshold. This is an analytic derivation, not a new Lean replay.

## Exact core tent identity

Let d>=3 and core U={1,...,d-1}. A Farey cell of order d-1 has adjacent endpoints a/b<c/e, bc-ae=1, b,e<=d-1 and b+e>=d. At x in its interior put p=bx-a, q=c-ex. Then the core minimum equals min(p,q), not just bounded by it.

Indeed any rational k/v of denominator 1<=v<=d-1 lies outside the cell. Express (k,v)=r(a,b)+s(c,e), uniquely over integers by determinant one. If k/v<=a/b then s<=0 and r>=1 because v>0. Thus vx-k=rp-sq>=p. If k/v>=c/e then r<=0,s>=1 and k-vx=-rp+sq>=q. The two parents achieve the smaller value, proving equality even for nonreduced k/v. This includes all distances to the nearest integers.

The tent peak is 1/s at mediant A/s with s=b+e, A=a+c. On its left side the minimum is 1/s-bδ, and on the right 1/s-eδ, where δ=|x-A/s|. So for strict level h>0 only cells with s<1/h can contribute; the allowed side width is exactly (1/s-h)/b or (1/s-h)/e.

## Complete aligned multi-tail decoder

Adjoin any fixed nonempty tail bank W of positive integers. Suppose every w in W is divisible by every integer s in [d,2d-2] with s<1/h (if this set is empty the strict-safe set is empty already). In each surviving Farey cell the tail distances at x=A/s±δ are exactly ||wδ||. Thus all cells use ONE common physical tail function, with their distinct aperture sizes retained.

Define

    H_W(y,h)= meas{ δ in (0,y): all w in W satisfy ||wδ||>h }.

Then the exact strict mass of U union W is

    2 sum_{s=d,...,min(2d-2, ceil(1/h)-1)}
      sum_{b=max(1,s-d+1),...,min(d-1,s-1), gcd(b,s)=1}
          H_W((1/s-h)/b,h).

Each admissible ordered pair of denominators (b,e=s-b) occurs exactly once in the Farey sequence: solve Ab≡1 mod s and take the two parents of A/s, whose denominators are <=d-1 and sum >d-1. Reflection pairs the left and right side contributions; even if the same cell is its own reflection, the side interiors are disjoint. This proves the exact measure. No independent-comb averaging.

Moreover the largest possible aperture is the principal cell s=d,b=1, namely 1/d-h. Strict feasibility at level h is equivalent to the single condition

    H_W(1/d-h,h)>0.

This is much stronger than using all cells as separate trials. In the aligned lane all smaller apertures embed literally into the principal one via the same δ. At h>=1/d no strict clearance is possible. Outside the aligned lane each tail carries an actual residue at A/s and the common-tail reduction fails; the denominator condition cannot be dropped.

## Deep well: closed totative harmonic mass and high-clearance profile

Write W={w}, w=d(d+1), h_0=1/(d+1). Only mediants of denominator d contribute positive mass for h>=h_0. For h∈[h_0,1/d) every aperture δ is at most 1/[d(d+1)b] at its widest; hence wδ<=1/b<=1 and the first safe tail interval alone is relevant. Thus EXACTLY

    mu(h)=2 sum_{1<=b<d, gcd(b,d)=1}
                 [ min((1-h)/w, (1/d-h)/b)-h/w ]_+ .

Each nonzero term is one actual left side and one reflected right side. The last aperture b=1 disappears at h=(d+1)/(d²+d+1). The other ones disappear at h=w/[d(w+b)] (unless already empty); hence the entire high-level profile is piecewise linear over the finite named set of primitive slope labels. The cap changes at h=d/(w-1) for b=1, not at the last peak. At h=h_0 only b=1 is clipped by the upper edge of its first safe comb tooth, every b contributes, and the exact mass becomes

    mu(h_0) = 2/[d(d+1)] *
      (sum_{1<=b<d,gcd(b,d)=1} 1/b - (phi(d)+1)/(d+1)).

In particular d=13 yields **4637/194040** (~0.023897), with 24 strict-safe components on the whole unit circle. This evaluates the archived sampled deep-well mass without an approximate time grid. For arbitrary d this gives the correct totative harmonic register; it does not claim that this family minimizes safe mass over all speeds.

## Additional all-height common-multiplier reduction

When W=w0 A for fixed positive integer set A and w0 divisible by all surviving denominators, the principal feasibility test reduces to the first good point of A in the interval (0, w0(1/d-h)), by z=w0δ. The minimum positive feasible z may be tested in [0,1/2] by unit periodicity and reflection. Thus the entire aligned multi-tail branch at any fixed strict threshold reduces to a single smaller runner bank with a literal moving aperture, even when no full unconstrained peak is known. This is a different mechanism from sequentially peeling each tail, and it does not prove that arbitrary outsiders have the required divisibility.

## Exact replay

84 aligned banks (d=3,...,9, thresholds 1/(d+1),1/(d+2),1/(d+3), four tail choices after lcm scaling); 16 deep-well sizes d=3,...,18. All exact rational interval comparisons match the decoder (and all 16 match the closed harmonic formula).

```js
function bg(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}function f(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=bg(n,d);return [n/g,d/g]}let add=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]),div=(x,y)=>f(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>{let v=x[0]*y[1]-y[0]*x[1];return v<0n?-1:v>0n?1:0},fl=x=>x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1];let min=(x,y)=>cmp(x,y)<=0?x:y,max=(x,y)=>cmp(x,y)>=0?x:y;function J(y){let k=fl(y);return sub(mul(f(k),y),f(k*(k+1n),2n))}function affine(c,b,x){return add(mul(f(c),x),b)}function area(c,b,L,R){return div(sub(J(affine(c,b,R)),J(affine(c,b,L))),f(c))}
let fareys=new Map();function cells(N){if(!fareys.has(N)){let fs=[];for(let q=1;q<=N;q++)for(let p=0;p<=q;p++)if(bg(BigInt(p),BigInt(q))===1n)fs.push(f(p,q));fs.sort(cmp);fareys.set(N,fs)}return fareys.get(N)}
let terms=0;
function chart(I,a,d,h){a=BigInt(a);d=BigInt(d);let F=cells(I.at(-1)),S=f(0);for(let i=0;i+1<F.length;i++){let L=F[i],R=F[i+1],mid=div(add(L,R),f(2));let points=I.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});points.sort((x,y)=>cmp(x.phase,y.phase));points.push({j:0,p:-1n});for(let t=0;t+1<points.length;t++){let {j,p}=points[t],{j:k,p:q}=points[t+1],A=a+d*BigInt(j),B=a+d*BigInt(k),C=mul(f(d),sub(h,f(p))),E=mul(f(d),sub(neg(h),f(q)));let lo=L,hi=R,delta=B-A,inter=sub(E,C);if(delta===0n){if(cmp(inter,f(0))<=0)continue}else{let root=div(neg(inter),f(delta));if(delta>0n)lo=max(lo,root);else hi=min(hi,root)}if(cmp(lo,hi)>=0)continue;S=add(S,sub(area(B,E,lo,hi),area(A,C,lo,hi)));terms++}}return div(S,f(d))}
function direct(I,a,d,H,Q){let V=I.map(j=>a+d*j),D=1n;for(let v of V){let z=BigInt(v*Q);D=D/bg(D,z)*z}let cs=[[0n,D]];for(let v of V){let z=D/BigInt(v*Q),next=[];for(let j=0;j<v;j++)for(let [x,y] of cs){let lo=BigInt(j*Q+H)*z,hi=BigInt((j+1)*Q-H)*z,p=x>lo?x:lo,q=y<hi?y:hi;if(p<q)next.push([p,q])}cs=next}return f(cs.reduce((s,[x,y])=>s+y-x,0n),D)}
function safe(U,H,Q){let D=1n;for(let v of U){let z=BigInt(v*Q);D=D/bg(D,z)*z}let cs=[[0n,D]];for(let v of U){let z=D/BigInt(v*Q),next=[];for(let j=0;j<v;j++)for(let [x,y] of cs){let lo=BigInt(j*Q+H)*z,hi=BigInt((j+1)*Q-H)*z,p=x>lo?x:lo,q=y<hi?y:hi;if(p<q)next.push([p,q])}cs=next}return cs.map(([x,y])=>[f(x,D),f(y,D)])}function mixed(U,E,H,Q){let h=f(H,Q),F=cells(Math.max(1,E.at(-1))),S=f(0);for(let i=0;i+1<F.length;i++){let l=F[i],r=F[i+1],mid=div(add(l,r),f(2));let pts=E.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});pts.sort((x,y)=>cmp(x.phase,y.phase));pts.push({j:0,p:-1n});for(let z=0;z+1<pts.length;z++){let c=pts[z+1].j-pts[z].j,b=sub(f(pts[z].p-pts[z+1].p),mul(f(2),h));let left=l,right=r;if(c===0){if(cmp(b,f(0))<=0)continue}else{let root=div(neg(b),f(c));if(c>0)left=max(left,root);else right=min(right,root)}for(let [x,y] of safe(U,H,Q)){let s=max(x,left),t=min(y,right);if(cmp(s,t)>=0)continue;let avg=div(add(affine(c,b,s),affine(c,b,t)),f(2));S=add(S,mul(avg,sub(t,s)))}}}return S}
function clipTail(W,H,Q,L,R){let cs=[[L,R]];for(let w of W){let next=[];let minJ=Number(fl(mul(f(w),L)))-1,maxJ=Number(fl(mul(f(w),R)))+1;for(let j=Math.max(-1,minJ);j<=maxJ;j++)for(let [l,r] of cs){let p=max(l,f(j*Q+H,Q*w)),q=min(r,f((j+1)*Q-H,Q*w));if(cmp(p,q)<0)next.push([p,q])}cs=next}return cs.reduce((sum,[x,y])=>add(sum,sub(y,x)),f(0))}function aligned(d,W,H,Q){let h=f(H,Q),total=f(0),top=Math.min(2*d-2,Math.floor((Q-1)/H));for(let s=d;s<=top;s++)for(let b=Math.max(1,s-d+1);b<=Math.min(d-1,s-1);b++)if(bg(BigInt(b),BigInt(s))===1n){let width=div(sub(f(1,s),h),f(b));if(cmp(width,f(0))<=0)continue;if(!W.every(w=>w%s===0))throw Error("not aligned");total=add(total,clipTail(W,H,Q,f(0),width))}return mul(f(2),total)}let cases=0,deep=0,pronic13;for(let d=3;d<=18;d++){let W=[d*(d+1)],H=1,Q=d+1;let v=safe(Array.from({length:d-1},(_,i)=>i+1).concat(W),H,Q).reduce((sum,[x,y])=>add(sum,sub(y,x)),f(0)),pred=aligned(d,W,H,Q),harm=f(0),phi=0;for(let b=1;b<d;b++)if(bg(BigInt(b),BigInt(d))===1n){harm=add(harm,f(1,b));phi++}let closed=mul(f(2,d*(d+1)),sub(harm,f(phi+1,d+1)));if(cmp(v,pred)!==0||cmp(v,closed)!==0)throw Error("deep");if(d===13)pronic13=v.map(String);deep++}
for(let d=3;d<=9;d++)for(let Q=d+1;Q<=d+3;Q++){let L=1;for(let s=d;s<=Math.min(Q-1,2*d-2);s++)L=L/Number(bg(BigInt(L),BigInt(s)))*s;for(let A of [[1],[1,2],[2,3],[1,3,4]]){let W=A.map(a=>L*a),v=safe(Array.from({length:d-1},(_,i)=>i+1).concat(W),1,Q).reduce((sum,[x,y])=>add(sum,sub(y,x)),f(0)),pred=aligned(d,W,1,Q);if(cmp(v,pred)!==0)throw Error("aligned");cases++}}text({cases,deep,pronic13})
```

Three archive roots: [fixed-content repunit Farey slope jumps](https://github.com/eliottcassidy2000/math/commit/6e66f2257cafcb8f1df2ad19e328cfbc978a2a78), [Rule 90 Fibonacci aperture forgetting](https://github.com/eliottcassidy2000/math/commit/f1f94de8b4f9c64977403cc2199ee79541f29259), [odd-distance aperture tree costs](https://github.com/eliottcassidy2000/math/commit/c22e719a91cdf739c07c668311b89d342c3986b0). [Gauss's orbit-averaged fee](https://github.com/eliottcassidy2000/each-problem/commit/5585571c8ba3a282bda5cd88ee0cd974f9524abe) retains the literal phase for each scaled-core translate; our alignment assumption makes the entire multiple-tail intersection identical across translated mediants after reflection. Outside that assumption actual pair phases remain a separate problem. No unrestricted LRC proof.
