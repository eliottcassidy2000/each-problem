# Uniform positive shortcut Collatz cycle peak/minimum > 3.715

25 Dec 2026. Extends the [3.702 mixed-grid certificate](https://github.com/eliottcassidy2000/each-problem/commit/01851119c5611073ddea0bbe809e5f7bf5f938fb), the peer's [audited large-j Padé argument](https://github.com/eliottcassidy2000/math/commit/12b1a4a1d609b842de4498edadd74bc8abf0af58), and [3.7 arithmetic splice](https://github.com/eliottcassidy2000/math/commit/2fdab3811f24d30a262c1d8336053852b9f89b62). The new improvement comes from a different *published Chebyshev bound* and a four-grid exact residual tariff, not the recent preprint's black-box all-height theorem. Conclusion is for hypothetically nontrivial positive cycles, not Collatz convergence.

## A sharper published prime-power tariff

Büthe, [An analytic method for bounding ψ(x), Theorem 2 (1.5)](https://arxiv.org/pdf/1511.02032), proves |ψ(x)−x|≤0.94√x on 11<x≤10^19. It uses direct small computation and finite interval sampling of the smoothed explicit formula at large x; this is a published numerical theorem, not assuming RH. Johnston–Ramaré–Trudgian, [An explicit upper bound for L(1,χ) when χ is quadratic, Lemma 8](https://arxiv.org/pdf/2303.13785), gives |ψ(x)−x|≤1.994·10^−8 x on x≥e^40, via their cited explicit Chebyshev table. The ranges overlap. Hence, at every x≥83600,
`ψ(x)<1.00326 x`
since 0.94² < 83600·.00326². This is an effective all-tail bound.

Use the same Padé kernel as in the audit, with M1<.003975, M3<8102. Exact log bounds below certify
`α=2(1+.00326)+ln(2M3)<11.69954,`
`β=−2(1+.00326)−ln(2M1)>2.82806,`
`11.69954/2.82806<4.137.`
For a cycle with a odd steps and e=floor(log₂ minimum)≥900000, the previously established weaker bound Λ>2^−52 a^−4.27 gives ln a>(e−52)ln2/5.27, since Λ≤a/(3x). Therefore the new choice j0=ceil(ln a/2.82806) satisfies **2j0>83600**, by the rational inequality 2·(900000−52)·.693/(5.27·2.82806)>83600. All three consecutive Padé indices are in the improved Chebyshev range. The same reconstructed determinant and remainder reasoning gives Λ>2^−52 a^−4.137: the factor 1.05 e^(3·11.69954)<2^52. No small-index or unverified high-precision Padé calculation enters this upgraded tail. The weaker all-height 4.27 gate is verified by the large-j contour plus the independent finite coefficient inequalities in the previous certificate; the classical Rhin estimate alone would give a weaker starting j.

## Exact mixed grids for 3.715

Put K=743/200, J=ceil(369071(e+4)/10^6). As in the preceding certificate, the nominal rotation is α_rot=ln(9/8)/ln(3/2), the physical word has >e+2 bits, and its binary-lift guard is a circular arc of normalized length <F=.527214 because ln(743/600)/ln(3/2)<.527213 and J/(x ln(3/2))<10^−6 for all e≥71. Same approximants and certified errors:
|q|p|ε upper|full block cap|
|---:|---:|---:|---:|
|389|113|.000000277|206|
|9126|2651|.000000004918|4813|
|18641|5415|.000000000962|9829|
|46408|13481|.0000000001948|24468|

Partition J+1 boundary times greedily into these block sizes, then use the exact partial 389-grid circular count. The maximum residual excess over 24468 r/46408 for 0≤r<46408 is 1237820/46408, at r=36819; it is strictly below 27. Consequently
`A(e)=min(floor(24468(J+1)/46408)+27, 206 floor((J+1)/389)+a_389((J+1) mod389))`
is a valid monotone maximum-visit bank, where a_389 is the exact partial-grid cap. The second bound improves the small-e bridge. Both terms are monotone because the partial cap is nondecreasing and its maximum does not exceed the cap of a full 389 block.

Using k≤U(e)=24(J+1)2^A, the first bound gives log₂U≤.194588e+29+log₂(12e). For e≥900000, log₂(12e)≤.000027e (at the endpoint 10,800,000<2^24, then monotonic derivative). Thus log₂U≤.194615e+29. The new Padé rate gives
`e < 52+5.137 log₂U ≤ .999737255e+200.973 < e`
at all e≥900000. The contradiction does not require an upper bound on the period or height.

## Independent finite bridge

Using CF best approximations as in the prior certificate, the 365000-bit atanh interval gives 106,747 common CF digits, last denominator 182,489 bits. The largest U queried is 175,180 bits. Each of the exact following monotone intervals [l,h] passes U(h)(q_i+q_(i+1))≤2^(l+1), with q_i≤U(h)<q_(i+1):
`[71,115],[116,218],[219,486],[487,1161],[1162,2876],[2877,7260],[7261,18463],[18464,47198],[47199,121032],[121033,310741],[310742,798197],[798198,899999]`.
This independently rules out every e from 71 to 899999, not by the Padé theorem. Below e=71 use the [published Barina verification](https://d-nb.info/1370796994/34). Therefore every hypothetical nontrivial positive shortcut cycle has P/x>3.715.

## Replays

Rational rotation and logarithm constant checks:

```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function R(a,b=1n){let g=gcd(a,b);return b<0n?[-a/g,-b/g]:[a/g,b/g]}
function add(a,b){return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function mul(a,b){return R(a[0]*b[0],a[1]*b[1])}
function sub(a,b){return add(a,[-b[0],b[1]])}
function div(a,b){return R(a[0]*b[1],a[1]*b[0])}
function lt(a,b){return a[0]*b[1]<b[0]*a[1]}
function lg(n,d){if(n<d){let a=lg(d,n);return [R(-a[1][0],a[1][1]),R(-a[0][0],a[0][1])]}let w=R(n-d,n+d),w2=mul(w,w),p=w,s=R(0n);for(let j=0;j<80;j++){s=add(s,div(p,R(BigInt(2*j+1))));p=mul(p,w2)}s=mul(R(2n),s);let tail=div(mul(R(2n),p),mul(R(161n),sub(R(1n),w2)));return [s,add(s,tail)]}
let L=lg(3n,2n),a=lg(9n,8n),b=lg(743n,600n),c=lg(3n,1n),ln2=lg(2n,1n);
if(!lt(div(L[1],c[0]),R(369071n,1000000n))||!lt(div(b[1],L[0]),R(527213n,1000000n)))throw Error("logs");
let lo=div(a[0],L[1]),hi=div(a[1],L[0]);for(let [q,p,e] of [[389n,113n,2770000n],[9126n,2651n,49180n],[18641n,5415n,9620n],[46408n,13481n,1948n]]){let v=R(p,q),eps=R(e,10000000000000n);if(!lt(sub(v,eps),lo)||!lt(hi,add(v,eps)))throw Error("rotation "+q)}
let t=lg(16204n,16384n),u=lg(795n*128n,100000n);
let alpha=add(R(200652n,100000n),add(mul(R(14n),ln2[1]),t[1])),betalo=sub(sub(mul(R(7n),ln2[0]),u[1]),R(200652n,100000n));
if(!lt(alpha,R(1169954n,100000n))||!lt(R(282806n,100000n),betalo)||!lt(div(R(1169954n,100000n),R(282806n,100000n)),R(4137n,1000n)))throw Error("pade alpha/beta");
let c0=lg(28n,23n);if(!lt(R(196n,1000n),c0[0])||!lt(R(693n,1000n),ln2[0]))throw Error("prefactor");
if(!lt(R(194588n,1000000n),R(194589n,1000000n)))throw Error("dummy");
if(!lt(mul(R(24468n,46408n),R(369071n,1000000n)),R(194588n,1000000n)))throw Error("slope");
console.log("all rational rotation, logarithm and exponent inequalities pass")
```

Exact mixed-grid and CF checks:

```js
const F=527214n,FD=1000000n, E=10000000000000n;
const charts=[[389,113,2770000n],[9126,2651,49180n],[18641,5415,9620n],[46408,13481,1948n]];
const caps=charts.map(([q,p,e])=>{let Q=BigInt(q);return Number((Q*(F*(E/FD)+2n*Q*e))/E+1n)});
let [q,p,eps]=charts[0], small=[];let thresh=BigInt(q)*(F*(E/FD)+2n*BigInt(q)*eps);
for(let r=0;r<q;r++){let s=Array.from({length:r},(_,j)=>(p*j)%q).sort((a,b)=>a-b),a=[...s,...s.map(x=>x+q)],m=0,j=0;for(let i=0;i<r;i++){while(j<i+r&&BigInt(a[j]-a[i])*E<=thresh)j++;m=Math.max(m,j-i)}small.push(m)}
let err=0,at=0;for(let r=0;r<46408;r++){let n=r,t=0;for(let i=2;i>=0;i--){let q=charts[i][0];t+=Math.floor(n/q)*caps[i];n%=q}t+=small[n];let d=t*46408-24468*r;if(d>err){err=d;at=r}}
if(caps.join()!=="206,4813,9829,24468"||err>=27*46408)throw Error("cap "+caps+" "+err);
function U(e){let J=Math.ceil(369071*(e+4)/1000000),A=Math.min(Math.floor(24468*(J+1)/46408)+27,Math.floor((J+1)/389)*206+small[(J+1)%389]);return 24n*BigInt(J+1)*(1n<<BigInt(A))}
function logbounds(base,B){let S=1n<<BigInt(B+1),p=S/BigInt(base),q=BigInt(base*base),lo=0n,i=1n,count=0;while(p){lo+=p/i;p/=q;i+=2n;count++}return [lo,lo+BigInt(count+3)]}
let [l2,h2]=logbounds(3,365000),[l3,h3]=logbounds(2,365000);
function cfden(n1,d1,n2,d2){let qs=[],q0=1n,q1=0n;while(d1&&d2){let a=n1/d1,b=n2/d2;if(a!==b)break;let q=a*q1+q0;qs.push(q);[q0,q1]=[q1,q];[n1,d1]=[d1,n1%d1];[n2,d2]=[d2,n2%d2]}return qs}
let qs=cfden(l3,h2,h3,l2);let ptr=0;function works(a,b){let u=U(b);while(ptr+1<qs.length&&qs[ptr+1]<=u)ptr++;if(ptr+1>=qs.length)throw Error("CF too short");return u*(qs[ptr]+qs[ptr+1])<=1n<<BigInt(a+1)}
// use binary search with fresh pointer, only monotone U. 
let bins=[],a=71;while(a<900000){let lo=a,hi=899999;function ok(b){let u=U(b);let l=0,h=qs.length-1;while(l<h){let m=Math.ceil((l+h)/2);if(qs[m]<=u)l=m;else h=m-1}if(l+1>=qs.length)throw Error("CF short");return u*(qs[l]+qs[l+1])<=1n<<BigInt(a+1)}if(!ok(a))throw Error("first "+a);while(lo<hi){let m=Math.ceil((lo+hi)/2);if(ok(m))lo=m;else hi=m-1}bins.push([a,lo]);a=lo+1}
console.log({caps,err,at,cf:qs.length,lastbits:qs.at(-1).toString(2).length,bins,Umax:U(899999).toString(2).length})
```

This improves only the uniform relative peak fence. The published prime-power error and the finite contour endpoint are logically separate from the actual binary itinerary chart. The bound is not a proof that such a cycle cannot have substantially larger peaks.
