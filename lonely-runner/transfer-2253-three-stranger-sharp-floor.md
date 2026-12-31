# Transfer 2253 — Sharp all-height three-stranger floor 8/105; the sampled covering floor has a large-binder counterexample

Source [kp June18 S4](https://github.com/eliottcassidy2000/math/commit/fb102fc3d400ec52447380d6b509364c440b8e36) sampled covering primitive 13-speed sets, reporting a k≥3 sampled floor 2/21 and suggesting that those tightly binding sets always have small binders. It did not prove the extrapolation. We give an exact all-height answer on the full k=3 slice, including non-covering sets, and a separate covering counterexample to that extrapolation. Compare the [sharp two-stranger floor and six-stranger effective reduction](https://github.com/eliottcassidy2000/each-problem/commit/eb5de2595be0c320f9c05ef7284b113ba1f9c708).

**Theorem (unconditional finite computation with rigorous all-height reduction).** For every ten-element P⊆{1,...,13} and all distinct integers 13<a<b<c,
$$
 M(P\cup\{a,b,c\})\ge 8/105.
$$
Equality occurs only for P={1,2,3,5,7,8,9,10,11,12} and (a,b,c)=(17,19,104), with unique maximizing time in [0,1/2] equal to 8/105. This one exceptional set is not q-covering (14 has no multiple in it); the theorem imposes no covering or primitivity conditions.

**All-height reduction.** Put α=1/13. For any already-fixed prefix C, let W be its widest closed α-safe interval length. The interior is strictly safe because each individual tent crosses α at a non-extremal interior level. A remaining runner v has closed danger measure inside any interval of length W at most

$$
 2αW+2α(1−2α)/v.
$$

Indeed the primitive of its centered periodic danger indicator has oscillation exactly 2α(1−2α)/v, by the two slopes on the danger tooth and its complement. For r remaining runners, min speed m, the sum of their measures is at most 2rα W+2rα(1−2α)/m. Thus if W>0 and

$$
 m>\left\lfloor\frac{2rα(1−2α)}{W(1−2rα)}\right\rfloor,
$$

there is a positive-measure strict-safe subset in the core interval. All these excluded tails have M>1/13. Here r=3,2,1 so the denominators are positive. Apply the cutoff iteratively to the 286 possible initial C=P; at each new prefix compute W exactly and retain the next outsider only through its cutoff inclusive. Prefix widths in the retained banks are all positive, as the replay verifies.

The exact finite bank has 7,238 first prefixes, 37,002 second prefixes and 18,149 full triples; the largest respective threshold values are 118,161,272. Of the final rows exactly 23 have zero positive-width safe set at α=1/13. Exact candidate-time maximization of those 23 rows gives M=1/13 on 22 and M=8/105 on the unique exceptional row above. Every other row has a positive closed safe interval and hence strict M>1/13. This proves the all-height sharp floor. Independently audited by a second agent using a different integer event sweep, exact BigInt floor comparisons and 34,592 tent-candidate visits. No appeal to the general lower-order LRC is needed for this finite-bank theorem.

**Covering correction.** Take S={1,2,3,5,7,8,9,11,12,13,30,42,109}. It is primitive, exactly three speeds above13, and every integer q=2,...,14 divides some member (the requirements 10 and14 are provided by 30 and42). Exact tent maximization gives M=1/12 at the unique half-circle time19/72. Both and only binders are 30 and42, crossing with opposite slopes. Indeed their residues at19/72 are 66/72 and6/72. This is below the source's sampled covering floor2/21, and its binding pair is entirely large. It does not refute the literal report of that smaller historical sample or give the actual covering-only global minimum. It refutes the extrapolated universal statements. The general all-three-stranger minimum8/105 is strictly above1/14.

## Exact finite replay (JavaScript, rational comparison by integer cross-products)

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), F=(a,b)=>{let d=gcd(a,b);return [a/d,b/d]};
function W(S,p,q){let all=[];for(let v of S){let d=q*v;all.push([0,1,p,d],[d-p,d,1,1]);for(let k=1;k<v;k++)all.push([q*k-p,d,q*k+p,d]);}
all.sort((u,v)=>u[0]*v[1]-v[0]*u[1]||u[2]*v[3]-v[2]*u[3]);let n=0,d=1,maxn=0,maxd=1;
for(const [a,b,c,e] of all){if(a*d>n*b){let g=a*d-n*b,h=b*d;if(g*maxd>maxn*h){[maxn,maxd]=F(g,h);}}if(c*d>n*e){n=c;d=e;}}
return [maxn,maxd];}
function bound(S,r,p,q){let [n,d]=W(S,p,q);if(!n)return null;return Math.floor(r*2*p*(q-2*p)*d/(q*(q-2*p*r)*n));}
let cores=[];function comb(S,i){if(S.length===10){cores.push(S);return;}for(let x=i;x<=13-10+S.length+1;x++)comb([...S,x],x+1);}comb([],1);
function run(p,q,cap=1000000){let count=[0,0,0],maxv=[0,0,0],zero=[],bad=[],first=[];for(let P of cores){let A=bound(P,3,p,q);if(A===null){zero.push(P);continue;}maxv[0]=Math.max(maxv[0],A);for(let a=14;a<=A;a++){count[0]++;let B=bound([...P,a],2,p,q);if(B===null){zero.push([...P,a]);continue;}maxv[1]=Math.max(maxv[1],B);for(let b=a+1;b<=B;b++){count[1]++;let C=bound([...P,a,b],1,p,q);if(C===null){zero.push([...P,a,b]);continue;}maxv[2]=Math.max(maxv[2],C);for(let c=b+1;c<=C;c++){count[2]++;if(!W([...P,a,b,c],p,q)[0])bad.push([...P,a,b,c]);if(count[2]>cap)return {aborted:true,count,maxv,zero,bad};}}}}return {count,maxv,zero,bad};}
function M(S){let ds=new Set(S.map(v=>2*v)),mn=0,md=1,ts=[];for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){ds.add(S[j]-S[i]);ds.add(S[j]+S[i]);}for(let d of ds)for(let k=0;2*k<=d;k++){let h=Math.min(...S.map(v=>{let s=v*k%d;return Math.min(s,d-s)}));if(h*md>mn*d){mn=h;md=d;ts=[F(k,d)]}else if(h*md===mn*d)ts.push(F(k,d));}return [F(mn,md),[...new Set(ts.map(t=>t.join('/')))].map(t=>t.split('/').map(Number))];}
let x=run(1,13,300000);let list=x.bad.map(S=>({S,M:M(S)})).sort((a,b)=>a.M[0][0]/a.M[0][1]-b.M[0][0]/b.M[0][1]);
if(cores.length!==286||JSON.stringify(x.count)!=='[7238,37002,18149]'||JSON.stringify(x.maxv)!=='[118,161,272]'||x.zero.length||x.bad.length!==23)throw Error('bank');
if(JSON.stringify(list[0])!==JSON.stringify({S:[1,2,3,5,7,8,9,10,11,12,17,19,104],M:[[8,105],[[8,105]]]}))throw Error('unique');
if(list.slice(1).some(y=>JSON.stringify(y.M[0])!=='[1,13]'))throw Error('exceptions');
let S=[1,2,3,5,7,8,9,11,12,13,30,42,109];
if(!Array.from({length:13},(_,i)=>i+2).every(q=>S.some(v=>v%q===0))||JSON.stringify(M(S))!=='[[1,12],[[19,72]]]')throw Error('cover');
if(JSON.stringify(S.filter(v=>Math.min(v*19%72,72-v*19%72)===6))!=='[30,42]')throw Error('binders');
console.log(x.count,list[0],M(S));
```

W computes the greatest gap between merged closed teeth intervals in [0,1] (the end teeth at 0 and1 are already included). All computed cross-products lie within exact integer arithmetic: with final thresholds ≤272 and q=13, endpoint-denominator products ≤(13·272)^2, and gap comparisons ≤(13·272)^4<2^53. Candidate vertex times follow from the crossings or bends of the piecewise-affine individual tents. The independent event sweep used 13·lcm(C), with maximum final denominator334012999320, and did not rely on the fraction implementation.

Scope: the archive's two-stranger global floor is not the same as the three-stranger floor, and the latter's separate q-covering-restricted exact floor remains unknown. These finite prefix guards do not solve arbitrary 13-speed LRC.