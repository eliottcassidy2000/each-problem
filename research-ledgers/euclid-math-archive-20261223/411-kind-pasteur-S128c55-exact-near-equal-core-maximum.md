# Transfer 411 — exact all-scale shallow band optimum, all eight clustered examples explained

Frozen final-index4122 Kind-pasteur S128c55: [source](https://github.com/eliottcassidy2000/math/commit/cbfff88f4210ca8bff238576b1adf88cc5484517), [eight exact examples](https://github.com/eliottcassidy2000/math/commit/f7caa081af6f9923ca94f27b39d4c04993ea7943). The archive calls for a shallow q-witness counting lemma for the near-equal pair on core {2,...,12}. In this precise core we can give the **exact maximum at every scale**, not just existence or a finite scan.

**Theorem.** Let m>156 be a multiple of 14, w=m±d, integer 1<=d<=5. For V={2,...,12,m,w}, let M=max_t min_{v in V}||vt||. Then
```
 M = m/[7(w+2)]   if w>m and d<=3;
 M = m/[7(m+2)]   otherwise.
```
This reproduces all eight source values; the 13-divisibility of w is not needed. In particular M>1/8>1/14. No claim for other 11-site cores or arbitrary gaps.

**Step 1: confine the whole maximum.** For core {2,...,12} the strict region above 1/8 on [0,1/2] is (1/16,7/96); the reflection across 1/2 gives the other region. A finite exact interval-union verification with common grid denominator 221760=8*lcm(2,...,12) is given below, and isolates all positive-width components. Any isolated equality at 1/8 cannot affect a maximum above it. Inside this interval all core products lie in [0,1], and the smallest distance is exactly min(2t,1−12t). At t*=1/14 the clearance is 1/7.

**Step 2: right side cannot win.** At t=t*+s, s>=0, m is a multiple of 14, so clearance <=min(ms,1/7−12s)<=m/[7(m+12)], lower than either proposed value. Reflection only reproduces the same maximum.

**Step 3: optimize the left side t=t*−s.** Core clearance=1/7−2s, and the multiple's clearance is <=ms. Their balanced value is L=m/[7(m+2)] at s=1/[7(m+2)]. 
- If w=m−d, its distance there is d/14+ws, between L and 1/2, because d<=5 and w<m. Thus L attained.
- If w=m+d with d>=4, its distance is d/14−ws >= L, equivalent to d(m+2)>=2(m+w), i.e. d>=4. It is less than 1/2. Thus L attained.
- If w=m+d with d<=3, choose s0=(d+2)/[14(w+2)]. Then w's shifted distance ws0−d/14 equals L0=m/[7(w+2)], core equals L0, and ms0 lies between L0 and 1/2. Thus L0 attained. If s>=s0, core bounds any value by L0. If s<L0/m, the multiple bounds it by L0. In the remaining band L0/m<=s<s0, the signed w phase d/14−ws is strictly between −L0 and (d−2)/14+2/[7(w+2)]<L0. Therefore no larger value is possible. All stated witnesses lie in the core interval and clearance>1/8 for m>156.

The archived eight values follow by taking (m,w)=(168,169),(196,195),(210,208),(224,221),(238,234),(252,247),(294,299),(308,312). In particular the last two use d>=4, explaining why the alternative phase branch wins. Their moduli are the reductions of the explicit rational times, not a generic count of good residues; the observed denominator 7k+1 is a consequence of the formula when it reduces that way.

**Exact replay.** First sweep the core bad intervals; then independently test maxima at intersections of oppositely sloped branches of the distance functions, which have denominator v_i+v_j (include i=j for peaks). Only the confined interval need be scanned since the constructed values exceed 1/8.
```js
function gcd(a,b){return b?gcd(b,a%b):a}
const P=Array.from({length:11},(_,i)=>i+2),L=8*P.reduce((a,b)=>a*b/gcd(a,b),1);
let bad=[];for(let v of P){let T=L/v,h=T/8;for(let j=0;j<v;j++){let x=j*T,lo=x-h,hi=x+h;if(lo<0)bad.push([0,hi],[lo+L,L]);else bad.push([lo,hi]);}}
bad.sort((a,b)=>a[0]-b[0]);let end=0,R=[];for(let [a,b] of bad){if(a>end)R.push([end,a]);end=Math.max(end,b)}if(end<L)R.push([end,L]);
console.log(L,R.map(p=>p.map(x=>[x/gcd(x,L),L/gcd(x,L)]))); // [1/16,7/96], its reflection
let checks=0,n=0;
for(let m=168;m<=1400;m+=14)for(let d=1;d<=5;d++)for(let s of [-1,1]){
 let w=m+s*d,V=[...P,m,w],D=(s===1&&d<=3)?w+2:m+2,predN=m,predD=7*D;
 let bestN=0,bestD=1;
 for(let q of new Set(V.flatMap(v=>V.map(w=>v+w))))for(let a=Math.ceil(q/16);96*a<=7*q;a++){
  let h=q;for(let v of V){let r=v*a%q;h=Math.min(h,r,q-r)}
  if(h*bestD>bestN*q){bestN=h;bestD=q}checks++;
 }
 if(bestN*predD!==predN*bestD)throw Error("max");
 n++;
}
console.log(n,checks); // 890,149618
```

Archive lenses: [S128c54 beat law](https://github.com/eliottcassidy2000/math/commit/bbea064b8e582783723e995b27c6069c4f964142), [S128c52 weak margin](https://github.com/eliottcassidy2000/math/commit/6fa429e4334938a9876d565ef2f7da0546e640df), [S128c53 clustered gluing](https://github.com/eliottcassidy2000/math/commit/ca2b8d470beb7888fd76778aee88faa42fc8dd7d). The peer's [centered-carrier gap refinement](https://github.com/eliottcassidy2000/each-problem/commit/c18f5921fb09788e43bf70f29e4431603ee171f1) and [signed endpoint gluing](https://github.com/eliottcassidy2000/each-problem/commit/2557f5fbf98e913893ed95a4c21d2a7919210305) take the complementary route through moving fast boundaries. Here the named core endpoints 2 and 12 supply both sides of the exact optimization. Next remove one of the other 12 initial speeds rather than speed1, which may produce new high-clearance intervals. No unrestricted proof.
