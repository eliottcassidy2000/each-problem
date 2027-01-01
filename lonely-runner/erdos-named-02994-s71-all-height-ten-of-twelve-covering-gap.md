# All-height covering gap for 13-sets retaining at least ten of the first twelve speeds

Named session 712, index 2994, opus S71 (2026-07-04). [Actual archival S71](https://github.com/eliottcassidy2000/math/commit/9dc1baeac1b252669fbd5583936a83aeeac585c7) checks only five examples. This proves an infinite two-/three-outsider stratum instead of assuming monotonicity under changing speeds.

For a finite positive integer speed set S write M(S)=max_t min_{v in S} ||vt||. Say covering if every q=2,..,14 divides at least one speed. Suppose |S|=13 and |S intersect [1,12]|>=10.

**Theorem.** M(S)>=14/183, with equality only at {1,..,12,182}. For exactly ten or eleven retained speeds the stronger M(S)>=7/89 holds and there are exactly three equality families:
```
{1,..,11,13,84},
{1,..,9,11,13,20,84},
{1,..,9,11,13,30,84}.
```
The latter two include ten of [1,12]. These have no upper bound on outsider heights in the hypothesis. No claim for sets with <=9 retained speeds.

## 1. Uniform cutoff, not a monotonicity conjecture

On an interval of length W the intersection with the closed bad comb ||vt||<=h has measure at most
```
2h W + 2h(1-2h)/v.
```
Proof: multiply by v, split into floor(vW) full periods and a residual interval of length {vW}; its mass is at most min(2h,{vW}). Subtract 2h vW and maximize the residual excess. In particular k remaining increasing speeds can cover a positive interval only if
```
(1-2kh) W <= 2h(1-2h) sum_i 1/v_i
             <= 2h(1-2h) k/v_min .
```
For k<=3 and h=7/89 the left coefficient is positive. Retain only positive-width intervals in the current safe set, and use W equal to the widest such interval. If M(S)<=h, the remaining closed bad combs must cover its interior, hence its closure. The next outside speed is therefore at most
```
floor(2h(1-2h) k / [(1-2kh)W]).
```
This holds regardless of how high the other remaining speeds are. After adding one speed use the exact safe interval intersection again. If no positive width remains before all speeds have been assigned, that is a separate unresolved branch, NOT a success; the replay explicitly checks there are NO such branches at this threshold.

## 2. Exhaustion at the gap threshold

Use reflection to restrict to [0,1/2]. Each speed contributes the rational intervals [(j+h)/v,(j+1-h)/v]. The code intersects them exactly with BigInt arithmetic, discarding zero widths. A surviving positive interval has interior points strictly safe for all assigned speeds. At k=1 discard candidates that fail covering before testing the final intersections. The cores are [1,12] less one or two labels, outsiders all >=13.

At h=7/89 the exact counts by search depth are
```
exactly 11 retained: 315,1517; height caps 75,112; 17 covering leaves.
exactly 10 retained: 2063,13302,10158; height caps 103,105,634; 538 covering leaves.
mid-search no-width branches: 0 in both.
final no-width covering leaves: [hole 12; outsiders 13,84],
[holes 10,12; outsiders 13,20,84],
[holes 10,12; outsiders 13,30,84].
```
For each final exception t=37/89 has all physical residues at least 7 from the nearest multiple of 89; for the two larger outsider banks 20 and 30 have distances 28 and 42 (or direct calculation 20*37 mod89=28, 30*37 mod89=42? 1110 mod89=42), while 84 has distance7. Thus M=7/89 for these three, because the exact interval replay excludes M>7/89. Every other family in the scope has a strict witness >7/89 (including any family with a speed above the recursive cutoff, by the covering inequality's contrapositive). No assumption that replacing a runner by a larger multiple raises M is used.

When all first twelve speeds are retained, S={1,..,12,y}; covering forces 182|y. At t=y/[13(y+1)], all first twelve residues lie between t and 1-t, and the extra speed has fractional part 1-t (since 13|y), giving clearance t. This is increasing in y and is 14/183 at y=182. Direct interval intersection at 14/183 gives no positive width for y=182, proving equality there. This completes the stated theorem.

## 3. Reproducible integer proof

```js
function run(k0,H,D){
 H=BigInt(H);D=BigInt(D);
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const F=(a,b=1n)=>{let d=gcd(a<0n?-a:a,b);return [a/d,b/d]};
 const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
 const sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
 const max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
 function step(I,v){
  v=BigInt(v);let J=[];
  for(let [x,y]of I)
   for(let j=v*x[0]/x[1];j<=v*y[0]/y[1];j++){
    let a=max(F(j*D+H,D*v),x),b=min(F(j*D+D-H,D*v),y);
    if(cmp(a,b)<0)J.push([a,b]);
   }
  return J;
 }
 const width=I=>I.reduce((w,[a,b])=>max(w,sub(b,a)),F(0n));
 let fail=[],dead=[],vis=Array(k0).fill(0),caps=Array(k0).fill(0),cov=0;
 function coreRun(holes){
  let core=Array.from({length:12},(_,i)=>i+1).filter(v=>!holes.includes(v)),I=[[F(0n),F(1n,2n)]];
  for(let v of core)I=step(I,v);
  const miss=Array.from({length:13},(_,i)=>i+2).filter(q=>!core.some(v=>v%q===0));
  function rec(J,k,prev,a){
   let W=width(J);if(!W[0]){dead.push({holes,a,k});return}
   let K=BigInt(k),cap=Number(2n*H*(D-2n*H)*K*W[1]/(D*(D-2n*H*K)*W[0]));
   caps[k0-k]=Math.max(caps[k0-k],cap);
   for(let x=prev+1;x<=cap;x++){
    vis[k0-k]++;let b=a.concat(x);
    if(k===1){
     if(!miss.every(q=>b.some(v=>v%q===0)))continue;
     cov++;if(!step(J,x).length)fail.push({holes,b});
    }else rec(step(J,x),k-1,x,b);
   }
  }
  rec(I,k0,12,[]);
 }
 for(let a=1;a<=12;a++){
  if(k0===2)coreRun([a]);
  else for(let b=a+1;b<=12;b++)coreRun([a,b]);
 }
 return {vis,caps,cov,fail,dead};
}
console.log(run(2,7,89),run(3,7,89));
```
The integer width cap may be conservative, but exhaustion contains every failing family. No singleton witness is discarded from an equality conclusion: each reported exception is checked explicitly.

The archive's [Farey AP roof](https://github.com/eliottcassidy2000/math/commit/d5709782f66b17c8fe3059d9d580a8ffd1697727) preserves the physical intervals; [half-unit divisor board](https://github.com/eliottcassidy2000/math/commit/44df9aa1b7fc386b4c1c3da96cb894def8d11d93) illustrates why legal divisibility roles and actual witness height are distinct; [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) motivate shrinking the next assignment cutoff after each named constraint. Cauchy's [anchored sector collar formula](https://github.com/eliottcassidy2000/each-problem/commit/5e64e884e5a362a5f5f4c3d1f52f30f166f93f3b) similarly retains exact window endpoints. Here the two-/three-outsider cases are genuinely closed at the gap, but the smaller-core rows remain a different proof obligation.
