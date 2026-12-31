# Height-ratio-free clipping for fixed-core Lonely Runner optimisation and decision

This closes the explicit unequal-height gap in [two-outsider cusp](https://github.com/eliottcassidy2000/each-problem/commit/a16dd0ff07cf3d448e4e67cb922a36733377a0fb), with the [one-hole AP12 peak table](https://github.com/eliottcassidy2000/each-problem/commit/87fded13a180c819a8f72c58090fe143a7367b6c) as an application.

Let a fixed continuous rational piecewise-affine lower envelope g0 on a compact rational time interval have maximum beta. Add k rational-phase tents d_i(t)=||w_i t+theta_i||, positive rational w_i, sorted increasingly. Assume 2k beta<1. Then max min(g0,d_1,...,d_k) and a rational attaining time are computed using a number of rational arithmetic operations bounded only by k, beta and the initial number of affine cells, *independent of every speed height and ratio*. Integer speed banks can use [0,1] (or [0,1/2] for zero phases).

Proof: For a tent with speed w, the measure at grade <b in J of length ell is at most p ell+p(1-p)/w, p=2b, by the oscillation p(1-p) of the centered periodic primitive. At each affine cell I of the current envelope g<=beta, resolve the smallest remaining speed w. If r>=2 remain, take rational C_r>rp(1-p)/(1-rp), p=2beta, and keep the end-strip J of length min(|I|,C_r/w) at the endpoint where g is highest. If this cuts away any points, the sum of all remaining bad measures in J is <=rp|J|+rp(1-p)/w<|J|. There is a point in J where all unresolved tents are >=beta. Its final clearance equals g there, hence is >= the grade at every discarded point by monotonicity. Thus this clipping retains the maximum. For r=1 use C_1=1: moving a point by whole periods of the last tent toward the favorable endpoint into the strip cannot decrease g or alter that tent. At zero-width cells evaluate directly. Split only the retained strip at half-period breakpoints of w and crossings of its tent with g. There are at most 2(floor(2 C_r)+2) nondegenerate affine child cells; endpoint ties are retained in the closed cells. On each recurse with min(g,d_w). At r=0 take endpoint maximum. Generating the first and last half-period index by floors and ceilings of the strip endpoints is essential; no global tooth scan is involved. Product of the branching bounds proves the stated arithmetic complexity. Bit complexity still depends on input digit lengths.

**Stronger for a specified threshold h:** the condition 2k beta<1 is unnecessary. Assume only 0<h<1/2 and 2k h<1. First intersect every fixed-core affine cell with {g0>=h}; retain closed intervals, including isolated points. On each of these, use the SAME clipping argument with p=2h to keep a strip of length C_r/w at *either* endpoint. If the interval is longer, the union bound itself certifies that a solution exists within that strip; otherwise all solutions are retained. Intersect the strip with {d_w>=h}, producing O(1+C_r) closed intervals; recurse. The last tent uses a single period. For isolated points directly check every remaining tent. The resulting exact YES/NO test also produces a rational witness for YES. This holds even for g0 of peak 1/2, and not just near its peaks. In particular any fixed core of c speeds and k<c+1 additional speeds permits a bounded exact decision at the ordinary (c+k)-runner threshold 1/(c+k+1). This is not a uniform-time algorithm in the core size, and does not certify that the answer is always YES.

All twelve AP12-minus-one cores have beta<=1/7, so exact optimisation applies to three arbitrary outsiders (including arbitrarily unequal heights). Their threshold h=1/15 can additionally be decided by the weaker threshold condition, independently of peak. Squared chord objective gives identical optimizer by monotonicity of 4 sin^2(pi d) for 0<=d<=1/2.

Independent exact BigInt replay below: 144 three-outsider optimisation tests across all holes against exhaustive pair-sum candidate enumeration; 576 threshold decisions and returned witnesses compared with exhaustive maxima (h=1/15,2/25,1/10,1/7); all passed. Maximum visited cells 1455 in optimisation, 11 in decision. Stress full AP12 with outsiders 17, 2^80+1, 2^160+1: exact 1/13, 1398 visits (also witnessed by 1/13 since no speed is divisible by 13). This stress is separate from exhaustive comparisons.

Archive parallels: [pair tents](https://github.com/eliottcassidy2000/each-problem/commit/4f3bc3cac957f7421e5448585d04d5dd9915a01e), [single-outlier rays](https://github.com/eliottcassidy2000/each-problem/commit/33f38eb3092b563a0152dd531ff090ca1b51953c), [Green kernel](https://github.com/eliottcassidy2000/each-problem/commit/39f08e7557bd37a47dbcd89a5c0ec78cb6cd87d8). The physical endpoint is retained rather than only a total mass. No full Lonely Runner threshold proof.

## Exact replay (JavaScript)
```js

const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const f=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]};
const add=([a,b],[c,d])=>f(a*d+b*c,b*d),sub=([a,b],[c,d])=>f(a*d-b*c,b*d),mul=([a,b],[c,d])=>f(a*c,b*d),div=([a,b],[c,d])=>f(a*d,b*c),cmp=([a,b],[c,d])=>a*d-c*b,lt=(a,b)=>cmp(a,b)<0n,le=(a,b)=>cmp(a,b)<=0n,min=(a,b)=>le(a,b)?a:b,max=(a,b)=>le(a,b)?b:a;
const floor=([a,b])=>a<0n?(a-b+1n)/b:a/b,ceil=x=>-floor(mul(x,f(-1))),half=f(1,2),zero=f(0),one=f(1);
const dist=(v,t)=>{const a=mul(f(v),t), b=sub(a,f(floor(a)));return min(b,sub(one,b))};
const unique=a=>[...new Map(a.map(x=>[x.join('/'),x])).values()].sort((a,b)=>Math.sign(Number(cmp(a,b))));
function knots(a,b,w){let out=[a,b];for(let j=ceil(mul(f(2n*w),a)),hi=floor(mul(f(2n*w),b));j<=hi;j++){out.push(f(j,2n*w))}return unique(out)}
function segments(a,b,w){const P=knots(a,b,w);return P.slice(1).map((x,i)=>{let y=P[i],dl=dist(w,y),dr=dist(w,x),s=div(sub(dr,dl),sub(x,y));return [y,x,s,sub(dl,mul(s,y))]})}
const val=(s,c,t)=>add(mul(s,t),c);
function splitmin(a,b,s,c,w){let out=[];for(const [l,h,S,C] of segments(a,b,w)){let P=[l,h];if(cmp(s,S)){let t=div(sub(C,c),sub(s,S));if(lt(l,t)&&lt(t,h))P.splice(1,0,t)}for(let i=1;i<P.length;i++){let m=mul(add(P[i-1],P[i]),half);out.push(le(val(s,c,m),val(S,C,m))?[P[i-1],P[i],s,c]:[P[i-1],P[i],S,C])}}return out}
function chart(V){let cells=segments(zero,half,V[0]);for(let w of V.slice(1))cells=cells.flatMap(z=>splitmin(...z,w));return cells}
function exact(cells,W){let beta=zero;for(let [a,b,s,c] of cells)beta=max(beta,max(val(s,c,a),val(s,c,b)));let best=zero,bt=zero,count=0;const p=mul(f(2),beta);
function go(a,b,s,c,i){count++;if(i===W.length){for(const t of [a,b]){let y=val(s,c,t);if(lt(best,y)){best=y;bt=t}}return}let r=W.length-i,w=W[i],C=r===1?one:add(div(mul(mul(f(r),p),sub(one,p)),sub(one,mul(f(r),p))),f(1,100)),len=div(C,f(w));if(lt(len,sub(b,a))){if(s[0]>=0n)a=sub(b,len);else b=add(a,len)}for(let z of splitmin(a,b,s,c,w))go(...z,i+1)}
for(let z of cells)go(...z,0);return{best,bt,count,beta}}
function brute(V){let best=zero;for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){let q=V[i]+V[j];for(let a=0n;a<=q/2n;a++){let h=q;for(let v of V){let e=a*v%q;e=e<q-e?e:q-e;if(e<h)h=e;if(!h)break}let t=f(h,q);if(lt(best,t))best=t}}return best}
function feasible(cells,W,h){let n=0;const p=mul(f(2),h);function rec(a,b,i){n++;if(lt(b,a))return null;if(i===W.length)return a;let w=W[i],r=W.length-i;if(cmp(a,b)===0n)return W.slice(i).every(v=>le(h,dist(v,a)))?a:null;
let C=r===1?one:add(div(mul(mul(f(r),p),sub(one,p)),sub(one,mul(f(r),p))),f(1,100)),len=div(C,f(w));b=min(b,add(a,len));
for(let [l,u,s,c] of segments(a,b,w)){let x=val(s,c,l),y=val(s,c,u);if(lt(x,h)&&lt(y,h))continue;if(lt(x,h))l=div(sub(h,c),s);if(lt(y,h))u=div(sub(h,c),s);let t=rec(l,u,i+1);if(t!==null)return t}return null}
for(let [a,b,s,c] of cells){let x=val(s,c,a),y=val(s,c,b);if(lt(x,h)&&lt(y,h))continue;if(lt(x,h))a=div(sub(h,c),s);if(lt(y,h))b=div(sub(h,c),s);let t=rec(a,b,0);if(t!==null)return{t,n}}return{t:null,n}}
let seed=21987n;function rand(){seed=(1103515245n*seed+12345n)%2147483648n;return seed}
let checked=0,thresholdChecked=0, maxCells=0, maxDec=0;
for(let hole=1;hole<=12;hole++){let V=Array.from({length:12},(_,i)=>BigInt(i+1)).filter(x=>x!==BigInt(hole)),cells=chart(V);
for(let k=0;k<12;k++){let W=(k===0?[1n,2n,173n]:k===1?[13n,19n,211n]:k===2?[1n,1n,1n]:Array.from({length:3},()=>1n+rand()%130n)).sort((u,v)=>Number(u-v));let r=exact(cells,W),b=brute([...V,...W]);if(cmp(r.best,b)||cmp(r.best,[...V,...W].map(v=>dist(v,r.bt)).reduce(min)))throw Error("mismatch");checked++;maxCells=Math.max(maxCells,r.count);for(let h of [f(1,15),f(2,25),f(1,10),f(1,7)]){let d=feasible(cells,W,h);if((d.t!==null)!==le(h,b))throw Error("decision");if(d.t!==null&&! [...V,...W].every(v=>le(h,dist(v,d.t))))throw Error("witness");thresholdChecked++;maxDec=Math.max(maxDec,d.n)}}}
const V=Array.from({length:12},(_,i)=>BigInt(i+1)),W=[17n,(1n<<80n)+1n,(1n<<160n)+1n],r=exact(chart(V),W);
console.log({checked,thresholdChecked,maxCells,maxDec,stress:r.best.join('/'),stressCells:r.count});

```
