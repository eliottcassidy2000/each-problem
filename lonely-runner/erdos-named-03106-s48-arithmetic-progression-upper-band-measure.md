# Transfer 824 — arbitrary arithmetic-progression runner spectrum in the upper band, with exact superlevel measure

Source: [actual kind-pasteur S48](https://github.com/eliottcassidy2000/math/commit/4e0f0bfa6ed77f15fdf0c8dd07c0fe2192a41b8e), logical 3106 / raw manifest 3132. Read LRCTranslateSpectrum.lean, the session receipt and the companion reflection. The Lean code proves the lower witness m/(2m+11) and looseness at m>=2, not the claimed upper equality. Our earlier transfer 781 covered the consecutive global optimizer. This extension retains the literal phase of a general arithmetic progression and gives its whole high-level distribution.

Let V={a,a+h,...,a+(r-1)h}, positive integers a,h, r>=2. Divide by g=gcd(a,h) (margin and normalized Haar measure unchanged); set A=a/g,H=h/g,B=A+(r-1)H. For any real 1/4<=d<=1/2 the Lebesgue mass S(d) of times in one period whose every runner has distance at least d is exactly
```
S(d) = (2/H) sum_{ell in Z}
 [(H(1-d)-ell)/B - max(0,(Hd-ell)/A)]_+.
```
Only a finite bank of ell contributes: H((A+B)d-A)/(B-A)<ell<H(1-d), up to irrelevant zero endpoints. The sum comprises two arithmetic ramps split at ell=Hd, and can be evaluated by floors and triangular numbers, without enumerating heights or times.

Proof: symmetry t->1-t lets us use the positive half of each H-cell, t=(j+s)/H, j=0,...,H-1, 0<=s<=1/2. If d>1/4, consecutive fractional residues in [d,1-d] cannot wrap across 1 in the positive s direction: such a wrap requires s>=2d. At d=1/4, the only potential exception is s=1/2, a set of measure zero. Thus the whole progression must satisfy the first/last endpoint conditions for a common integer k. Since gcd(A,H)=1, ell=Aj-Hk traverses every integer exactly once as (j,k) ranges. The inequalities are (Hd-ell)/A<=s<=(H(1-d)-ell)/B. They force s<= (1-2d)/(r-1)<=1/2, so the cell cap is automatic. Intersect with s>=0, sum lengths and multiply by 2/H. Strict versus nonstrict endpoints do not change the mass. If ell<Hd the length is positive precisely at the stated lower bound; otherwise ell>=Hd is already above it. This is a literal phase/register argument, not an approximation by independent runners.

## Global maxima for nonunit steps after primitive reduction
If H is even, M=1/2, attained where every runner has fractional part 1/2. If H>=3 is odd, then
```
M = 1/2 - (B-A)/(2H(A+B)) = 1/2 - (r-1)/(2(A+B)).
```
This exceeds 1/3, so the no-wrap proof applies to every optimum. The endpoint bound for a phase ell/H=c<=1/2 is maximum (A+(B-A)c)/(A+B) at s=H(1-2c)/(A+B); phases above 1/2 only give at most 1-c at s=0. The largest lower half phase is c=(H-1)/(2H), giving the formula; the largest upper half phase has lower value. Phases c<0 cannot improve the increasing lower-half formula. Coprimality gives the unique cell j with Aj=(H-1)/2 mod H, and s=1/(A+B). Thus modulo the reduced period the two maximizers are t=(j+1/(A+B))/H and its reflection. Original speeds repeat the reduced pattern g times in [0,1]. Even H gives exactly the reduced t=1/2 (A odd). When H=1 the same upper-band calculation gives M=A/(A+B) whenever that value exceeds 1/4; the earlier consecutive proof covers lower-band cases, not this upper-band formula alone.

Specializing to the source's a=m,h=1,r=12, for m>=6 the entire high-level measure is
```
S(d)=2/(m(m+11)) sum_{k>=0} [m-(2m+11)d-11k]_+.
```
The upper-band peaks have exactly the levels (m-11k)/(2m+11), with t=(2k+1)/(2m+11). For any fixed 1/4<d<1/2, as m->infinity, S(d)->(1-2d)^2/11 by the finite triangular sum. This resolves more than the endpoint maximum: the large translated block retains a shrinking set of explicitly named phase windows. It does not settle the mixed-lift wall or general lonely runner.

Relation to source lenses: [witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) becomes two endpoint speeds summing to A+B; [Pascal boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) illustrates the distinction between physical interval weights and coarse counts; [non-natural-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) motivates separating primitive phase from scale. Link to Parmenides' three-/four-lift exact pivot experiment: an interval-width price can be exact once the phase marks survive, rather than only an upper bound.

## Independent replay
8,064 exact BigInt band-measure comparisons and 1,230 exact maximum checks on a<=16,h<=12,2<=r<=8; the comparison enumerates every literal runner-safe interval or pair-sum/difference grid respectively. At d=1/4 isolated boundary deviations have zero Lebesgue mass. The gcd reduction and rational-grid arithmetic are exact.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;const g=(a,b)=>b?g(b,a%b):a;let bands=0,maxima=0;for(let a=1;a<=16;a++)for(let h=1;h<=12;h++)for(let r=2;r<=8;r++){const d=g(a,h),A=a/d,H=h/d,B=A+(r-1)*H,V=Array.from({length:r},(_,i)=>A+i*H);for(const [p,q] of [[1,4],[3,10],[1,3],[2,5],[9,20],[49,100]]){let L=V.reduce((z,v)=>lcm(z,BigInt(v*q)),2n),J=[[0n,L/2n]];for(const v of V){let C=[];for(let j=0;j<v;j++){let x=BigInt(j*q+p)*L/BigInt(v*q),y=BigInt((j+1)*q-p)*L/BigInt(v*q);for(let [s,t]of J){let xx=x>s?x:s,yy=y<t?y:t;if(xx<yy)C.push([xx,yy])}}J=C}let actual=2n*J.reduce((z,[x,y])=>z+y-x,0n);let S=0n,K=BigInt(q*A*B);for(let ell=-q*A;ell<=q*H;ell++){let u=BigInt(H*(q-p)-q*ell)*BigInt(A),l=BigInt(Math.max(0,H*p-q*ell))*BigInt(B);if(u>l)S+=u-l}if(actual*K*BigInt(H)!==2n*S*L)throw Error(JSON.stringify({a,h,r,p,q}));bands++}if(H>=2||4*A>A+B){let P=H%2===0?1: (A+B)*H-(B-A),Q=H%2===0?2:2*H*(A+B);let exact=true;for(let i=0;i<r;i++)for(let j=i;j<r;j++)for(const z of [V[i]+V[j],V[j]-V[i]])if(z>0)for(let k=0;k<=z;k++){let m=Math.min(...V.map(v=>{let t=v*k%z;return Math.min(t,z-t)}));if(m*Q>P*z)throw Error(JSON.stringify({a,h,r,P,Q,z,k,m}));if(m*Q===P*z)exact=false}if(exact)throw Error("no max");maxima++}}text({bands,maxima})
```
